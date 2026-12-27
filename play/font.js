// The dot-matrix lettering used on every screen: 5x7 letters, one byte per column, drawn as crisp blocks at any size.
const HEX = `0000000000 00005F0000 0007000700 147F147F14 242A7F2A12 2313086462 3649562050 0000070000 001C224100 0041221C00 2A1C7F1C2A 08083E0808 0050300000 0808080808 0000606000 2010080402 3E5149453E 00427F4000 7249494946 2141494D33 1814127F10 2745454539 3C4A494931 4121110907 3649494936 464949291E 0000140000 0040340000 0008142241 1414141414 0041221408 0201590906 3E415D594E 7C1211127C 7F49494936 3E41414122 7F4141413E 7F49494941 7F09090901 3E41415173 7F0808087F 00417F4100 2040413F01 7F08142241 7F40404040 7F021C027F 7F0408107F 3E4141413E 7F09090906 3E4151215E 7F09192946 2649494932 03017F0103 3F4040403F 1F2040201F 3F4038403F 6314081463 0304780403 6159494D43 007F414100 0204081020 0041417F00 0402010204 4040404040 0003040000 2054545478 7F48444438 3844444420 384444487F 3854545418 087E090102 18A4A4A47C 7F08040478 00447D4000 4080847D00 7F10284400 00417F4000 7C04180478 7C08040478 3844444438 FC18242418 18242418FC 7C08040408 4854545420 043F444020 3C4040207C 1C2040201C 3C4030403C 4428102844 4C9090907C 4464544C44`.split(/\s+/);
const EXTRA = { '←': '081C2A0808', '→': '08082A1C08', '↑': '04027F0204', '↓': '10207F2010', '×': '2214081422', '✓': '1020100C03', '■': '7F7F7F7F7F', '·': '0000080000', '…': '4000400040' };
const GLYPH = {}; const parse = h => { const runs = []; for (let x = 0; x < 5; x++) { const b = parseInt(h.slice(2 * x, 2 * x + 2), 16); let y = 0; while (y < 8) { if (!(b >> y & 1)) { y++; continue; } let e = y; while (e < 8 && b >> e & 1) e++; runs.push([x, y, e - y]); y = e; } } return runs; };
HEX.forEach((h, i) => { GLYPH[String.fromCharCode(32 + i)] = parse(h); }); for (const k in EXTRA) GLYPH[k] = parse(EXTRA[k]);
export const ADVANCE = 6;
export const width = (t, s = 1, bold = false) => (String(t).length * (bold ? 6.7 : ADVANCE) - 1) * s;
// s: size of one dot. align: 'l', 'c' or 'r'. bold gives the heavy lettering used for titles.
export function text(ctx, t, x, y, s = 1, color = '#f0f0f0', align = 'l', bold = false) {
  t = String(t); const adv = bold ? 6.7 : ADVANCE, fat = bold ? .72 : 0; x -= align === 'c' ? width(t, s, bold) / 2 : align === 'r' ? width(t, s, bold) : 0; ctx.fillStyle = color; ctx.beginPath();
  for (const ch of t) { for (const [gx, gy, n] of GLYPH[ch] || GLYPH['?']) ctx.rect(x + gx * s, y + gy * s, (1.03 + fat) * s, (n + .03) * s); x += adv * s; }
  ctx.fill();
}
export function wrap(t, chars) { const out = []; for (const para of String(t).split('\n')) { let line = ''; for (const w of para.split(' ')) { if ((line + ' ' + w).trim().length > chars) { out.push(line); line = w; } else line = (line ? line + ' ' : '') + w; } out.push(line); } return out; }
