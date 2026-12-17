/* Hash-routed single page over window.WIKI (data/data.js). Works from file://, no network. */
const W = window.WIKI;
const LANGS = ['vi', 'en', 'zh'];
const $ = s => document.querySelector(s);

let LI = 0;
try { LI = Math.max(0, LANGS.indexOf(localStorage.getItem('cvk-lang') || 'vi')); } catch (e) {}

const L = (vi, en, zh) => [vi, en, zh][LI];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const T = t => t ? (t[LI] || t[0]) : '';
/* Minecraft § colour codes become themed spans */
function fmt(t) {
  let out = '', cls = '';
  for (const part of String(T(t)).split(/(§.)/)) {
    if (part[0] === '§' && part.length === 2) {
      cls = /[0-9a-f]/.test(part[1]) ? 'c' + part[1] : (part[1] === 'r' ? '' : cls);
    } else if (part) out += cls ? `<span class="${cls}">${esc(part)}</span>` : esc(part);
  }
  return out;
}
const plain = s => String(s).replace(/§./g, '');

const PATH = {
  kiem: ['Kiếm đạo', 'Sword Path', '剑道'], tinh: ['Tinh đạo', 'Star Path', '星道'], mong: ['Mộng đạo', 'Dream Path', '梦道'],
  tin: ['Tín đạo', 'Information Path', '信道'], nguyet: ['Nguyệt đạo', 'Moon Path', '月道'], tri: ['Trí đạo', 'Wisdom Path', '智道'], hon: ['Hồn đạo', 'Soul Path', '魂道']
};
const rankName = r => r ? L(r + ' chuyển', 'Rank ' + r, ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'][r] + '转') : '';
const pathTag = p => PATH[p] ? `<span class="tag path">${T(PATH[p])}</span>` : '';
const rankTag = r => r ? `<span class="tag${r >= 6 ? ' immortal' : ''}">${rankName(r)}</span>` : '';

const itemName = id => {
  const k = W.items[id] ? id : id.replace(/^(chanvokiem|guzhenren):/, '');
  const n = (W.items[k] && W.items[k].n) || (W.ext[id] && W.ext[id]) || (W.ext[k]);
  return n ? (n[LI] || n[1] || n[0]) : k.replace(/^.*:/, '').replace(/_/g, ' ');
};
/* recipes name materials with a namespace; the addon's own items are keyed without it */
const keyOf = id => W.items[id.replace(/^chanvokiem:/, '')] ? id.replace(/^chanvokiem:/, '') : id;

function ic(id, size) {
  const it = W.items[keyOf(id)];
  const pic = it ? it.icon : W.extIcon[id];
  if (pic) return `<img class="ico ${size || ''}" src="img/${pic}" alt="" loading="lazy">`;
  return `<span class="ico glyph ${size || ''}" aria-hidden="true">${esc(itemName(id).charAt(0))}</span>`;
}
const itemHref = id => '#/item/' + encodeURIComponent(keyOf(id));
const ref = (id, noIcon) => `<a href="${itemHref(id)}">${noIcon ? '' : ic(id, 'mini') + ' '}${esc(itemName(id))}</a>`;

function table(head, rows, cls) {
  return `<div class="tablewrap ${cls || ''}"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${
    rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function board(b) {
  const at = (x, y, cls, head, body) => `<div class="node ${cls}" style="left:${x}%;top:${y}%"><i>${head}</i>${body}</div>`;
  const G = [['Càn', 'Qian', '乾 ☰'], ['Tốn', 'Xun', '巽 ☴'], ['Khảm', 'Kan', '坎 ☵'], ['Cấn', 'Gen', '艮 ☶'], ['Khôn', 'Kun', '坤 ☷'], ['Chấn', 'Zhen', '震 ☳'], ['Ly', 'Li', '离 ☲'], ['Đoài', 'Dui', '兑 ☱']];
  let html = '<div class="board"><div class="ring"></div>';
  G.forEach((g, i) => {
    const a = i * Math.PI / 4 - Math.PI / 2;
    html += at(50 + 38 * Math.cos(a), 50 + 40 * Math.sin(a), '', T(g), b.tri[i]);
  });
  html += at(50, 34, 'mid scrollslot', L('Ô cuộn', 'Scroll slot', '卷轴格'), b.scroll);
  html += at(37, 54, 'mid yin', L('☯ Âm Ngư', '☯ Yin Fish', '☯ 阴鱼'), b.yin);
  html += at(63, 54, 'mid yang', L('☯ Dương Ngư', '☯ Yang Fish', '☯ 阳鱼'), b.yang);
  return html + '</div>';
}

function phaseChart() {
  const names = [['Kim', 'Metal', '金'], ['Thủy', 'Water', '水'], ['Mộc', 'Wood', '木'], ['Hỏa', 'Fire', '火'], ['Thổ', 'Earth', '土']];
  const p = names.map((n, i) => { const a = i * 2 * Math.PI / 5 - Math.PI / 2; return [130 + 90 * Math.cos(a), 118 + 90 * Math.sin(a)]; });
  const line = (a, b, color, dash) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), k = 24 / d;
    return `<line x1="${a[0] + dx * k}" y1="${a[1] + dy * k}" x2="${b[0] - dx * k}" y2="${b[1] - dy * k}" stroke="${color}" stroke-width="1.6" ${dash ? 'stroke-dasharray="5 4"' : ''} marker-end="url(#m${dash ? 2 : 1})"/>`;
  };
  const head = (id, color) => `<marker id="${id}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="${color}"/></marker>`;
  return `<svg class="chart" viewBox="0 0 260 250" role="img" aria-label="${L('Ngũ hành sinh khắc', 'Five phases cycle', '五行生克')}"><defs>${head('m1', 'var(--jade)')}${head('m2', 'var(--seal)')}</defs>
  ${p.map((a, i) => line(a, p[(i + 1) % 5], 'var(--jade)')).join('')}
  ${[[0, 2], [2, 4], [4, 1], [1, 3], [3, 0]].map(e => line(p[e[0]], p[e[1]], 'var(--seal)', true)).join('')}
  ${p.map((a, i) => `<circle cx="${a[0]}" cy="${a[1]}" r="20" fill="var(--panel)" stroke="var(--line)"/><text x="${a[0]}" y="${a[1] + 3}" text-anchor="middle">${T(names[i])}</text>`).join('')}
  <text x="8" y="244" style="fill:var(--jade)">— ${L('tương sinh', 'generates', '相生')}</text><text x="170" y="244" style="fill:var(--seal)">- - ${L('tương khắc', 'overcomes', '相克')}</text></svg>`;
}

/* ---------------------------------------------------------------- indexes over the data */
const famOf = id => id.replace(/_(\d)$/, '');
const famName = n => n.replace(/\s*[（(][^（()）]*[)）]\s*$/, '');
const families = {};
for (const [id, it] of Object.entries(W.items)) {
  if (it.cat !== 'gu') continue;
  (families[famOf(id)] = families[famOf(id)] || []).push(id);
}
Object.values(families).forEach(f => f.sort((a, b) => W.items[a].rank - W.items[b].rank));

const madeBy = {}, usedIn = {}, fragmentOf = {};
for (const [id, it] of Object.entries(W.items)) {
  if (it.cat === 'canfang') fragmentOf[it.scroll] = id;
  if (!it.recipe) continue;
  const out = it.recipe.result;
  (madeBy[out] = madeBy[out] || []).push(id);
  for (const m of it.recipe.mats) (usedIn[keyOf(m.id)] = usedIn[keyOf(m.id)] || new Set()).add(out);
}
for (const c of W.crafting) for (const g of c.grid) if (g) (usedIn[keyOf(g)] = usedIn[keyOf(g)] || new Set()).add(c.result);

const moveBase = id => id.replace(/_([678])$/, '');
const moveName = n => famName(n.replace(/^.*?(Cổ Quyển|Scroll|蛊卷)\s*-\s*/, ''));
const moveGroups = {};
for (const m of W.moves) (moveGroups[moveBase(m.id)] = moveGroups[moveBase(m.id)] || []).push(m);
Object.values(moveGroups).forEach(g => g.sort((a, b) => a.rank - b.rank));
const moveTitle = m => moveName(m.n[LI] || m.n[0]);

const rankRange = list => {
  const r = [...new Set(list)].filter(Boolean).sort((a, b) => a - b);
  if (!r.length) return '';
  return r.length === 1 ? rankName(r[0]) : L(`${r[0]}–${r[r.length - 1]} chuyển`, `Ranks ${r[0]}–${r[r.length - 1]}`, `${r[0]}–${r[r.length - 1]}转`);
};

/* a mortal Gu of rank 1-5 has its recipe on the merit shelf; so does every immortal sword Gu */
const MERIT_RECIPE = [0, 8, 15, 30, 45, 75], MERIT_SWORD = { 6: 1300, 7: 5900, 8: 22000 };
const SCROLL_PRICE = { 6: 2000, 7: 6000, 8: 18000 };
const noSource = id => { const it = W.items[keyOf(id)]; return !!it && it.cat === 'mat' && it.immortal && (it.path === 'tin' || it.path === 'mong'); };
const noSourceWarn = () => `<div class="box warn"><p><b>${L('Chưa có nguồn:', 'No source yet:', '暂无来源：')}</b> ${L(
  'Mô tả trong game ghi là rơi từ Tiên Thú, nhưng bản global không có Tiên Thú.', 'The in-game text says immortal beasts drop it, but the global edition has none.', '游戏里写的是由仙兽掉落，但 global 版没有仙兽。')}</p></div>`;

/* immortal Gu of the Information and Dream paths: their materials have no source in the global edition */
const lockedGu = id => { const it = W.items[id]; return !!it && it.cat === 'gu' && it.rank >= 6 && (it.path === 'tin' || it.path === 'mong'); };
const lockedBox = () => `<div class="box warn"><p><b>${L('Tạm chưa luyện được.', 'Cannot be refined for now.', '暂时无法炼制。')}</b> ${L(
  'Bản global chưa có nguồn cổ tài tiên cho lưu phái này.', 'The global edition has no way yet to get this path’s immortal materials.', 'global 版目前还拿不到这一流派的仙材。')}</p></div>`;

/* ---------------------------------------------------------------- recipes */
function recipeBlock(fid) {
  const it = W.items[fid], mats = it.recipe.mats;
  const immortal = it.cat === 'tienphuong';
  const tier = m => m.tier ? L(`cần ${m.tier} chuyển`, `needs rank ${m.tier}`, `需${m.tier}转`) : '—';
  let body;
  if (immortal) {
    body = table([L('Từ tiến độ', 'From progress', '进度'), L('Nguyên liệu', 'Ingredient', '材料'), L('Số lượng', 'Count', '数量'), L('Bậc', 'Tier', '阶级')],
      [...mats].sort((a, b) => a.stage - b.stage).map(m => [m.stage + '%', ref(m.id) + (noSource(m.id) ? ` <span class="tag op">${L('chưa có nguồn', 'no source', '无来源')}</span>` : ''), '×' + m.count, tier(m)]));
    if (mats.some(m => noSource(m.id))) body += noSourceWarn();
  } else {
    const slots = Math.max(8, ...mats.map(m => m.slot + 1));
    body = '<div class="slots">';
    for (let i = 0; i < slots; i++) {
      const m = mats.find(x => x.slot === i);
      body += m ? `<div class="slot"><i>${L('Ô', 'Slot', '格')} ${i + 1}</i>${m.stage ? `<em>${m.stage}%</em>` : ''}${ic(m.id)}${ref(m.id, true)}<br><b>×${m.count}</b></div>`
        : `<div class="slot empty"><i>${L('Ô', 'Slot', '格')} ${i + 1}</i></div>`;
    }
    body += '</div>';
    const stages = [...new Set(mats.map(m => m.stage).filter(Boolean))].sort((a, b) => a - b);
    if (stages.length) body += `<p>${L('Ô ghi mốc % thì bỏ nguyên liệu vào khi tiến độ nằm trong khoảng từ mốc đó đến mốc +20%:', 'For slots marked with a %, add the material while progress is between that mark and 20% past it:', '标了百分比的格子，要在进度处于该值到该值+20%之间时放入：')} ${stages.map(s => `<code>${s}–${Math.min(100, s + 20)}%</code>`).join(' ')}</p>`;
  }
  return `<h3>${esc(itemName(fid))}</h3>${body}`;
}

function obtain(id) {
  const it = W.items[id], out = [];
  if (!it) return '';
  if (madeBy[id]) madeBy[id].forEach(f => {
    const frag = fragmentOf[f];
    if (frag) out.push(`${L('Tàn phương', 'Recipe fragment', '蛊方残方')}: ${ref(frag)} — <a href="#/refine">${L('rơi từ dã thú hoặc đổi, rồi suy toán', 'drop from wild beasts or exchange for them, then deduce', '野兽掉落或兑换得到，再推演')}</a>`);
  });
  if (it.cat === 'gu' && it.rank <= 5 && (madeBy[id] || []).some(f => W.items[f].cat === 'fang'))
    out.push(L(`Công Huân Quan bán cổ phương này với giá ${MERIT_RECIPE[it.rank]} công huân.`, `Recipe sold by the Merit Officer: ${MERIT_RECIPE[it.rank]} merit.`, `可在功勋官处用 ${MERIT_RECIPE[it.rank]} 功勋换取蛊方。`));
  if (it.cat === 'gu' && it.rank === 5)
    out.push(L('Cũng có thể đổi thẳng con cổ ở Công Huân Quan với giá 50 công huân.', 'Or get the Gu itself from the Merit Officer for 50 merit.', '也可以直接在功勋官处用 50 功勋换这只蛊。'));
  if (it.cat === 'gu' && it.path === 'kiem' && MERIT_SWORD[it.rank])
    out.push(L(`Kiếm tiên cổ này đổi được ở Công Huân Quan với giá ${MERIT_SWORD[it.rank]} công huân (không phải lúc nào cũng có hàng, và cả máy chủ chỉ có một).`, `The Merit Officer offers this immortal sword Gu for ${MERIT_SWORD[it.rank]} merit (rotating stock, and only one per server).`, `这只剑道仙蛊可在功勋官处用 ${MERIT_SWORD[it.rank]} 功勋兑换（不定期上架，全服仅一只）。`));
  return out.length ? `<ul>${out.map(o => `<li>${o}</li>`).join('')}</ul>` : '';
}

const tipBox = it => it.tip && it.tip.length ? `<div class="box tip">${it.tip.map(l => `<p>${fmt(l)}</p>`).join('')}</div>` : '';
const otherNames = n => [...new Set(n.filter((x, i) => i !== LI && x))].map(esc).join(' · ');

/* ---------------------------------------------------------------- pages */
const state = { gu: { path: '', rank: '', kind: '', q: '' }, moves: { path: '', kind: '' }, pham: { path: '', rank: '', kind: '' }, mat: { path: '', tab: 'own', q: '' } };
const select = (key, label, value, opts) => `<label>${label} <select data-f="${key}">${opts.map(o => `<option value="${o[0]}"${String(o[0]) === String(value) ? ' selected' : ''}>${o[1]}</option>`).join('')}</select></label>`;
const all = () => ['', L('Tất cả', 'All', '全部')];
const pathOpts = keys => [all(), ...keys.map(k => [k, T(PATH[k])])];
const kindOpts = () => [all(), ['mortal', L('Phàm (1–5 chuyển)', 'Mortal (rank 1–5)', '凡（一至五转）')], ['immortal', L('Tiên (6+ chuyển)', 'Immortal (rank 6+)', '仙（六转以上）')]];
const fold = s => plain(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');

function guCards() {
  const f = state.gu, q = fold(f.q);
  const list = Object.entries(families).filter(([fam, ids]) => ids.some(id => {
    const it = W.items[id];
    return (!f.path || it.path === f.path) && (!f.rank || it.rank === +f.rank)
      && (!f.kind || (it.rank >= 6) === (f.kind === 'immortal')) && (!q || fold(it.n.join(' ')).includes(q));
  })).sort((a, b) => famName(itemName(a[1][0])).localeCompare(famName(itemName(b[1][0])), LANGS[LI]));
  const icon = ids => ids.find(i => W.items[i].icon) || ids[0];
  return {
    count: list.length,
    html: list.map(([fam, ids]) => `<a class="card" href="#/gu/${fam}">${ic(icon(ids))}<div><b>${esc(famName(itemName(ids[0])))}</b><span class="meta">${pathTag(W.items[ids[0]].path)} ${rankRange(ids.map(i => W.items[i].rank))}</span>${ids.some(lockedGu) ? `<span class="meta"><span class="tag op">${L('Tiên cổ tạm chưa luyện được', 'Immortal ranks not refinable yet', '仙蛊暂不可炼')}</span></span>` : ''}</div></a>`).join('')
  };
}

function pageGu() {
  const f = state.gu, c = guCards();
  return `<h1>${L('Cổ trùng', 'Gu worms', '蛊虫')}</h1>
<p class="lead">${L('Mỗi thẻ là một loại cổ, gồm đủ các chuyển. Bấm vào để xem công dụng, cổ phương và cách kiếm.', 'Each card is one kind of Gu, with all its ranks. Click it for effects, recipes and how to get it.', '每张卡片代表一种蛊（含各转）。点开可看效果、蛊方和获取方法。')}</p>
<div class="filters">
  ${select('path', L('Lưu phái', 'Path', '流派'), f.path, pathOpts(['kiem', 'tinh', 'mong', 'tin', 'nguyet']))}
  ${select('rank', L('Chuyển', 'Rank', '转数'), f.rank, [all(), ...[1, 2, 3, 4, 5, 6, 7, 8].map(r => [r, rankName(r)])])}
  ${select('kind', L('Loại', 'Kind', '类别'), f.kind, kindOpts())}
  <label>${L('Tên', 'Name', '名称')} <input type="search" data-f="q" value="${esc(f.q)}"></label>
  <span class="count" id="count">${c.count} ${L('loại cổ', 'Gu', '种蛊')}</span>
</div><div class="grid" id="list">${c.html}</div>`;
}

function pageGuFamily(fam) {
  const ids = families[fam];
  if (!ids) return pageMissing();
  const first = W.items[ids[0]];
  return `<p class="crumbs"><a href="#/gu">← ${L('Cổ trùng', 'Gu worms', '蛊虫')}</a></p>
<div class="head">${ic(ids.find(i => W.items[i].icon) || ids[0], 'big')}<div><h1>${esc(famName(itemName(ids[0])))}</h1><p class="lead">${otherNames(first.n.map(famName))}</p><div class="tags">${pathTag(first.path)}${ids.map(i => `<a class="tag" href="#/gu/${fam}/r${W.items[i].rank}">${rankName(W.items[i].rank)}</a>`).join('')}</div></div></div>
${ids.map(id => {
    const it = W.items[id], rec = (madeBy[id] || []), get = obtain(id);
    return `<section id="r${it.rank}"><h2>${esc(itemName(id))} ${rankTag(it.rank)}</h2>${lockedGu(id) ? lockedBox() : ''}${tipBox(it)}
${rec.length ? rec.map(recipeBlock).join('') : `<p class="lead">${L('Mod không có cổ phương để luyện con cổ này.', 'The addon has no recipe for refining this Gu.', '本附属没有炼制这只蛊的蛊方。')}</p>`}
${get ? `<h3>${L('Cách lấy', 'How to get', '获取方式')}</h3>${get}` : ''}
${usedIn[id] ? `<h3>${L('Dùng để luyện', 'Used to refine', '可用于炼制')}</h3><p>${[...usedIn[id]].map(o => ref(o)).join(' · ')}</p>` : ''}</section>`;
  }).join('')}`;
}

function pageItem(id) {
  const it = W.items[id];
  if (it && it.cat === 'gu') return pageGuFamily(famOf(id));
  if (!it && !W.ext[id]) return pageMissing();
  const names = it ? it.n : W.ext[id];
  let body = '';
  if (it) {
    const tags = [pathTag(it.path), rankTag(it.rank), it.immortal ? `<span class="tag immortal">${L('Cổ tài tiên', 'Immortal material', '仙材')}</span>` : '', it.tier ? `<span class="tag">${L('Tầng', 'Tier', '层级')} ${it.tier}</span>` : ''].join('');
    body += `<div class="tags">${tags}</div>`;
  }
  const uses = usedIn[id] ? [...usedIn[id]] : [];
  const own = it && it.recipe ? recipeBlock(id) + `<p>${L('Kết quả', 'Result', '产物')}: ${ref(it.recipe.result)}</p>` : '';
  let extra = '';
  if (it && it.cat === 'canfang') extra = `<p>${L('Suy toán đủ 100% sẽ thành', 'Deduce to 100% to get', '推演至100%得到')} ${ref(it.scroll)}.</p>`;
  if (it && it.cat === 'book') {
    const f = W.forms.find(x => x.book === id);
    if (f) extra = `<p><a href="#/formations/${f.id}">→ ${esc(T(f.title))}</a></p>`;
  }
  if (it && it.cat === 'move' && moveGroups[moveBase(id)]) extra = `<p><a href="#/moves/${moveBase(id)}">→ ${L('Xem cách đặt cổ của chiêu này', 'See how to lay out this move', '看看这招怎么摆')}</a></p>`;
  return `<div class="head">${ic(id, 'big')}<div><h1>${esc(itemName(id))}</h1><p class="lead">${otherNames(names)}</p>${body}<p><code>${esc(id.includes(':') ? id : 'chanvokiem:' + id)}</code></p></div></div>
${it ? tipBox(it) : `<p>${L('Vật phẩm của game gốc hoặc của mod Cổ Chân Nhân.', 'An item from Minecraft or the Gu Zhen Ren base mod.', '原版或蛊真人本体的物品。')}</p>`}
${noSource(id) ? noSourceWarn() : ''}${it && it.cat === 'tienphuong' && lockedGu(it.recipe.result) ? lockedBox() : ''}${own}${extra}
${madeBy[id] ? `<h2>${L('Cách làm ra', 'How it is made', '制作方式')}</h2>${madeBy[id].map(recipeBlock).join('')}` : ''}
${uses.length ? `<h2>${L('Dùng để luyện / chế', 'Used to make', '可用于制作')} (${uses.length})</h2><div class="grid">${uses.map(o => `<a class="card" href="${itemHref(o)}">${ic(o)}<div><b>${esc(itemName(o))}</b><span class="meta">${W.items[o] ? rankName(W.items[o].rank) : ''}</span></div></a>`).join('')}</div>` : ''}`;
}

/* one shelf per scroll tier; an immortal scroll is named after the essence it takes (and has its colour) */
const MOVE_TIERS = [
  [0, ['Phàm đạo sát chiêu', 'Mortal killer moves', '凡道杀招']],
  [6, ['Tiên đạo 6 chuyển · Thanh Đề', 'Rank 6 immortal · Green Grape essence', '六转仙道 · 青提仙元']],
  [7, ['Tiên đạo 7 chuyển · Hồng Táo', 'Rank 7 immortal · Red Date essence', '七转仙道 · 红枣仙元']],
  [8, ['Tiên đạo 8 chuyển · Bạch Lệ', 'Rank 8 immortal · White Litchi essence', '八转仙道 · 白荔仙元']]
];

/* immortal scrolls are coloured by their own rank: Green Grape, Red Date, White Litchi */
const SCROLL_ART = { 6: 'liu', 7: 'qi', 8: 'ba' };
function scrollIcon(m, size) {
  if (m.immortal) return `<img class="ico ${size || ''}" src="img/x_guzhenren_item_gu_${SCROLL_ART[m.rank]}_zhuan_sha_zhao_.png" alt="" loading="lazy">`;
  return m.id === 'thap_kiep_tram_nguyet' ? `<img class="ico ${size || ''}" src="img/scroll_thap_kiep.png" alt="" loading="lazy">` : ic(m.id, size);
}

function pageMoves() {
  const f = state.moves;
  const list = Object.entries(moveGroups).flatMap(([id, g]) => g.map(m => ({ id, m, split: g.length > 1 })))
    .filter(({ m }) => (!f.path || m.paths.includes(f.path)) && (!f.kind || m.immortal === (f.kind === 'immortal')));
  const card = ({ id, m, split }) => `<a class="card" href="#/moves/${id}${split ? '/r' + m.rank : ''}">${scrollIcon(m)}<div><b>${esc(moveTitle(m))}</b><span class="meta">${m.paths.map(pathTag).join(' ')} ${rankName(m.rank)}</span></div></a>`;
  const shelves = MOVE_TIERS.map(([tier, title]) => {
    const mine = list.filter(({ m }) => tier ? m.immortal && m.rank === tier : !m.immortal);
    return mine.length ? `<h2>${T(title)} <small>${mine.length}</small></h2><div class="grid">${mine.map(card).join('')}</div>` : '';
  }).join('');
  return `<h1>${L('Sát chiêu', 'Killer moves', '杀招')}</h1>
<p class="lead">${L('Đặt cổ quyển và cổ trùng lên bảng bát quái rồi thi triển.', 'Lay the scroll and the Gu on the eight-trigram board, then cast.', '把蛊卷和蛊虫摆上八卦盘，即可施展。')} <a href="#/layout">${L('Cách dùng bảng', 'How the board works', '盘面用法')}</a></p>
<div class="filters">
  ${select('path', L('Lưu phái', 'Path', '流派'), f.path, pathOpts(['kiem', 'tinh', 'mong', 'tin', 'nguyet', 'tri', 'hon']))}
  ${select('kind', L('Loại', 'Kind', '类别'), f.kind, [all(), ['mortal', L('Phàm đạo', 'Mortal', '凡道')], ['immortal', L('Tiên đạo', 'Immortal', '仙道')]])}
  <span class="count">${list.length} ${L('chiêu', 'moves', '招')}</span>
</div>
${shelves}`;
}

/* the 80 mortal killer move scrolls (PhamChieu, pham_sat_chieu.tsv): the Gu only have to sit anywhere in the ten slots of the killer move table */
const PHAM_COOL = { heal: 900, guard: 900, buff: 600, field: 500, rain: 500, pull: 500, mark: 300, chain: 300, bind: 300, blast: 300, dash: 200 };
const PHAM_THOUGHT = [0, 10, 20, 35, 50, 70];
const phamCool = m => ((PHAM_COOL[m.shape] || 160) + 20 * m.rank) / 20;
const phamPath = p => W.phamPaths[p] || [p, p, p];

function pagePham() {
  const f = state.pham;
  const list = W.pham.filter(m => (!f.path || m.path === f.path) && (!f.rank || m.rank === +f.rank) && (!f.kind || m.ours === (f.kind === 'ours')));
  const paths = Object.keys(W.phamPaths).filter(k => W.pham.some(m => m.path === k));
  const card = m => `<a class="card" href="${itemHref(m.id)}">${ic(m.id)}<div><b>${esc(itemName(m.id).replace(/\s*[（(][^（()）]*[)）]\s*$/, '').replace(/^.*? [-–] /, ''))}</b><span class="meta"><span class="tag path">${T(phamPath(m.path))}</span> ${rankName(m.rank)} · ${phamCool(m)} ${L('giây hồi', 's cooldown', '秒冷却')}</span><span class="meta">${m.gu.map(g => esc(itemName(g.includes(':') ? g : g))).join(' + ')}</span></div></a>`;
  const shelves = [5, 4, 3].map(r => { const mine = list.filter(m => m.rank === r); return mine.length ? `<h2>${rankName(r)} <small>${mine.length}</small></h2><div class="grid">${mine.map(card).join('')}</div>` : ''; }).join('');
  return `<h1>${L('Phàm đạo sát chiêu (cổ quyển)', 'Mortal killer move scrolls', '凡道杀招蛊卷')}</h1>
<p class="lead">${L('Có 80 cuộn sát chiêu phàm đạo, từ tam đến ngũ chuyển. Chúng không cần xếp lên bảng bát quái: chỉ cần đủ cổ nằm ở <b>bất kỳ ô nào</b> trong 10 ô của bảng sát chiêu Cổ Chân Nhân, đặt cuộn vào ô cuối rồi bấm “Xác nhận” để gắn chiêu vào một trong 4 ô sát chiêu.', 'There are 80 mortal killer-move scrolls, rank 3 to 5. Unlike moves on the eight-trigram board, they just need the right Gu in <b>any</b> of the 10 slots of Gu Zhen Ren’s killer-move table. Put the scroll in the last slot and press Confirm to bind the move to one of your 4 killer-move slots.', '凡道杀招蛊卷共 80 张，三至五转。它们不用摆八卦盘：只要把所需的蛊放进蛊真人杀招表十格中的<b>任意格子</b>，再把蛊卷放进最后一格并点“确认”，就能把杀招绑到 4 个杀招位之一。')}</p>
<ul>
  <li>${L('Bạn phải đạt đủ chuyển của chiêu. Mỗi lần dùng tốn niệm đầu theo chuyển (35 ở 3 chuyển, 50 ở 4 chuyển, 70 ở 5 chuyển) và lượng chân nguyên gấp ba một cổ kiếm cùng chuyển.', 'You need to have reached the move’s rank. Each cast costs thoughts (35 at rank 3, 50 at rank 4, 70 at rank 5) and three times the essence of a sword Gu of the same rank.', '需要达到杀招的转数。每次施展消耗念头（三转 35、四转 50、五转 70），真元是同转剑蛊的三倍。')}</li>
  <li>${L('Cổ chỉ cần nằm trong bảng. Mỗi lần dùng chiêu, chúng mòn thêm (6 + 2 × chuyển), và một con đói là chiêu không dùng được. Dùng cổ cùng loại ở chuyển cao hơn cũng được.', 'The Gu only have to sit in the table. Each cast wears them by 6 + 2 × rank, and one hungry Gu blocks the move. A higher-rank version of the same Gu works too.', '蛊只要放在表里就行。每次施展各损耗 (6 + 2×转数) 点，有一只饿着就放不出来。用更高转数的同种蛊也可以。')}</li>
  <li>${L('55 chiêu kết hợp cổ của mod này với cổ của Cổ Chân Nhân, 25 chiêu chỉ dùng cổ của Cổ Chân Nhân. Đang ngủ trong mộng thì không thi triển được.', '55 moves combine this addon’s Gu with Gu Zhen Ren’s; the other 25 use only Gu Zhen Ren’s. None can be cast while you’re asleep in a dream.', '其中 55 招把本模组的蛊和蛊真人的蛊搭配使用，另外 25 招只用蛊真人的蛊。在梦中沉睡时无法施展。')}</li>
</ul>
<div class="filters">
  ${select('path', L('Lưu phái', 'Path', '流派'), f.path, [all(), ...paths.map(k => [k, T(phamPath(k))])])}
  ${select('rank', L('Chuyển', 'Rank', '转数'), f.rank, [all(), ...[3, 4, 5].map(r => [r, rankName(r)])])}
  ${select('kind', L('Cổ dùng', 'Gu used', '所用蛊'), f.kind, [all(), ['ours', L('Có cổ của mod này', 'With this mod’s Gu', '含本模组蛊')], ['theirs', L('Chỉ cổ Cổ Chân Nhân', 'Gu Zhen Ren only', '仅蛊真人蛊')]])}
  <span class="count">${list.length} ${L('chiêu', 'moves', '招')}</span>
</div>
${shelves}`;
}

function pageMove(id) {
  const g = moveGroups[id];
  if (!g) return pageMissing();
  const one = g[0];
  return `<p class="crumbs"><a href="#/moves">← ${L('Sát chiêu', 'Killer moves', '杀招')}</a></p>
<h1>${esc(moveTitle(one))}</h1><p class="lead">${otherNames(one.n.map(moveName))}</p>
<div class="tags">${one.paths.map(pathTag).join('')}<span class="tag${one.immortal ? ' immortal' : ''}">${one.immortal ? L('Tiên đạo sát chiêu', 'Immortal killer move', '仙道杀招') : L('Phàm đạo sát chiêu', 'Mortal killer move', '凡道杀招')}</span>${g.length > 1 ? g.map(m => `<a class="tag" href="#/moves/${id}/r${m.rank}">${rankName(m.rank)}</a>`).join('') : ''}</div>
${g.map(m => {
    const s = m.slots, has = s.yin || s.yang;
    let diagram = '';
    if (has) {
      const tri = s.tri ? s.tri.map(t => esc(T(t))) : Array(8).fill(s.all ? L('cổ phụ ↓', 'support ↓', '辅蛊 ↓') : '—');
      diagram = board({ scroll: esc(moveTitle(m)), yin: esc(T(s.yin) || '—'), yang: esc(T(s.yang) || '—'), tri })
        + (s.all ? `<div class="box"><p><b>${L('Tám ô quẻ', 'The eight trigram slots', '八卦格')}:</b> ${esc(T(s.all))}</p></div>` : '');
    } else if (m.id === 'thap_kiep_tram_nguyet' || m.id === 'sat_chieu_van_kiep_tram_nguyet') {
      diagram = `<p>${L('Đặt 7–10 cổ nguyệt đạo khác nhau lên bảng. Mỗi con là một kiếp, chém lần lượt theo thứ tự ô:', 'Put 7–10 different Moon Path Gu on the board. Each one is a tribulation, striking in slot order:', '在盘上放 7 到 10 只不同的月道蛊。每只代表一劫，按格子顺序依次斩出：')}</p>`
        + table([L('Cổ', 'Gu', '蛊'), L('Kiếp', 'Tribulation', '劫'), L('Đòn', 'Slash', '招式')], W.kiep.map(k => [esc(T(k.n)), `<b>${esc(T(k.name))}</b>`, esc(T(k.text))]));
    }
    const price = m.immortal ? SCROLL_PRICE[m.rank] : (m.id === 'sat_chieu_van_kiep_tram_nguyet' || m.id === 'sat_chieu_lam_nguyet_phi_thang') ? 100 : 0;
    return `<section id="r${m.rank}">${g.length > 1 ? `<h2>${scrollIcon(m, 'mini')} ${rankName(m.rank)}</h2>` : `<p>${scrollIcon(m, 'big')}</p>`}
<div class="box tip">${m.tip.map(l => `<p>${fmt(l)}</p>`).join('')}</div>${diagram}
${price ? `<p>${L(`Cổ quyển đổi ở Công Huân Quan: ${price} công huân.`, `Scroll sold by the Merit Officer: ${price} merit.`, `功勋官出售蛊卷：${price}功勋。`)}</p>` : ''}</section>`;
  }).join('')}`;
}

const SOURCE = {
  SHOP: ['Đổi tâm đắc bằng công huân', 'Insight bought with merit', '功勋兑换心得'],
  GIFT: ['Quà khi hạ dã thú lục chuyển trở lên', 'Reward for slaying a wild beast of rank 6+', '斩杀六转以上野兽的赠礼'],
  FIND: ['Tự ngộ bằng trận Vô Danh', 'Discovered with the Nameless formation', '以无名阵自行参悟']
};
const GIFT_FROM = {
  THAP_DIEN: ['Hạ sói → được Thương Lang Kiếm Khách tặng (mỗi người một lần)', 'Slay a wolf → a gift from the Azure Wolf swordsman (once per player)', '斩狼→苍狼剑客相赠（每人一次）'],
  DAI_CANH: ['Hạ hổ hoặc gấu → Bạch Hổ Kiếm Tôn (mỗi người một lần)', 'Slay a tiger or bear → White Tiger Sword Venerable (once per player)', '斩虎或熊→白虎剑尊（每人一次）'],
  DIEN_DAO: ['Hạ rắn hoặc rồng → Xà Cốt Lão Nhân (mỗi người một lần)', 'Slay a snake or dragon → Old Man Snakebone (once per player)', '斩蛇或龙→蛇骨老人（每人一次）'],
  CHU_THIEN: ['Hạ chim → Tinh Vũ Đạo Nhân (mỗi người một lần)', 'Slay a bird → Star Feather Daoist (once per player)', '斩禽→星羽道人（每人一次）'],
  CUU_TU: ['Hạ dã thú khác → Cửu Hoàn Tán Nhân (mỗi người một lần)', 'Slay any other beast → the Nine-Ring Wanderer (once per player)', '斩其他野兽→九环散人（每人一次）']
};
const grade = g => T(W.grades[g] || W.grades[0]);
const swatch = f => '#' + ('000000' + (f.color >>> 0).toString(16)).slice(-6);

function pageForms() {
  return `<h1>${L('Kiếm trận', 'Sword formations', '剑阵')}</h1>
<p class="lead">${L('Bày kiếm và cổ thành các vòng quanh một cổ Kiếm đạo trên Kiếm Trận Đồ.', 'Arrange swords and Gu in rings around a Sword Path Gu on the Sword Formation Chart.', '在剑阵图上以一只剑道蛊为阵心，把剑和蛊围着它布成一圈圈的阵。')}</p>
<div class="box"><p><a href="#/formations/huong_dan"><b>${L('→ Hướng dẫn chi tiết cách dùng và cân bằng kiếm trận (có máy tính)', '→ Detailed guide: using and balancing formations (with calculator)', '→ 详细指南：剑阵用法与均衡（含计算器）')}</b></a></p></div>
<div class="grid">${W.forms.map(f => `<a class="card" href="#/formations/${f.id}" style="border-left:4px solid ${swatch(f)}"><div><b>${esc(T(f.title))}</b><span class="meta">${esc(T(f.kind))} · ${f.nodes.length} ${L('nút', 'nodes', '阵眼')} · ${rankName(f.versions[0].rank)}+</span><span class="meta">${T(SOURCE[f.source])}</span></div></a>`).join('')}
<a class="card" href="#/formations/vo_danh"><div><b>${L('Vô Danh (trận tự do)', 'Nameless (free formation)', '无名（自创阵）')}</b><span class="meta">${L('Tự xếp theo ngũ hành', 'You design it using the five phases', '按五行自己布置')}</span></div></a></div>
<h2>${L('Luật chung', 'Common rules', '通用规则')}</h2>
<h3>${L('Yêu cầu hồn phách', 'Soul required', '魂魄要求')}</h3>
${table([L('Chuyển', 'Rank', '转数'), L('Hồn phách tối đa cần có', 'Maximum soul needed', '所需魂魄上限'), L('Lực cần cho mỗi nút', 'Weight needed per node', '每阵眼所需分量')],
    [50, 150, 500, 1500, 3000, 6000, 10000, 30000, 100000].map((s, i) => [rankName(i + 1), s.toLocaleString(), (4 * [10, 50, 250, 1250, 12500, 25000, 50000, 100000, 200000][i]).toLocaleString()]))}
<h3>${L('Sức nặng và uy lực', 'Weight and strength', '分量与威力')}</h3>
<ul>
  <li>${L('Kiếm: giá trị kiếm / 20 (ít nhất 1). Cổ: 5 × 5^(chuyển−1), riêng ngũ chuyển nhân đôi; cổ Kiếm đạo nhân đôi. Cổ đói và tiên cổ không được tính.', 'A sword weighs its value / 20 (at least 1). A Gu weighs 5 × 5^(rank−1), doubled at rank 5, and doubled again if it’s Sword Path. Hungry and immortal Gu count for nothing.', '剑的分量 = 剑值/20（至少 1）。蛊的分量 = 5×5^(转−1)，五转翻倍，剑道蛊再翻倍。饿着的蛊和仙蛊不算。')}</li>
  <li>${L('Uy lực = cân bằng × min(2, tổng nặng / yêu cầu) × (1 + 0,1 × (chuyển tâm − chuyển trận)) × độ đều vòng × ngũ hành.', 'Strength = balance × min(2, total weight / need) × (1 + 0.1 × (core rank − formation rank)) × ring evenness × phase factor.', '威力 = 均衡 × min(2, 总分量/需求) × (1+0.1×(阵心转−阵转)) × 环整齐度 × 五行系数。')}</li>
  <li>${L('Lưu phái yêu cầu vượt mức: +5% mỗi bậc, tối đa 30% mỗi phái.', 'Surplus attainment in a required path: +5% per grade, at most 30% per path.', '所需流派超出造诣：每阶+5%，每流派至多30%。')}</li>
</ul>
<h3>${L('Chi phí', 'Costs', '消耗')}</h3>
<ul>
  <li>${L('Khởi trận tốn (20% + 5% × bậc) niệm đầu tối đa và chân nguyên tối đa. Khi trận chạy, mỗi giây tốn niệm đầu (0,2% + 0,1% × bậc + 0,002% × số vị trí), rồi nhân với hệ số của trận.', 'Starting costs (20% + 5% × grade) of your max thoughts and max primeval essence. While it runs, thoughts drain by (0.2% + 0.1% × grade + 0.002% × places) per second, times the formation’s cost factor.', '启阵要消耗（20% + 5%×阶）的念头上限和真元上限。运转期间每秒消耗念头（0.2% + 0.1%×阶 + 0.002%×阵位数），再乘阵法系数。')}</li>
  <li>${L('Cổ trong trận mỗi giây mất 1% độ bền. Cứ 5 giây lại tốn chân nguyên tùy số cổ và kiếm đã xếp (xem hướng dẫn).', 'Gu in the formation lose 1% durability per second, and every 5 s it draws essence for the Gu and swords laid (see the guide).', '阵里的蛊每秒损耗 1% 耐久；每 5 秒按所布的蛊和剑扣一次真元（见指南）。')}</li>
  <li>${L('7 ô nguyên thạch: bản dưới lục chuyển dùng thạch phàm (kể cả lấy từ Nguyên Lão Cổ), từ lục chuyển trở lên dùng tiên thạch. Cổ Tiên trả 30 tiên nguyên để mở trận và 2 mỗi giây.', 'There are 7 stone slots. Versions below rank 6 use mortal stones (from the Primeval Elder Gu too); rank 6 and up use immortal stones. A Gu Immortal pays 30 immortal essence to open and 2 per second.', '7 个元石格：六转以下的阵用凡元石（元老蛊里的也行），六转以上用仙元石。蛊仙启阵耗 30 仙元，之后每秒 2 点。')}</li>
  <li>${L('Hết tài nguyên thì trận vỡ, bạn mất 20% máu tối đa và phải chờ 60 giây.', 'If you run out, the formation breaks: you lose 20% of max health and face a 60 s cooldown.', '资源一耗尽就破阵：扣 20% 生命上限，冷却 60 秒。')}</li>
</ul>`;
}

function chartSvg(f) {
  const n = f.nodes.length, R = 100;
  let out = `<svg class="chart" viewBox="0 0 280 280" role="img" aria-label="${L('Sơ đồ nút trận', 'Formation node diagram', '阵眼示意')}"><circle cx="140" cy="140" r="${R}" fill="none" stroke="var(--line)" stroke-dasharray="4 5"/>
<circle cx="140" cy="140" r="26" fill="var(--panel)" stroke="${swatch(f)}" stroke-width="2"/><text x="140" y="143" text-anchor="middle">${L('Tâm trận', 'Core', '阵心')}</text>`;
  f.nodes.forEach((node, i) => {
    const a = i * 2 * Math.PI / n - Math.PI / 2, x = 140 + R * Math.cos(a), y = 140 + R * Math.sin(a);
    const label = esc(T(node));
    out += `<circle cx="${x}" cy="${y}" r="${n > 12 ? 14 : 19}" fill="var(--panel)" stroke="${swatch(f)}" stroke-width="2"/><text x="${x}" y="${y + 3}" text-anchor="middle"${label.length > 6 ? ' style="font-size:7px"' : ''}>${label}</text>`;
  });
  return out + '</svg>';
}

function pageForm(id) {
  if (id === 'vo_danh') return pageNameless();
  const f = W.forms.find(x => x.id === id);
  if (!f) return pageMissing();
  const ring = [...f.pattern].map((c, i) => `${L('vòng', 'ring', '环')} ${i + 1}: <b>${c === 'K' ? L('toàn kiếm', 'all swords', '全剑') : L('toàn cổ', 'all Gu', '全蛊')}</b>`).join(' → ');
  return `<p class="crumbs"><a href="#/formations">← ${L('Kiếm trận', 'Sword formations', '剑阵')}</a></p>
<h1>${esc(T(f.title))}</h1><p class="lead">${otherNames(f.title)}</p>
<div class="tags"><span class="tag path">${esc(T(f.kind))}</span><span class="tag">${f.nodes.length} ${L('nút', 'nodes', '阵眼')}</span><span class="tag">${L('hệ số chi phí', 'cost factor', '消耗系数')} ×${f.cost}</span></div>
<div class="box"><p>${esc(T(f.effect))}</p><p class="lead">${esc(T(f.look))}</p></div>
<div class="cols"><div>${chartSvg(f)}</div><div>
<h3>${L('Cách học', 'How to learn', '习得方式')}</h3>
<p>${T(SOURCE[f.source])}. ${GIFT_FROM[f.id] ? T(GIFT_FROM[f.id]) + '.' : ''}</p>
${W.items[f.book] ? `<p>${ref(f.book)}</p>` : ''}
<details><summary>${L('Đồ hình ẩn (lộ bí mật)', 'Hidden pattern (spoiler)', '隐藏阵型（剧透）')}</summary>
<p>${L('Dùng trận Vô Danh xếp đúng kiểu vòng này (đủ chuyển và bậc) sẽ ngộ ra trận. Thứ tự tính từ tâm ra:', 'Build exactly these rings as a Nameless formation, with enough rank and grade, and you’ll discover it. From the core outward:', '用无名阵按这个环型来布（转数和阶数要够），就能悟出此阵。由内向外依次为：')}</p><p>${ring}</p></details>
</div></div>
<h2>${L('Các phiên bản', 'Versions', '版本')}</h2>
${table([L('Bản', 'Version', '版本'), L('Chuyển', 'Rank', '转数'), L('Bậc Kiếm đạo', 'Sword Path grade', '剑道造诣'), L('Lưu phái khác cần', 'Other paths needed', '其他流派要求'), L('Số chỗ trên đồ', 'Chart places', '阵位数')],
    f.versions.map(v => [esc(T(v.name)), rankName(v.rank), grade(v.grade), v.reqs.map(q => `${esc(T(q.name))}: ${grade(q.tier)}`).join('<br>') || '—', (4 << v.grade).toLocaleString()]))}`;
}

function pageNameless() {
  return `<p class="crumbs"><a href="#/formations">← ${L('Kiếm trận', 'Sword formations', '剑阵')}</a></p>
<h1>${L('Vô Danh · trận tự do', 'Nameless · free formation', '无名 · 自创阵')}</h1>
<p class="lead">${L('Không có đồ hình định sẵn, uy lực và tác dụng tùy cách bạn xếp.', 'There’s no fixed chart: its strength and effects depend on how you build it.', '没有固定阵图，威力和效果全看你怎么布。')}</p>
<h2>${L('Ngũ hành cho tác dụng', 'Phases give effects', '五行效果')}</h2>
${table([L('Hành', 'Phase', '五行'), L('Tác dụng', 'Effect', '效果')], [
    [L('Hỏa', 'Fire', '火'), L('Công phạt (tới 16 đòn mỗi 2 giây)', 'Attack (up to 16 strikes per 2 s)', '攻伐（每2秒至多16击）')],
    [L('Kim', 'Metal', '金'), L('Xuyên phá', 'Pierce', '破防')], [L('Thổ', 'Earth', '土'), L('Phòng thủ', 'Guard', '防守')],
    [L('Thủy', 'Water', '水'), L('Hỗ trợ', 'Support', '辅助')], [L('Mộc', 'Wood', '木'), L('Hồi phục', 'Healing', '回复')]])}
<ul>
  <li>${L('Kiểu vòng đối xứng (đọc xuôi hay ngược đều như nhau) từ 3 vòng trở lên tạo thành khốn trận.', 'Three or more rings in a mirrored pattern (the same read either way) make a trapping formation.', '三环以上、且环型正反读都一样时，会成为困敌之阵。')}</li>
  <li>${L('Đánh giá trận bị giới hạn bởi bậc Kiếm đạo, chuyển của cổ, số vòng thuần trừ 1, và độ hoàn thiện (từ 95%: không trừ; từ 85%: −1; từ 70%: −2; từ 50%: −3; từ 30%: −5; thấp hơn thì thành phế trận).', 'The rating is capped by your Sword Path grade, the Gu’s rank, the number of pure rings minus 1, and harmony: 95% and up loses nothing, 85% −1, 70% −2, 50% −3, 30% −5, and below that the formation is broken.', '评级受剑道造诣、蛊的转数、纯环数−1 和完整度限制（≥95% 不扣；≥85% −1；≥70% −2；≥50% −3；≥30% −5；再低就是废阵）。')}</li>
  <li>${L('Có thể đặt tên riêng, tối đa 40 ký tự.', 'You can name it yourself, up to 40 characters.', '可以自己取名，最多 40 个字符。')}</li>
  <li>${L('Dù trận xếp còn rời rạc, đúng đồ hình vẫn ngộ ra được trận ẩn.', 'Even a broken formation can reveal a hidden one if the rings match.', '就算是废阵，只要环型对得上，照样能悟出隐藏剑阵。')}</li>
</ul>`;
}

function materialCards() {
  const f = state.mat, q = fold(f.q);
  const ids = f.tab === 'own' ? Object.keys(W.items).filter(i => W.items[i].cat === 'mat')
    : Object.keys(usedIn).filter(i => !W.items[i]);
  const list = ids.filter(i => {
    const it = W.items[i];
    return (!f.path || (it && it.path === f.path) || f.tab !== 'own') && (!q || fold((it ? it.n : W.ext[i] || [i]).join(' ') + ' ' + i).includes(q));
  }).sort((a, b) => itemName(a).localeCompare(itemName(b), LANGS[LI]));
  return {
    count: list.length,
    html: list.map(i => {
      const it = W.items[i];
      return `<a class="card" href="${itemHref(i)}">${ic(i)}<div><b>${esc(itemName(i))}</b><span class="meta">${it ? pathTag(it.path) + (it.immortal ? ` <span class="tag immortal">${L('tiên', 'immortal', '仙')}</span>` : '') : ''} ${noSource(i) ? `<span class="tag op">${L('chưa có nguồn', 'no source', '无来源')}</span>` : ''}</span><span class="meta">${L('Dùng trong', 'Used in', '用于')} ${(usedIn[i] || { size: 0 }).size} ${L('công thức', 'results', '种产物')}</span></div></a>`;
    }).join('')
  };
}

function pageMaterials() {
  const f = state.mat, c = materialCards();
  return `<h1>${L('Cổ tài', 'Materials', '蛊材')}</h1>
<p class="lead">${L('Bấm vào một loại để xem mô tả, chỗ kiếm và những cổ cần đến nó.', 'Click a material to see its description, where to find it and which Gu use it.', '点开某种蛊材，可查看说明、来源以及哪些蛊要用它。')}</p>
<div class="filters">
  ${select('tab', L('Nhóm', 'Group', '分组'), f.tab, [['own', L('Cổ tài của addon', 'Addon materials', '附属蛊材')], ['other', L('Nguyên liệu game gốc & Cổ Chân Nhân', 'Vanilla & base-mod ingredients', '原版与本体材料')]])}
  ${f.tab === 'own' ? select('path', L('Lưu phái', 'Path', '流派'), f.path, pathOpts(['kiem', 'tinh', 'mong', 'tin', 'nguyet'])) : ''}
  <label>${L('Tên', 'Name', '名称')} <input type="search" data-f="q" value="${esc(f.q)}"></label>
  <span class="count" id="count">${c.count}</span>
</div><div class="grid" id="list">${c.html}</div>`;
}

const pageMissing = () => {
  const home = inGame() ? '#/game' : '#/home';
  const hint = decodeURIComponent((location.hash.split('/').pop() || '')).replace(/[^\p{L}\p{N} _-]/gu, ' ').trim();
  return `<h1 data-missing>${L('Không tìm thấy', 'Not found', '未找到')}</h1>
<p class="lead">${L('Không có trang nào ở địa chỉ này. Hãy thử ô tìm kiếm phía trên, hoặc quay về trang chủ.', 'Nothing lives at this address. Try the search box above, or head back home.', '这个地址下没有页面。试试上面的搜索框，或回到首页。')}</p>
<p><a class="card" style="display:inline-block;padding:.6em 1em" href="${home}">${L('Về trang chủ', 'Back home', '返回首页')}</a>
${hint ? ` <a class="card" style="display:inline-block;padding:.6em 1em" href="#" onclick="var q=document.getElementById('q');q.value=${esc(JSON.stringify(hint))};q.focus();q.dispatchEvent(new Event('input'));return false">${L('Tìm', 'Search', '搜索')} “${esc(hint)}”</a>` : ''}</p>`;
};

/* ---------------------------------------------------------------- shell, router, search */
const NAV = [
  ['home', ['Trang chủ', 'Home', '首页']], ['gu', ['Cổ trùng', 'Gu worms', '蛊虫'], Object.keys(families).length],
  ['moves', ['Sát chiêu', 'Killer moves', '杀招'], Object.keys(moveGroups).length], ['pham', ['Phàm đạo sát chiêu', 'Mortal move scrolls', '凡道杀招蛊卷'], W.pham.length], ['formations', ['Kiếm trận', 'Sword formations', '剑阵'], W.forms.length + 1],
  ['bestiary', ['Quái trong mod', 'Bestiary', '异兽图鉴']], ['biomes', ['Biome và cơ chế', 'Biomes and rules', '地域与机制']], ['beasts', ['Máy tính quái thú', 'Beast calculator', '兽类计算器']], ['refine', ['Luyện cổ', 'Refining', '炼蛊']], ['layout', ['Cách sắp xếp', 'Arrangements', '摆放']],
  ['materials', ['Cổ tài', 'Materials', '蛊材'], Object.values(W.items).filter(i => i.cat === 'mat').length],
  ['commands', ['Câu lệnh', 'Commands', '指令']], ['world', ['Thế giới & hệ thống', 'World & systems', '世界与系统']]
];
const route = () => location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
let lastPath = '';
/* the two sides of the wiki: this addon, or the whole mod behind #/game */
const inGame = () => route()[0] === 'game';
const lastHash = { cvk: '#/home', game: '#/game' };
let shellGame = false;
const NAV_ICON = { home: 'home', gu: 'giap', moves: 'bocap', formations: 'ret', bestiary: 'boss', biomes: 'kien', beasts: 'ong', refine: 'tam', layout: 'nga', materials: 'giap', commands: 'ret', world: 'kien',
  pham: 'bocap', move: 'bocap', recipe: 'tam', item: 'nga', creature: 'boss', effect: 'ong' };
const BRAND = () => inGame() ? L('Wiki Cổ Chân Nhân', 'Guzhenren Wiki', '蛊真人维基') : 'Chân Võ Kiếm Wiki';

const GAME_ALIAS = { i: 'item', items: 'item', vat: 'item', cat: 'item', gus: 'gu', moves: 'move', recipes: 'recipe', creatures: 'creature', effects: 'effect' };
function render() {
  const [page = 'home', arg, anchor] = route();
  if (page === 'game' && arg && !anchor && GAME_ALIAS[arg]) { location.replace('#/game/' + GAME_ALIAS[arg]); return; }
  if (page === 'item' && !arg) { location.replace('#/materials'); return; }
  if (page === 'game' && arg === 'i' && !anchor) { location.replace('#/game/item'); return; }
  const p = page || 'home';
  if (inGame() !== shellGame) shell();
  lastHash[shellGame ? 'game' : 'cvk'] = location.hash || (shellGame ? '#/game' : '#/home');
  try { localStorage.setItem('cvk-wiki', shellGame ? 'game' : 'cvk'); } catch (e) {}
  let html, section = p, jump = anchor;
  switch (p) {
    case 'home': html = PAGES.home(); break;
    case 'game': html = Game.page(arg, anchor, () => { if (inGame()) { shell(); lastPath = ''; render(); } }); section = arg === 'i' ? '' : arg ? 'game/' + arg : 'game'; jump = null; break;
    case 'gu': html = arg ? pageGuFamily(arg) : pageGu(); break;
    case 'pham': html = pagePham(); break;
    case 'moves': html = arg ? pageMove(arg) : pageMoves(); break;
    case 'formations': html = arg === 'huong_dan' ? pageFormGuide() : arg ? pageForm(arg) : pageForms(); break;
    case 'beasts': html = PAGES.beasts(); break;
    case 'bestiary': html = pageBestiary(); break;
    case 'biomes': html = pageBiomes(); jump = arg; break;
    case 'refine': html = PAGES.refine(); jump = arg; break;
    case 'layout': html = PAGES.layout(); jump = arg; break;
    case 'materials': html = pageMaterials(); break;
    case 'item': {
      html = pageItem(arg);
      const it = W.items[arg];
      section = it && it.cat === 'gu' ? 'gu' : 'materials';
      if (it && it.cat === 'gu') jump = 'r' + it.rank;
      break;
    }
    case 'commands': html = PAGES.commands(); break;
    case 'world': html = PAGES.world(); jump = arg; break;
    default: html = pageMissing();
  }
  if (html.includes('<h1 data-missing>')) section = '';
  const main = $('#main');
  main.innerHTML = html;
  for (const a of document.querySelectorAll('#side a')) {
    if (a.dataset.page === section) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
  const h1 = main.querySelector('h1');
  document.title = (h1 && p !== 'home' && !(p === 'game' && !arg) ? h1.textContent + ' · ' : '') + BRAND();
  const target = jump && document.getElementById(jump);
  const path = p + '/' + (arg || '');
  if (target) target.scrollIntoView(); else if (path !== lastPath) window.scrollTo(0, 0);
  lastPath = path;
  if (p === 'refine') calc();
  if (p === 'beasts') beastCalc();
  if ($('#fb-out')) formCalcOut();
}

function calc() {
  const r = +$('#c-rank').value - 1;
  const chance = SUCCESS_BASE[r] + Math.max(0, +$('#c-pts').value || 0) * SUCCESS_SCHOOL[r] + Math.max(0, +$('#c-bonus').value || 0);
  $('#c-out').textContent = Math.round(Math.min(100, chance) * 100) / 100 + '%';
}

function shell() {
  document.documentElement.lang = ['vi', 'en', 'zh-CN'][LI];
  shellGame = inGame();
  document.documentElement.dataset.wiki = shellGame ? 'game' : 'cvk';
  const nav = shellGame ? Game.nav() : NAV;
  $('#side').innerHTML = nav.map(n => `<a href="#/${n[0]}" data-page="${n[0]}">${Skin.gu(NAV_ICON[n[3] || n[0]])}<span>${T(n[1])}</span>${n[2] ? `<small>${n[2]}</small>` : ''}</a>`).join('')
    + `<p class="note">${shellGame
      ? L('Bản wiki không chính thức cho guzhenren_cotien · dữ liệu lấy từ file của mod.', 'Unofficial wiki for guzhenren_cotien · data taken from the mod files.', 'guzhenren_cotien 非官方维基 · 数据取自模组文件。')
      : L('Bản wiki không chính thức cho chanvokiem global · dữ liệu lấy từ mã nguồn mod.', 'Unofficial wiki for chanvokiem global · data taken from the mod source.', 'chanvokiem global 非官方维基 · 数据取自模组源码。')}</p>`;
  $('#brandName').textContent = BRAND();
  $('.brand').setAttribute('href', shellGame ? '#/game' : '#/home');
  $('#cicada-lbl').textContent = shellGame
    ? L('Đang xem wiki toàn mod. Bấm để về wiki Chân Võ Kiếm', 'You’re on the whole-mod wiki. Click for the Chân Võ Kiếm wiki', '当前是整个模组的维基，点击回到真武剑')
    : L('Đang xem Chân Võ Kiếm. Bấm để mở wiki toàn mod', 'You’re on the Chân Võ Kiếm wiki. Click for the whole-mod wiki', '当前是真武剑维基，点击查看整个模组');
  $('#cicada').setAttribute('aria-label', $('#cicada-lbl').textContent);
  $('#q').placeholder = shellGame
    ? L('Tìm trong toàn mod…', 'Search the whole mod…', '搜索整个模组…')
    : L('Tìm cổ, chiêu, trận, cổ tài, lệnh…', 'Search Gu, moves, formations, materials, commands…', '搜索蛊、杀招、剑阵、蛊材、指令…');
  $('#q').setAttribute('aria-label', $('#q').placeholder);
  $('#q').setAttribute('aria-label', $('#q').placeholder);
  $('#skip').textContent = L('Tới nội dung', 'Skip to content', '跳到正文');
  $('#menu').setAttribute('aria-label', L('Mở mục lục', 'Open menu', '打开目录'));
  for (const b of document.querySelectorAll('#langs button')) b.setAttribute('aria-pressed', String(b.dataset.lang === LANGS[LI]));
  Skin.labels(n => {
    const b = $('#theme');
    b.setAttribute('aria-valuetext', T(n));
    b.setAttribute('aria-label', L('Giao diện', 'Theme', '主题'));
    b.title = T(n) + ' · ' + L('Kéo con nhện: phía trắng là giao diện sáng, phía đen là tối, ở giữa là theo máy', 'Drag the spider: white for light, black for dark, middle to follow your system', '拖动蜘蛛：拖到白端为浅色，黑端为深色，中间跟随系统');
  });
}

let index = null;
function buildIndex() {
  index = [];
  const add = (names, href, kind, icon, extra) => index.push({ names, key: fold(names.join(' ') + ' ' + (extra || '')), href, kind, icon });
  const tri = f => [0, 1, 2].map(f);
  for (const [fam, ids] of Object.entries(families)) add(tri(i => famName(W.items[ids[0]].n[i] || '')), '#/gu/' + fam, ['Cổ', 'Gu', '蛊'], ids[0], fam);
  for (const [id, g] of Object.entries(moveGroups)) add(tri(i => moveName(g[0].n[i] || '')), '#/moves/' + id, ['Sát chiêu', 'Move', '杀招'], null, id), index[index.length - 1].move = g[0];
  for (const f of W.forms) add(f.title, '#/formations/' + f.id, ['Kiếm trận', 'Formation', '剑阵'], null, f.han);
  add(['Vô Danh', 'Nameless', '无名'], '#/formations/vo_danh', ['Kiếm trận', 'Formation', '剑阵']);
  for (const [id, it] of Object.entries(W.items)) if (['mat', 'other', 'book', 'egg'].includes(it.cat)) add(it.n, itemHref(id), ['Vật phẩm', 'Item', '物品'], id, id);
  for (const id of Object.keys(usedIn)) if (!W.items[id] && W.ext[id]) add(W.ext[id], itemHref(id), ['Nguyên liệu', 'Ingredient', '材料'], id, id);
  for (const g of PAGES.commandList) for (const c of g.cmds) add([c[0], c[0], c[0]], '#/commands', ['Lệnh', 'Command', '指令'], null, c[1].join(' '));
  for (const [model] of [...MOON_BEASTS, ...STAR_BEASTS]) { const b = W.beasts.find(x => x.id === model || x.id.replace(/_\d$/, '') === model); add(tri(i => famName(b.n[i])), '#/bestiary', ['Quái', 'Beast', '异兽'], null, model); }
  for (const [id, name] of HOANG) add(name, '#/bestiary', ['Thú hoàng', 'Beast emperor', '兽皇'], null, id);
  for (const d of DESOLATE) add(d[2], '#/bestiary', ['Hoang thú', 'Desolate beast', '荒兽'], null, d[0]);
  for (const [id, names] of Object.entries(LANDS)) add(names, '#/biomes/' + id, ['Biome', 'Biome', '地域']);
  for (const n of NAV.slice(1)) add(n[1], '#/' + n[0], ['Trang', 'Page', '页面']);
}

function search() {
  const q = fold($('#q').value.trim()), box = $('#hits');
  if (!q) { box.hidden = true; return; }
  if (inGame()) {
    const hits = Game.search(q);
    box.innerHTML = !hits ? `<p>${L('Đang tải dữ liệu…', 'Loading…', '加载中…')}</p>` : hits.length ? hits.join('') : `<p>${L('Không có kết quả.', 'No results.', '没有结果。')}</p>`;
    box.hidden = false;
    return;
  }
  if (!index) buildIndex();
  const score = e => e.names.some(n => fold(n || '') === q) ? 0 : e.names.some(n => fold(n || '').startsWith(q)) ? 1 : 2;
  const found = index.filter(e => e.key.includes(q)).map(e => [score(e), e]).sort((a, b) => a[0] - b[0]).slice(0, 30);
  box.innerHTML = found.length
    ? found.map(([, e]) => `<a href="${e.href}">${e.move ? scrollIcon(e.move, 'mini') : e.icon ? ic(e.icon, 'mini') : ''}<span>${esc(plain(e.names[LI] || e.names[0]))}</span><small>${T(e.kind)}</small></a>`).join('')
    : `<p>${L('Không có kết quả.', 'No results.', '没有结果。')}</p>`;
  box.hidden = false;
}

const closeMenu = () => { $('#side').classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false'); };
const closeHits = () => { $('#hits').hidden = true; };

$('#q').addEventListener('input', search);
$('#q').addEventListener('focus', search);
$('#q').addEventListener('keydown', e => {
  const links = [...document.querySelectorAll('#hits a')];
  let at = links.findIndex(a => a.classList.contains('on'));
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (!links.length) return;
    if (at >= 0) links[at].classList.remove('on');
    at = (at + (e.key === 'ArrowDown' ? 1 : at < 0 ? 0 : -1) + links.length) % links.length;
    links[at].classList.add('on');
    links[at].scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter') {
    const a = links[Math.max(0, at)];
    if (a) { location.hash = a.getAttribute('href'); closeHits(); e.target.blur(); }
  } else if (e.key === 'Escape') closeHits();
});
document.addEventListener('click', e => {
  if (!e.target.closest('.search') || e.target.closest('#hits a')) closeHits();
  if (e.target.closest('#side a') || (!e.target.closest('#side') && !e.target.closest('#menu'))) closeMenu();
  if (e.target.closest('[data-more]')) Game.more();
  const copy = e.target.closest('[data-copy]');
  if (copy) {
    const done = () => { copy.textContent = L('Đã chép', 'Copied', '已复制'); setTimeout(() => { copy.textContent = L('Chép', 'Copy', '复制'); }, 1200); };
    const fallback = () => {
      const t = document.createElement('textarea');
      t.value = copy.dataset.copy;
      document.body.appendChild(t);
      t.select();
      if (document.execCommand('copy')) done();
      t.remove();
    };
    if (navigator.clipboard) navigator.clipboard.writeText(copy.dataset.copy).then(done, fallback); else fallback();
  }
});
$('#menu').addEventListener('click', () => {
  const open = $('#side').classList.toggle('open');
  $('#menu').setAttribute('aria-expanded', String(open));
});
$('#skip').addEventListener('click', e => { e.preventDefault(); $('#main').focus(); });
$('#cicada').addEventListener('click', () => {
  const b = $('#cicada');
  b.classList.add('turn');
  setTimeout(() => b.classList.remove('turn'), 900);
  Skin.reveal(b, () => {
    history.pushState(null, '', inGame() ? lastHash.cvk : lastHash.game);
    $('#q').value = '';
    closeHits();
    lastPath = '';
    render();
  });
});
$('#langs').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  LI = LANGS.indexOf(b.dataset.lang);
  try { localStorage.setItem('cvk-lang', b.dataset.lang); } catch (err) {}
  const y = window.scrollY;
  shell();
  lastPath = '';
  render();
  window.scrollTo(0, y);
});
$('#main').addEventListener('input', e => {
  const key = e.target.dataset.f, page = route()[0];
  if (e.target.dataset.g) return Game.input(e.target);
  if (e.target.id === 'cmd-q') {
    const q = fold(e.target.value);
    for (const tr of document.querySelectorAll('.cmdtable tbody tr')) tr.hidden = !fold(tr.textContent).includes(q);
    return;
  }
  if (e.target.id && e.target.id.startsWith('c-')) return calc();
  if (e.target.id && e.target.id.startsWith('b-')) return beastInput(e.target);
  if (e.target.id && e.target.id.startsWith('fb-')) return formInput(e.target);
  if (!key || !state[page === 'materials' ? 'mat' : page]) return;
  const f = state[page === 'materials' ? 'mat' : page];
  f[key] = e.target.value;
  if (key === 'q') {
    const c = page === 'gu' ? guCards() : materialCards();
    $('#list').innerHTML = c.html;
    $('#count').textContent = page === 'gu' ? c.count + ' ' + L('loại cổ', 'Gu', '种蛊') : c.count;
  } else {
    render();
    const again = document.querySelector(`[data-f="${key}"]`);
    if (again) again.focus();
  }
});
window.addEventListener('hashchange', () => { closeMenu(); closeHits(); render(); });

/* come back to the side that was open last time */
try { if (!location.hash && localStorage.getItem('cvk-wiki') === 'game') history.replaceState(null, '', '#/game'); } catch (e) {}
shell();
render();
