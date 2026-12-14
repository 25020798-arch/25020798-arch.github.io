// Run before pushing: node tools/check.js
// Syntax-checks every JS file and makes sure every img/ file named in the code or data exists.
const fs = require('fs'), path = require('path'), cp = require('child_process');
const root = path.join(__dirname, '..');
const files = ['assets', 'data'].flatMap(d => fs.readdirSync(path.join(root, d)).filter(f => f.endsWith('.js')).map(f => path.join(d, f)));
let bad = 0;
for (const f of files) {
  try { cp.execFileSync(process.execPath, ['--check', path.join(root, f)], { stdio: 'pipe' }); }
  catch (e) { bad++; console.log('SYNTAX', f, String(e.stderr).split('\n')[0]); }
}
const text = files.concat(['index.html']).map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n');
const imgs = new Set(text.match(/img\/[A-Za-z0-9_.-]+\.(?:png|jpe?g|webp|gif|svg)/g) || []);
for (const i of imgs) if (!fs.existsSync(path.join(root, i))) { bad++; console.log('MISSING', i); }
console.log(files.length + ' JS files, ' + imgs.size + ' images checked, ' + bad + ' problem(s)');
process.exit(bad ? 1 : 0);
