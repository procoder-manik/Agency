/* Cuts an article into pieces a model can translate in one go: at headings first, then at blank lines. Shared by the editor and the server. */
export function splitForTranslation(md = '', max = 1800) {
  const out = []; let cur = '';
  for (const block of String(md).replace(/\r/g, '').split(/\n{2,}/)) {
    if (cur && (cur.length + block.length > max || (/^##\s/.test(block) && cur.length > max / 2))) { out.push(cur); cur = ''; }
    cur = cur ? `${cur}\n\n${block}` : block;
  }
  if (cur.trim()) out.push(cur);
  return out;
}
