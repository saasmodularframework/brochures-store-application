const fs = require('fs'), path = require('path');
const out = path.join(__dirname, 'build');
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(path.join(__dirname, 'src'), out, { recursive: true });
const site = (process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL || 'https://brochures-store-application.onrender.com').replace(/\/$/, '');
const urls = ['/', '/intro.html', '/sitemap.html'];
fs.writeFileSync(path.join(out, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(u => `  <url><loc>${site}${u}</loc></url>`).join('\n') + '\n</urlset>\n');
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
console.log('Built to', out, 'for', site);
