// Adds a content hash to the site's script and style links, so a new version is never mixed with an old cached one.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..', 'public');
const hash = {};
for (const f of ['tailwind.css', 'style.css', 'site.js']) hash[f] = crypto.createHash('sha1').update(fs.readFileSync(path.join(root, f))).digest('hex').slice(0, 8);
const pages = [...fs.readdirSync(root), ...fs.readdirSync(path.join(root, 'case-studies')).map((f) => 'case-studies/' + f)].filter((f) => f.endsWith('.html'));
for (const p of pages) {
    const file = path.join(root, p);
    fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace(/(["/])(tailwind\.css|style\.css|site\.js)(\?v=\w+)?"/g, (m, a, f) => `${a}${f}?v=${hash[f]}"`));
}
