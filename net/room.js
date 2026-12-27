// A private room for friends. Browsers talk straight to each other (WebRTC), so a headset, a phone and a computer can share a room and
// there is no game server to run. Trystero makes the introduction through public Nostr relays: they only ever see scrambled text, because
// the room code is also the key. Nothing here knows about the game, see online.js for that.
// const room = new Room({ onJoin(id) {}, onLeave(id) {}, onState(state) {} });  room.on('pose', (data, id) => {});  await room.join(code);  room.send('pose', data, id?)
export const MOST = 10;                                        // players in one room. Everyone sends to everyone, so more would be slow
const APP = 'vaultkiller2013-jpg.github.io/gorski', LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';   // no 0, O, 1, I or L, they look alike
// Friends only find each other when they ask the same relays. Never swap the whole list at once: a headset with an older copy would be left alone.
const RELAYS = ['wss://nos.lol', 'wss://relay.primal.net', 'wss://relay.nostr.net', 'wss://nostr-pub.wellorder.net', 'wss://relay.snort.social', 'wss://relay.ditto.pub', 'wss://yabu.me', 'wss://nostr.data.haus'];
export const newCode = () => { const out = []; while (out.length < 6) { const b = crypto.getRandomValues(new Uint8Array(1))[0]; if (b < 248) out.push(LETTERS[b % 31]); } return out.join(''); };
/** What somebody typed, or a whole invite link, as a room code. Null when it can not be one. */
export const readCode = t => { const c = String(t || '').split(/room=/i).pop().toUpperCase().replace(/[\s-]/g, ''); return c.length === 6 && [...c].every(k => LETTERS.includes(k)) ? c : null; };
let library;
export class Room {
  // state: 'off', 'joining', 'waiting' (nobody else yet), 'on', 'full', 'blocked' (found a friend, but the two networks refuse), 'lost' (no internet)
  constructor(o) { Object.assign(this, { onJoin() {}, onLeave() {}, onState() {} }, o); this.state = 'off'; this.code = null; this.peers = new Set(); this.handlers = {}; this.wires = {}; this.turn = 0;
    addEventListener('pagehide', () => { this.room?.leave(); }); }
  on(name, fn) { this.handlers[name] = fn; }
  set(state) { if (this.state !== state) { this.state = state; this.onState(state); } }
  async join(code) {
    await this.leave(); const turn = ++this.turn; this.code = code; this.set('joining');
    try { library ??= import('../vendor/trystero/trystero.min.js').catch(e => { library = null; throw e; }); const { joinRoom, getRelaySockets } = await library; if (turn !== this.turn) return;
      const room = this.room = joinRoom({ appId: APP, password: 'gorski ' + code, identity: 'none', maxUsers: MOST, maxReceiveBytes: 65536, relayConfig: { urls: window.GORSKI_RELAYS || RELAYS, warnOnRelayFailure: false } }, code);
      for (const n in this.handlers) { const w = this.wires[n] = room.makeAction(n); w.onReceive(({ byteLength }) => byteLength <= 16384); w.onMessage((d, { peerId }) => { if (turn === this.turn && this.peers.has(peerId)) try { this.handlers[n](d, peerId); } catch (e) { console.warn('Could not read a ' + n + ' message', e); } }); }
      room.onPeerJoin(({ peerId }) => { if (turn !== this.turn) return; this.peers.add(peerId); this.set('on'); this.onJoin(peerId); }, { replay: true });
      room.onPeerLeave(({ peerId }) => { if (turn !== this.turn || !this.peers.delete(peerId)) return; this.onLeave(peerId); if (!this.peers.size) this.set('waiting'); });
      room.onError(e => { if (turn !== this.turn || this.peers.size) return; if (e.code === 'room-full') this.set('full'); else if (e.code === 'peer-connect-failed') this.set('blocked'); else if (e.code === 'relay-failed') this.set('lost'); });
      this.self = (await room.getSelf()).peerId; if (turn !== this.turn) return; if (this.state === 'joining') this.set('waiting');
      clearInterval(this.watch); this.watch = setInterval(() => { if (this.peers.size) return; const open = Object.values(getRelaySockets()).some(s => s?.readyState === 1); if (!open && this.state === 'waiting') this.set('lost'); else if (open && this.state === 'lost') this.set('waiting'); }, 8000);
    } catch (e) { console.warn('Could not open the room', e); if (turn === this.turn) this.set('lost'); }
  }
  async leave() { this.turn++; clearInterval(this.watch); const r = this.room; this.room = null; this.wires = {}; this.code = null; const gone = [...this.peers]; this.peers.clear(); gone.forEach(id => this.onLeave(id)); this.set('off'); if (r) try { await r.leave(); } catch {} }
  /** Sends to one friend, or to everybody when id is left out. */
  send(name, data, id) { if (!this.peers.size || id && !this.peers.has(id)) return; this.wires[name]?.send(data, id ? { target: id } : undefined).catch(() => {}); }
}
