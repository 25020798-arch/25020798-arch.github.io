/* Beast calculator. The formulas mirror the mod: MobLevelStats, ThanhThi, DoKho, TinhAnh, DropCut, GuDrops, TruongThanhZone,
   CongHuan. Change them here when those classes change. */
const BEAST_MAX_LV = 13;
const lvFactor = lv => lv <= 0 ? 1 : 1 + 0.10 * lv + 0.30 * Math.floor(lv / 3);
const lvTier = lv => lv <= 0 ? 1 : 1 + 0.30 * Math.floor(lv / 3);
const dropByLevel = lv => Math.min(1, 0.08 + Math.max(0, lv - 1) * 0.92 / 12);

/* the difficulty board: [id, name, [[level name, points]...], default level] */
const BOARD = [
  ['dmg', ['Sát thương của kẻ địch', 'Enemy damage', '敌人伤害'], [['Thường|Normal|普通', 0], ['+40%', 2], ['+80%', 4]], 0],
  ['hp', ['Máu của kẻ địch', 'Enemy health', '敌人生命'], [['Thường|Normal|普通', 0], ['+50%', 2], ['+100%', 4]], 0],
  ['lvl', ['Cấp quái', 'Mob level', '怪物等级'], [['Thường|Normal|普通', 0], ['+2', 2], ['+4', 4]], 0],
  ['elite', ['Tinh anh', 'Elites', '精英'], [['Chỉ trọng địa|Strongholds only|仅重地', 0], ['Ngoài 30%|30% outside|野外30%', 2], ['Mọi nơi|Everywhere|遍地', 4]], 0],
  ['spawn', ['Thú mạnh ngoài trọng địa', 'Strong beasts outside strongholds', '重地外强兽'], [['Thưa bớt|Thinned|大幅稀疏', 0], ['Thưa ít|Slightly thinned|略稀疏', 2], ['Không thưa|Not thinned|不稀疏', 4]], 0],
  ['hunt', ['Quân truy sát', 'Hunter squads', '追杀队伍'], [['Thường|Normal|普通', 0], ['+1', 2], ['+2', 4]], 0],
  ['truy', ['Truy sát theo đạo đức', 'Morality hunts', '道德追杀'], [['Bật|On|开', 0], ['Tắt|Off|关', -2]], 0],
  ['drop', ['Rơi đồ', 'Drops', '掉落'], [['100%', 0], ['75%', 1], ['50%', 2], ['25%', 4]], 0],
  ['curve', ['Lưu phái càng cao càng khó tăng', 'Diminishing path gains', '流派收益递减'], [['Tắt|Off|关', -2], ['Bật|On|开', 0]], 1],
  ['wall', ['Tường Trường Thành', 'Great Wall blocks', '城墙'], [['Phá được|Breakable|可破坏', -1], ['Không phá được|Unbreakable|不可破坏', 0]], 1]
];
const PLACES = {
  town: [['Gần thành (≤ 1.000 khối)', 'Near a town (≤ 1,000 blocks)', '城镇附近（≤1000格）'], 1, 3],
  wild: [['Hoang dã', 'The wild', '荒野'], 4, 7],
  strong: [['Trọng địa (biome Cổ Chân Nhân, sao, trăng)', 'Stronghold (Gu Zhen Ren, star, moon biomes)', '重地（蛊真人、星、月地域）'], 8, 13],
  wall: [['Kiếm Khí Trường Thành', 'Sword Qi Great Wall', '剑气长城'], 10, 13],
  dungeon: [['Di tích truyền thừa', 'Inheritance dungeon', '传承秘境'], 13, 13]
};
const beast = { pick: '', hp: 1000, dmg: 20, armor: 10, tough: 0, rank: 5, share: 0, place: 'strong', base: 10, kind: '1', elite: false, plate: false, fury: false,
  dealt: 0, items: 10, server: false, board: BOARD.map(b => b[3]) };
