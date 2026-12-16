// Makes the whole-mod Vietnamese text (data/game_vi.js, the mod's own word-for-word translation) read naturally.
// Run after every rebuild of the data: node tools/vi_style.js
// Hand-rewritten lines live in tools/vi_overrides/*.tsv as "original line<TAB>new line"; the rest is pattern rules.
const fs = require('fs'), path = require('path');
const file = path.join(__dirname, '..', 'data', 'game_vi.js');

const over = new Map();
const dir = path.join(__dirname, 'vi_overrides');
if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).sort())
  for (const l of fs.readFileSync(path.join(dir, f), 'utf8').split(/\r?\n/)) {
    const [a, b] = l.split('\t');
    if (b) over.set(a, b);
  }

const RANK = '((?:Nhất|Nhị|Tam|Tứ|Ngũ|Lục|Thất|Bát|Cửu) [Cc]huyển)';
const COLOR = '((?:§.)*)';
const rules = [
  [/[cC]huyển số:/, 'Chuyển:'],
  [/Hiệu dụng:/, 'Công dụng:'],
  [new RegExp('^' + COLOR + 'Tảy:'), '$1Bảy:'],
  [new RegExp('^' + COLOR + 'Đoái:'), '$1Đoài:'],
  [new RegExp('^' + COLOR + '(Âm|Dương) ngư:'), '$1$2 Ngư:'],
  [/^Vật liệu cần thiết:/, 'Nguyên liệu:'],
  // "(cho vào sau khi tiến độ đạt 20%)" and its many spellings
  [/[(（]\s*(?:cho vào|[Tt]hêm vào|[Gg]ia nhập|bổ sung)(?: sau)? khi tiến độ đạt (\d+) ?%\s*[)）]/g, '(bỏ vào khi tiến độ đạt $1%)'],
  [/[(（]\s*sau khi tiến độ đạt (\d+) ?% thì (?:thêm|cho) vào\s*[)）]/g, '(bỏ vào khi tiến độ đạt $1%)'],
  // Chinese word order "1 Nhất chuyển Thời Chước Cổ" -> "1 Thời Chước Cổ nhất chuyển"
  [new RegExp('^' + COLOR + '((?:Một|Hai|Ba|Bốn|Năm|Sáu|Bảy|Tám): *\\d+)(?: con| cái| phần)? ' + RANK + ' ([^()（）]+?)( *(?=[(（])|\\s*$)'),
    (m, c, head, rank, name, tail) => `${c}${head} ${/Cổ$|Trùng$/.test(name) ? 'con ' : ''}${name} ${rank.toLowerCase()}${tail ? ' ' : ''}`],
  [/^Cổ phương luyện chế /, 'Cổ phương luyện '],
  [new RegExp('^(Cổ phương luyện )' + RANK + ' (.+?)\\s*$'), (m, head, rank, name) => `${head}${name} ${rank.toLowerCase()}`],
  [new RegExp('^(Cổ phương luyện .+?) ' + RANK + '\\s*$'), (m, head, rank) => `${head} ${rank.toLowerCase()}`],
  [/ +$/, '']
];
const fix = s => over.get(s) || rules.reduce((t, [a, b]) => t.replace(a, b), s);

const src = fs.readFileSync(file, 'utf8');
const at = src.indexOf('.vi=') + 4;
const data = JSON.parse(src.slice(at).replace(/;?\s*$/, ''));
let n = 0;
const walk = v => Array.isArray(v) ? v.map(walk) : typeof v === 'string' ? (fix(v) === v ? v : (n++, fix(v))) : v;
for (const row of data) row[1] = walk(row[1]);
fs.writeFileSync(file, src.slice(0, at) + JSON.stringify(data) + src.slice(src.replace(/\s*$/, '').length));
console.log(n + ' lines changed, ' + over.size + ' hand overrides');
