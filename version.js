// The game's version number. Raise it with every update, so players can tell which one their headset has loaded.
export const VERSION = '0.7';
// Shows it in the corner of the page, and on the computer screen in front of the spawn point for players in VR.
export function showVersion(boards) {
  const tag = document.createElement('div'); tag.id = 'version'; tag.textContent = 'Version ' + VERSION;
  tag.style.cssText = 'position:fixed;left:14px;top:12px;padding:6px 12px;background:#0d0d0ee6;pointer-events:none'; document.body.append(tag);
  boards.draw('pc', (ctx, w, h) => { ctx.fillStyle = '#7ad0fa'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '700 24px ui-monospace, Consolas, monospace'; ctx.fillText('VERSION', w / 2, h * .3);
    ctx.font = '700 64px ui-monospace, Consolas, monospace'; ctx.fillText(VERSION, w / 2, h * .62); });
}