const three = s => { const p = s.split('|'); return p.length === 3 ? T(p) : s; };
const num = v => v.toLocaleString(['vi-VN', 'en-US', 'zh-CN'][LI], { maximumFractionDigits: 1 });
const percent = v => num(Math.round(v * 1000) / 10) + '%';
const lvOf = id => beast.board[BOARD.findIndex(b => b[0] === id)];

/* the level a beast really ends up with: rolled by place, rank 6+ on the Wall always 13, then raised by the board */
function beastLevel(base) {
  const rolled = beast.place === 'wall' && beast.rank >= 6 ? BEAST_MAX_LV : base;
  return Math.min(BEAST_MAX_LV, rolled + [0, 2, 4][lvOf('lvl')]);
}

function beastStats(lv) {
  const hpBonus = [0, 0.5, 1][lvOf('hp')], dmgBonus = [0, 0.4, 0.8][lvOf('dmg')];
  const wall = beast.place === 'wall';
  const body = lv > 0 ? lvFactor(lv) : 1;
  const hit = (lv > 0 ? lvFactor(lv) : 1) * (1 + dmgBonus) * (beast.elite && beast.fury ? 1.3 : 1);
  const own = !!beast.pick;
  const dealt = [0, 1 / 3, 2 / 3, 1][3 - beast.dealt];
  return {
    hp: beast.hp * (lv > 0 ? body + hpBonus : 1) * (wall ? +beast.kind : 1),
    armor: (beast.armor + (beast.elite && beast.plate ? 10 : 0)) * body * (wall ? 2 : 1),
    tough: beast.tough * lvTier(lv),
    dmg: beast.dmg * hit,
    share: beast.share * hit,
    keep: own ? 1 : [1, 0.75, 0.5, 0.25][lvOf('drop')] * dropByLevel(lv) * dealt
  };
}

