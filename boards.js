// Writes on the map's blank boards. All boards share one picture, so filling them in costs no extra drawing.
// usage: const boards = await createBoards(screenMaterial, await (await fetch('gorski_boards.json')).json(), renderer);
//   boards.text('leader', ['LEADERBOARD', '1  Gage'], { size: 20 })     lines of text, top left
//   boards.draw('poll', (ctx, w, h) => { ... })                        anything a canvas can draw
//   boards.clear('leader')                                             back to blank
import * as T from 'three';
export async function createBoards(material, rects) {
  const old = material.map, img = old.image, c = document.createElement('canvas'); let ctx = null;
  const open = () => { if (ctx) return; c.width = img.width; c.height = img.height; ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0);
    const t = new T.CanvasTexture(c); t.flipY = false; t.colorSpace = old.colorSpace; t.wrapS = old.wrapS; t.wrapT = old.wrapT; t.anisotropy = old.anisotropy; material.map = t; material.needsUpdate = true; };
  const on = (name, fn) => { const r = rects[name]; if (!r) throw Error('No board called ' + name + '. Boards: ' + Object.keys(rects).join(', ')); open(); const [x, y, w, h] = r;
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.translate(x, y); fn(ctx, w, h); ctx.restore(); material.map.needsUpdate = true; };
  return { names: Object.keys(rects), draw: on,
    clear: name => on(name, () => { const [x, y, w, h] = rects[name]; ctx.drawImage(img, x, y, w, h, 0, 0, w, h); }),
    text: (name, lines, { size = 18, color = '#f0f0f0', x = 16, y = 14, font = 'ui-monospace, Consolas, monospace' } = {}) => on(name, k => { k.fillStyle = color; k.font = `700 ${size}px ${font}`; k.textBaseline = 'top'; lines.forEach((t, i) => k.fillText(t, x, y + i * size * 1.35)); }) };
}
