/* The whole-mod wiki (guzhenren_cotien). Data is loaded only when this side is opened; script tags, so file:// works. */
const Game = (() => {
  const CATS = [
    ['gu', ['Cổ trùng', 'Gu worms', '蛊虫'], ['Phàm cổ và tiên cổ, lọc theo lưu phái và số chuyển', 'Mortal and immortal Gu, by path and rank', '凡蛊与仙蛊，按流派和转数筛选']],
    ['move', ['Sát chiêu', 'Killer moves', '杀招'], ['Cổ quyển sát chiêu và cách đặt cổ', 'Move scrolls and where each Gu goes', '杀招蛊卷与摆放']],
    ['recipe', ['Cổ phương', 'Gu recipes', '蛊方'], ['Công thức luyện cổ', 'Refining recipes', '炼蛊配方']],
    ['item', ['Cổ tài & vật phẩm', 'Materials & items', '蛊材与物品'], ['Nguyên liệu, trang bị, đạo cụ', 'Materials, gear and tools', '材料、装备与道具']],
    ['creature', ['Sinh vật & NPC', 'Creatures & NPCs', '生物与人物'], ['Dã thú, hoang thú, cổ sư', 'Beasts, desolate beasts, Gu masters', '野兽、荒兽、蛊师']],
    ['effect', ['Hiệu ứng', 'Effects', '效果'], ['Hiệu ứng có lợi và bất lợi', 'Buffs and debuffs', '增益与减益']]
  ];
  const PAGE = 90;
  const filter = { q: '', path: '', rank: '', shown: PAGE };
  let at = '', waiting = '', failed = false, byId = null, folded = {};

  const ready = () => !!(window.GAME && window.GAME_T && window.GAME_T[LANGS[LI]]);
  function script(src) {
    return new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = src + '?v=9'; s.onload = ok; s.onerror = () => { s.remove(); no(); };
      document.head.appendChild(s);
    });
  }
  function load(done) {
    const lang = LANGS[LI];
    if (waiting === lang) return;
    waiting = lang;
    failed = false;
    const jobs = [];
    if (!window.GAME) jobs.push(script('data/game.js'));
    if (!window.GAME_MOBS) jobs.push(script('data/game_mobs.js'));
    if (!window.GAME_STATS) jobs.push(script('data/game_stats.js'));
    if (!(window.GAME_T && window.GAME_T[lang])) jobs.push(script(`data/game_${lang}.js`));
    Promise.all(jobs).then(() => { waiting = ''; done(); }, () => { waiting = ''; failed = true; done(); });
  }

  const rows = () => window.GAME.rows;
  const text = i => window.GAME_T[LANGS[LI]][i];
  const name = i => plain(text(i)[0]);
  const path = k => k && window.GAME.paths[k] ? T(window.GAME.paths[k]) : '';
  const catName = c => T(CATS.find(x => x[0] === c)[1]);
  const href = i => '#/game/i/' + encodeURIComponent(rows()[i][0]);
  const counts = () => rows().reduce((n, r) => (n[r[1]] = (n[r[1]] || 0) + 1, n), {});
  const key = i => (folded[LI] || (folded[LI] = []))[i] ||= fold(name(i) + ' ' + rows()[i][0]);

  function icon(i, size) {
    const r = rows()[i];
    if (r[1] === 'creature' && window.GAME_MOBS && window.GAME_MOBS.has(r[0])) return `<img class="ico mob ${size || ''}" src="img/creature/${r[0].replace(':', '__')}.png" alt="" loading="lazy" decoding="async">`;
    if (r[4] < 0) return `<span class="ico glyph ${size || ''}" aria-hidden="true">${esc(name(i).charAt(0))}</span>`;
    const [cols, height] = window.GAME.sheet;
    const x = r[4] % cols / (cols - 1) * 100, y = Math.floor(r[4] / cols) / (height - 1) * 100;
    return `<span class="ico sprite ${size || ''}" aria-hidden="true"><i style="background-size:${cols * 100}% ${height * 100}%;background-position:${x}% ${y}%"></i></span>`;
  }
  const card = i => {
    const r = rows()[i];
    const meta = [rankName(r[2]), path(r[3])].filter(Boolean).join(' · ') || catName(r[1]);
    return `<a class="card" href="${href(i)}">${icon(i)}<div><b>${fmt([text(i)[0]])}</b><span class="meta">${esc(meta)}</span></div></a>`;
  };

  const loading = () => failed
    ? `<div class="box warn"><p>${L('Không tải được dữ liệu. Thử tải lại trang.', 'Could not load the data. Please reload.', '数据加载失败，请刷新页面。')}</p></div>`
    : `<div class="loading"><span class="spin" aria-hidden="true"></span>${L('Đang tải dữ liệu toàn mod…', 'Loading the whole-mod data…', '正在加载整个模组的数据…')}</div>`;

  function home() {
    const n = counts();
    return `<div class="hero"><h1>${L('Cổ Chân Nhân · Bách khoa toàn mod', 'Guzhenren · The whole mod', '蛊真人 · 模组全书')}</h1>
      <p class="lead">${L(`Mọi cổ trùng, sát chiêu, cổ phương, vật phẩm, sinh vật và hiệu ứng của <b>guzhenren_cotien ${window.GAME.version}</b>. Tên và mô tả lấy thẳng từ file của mod.`,
        `Every Gu, killer move, recipe, item, creature and effect of <b>guzhenren_cotien ${window.GAME.version}</b>. Names and descriptions come straight from the mod files.`,
        `<b>guzhenren_cotien ${window.GAME.version}</b> 的全部蛊虫、杀招、蛊方、物品、生物与效果。名称与说明直接取自模组文件。`)}</p></div>
      <h2>${L('Tra cứu', 'Browse', '查询')}</h2><div class="grid">${CATS.map(c => `<a class="card" href="#/game/${c[0]}"><div><b>${T(c[1])}</b><span class="meta">${T(c[2])}</span><span class="meta num">${n[c[0]] || 0}</span></div></a>`).join('')}</div>
      <p class="lead">${L('Nội dung riêng của mod Chân Võ Kiếm (kiếm trận, máy tính quái thú…) nằm ở mặt bên kia của wiki: bấm vào Xuân Thu Thiền ở góc.',
        'Content for the Chân Võ Kiếm addon (sword formations, the beast calculator…) is on the wiki’s other side: click the cicada in the corner.',
        '真武剑附属模组的内容（剑阵、兽类计算器等）在维基的另一面，点角落里的春秋蝉就能过去。')}</p>`;
  }

  function matches(cat) {
    const q = fold(filter.q.trim()), out = [];
    rows().forEach((r, i) => {
      if (r[1] !== cat) return;
      if (filter.path && r[3] !== filter.path) return;
      if (filter.rank && String(r[2]) !== filter.rank) return;
      if (q && !key(i).includes(q) && !text(i)[1].some(l => fold(l).includes(q))) return;
      out.push(i);
    });
    return out.sort((a, b) => rows()[a][2] - rows()[b][2] || name(a).localeCompare(name(b), LANGS[LI]));
  }

  function results(cat) {
    const found = matches(cat);
    const more = found.length > filter.shown
      ? `<button type="button" class="more" data-more>${L('Xem thêm', 'Show more', '显示更多')} (${found.length - filter.shown})</button>` : '';
    return { n: found.length, html: found.length ? `<div class="grid">${found.slice(0, filter.shown).map(card).join('')}</div>${more}`
      : `<p class="lead">${L('Không có kết quả.', 'No results.', '没有结果。')}</p>` };
  }

  function list(cat) {
    if (at !== cat) { at = cat; Object.assign(filter, { q: '', path: '', rank: '', shown: PAGE }); }
    const mine = rows().filter(r => r[1] === cat);
    const paths = Object.keys(window.GAME.paths).filter(p => mine.some(r => r[3] === p));
    const ranks = [...new Set(mine.map(r => r[2]))].filter(Boolean).sort();
    const res = results(cat);
    const opt = (v, t, cur) => `<option value="${v}"${v === cur ? ' selected' : ''}>${t}</option>`;
    return `<h1>${catName(cat)}</h1><div class="filters">
      <label>${L('Tìm', 'Find', '查找')} <input type="search" data-g="q" value="${esc(filter.q)}" placeholder="${L('tên hoặc mô tả', 'name or description', '名称或说明')}"></label>
      ${paths.length ? `<label>${L('Lưu phái', 'Path', '流派')} <select data-g="path">${opt('', all()[1], filter.path)}${paths.map(p => opt(p, path(p), filter.path)).join('')}</select></label>` : ''}
      ${ranks.length ? `<label>${L('Chuyển', 'Rank', '转数')} <select data-g="rank">${opt('', all()[1], filter.rank)}${ranks.map(r => opt(String(r), rankName(r), filter.rank)).join('')}</select></label>` : ''}
      <span class="count" id="g-count">${res.n}</span></div><div id="g-list">${res.html}</div>`;
  }


  /* stats read from the running game: health, armor, attack and size of a creature */
  function stats(r) {
    const t = r[1] === 'creature' && window.GAME_STATS && window.GAME_STATS[r[0]];
    if (!t) return '';
    const n = v => v >= 1e8 ? (v / 1e6).toFixed(0) + 'M' : v >= 1e6 ? (v / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : v >= 1e4 ? (v / 1e3).toFixed(1).replace(/\.0$/, '') + 'k' : String(Math.round(v * 10) / 10);
    const row = (k, v) => `<tr><td>${k}</td><td><b>${v}</b></td></tr>`;
    return `<div class="box tip"><p>${t[5] ? L('Sinh vật thù địch, thấy người chơi là tấn công.', 'Hostile: attacks players on sight.', '敌对生物，看到玩家就会攻击。') : L('Sinh vật trung lập hoặc NPC, không chủ động tấn công người chơi.', 'Neutral creature or NPC: won’t attack players first.', '中立生物或 NPC，不会主动攻击玩家。')}</p>
      <table class="stats">${row(L('Máu tối đa', 'Max health', '最大生命'), n(t[0]))}${row(L('Giáp', 'Armor', '护甲'), t[1])}${row(L('Sát thương', 'Attack damage', '攻击伤害'), t[2] < 0 ? L('không có đòn cận chiến', 'no melee attack', '无近战攻击') : n(t[2]))}${row(L('Kích thước', 'Size', '体型'), `${t[3]} × ${t[4]} ${L('khối', 'blocks', '格')}`)}</table></div>`;
  }

  function item(id) {
    if (!byId) byId = new Map(rows().map((r, i) => [r[0], i]));
    const i = byId.get(id);
    if (i === undefined) return pageMissing();
    const r = rows()[i], [title, lines] = text(i), own = name(i);
    /* other entries whose tooltip mentions this one: recipes and scrolls that use it */
    const used = own.length > 3 && r[1] !== 'effect'
      ? rows().map((_, k) => k).filter(k => k !== i && text(k)[1].some(l => l.includes(own))).slice(0, 60) : [];
    return `<p class="crumbs"><a href="#/game">${L('Toàn mod', 'Whole mod', '整个模组')}</a> › <a href="#/game/${r[1]}">${catName(r[1])}</a></p>
      <div class="head">${icon(i, 'big')}<div><h1>${fmt([title])}</h1><div class="tags">${rankTag(r[2])}${path(r[3]) ? `<span class="tag path">${path(r[3])}</span>` : ''}<span class="tag">${catName(r[1])}</span></div><code>${esc(r[0])}</code></div></div>
      ${stats(r)}
      ${lines.length ? `<div class="box tip">${lines.map(l => `<p>${fmt([l]) || '&nbsp;'}</p>`).join('')}</div>` : `<p class="lead">${L('Mod không kèm mô tả.', 'The mod has no description for this.', '模组里没有说明。')}</p>`}
      ${used.length ? `<h2>${L('Được nhắc tới trong', 'Mentioned in', '相关条目')}</h2><div class="grid">${used.map(card).join('')}</div>` : ''}`;
  }

  function page(arg, id, done) {
    if (!ready()) {
      load(done);
      return `<h1>${L('Toàn mod', 'Whole mod', '整个模组')}</h1>${loading()}`;
    }
    if (!arg) return home();
    if (arg === 'i') return item(id);
    return CATS.some(c => c[0] === arg) ? list(arg) : pageMissing();
  }

  const nav = () => {
    const n = window.GAME ? counts() : {};
    return [['game', ['Trang chủ', 'Home', '首页'], null, 'home']].concat(CATS.map(c => ['game/' + c[0], c[1], n[c[0]], c[0]]));
  };

  function input(el) {
    const k = el.dataset.g;
    filter[k] = el.value;
    filter.shown = PAGE;
    update();
  }
  function update() {
    const res = results(at);
    $('#g-list').innerHTML = res.html;
    $('#g-count').textContent = res.n;
  }
  function more() { filter.shown += PAGE * 2; update(); }

  function search(q) {
    if (!ready()) return null;
    const found = [];
    for (let i = 0; i < rows().length; i++) {
      const k = key(i);
      if (k.includes(q)) found.push([fold(name(i)) === q ? 0 : k.startsWith(q) ? 1 : 2, i]);
    }
    return found.sort((a, b) => a[0] - b[0] || rows()[b[1]][2] - rows()[a[1]][2]).slice(0, 30)
      .map(([, i]) => `<a href="${href(i)}">${icon(i, 'mini')}<span>${esc(name(i))}</span><small>${catName(rows()[i][1])}</small></a>`);
  }

  return { page, nav, input, more, search, ready, load };
})();