PAGES.beasts = function () {
  const b = beast;
  const opt = (v, label, cur) => `<option value="${v}"${String(v) === String(cur) ? ' selected' : ''}>${label}</option>`;
  const field = (id, label, value, step) => `<label>${label}<input id="b-${id}" type="number" min="0" step="${step || 1}" value="${value}"></label>`;
  const pick = (id, label, options) => `<label>${label}<select id="b-${id}">${options}</select></label>`;
  const check = (id, label) => `<label class="check"><input id="b-${id}" type="checkbox"${b[id] ? ' checked' : ''}> ${label}</label>`;
  const group = (g, title) => `<optgroup label="${title}">${W.beasts.filter(x => x.group === g).map(x => opt(x.id, esc(famName(x.n[LI])) + ' · ' + rankName(x.rank), b.pick)).join('')}</optgroup>`;
  const [, lo, hi] = PLACES[b.place];
  return `<h1>${L('Máy tính quái thú', 'Beast calculator', '兽类计算器')}</h1>
<p class="lead">${L('Tính máu, giáp, sát thương và tỉ lệ rơi đồ của một con thú theo cấp và bảng độ khó của thế giới (<code>/dokho</code>).', 'Work out a beast’s health, armour, damage and drop odds from its level and the world’s difficulty board (<code>/dokho</code>).', '根据等级和世界难度面板（<code>/dokho</code>），算出野兽的生命、护甲、伤害和掉落率。')}</p>
<div class="cols">
<div class="box form"><h3>${L('1. Con thú', '1. The beast', '一、野兽')}</h3>
  ${pick('pick', L('Loại', 'Kind', '种类'), opt('', L('Tự nhập số (thú của Cổ Chân Nhân, mod khác)', 'Enter manually (Gu Zhen Ren and other mods)', '手动输入（蛊真人及其他模组）'), b.pick) + group('moon', L('Nguyệt thú', 'Moon beasts', '月兽')) + group('star', L('Tinh thú', 'Star beasts', '星兽')))}
  <div class="pair">${field('hp', L('Máu gốc', 'Base health', '基础生命'), b.hp)}${field('dmg', L('Sát thương gốc', 'Base damage', '基础伤害'), b.dmg)}
  ${field('armor', L('Giáp gốc', 'Base armour', '基础护甲'), b.armor)}${field('tough', L('Độ cứng giáp gốc', 'Base toughness', '基础护甲韧性'), b.tough)}</div>
  ${pick('rank', L('Chuyển của thú', 'Beast rank', '兽转数'), [1, 2, 3, 4, 5, 6, 7, 8, 9].map(r => opt(r, rankName(r), b.rank)).join(''))}
</div>
<div class="box form"><h3>${L('2. Nơi sinh và trạng thái', '2. Where and how it spawned', '二、刷新地点与状态')}</h3>
  ${pick('place', L('Nơi sinh', 'Place', '地点'), Object.entries(PLACES).map(([k, v]) => opt(k, T(v[0]), b.place)).join(''))}
  ${pick('base', L('Cấp lúc sinh (chưa cộng độ khó)', 'Spawn level (before difficulty)', '出生等级（未加难度）'), Array.from({ length: hi - lo + 1 }, (_, i) => opt(lo + i, lo + i, b.base)).join(''))}
  ${b.place === 'wall' ? pick('kind', L('Hạng (khi ở trên tường)', 'Class (on the Wall)', '城墙上的类别'), opt(1, L('Thường', 'Ordinary', '普通') + ' ×1', b.kind) + opt(2, L('Thú Hoàng', 'Beast Emperor', '兽皇') + ' ×2', b.kind) + opt(5, L('Hoang thú', 'Desolate beast', '荒兽') + ' ×5', b.kind)) : ''}
  ${check('elite', L('Là Tinh Anh', 'Is an elite', '是精英'))}
  ${b.elite ? `<div class="pair">${check('plate', L('Giáp Dày (+10 giáp gốc)', 'Armoured (+10 base armour)', '厚甲（基础护甲+10）'))}${check('fury', L('Cuồng Nộ (+30% sát thương)', 'Fury (+30% damage)', '狂怒（伤害+30%）'))}</div>` : ''}
  ${pick('dealt', L('Phần sát thương do người chơi gây', 'Share of the damage dealt by players', '玩家打出的伤害占比'), [['0', '< 30%'], ['1', '30–50%'], ['2', '50–70%'], ['3', '≥ 70%']].map((o, i) => opt(3 - i, o[1], b.dealt)).join(''))}
  ${field('items', L('Số món nó vốn sẽ rơi', 'Items it would normally drop', '原本会掉落的件数'), b.items)}
</div></div>
<div class="box form"><h3>${L('3. Bảng điểm độ khó', '3. Difficulty board', '三、难度面板')}</h3>
  <div class="pair">${BOARD.map((o, i) => `<label>${T(o[1])}<select id="b-board-${i}">${o[2].map((lv, k) => opt(k, three(lv[0]) + ' (' + (lv[1] > 0 ? '+' : '') + lv[1] + ')', b.board[i])).join('')}</select></label>`).join('')}</div>
  ${check('server', L('Chơi trên máy chủ (điểm độ khó có thưởng)', 'On a server (difficulty points give a reward)', '在服务器上玩（难度点数有奖励）'))}
</div>
<div id="beast-out"></div>`;
};

