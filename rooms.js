// Draws only the rooms that can be seen from where the player stands, by looking through the doors and windows from above.
// const rooms = createRooms(map.scene); then once per frame: rooms.update(eye, direction of view).  rooms.shown is a Set of the visible room names.
// Rooms are the first part of each mesh name in gorski_map_web.glb: spawn_floor, hub_snow and so on.
const BOX = { // x0, x1, z0, z1 in metres, seen from above
  spawn: [[-12.75, -.16, -9, 6.8], [-8.62, .7, -23.5, -9]], atrium: [[-.16, 8.85, -7.05, 6.2]],
  hub: [[8.85, 22.6, -6.93, 6.87], [22.6, 27, -2.2, 2.2], [13.78, 17.74, -9.87, 9.87]],
  cosmetics: [[8.4, 23.1, -21.2, -9.87]], limited: [[8.4, 23.1, 9.87, 21.2]], bundles: [[27, 45.3, -5.4, 5.4]],
  outside: [[-23.3, -12.75, -10.3, 7.5]], lift: [[-30, -8.62, -40, -9]]
};
// Openings: the two rooms, the way from the first to the second (axis and sign), then the lines [x, z, x, z] that sight has to pass through.
const GAP = [
  ['spawn', 'atrium', 'x', 1, [[-.32, -1.75, -.32, 2.45], [0, -1.75, 0, 2.45]]], ['spawn', 'atrium', 'x', 1, [[-.32, 3.4, -.32, 6.2], [0, 3.4, 0, 6.2]]],
  ['atrium', 'hub', 'x', 1, [[8.25, -2.1, 8.25, 2.1], [8.85, -2.1, 8.85, 2.1]]], ['hub', 'bundles', 'x', 1, [[22.6, -2.2, 22.6, 2.2], [27, -2.2, 27, 2.2]]],
  ['hub', 'cosmetics', 'z', -1, [[13.78, -6.93, 17.74, -6.93], [13.78, -9.87, 17.74, -9.87]]], ['hub', 'limited', 'z', 1, [[13.78, 6.87, 17.74, 6.87], [13.78, 9.87, 17.74, 9.87]]],
  ['spawn', 'outside', 'x', -1, [[-12.16, -2.43, -12.16, .57]]], ['spawn', 'outside', 'x', -1, [[-12.16, -5.93, -12.16, -3.18]]],
  ['spawn', 'lift', 'x', -1, [[-8.62, -15.05, -8.62, -12.92]]]
];
const HALLS = ['hub', 'atrium', 'spawn'];
const NEAR = .7, WIDER = .15, cross = (ax, az, bx, bz) => ax * bz - az * bx;
/** Narrows the view wedge [ax, az, bx, bz] to what passes a line, or gives null when nothing does. */
function clip(w, [x0, z0, x1, z1], ex, ez) {
  const l = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / l * WIDER, uz = (z1 - z0) / l * WIDER;
  let ax = x0 - ux - ex, az = z0 - uz - ez, bx = x1 + ux - ex, bz = z1 + uz - ez;
  if (cross(ax, az, bx, bz) < 0) [ax, az, bx, bz] = [bx, bz, ax, az];
  if (!w) return [ax, az, bx, bz];
  const [p, q, r, s] = w;
  if (cross(p, q, bx, bz) <= 0 || cross(ax, az, r, s) <= 0) return null;       // wholly to one side
  if (cross(p, q, ax, az) < 0) { ax = p; az = q }
  if (cross(bx, bz, r, s) < 0) { bx = r; bz = s }
  return ax * (p + r) + az * (q + s) > 0 || bx * (p + r) + bz * (q + s) > 0 ? [ax, az, bx, bz] : null;
}
const beside = ([x0, z0, x1, z1], x, z) => x > Math.min(x0, x1) - NEAR && x < Math.max(x0, x1) + NEAR && z > Math.min(z0, z1) - NEAR && z < Math.max(z0, z1) + NEAR;
/** Names of the rooms that can be seen from x, z. look: optional [x, z] direction of view, to leave out doors behind the player. */
export function visibleRooms(x, z, look) {
  const seen = new Set(), start = new Set();
  for (const n in BOX) if (BOX[n].some(b => x >= b[0] && x <= b[1] && z >= b[2] && z <= b[3])) start.add(n);
  for (const [a, b, , , lines] of GAP) if (lines.some(l => beside(l, x, z))) { start.add(a); start.add(b) }       // in or beside an opening
  if (!start.size) return new Set(Object.keys(BOX));                          // outside the map: hide nothing
  const visit = (room, wedge, path) => {
    seen.add(room);
    for (const [a, b, axis, sign, lines] of GAP) {
      const next = a === room ? b : b === room ? a : null; if (!next || path.includes(next)) continue;
      const way = next === b ? sign : -sign; let w = wedge, open = true;
      for (const l of lines) {
        if (beside(l, x, z) || (axis === 'x' ? l[0] - x : l[1] - z) * way < 0) continue;      // already at or past this line
        const behind = look && Math.max((l[0] - x) * look[0] + (l[1] - z) * look[1], (l[2] - x) * look[0] + (l[3] - z) * look[1]) < -1.5;
        w = behind ? null : clip(w, l, x, z); if (!w) { open = false; break }
        if (HALLS.includes(next)) seen.add(next);                                  // the passage itself belongs to this room
      }
      if (open) visit(next, w, [...path, next]);
    }
  };
  start.forEach(r => visit(r, null, [r])); return seen;
}
export function createRooms(scene) {
  const list = []; scene.traverse(o => { const n = o.isMesh && o.name.split('_')[0]; if (n && BOX[n]) list.push([o, n]) });
  const rooms = { shown: new Set(Object.keys(BOX)), update(eye, dir) {
    const l = dir ? Math.hypot(dir.x, dir.z) : 0;                              // looking steeply up or down can show what is behind
    rooms.shown = visibleRooms(eye.x, eye.z, l > .9 ? [dir.x / l, dir.z / l] : null);
    show();
  },
  /** Runs draw() with the rooms seen from another place, such as a held camera, then puts the player's own view back. */
  during(eye, dir, draw) { const mine = rooms.shown; rooms.update(eye, dir); draw(); rooms.shown = mine; show(); } };
  const show = () => { for (const [o, n] of list) o.visible = rooms.shown.has(n) };
  return rooms;
}
