const fs = require('fs'), path = require('path');
const root = __dirname, out = path.join(root, 'build');
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(path.join(root, 'src'), out, { recursive: true });

const site = (process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL || 'https://brochures-store-application.onrender.com').replace(/\/$/, '');
const urls = ['/', '/intro.html', '/reference.html', '/sitemap.html'];
fs.writeFileSync(path.join(out, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(u => `  <url><loc>${site}${u}</loc></url>`).join('\n') + '\n</urlset>\n');
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);

const SKIP = new Set(['.git', 'node_modules', 'build', '.DS_Store']);
function walk(dir, rel) {
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter(d => !SKIP.has(d.name))
    .map(d => {
      const r = rel ? rel + '/' + d.name : d.name;
      if (d.isDirectory()) return { name: d.name, children: walk(path.join(dir, d.name), r) };
      let href;
      if (r.startsWith('src/')) href = r.slice(4);
      else {
        fs.mkdirSync(path.join(out, 'source', path.dirname(r)), { recursive: true });
        fs.copyFileSync(path.join(dir, d.name), path.join(out, 'source', r));
        href = 'source/' + r;
      }
      return { name: d.name, href };
    })
    .sort((a, b) => (!!b.children - !!a.children) || a.name.localeCompare(b.name));
}
const name = require('./package.json').name;
fs.writeFileSync(path.join(out, 'tree.js'), 'window.TREE=' + JSON.stringify({ name, children: walk(root, '') }) + ';\n');
console.log('Built to', out, 'for', site);