function beastCalc() {
  const b = beast, lv = beastLevel(b.base), s = beastStats(lv);
  const points = Math.max(0, BOARD.reduce((n, o, i) => n + o[2][b.board[i]][1], 0));
  const stat = (label, value, note) => `<div class="stat"><span>${label}</span><b>${value}</b>${note ? `<small>${note}</small>` : ''}</div>`;
  const times = v => '×' + num(Math.round(v * 100) / 100);
  const strong = b.place === 'strong' || b.place === 'wall';
  const eliteChance = b.place === 'dungeon' ? null : strong ? 0.1 : [0, 0.03, 0.1][lvOf('elite')];
  const drop = Math.min(5, b.rank), torn = drop >= 3 ? [1.5, 2, 3][drop - 3] : 0, worm = drop >= 3 ? [0.2, 0.15, 0.1][drop - 3] : 0;
  const merit = Math.round((b.rank >= 6 ? 100 : b.rank === 5 ? 5 : b.rank === 4 ? 1 : 0) * (1 + (b.server ? points * 0.05 : 0)));
  const range = PLACES[b.place];
  const levels = Array.from({ length: BEAST_MAX_LV }, (_, i) => i + 1);
  $('#beast-out').innerHTML = `<h2>${L('Kết quả', 'Result', '结果')}</h2>
${b.place === 'wall' && (b.rank < 5 || b.rank > 6) ? `<div class="box warn"><p><b>${L('Lưu ý:', 'Note:', '注意：')}</b> ${L('trên Trường Thành chỉ thú 5–6 chuyển được sinh tự nhiên, chuyển khác sẽ bị game xóa.', 'only rank 5–6 beasts spawn naturally on the Wall; the game removes any other rank.', '城墙上自然刷新的只有五、六转野兽，其他转数会被游戏清除。')}</p></div>` : ''}
<div class="stats">
  ${stat(L('Cấp quái', 'Mob level', '怪物等级'), lv, L(`điểm độ khó: ${points}`, `difficulty points: ${points}`, `难度点数：${points}`))}
  ${stat(L('Máu tối đa', 'Max health', '最大生命'), num(s.hp), times(s.hp / (b.hp || 1)))}
  ${stat(L('Giáp', 'Armour', '护甲'), num(s.armor), L('độ cứng', 'toughness', '韧性') + ' ' + num(s.tough))}
  ${stat(L('Sát thương mỗi đòn', 'Damage per hit', '每击伤害'), num(s.dmg), times(s.dmg / (b.dmg || 1)) + (s.share ? ' · + ' + percent(s.share) + L(' máu tối đa của bạn', ' of your max health', ' 你的最大生命') : ''))}
  ${stat(L('Tỉ lệ giữ lại mỗi món rơi', 'Chance to keep each drop', '每件掉落的保留率'), percent(s.keep), b.pick ? L('thú của addon không bị cắt đồ', 'addon beasts keep all their drops', '本附属的野兽掉落不打折') : L(`trung bình ${num(b.items * s.keep)} / ${num(b.items)} món`, `about ${num(b.items * s.keep)} of ${num(b.items)}`, `平均 ${num(b.items * s.keep)} / ${num(b.items)} 件`))}
  ${stat(L('Tàn cổ phương của addon', 'Addon recipe fragment', '附属残方'), num(torn) + '%', L(`cổ trùng cùng chuyển: ${num(worm)}%`, `the Gu itself: ${num(worm)}%`, `同转蛊虫：${num(worm)}%`))}
  ${eliteChance === null ? '' : stat(L('Tỉ lệ sinh ra Tinh Anh', 'Chance of spawning as elite', '刷成精英的概率'), percent(eliteChance))}
  ${b.place === 'wall' ? stat(L('Công huân khi hạ', 'Merit for the kill', '击杀功勋'), merit, L('cần gây hơn 70% sát thương', 'you must deal over 70% of the damage', '需打出 70% 以上伤害')) : ''}
</div>
<h3>${L('Theo từng cấp (đã gồm độ khó)', 'Level by level (difficulty included)', '逐级一览（含难度）')}</h3>
<p>${L(`Ở nơi này, thú sinh ra từ cấp ${beastLevel(range[1])} đến ${beastLevel(range[2])} (đã tính độ khó).`, `Beasts here spawn at level ${beastLevel(range[1])} to ${beastLevel(range[2])}, difficulty included.`, `这里刷出的野兽为 ${beastLevel(range[1])} 至 ${beastLevel(range[2])} 级（已计难度）。`)}</p>
${table([L('Cấp', 'Level', '等级'), L('Hệ số cấp', 'Level factor', '等级系数'), L('Máu', 'Health', '生命'), L('Giáp', 'Armour', '护甲'), L('Sát thương', 'Damage', '伤害'), L('Giữ đồ', 'Drops kept', '掉落保留')],
    levels.map(n => { const r = beastStats(n), mark = v => n === lv ? `<b>${v}</b>` : v; return [mark(n), times(lvFactor(n)), mark(num(r.hp)), mark(num(r.armor)), mark(num(r.dmg)), mark(percent(r.keep))]; }))}
<div class="box"><p><b>${L('Công thức', 'Formulas', '公式')}</b></p><ul>
  <li>${L('Hệ số cấp = 1 + 0,1 × cấp + 0,3 × ⌊cấp/3⌋ (cấp 13 = ×3,5). Độ cứng giáp chỉ nhân 1 + 0,3 × ⌊cấp/3⌋.', 'Level factor = 1 + 0.1 × level + 0.3 × ⌊level/3⌋ (level 13 = ×3.5). Toughness only gets 1 + 0.3 × ⌊level/3⌋.', '等级系数 = 1 + 0.1×等级 + 0.3×⌊等级/3⌋（13级=×3.5）。护甲韧性仅乘 1 + 0.3×⌊等级/3⌋。')}</li>
  <li>${L('Máu = gốc × (hệ số cấp + phần máu của bảng độ khó). Giáp = gốc × hệ số cấp.', 'Health = base × (level factor + the board’s health bonus). Armour = base × level factor.', '生命 = 基础 ×（等级系数 + 难度生命加成）。护甲 = 基础 × 等级系数。')}</li>
  <li>${L('Sát thương = gốc × hệ số cấp × (1 + phần sát thương của bảng).', 'Damage = base × level factor × (1 + the board’s damage bonus).', '伤害 = 基础 × 等级系数 ×（1 + 难度伤害加成）。')}</li>
  <li>${L('Giữ đồ = mục Rơi đồ × (8% ở cấp 1, tăng đều tới 100% ở cấp 13) × phần sát thương người chơi (0, ⅓, ⅔, 1). Chỉ cắt đồ của thú Cổ Chân Nhân và mod khác.', 'Drops kept = board option × (8% at level 1 rising to 100% at 13) × player damage share (0, ⅓, ⅔, 1). Only Gu Zhen Ren and other mods’ beasts are cut.', '掉落保留 = 难度掉落项 ×（1级8%，线性升至13级100%）× 玩家伤害档（0、⅓、⅔、1）。仅削减蛊真人及其他模组兽类。')}</li>
  <li>${L('Chưa tính giáp của bạn, độ khó Minecraft và phần L2Hostility cộng thêm (nếu có cài). Nếu không có mod nào nâng trần, game có thể giới hạn giáp và máu.', 'This doesn’t include your armour, Minecraft’s own difficulty, or L2Hostility’s extra scaling if you have it. Unless a mod raises the limits, the game may cap armour and health.', '未计入你的护甲、Minecraft 难度，以及装了 L2Hostility 时的额外加成。如果没有模组提高上限，游戏可能会限制护甲和生命。')}</li>
</ul></div>`;
}

function beastInput(el) {
  const id = el.id.slice(2), b = beast;
  if (id.startsWith('board-')) b.board[+id.slice(6)] = +el.value;
  else if (el.type === 'checkbox') b[id] = el.checked;
  else if (id === 'pick') {
    b.pick = el.value;
    const x = W.beasts.find(x => x.id === el.value);
    if (x) Object.assign(b, { hp: x.hp, dmg: x.dmg, armor: x.armor, tough: x.tough, rank: x.rank, share: x.share, kind: '1' });
    else b.share = 0;
  } else if (id === 'place') {
    b.place = el.value;
    b.base = PLACES[b.place][1];
  } else if (id === 'kind') b.kind = el.value;
  else b[id] = Math.max(0, +el.value || 0);
  /* these change which fields exist or what they hold */
  if (['pick', 'place', 'elite'].includes(id)) {
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
    $('#b-' + id).focus();
  } else beastCalc();
}
