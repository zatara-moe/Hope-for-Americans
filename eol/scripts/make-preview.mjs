// Copies dist/ to preview/ with every site-absolute path made relative and directory links pointing at index.html,
// so the slice can be clicked through from a static file host that has no directory indexes (the review artifact).
// Not used by the real site. Run after `npm run build`: node scripts/make-preview.mjs
import fs from 'node:fs'; import path from 'node:path';
const src = 'dist', out = 'preview';
fs.rmSync(out, { recursive: true, force: true }); fs.cpSync(src, out, { recursive: true });
// artifact hosts reserve names starting with _, so _astro/ becomes assets/
if (fs.existsSync(path.join(out, '_astro'))) fs.renameSync(path.join(out, '_astro'), path.join(out, 'assets'));
// Review build: the concept home becomes the preview's front page; the first version stays at classic/.
if (fs.existsSync(path.join(out, 'concept/index.html'))) {
  fs.mkdirSync(path.join(out, 'classic'), { recursive: true });
  fs.renameSync(path.join(out, 'index.html'), path.join(out, 'classic/index.html'));
  fs.renameSync(path.join(out, 'concept/index.html'), path.join(out, 'index.html'));
  fs.rmdirSync(path.join(out, 'concept'));
}
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const fix = (u, pre) => {
  const m = u.match(/^\/([^?#]*)([?#].*)?$/); if (!m) return u;
  let p = m[1]; const rest = m[2] || '';
  if (p === '' || p.endsWith('/')) p += 'index.html';
  return pre + p + rest;
};
for (const f of walk(out)) {
  const rel = path.relative(out, path.dirname(f)); const depth = rel ? rel.split(path.sep).length : 0; const pre = '../'.repeat(depth);
  if (f.endsWith('.html')) {
    let s = fs.readFileSync(f, 'utf8').replaceAll('/_astro/', '/assets/');
    s = s.replace(/(href|src|action)="(\/[^"\/][^"]*|\/)"/g, (_, a, u) => `${a}="${fix(u, pre)}"`);
    s = s.replace(/url\((['"]?)\/(fonts\/[^)'"]+)\1\)/g, (_, q, u) => `url(${q}${pre}${u}${q})`);
    s = s.replace("a.href='/learn/'+x[0]+'/'", `a.href='${pre}learn/'+x[0]+'/index.html'`);
    if (depth === 0 && f.endsWith('index.html')) s = s.replace('</title>', '</title><meta name="claude:search" content="A clickable preview of a calm, illustrated website about life, death and remembrance. Visitors pick a starting point, read short lessons at three depths, follow a caregiver path, search a directory of free national resources and keep a private journal. Warm paper, deep indigo and soft watercolor landscapes.">');
    fs.writeFileSync(f, s);
  } else if (f.endsWith('.css')) {
    fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/url\((['"]?)\/(fonts|art)\//g, `url($1${pre}$2/`));
  }
}
console.log('preview ready in', out);
