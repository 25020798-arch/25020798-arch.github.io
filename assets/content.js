/* Hand-written pages, every sentence as L(vi, en, zh). Facts come from the mod's source code; keep them in step with it.
   The helpers used here (L, H, table, ref, pct, W) live in app.js and are only called after it has loaded. */

window.PAGES = {};

/* ---------------------------------------------------------------- home */
PAGES.home = function () {
  const count = c => Object.values(W.items).filter(i => i.cat === c).length;
  const card = (href, title, text, n) => `<a class="card" href="${href}"><div><b>${title}</b><span class="meta">${text}</span>${n ? `<span class="meta">${n}</span>` : ''}</div></a>`;
  return `
<section class="hero">
  <h1>${L('Chân Võ Kiếm · Sổ tay Cổ sư', 'Chân Võ Kiếm · The Gu Master’s Handbook', '真武剑 · 蛊师手册')}</h1>
  <p class="lead">${L(
    'Wiki cho bản <b>chanvokiem global</b> (NeoForge 1.21.1), phần mở rộng của mod Cổ Chân Nhân (guzhenren_cotien). Số liệu và tên gọi được lấy thẳng từ mã nguồn của mod.',
    'Wiki for <b>chanvokiem global</b> (NeoForge 1.21.1), an addon for the Gu Zhen Ren mod (guzhenren_cotien). Numbers and names are taken straight from the mod’s source code.',
    '<b>chanvokiem global</b> 版（NeoForge 1.21.1）维基，本模组是蛊真人模组（guzhenren_cotien）的附属。数据与名称直接取自模组源码。')}</p>
</section>
<h2>${L('Tra cứu', 'Browse', '查阅')}</h2>
<div class="grid">
  ${card('#/gu', L('Cổ trùng', 'Gu worms', '蛊虫'), L('Kiếm, Tinh, Mộng, Tín, Nguyệt đạo', 'Sword, Star, Dream, Information and Moon paths', '剑、星、梦、信、月五道'), count('gu') + ' ' + L('cổ', 'Gu', '只蛊'))}
  ${card('#/moves', L('Sát chiêu', 'Killer moves', '杀招'), L('Cách đặt cổ lên bảng bát quái', 'How to set Gu on the eight-trigram board', '八卦盘上的摆蛊方法'), W.moves.length + ' ' + L('chiêu (gồm các bậc)', 'entries (ranks counted)', '条（含各转）'))}
  ${card('#/pham', L('Phàm đạo sát chiêu', 'Mortal move scrolls', '凡道杀招蛊卷'), L('80 cuộn tam đến ngũ chuyển, cổ đặt ô nào cũng được', '80 scrolls, rank 3 to 5, Gu in any slot', '80张三至五转卷，蛊可放任意格'), W.pham.length + ' ' + L('chiêu', 'moves', '招'))}
  ${card('#/formations', L('Kiếm trận', 'Sword formations', '剑阵'), L('Đồ hình, yêu cầu, cách lấy', 'Charts, requirements, how to obtain', '阵图、要求与获取'), W.forms.length + ' ' + L('trận + Vô Danh', 'formations + Nameless', '座阵 + 无名阵'))}
  ${card('#/bestiary', L('Quái trong mod', 'Bestiary', '异兽图鉴'), L('Nguyệt thú, tinh thú, kiếm tu, thú trong mộng', 'Moon beasts, star beasts, sword cultivators, dream creatures', '月兽、星兽、剑修、梦中异兽'))}
  ${card('#/biomes', L('Biome và cơ chế', 'Biomes and rules', '地域与机制'), L('Năm vùng đất mới và luật riêng của từng vùng', 'The five new lands and their rules', '五处新地域及其规则'))}
  ${card('#/beasts', L('Máy tính quái thú', 'Beast calculator', '兽类计算器'), L('Máu, giáp, sát thương, rơi đồ theo cấp và bảng độ khó', 'Health, armour, damage and drops by level and difficulty', '按等级与难度计算生命、护甲、伤害与掉落'))}
  ${card('#/refine', L('Luyện cổ', 'Gu refining', '炼蛊'), L('Cách luyện, tỉ lệ thành công, cổ phương', 'How to refine, success odds, recipes', '炼法、成功率与蛊方'))}
  ${card('#/layout', L('Cách sắp xếp', 'Arrangements', '摆放方法'), L('Ô luyện cổ, bảng sát chiêu, kiếm trận đồ, ngũ hành', 'Refining slots, move board, formation chart, five phases', '炼蛊格、杀招盘、阵图、五行'))}
  ${card('#/materials', L('Cổ tài', 'Materials', '蛊材'), L('Công dụng và nơi kiếm', 'What uses them and where to find them', '用途与来源'), count('mat') + ' ' + L('loại của mod', 'from this addon', '种（本附属）'))}
  ${card('#/commands', L('Câu lệnh', 'Commands', '指令'), L('Cho người chơi và quản trị', 'For players and operators', '玩家与管理员指令'))}
  ${card('#/world', L('Thế giới & hệ thống', 'World & systems', '世界与系统'), L('Công Huân, truy sát, Trường Thành, trăng, mộng', 'Merit, hunters, the Great Wall, moons, dreams', '功勋、追杀、长城、月相、梦境'))}
</div>
<h2>${L('Người mới bắt đầu', 'Getting started', '新手入门')}</h2>
<ol>
  <li>${L('Cổ bản mod này dùng chung hệ thống của Cổ Chân Nhân: tu vi, chân nguyên, niệm đầu, Luyện Cổ.', 'The addon uses Gu Zhen Ren’s own systems: cultivation rank, primeval essence, thoughts, Gu refining.', '本附属沿用蛊真人的体系：修为、真元、念头、炼蛊。')}</li>
  <li>${L('Kiếm cổ phương từ tàn phương rơi ở dã thú (chuyển 3–5) hoặc suy toán tại bảng luyện cổ.', 'Get recipes from fragments dropped by wild beasts (rank 3–5) or deduce them on the refining board.', '蛊方来自三至五转野兽掉落的残方，或在炼蛊界面推算。')} <a href="#/refine">${L('Xem cách luyện', 'See refining', '查看炼蛊')}</a></li>
  <li>${L('Nuôi cổ: <b>Shift + chuột phải</b> với thức ăn ở tay phụ. Cổ đói thì không dùng được.', 'Feed Gu with <b>Shift + right click</b> while holding food in the off hand. A hungry Gu cannot be used.', '喂蛊：副手持食物，<b>Shift+右键</b>。饥饿的蛊无法使用。')}</li>
  <li>${L('Ghép sát chiêu, lập kiếm trận, tích Công Huân trên Kiếm Khí Trường Thành.', 'Assemble killer moves, raise sword formations, earn merit on the Sword Qi Great Wall.', '组合杀招、布下剑阵、在剑气长城积累功勋。')}</li>
</ol>`;
};

/* ---------------------------------------------------------------- refining */
const SUCCESS_BASE = [90, 80, 70, 40, 20, 15, 10, 5];
const SUCCESS_SCHOOL = [0.5, 0.2, 0.1, 0.05, 0.025, 0.015, 0.01, 0.005];

PAGES.refine = function () {
  return `
<h1>${L('Luyện cổ', 'Gu refining', '炼蛊')}</h1>
<p class="lead">${L('Luyện trên bảng Luyện Cổ của Cổ Chân Nhân: đặt cổ phương vào ô cuộn, rồi đặt cổ tài vào đúng tám ô.', 'Refine on Gu Zhen Ren’s refining board: put the recipe in the scroll slot, then the materials in the right ones of the eight slots.', '在蛊真人的炼蛊界面上进行：蛊方放入卷轴格，蛊材按位置放入八格。')}</p>

<h2>${L('Các bước', 'Steps', '步骤')}</h2>
<ol>
  <li>${L('Đặt <b>cổ phương</b> vào ô cuộn.', 'Put the <b>Gu recipe</b> in the scroll slot.', '将<b>蛊方</b>放入卷轴格。')}</li>
  <li>${L('Tám ô nguyên liệu tên <b>Một → Tám</b>: đúng ô, <b>đúng số lượng</b>; ô không dùng phải để trống.', 'The eight material slots are numbered <b>One → Eight</b>: exact slot, <b>exact count</b>; unused slots stay empty.', '八个蛊材格编号<b>一至八</b>：位置与<b>数量必须完全一致</b>，不用的格留空。')}</li>
  <li>${L('Tu vi người luyện phải bằng hoặc cao hơn chuyển của cổ phương.', 'Your rank must be at least the rank of the recipe.', '炼蛊者转数须不低于蛊方转数。')}</li>
  <li>${L('Bấm luyện và <b>giữ màn hình mở</b>: mỗi phần trăm mất 1,5 giây (trọn lò 150 giây).', 'Start and <b>keep the screen open</b>: each percent takes 1.5 s (150 s for a full run).', '开始后<b>保持界面打开</b>：每1%用时1.5秒（完整一炉150秒）。')}</li>
  <li>${L('Cổ tài chia chặng: khi thanh tiến độ tới mốc <code>x%</code> thì bỏ vào, trễ quá <code>x+20%</code> là hỏng lò.', 'Staged materials: add them when the bar reaches <code>x%</code>; past <code>x+20%</code> the refine fails.', '分段蛊材：进度到达 <code>x%</code> 时放入，超过 <code>x+20%</code> 则炼蛊失败。')}</li>
</ol>
<div class="box warn"><p><b>${L('Lưu ý:', 'Careful:', '注意：')}</b> ${L(
  'Nguyên liệu cháy ngay khi bắt đầu. Riêng cổ mang phù phép Bản Mệnh Cổ (ben_ming_gu) hoặc phù phép giữ lại khi luyện (lian_gu_shi_bao_liu) thì được trả lại nếu thất bại.',
  'Materials burn the moment you start. Only a Gu carrying the Ben Ming (life-bound) enchantment (ben_ming_gu) or the keep-while-refining enchantment (lian_gu_shi_bao_liu) is returned on failure.',
  '蛊材在开炼瞬间即消耗。仅带“本命蛊”（ben_ming_gu）或“炼蛊时保留”（lian_gu_shi_bao_liu）附魔的蛊会在失败时返还。')}</p></div>

<h2>${L('Tỉ lệ thành công', 'Success chance', '成功率')}</h2>
<p>${L('Tỉ lệ = tỉ lệ gốc + điểm Luyện đạo × hệ số + thưởng (mỗi điểm thưởng 1%).', 'Chance = base + Refinement path points × factor + bonus (1% per bonus point).', '成功率 = 基础值 + 炼道点数 × 系数 + 加成（每点1%）。')}</p>
<div class="box calc">
  <label>${L('Chuyển cổ phương', 'Recipe rank', '蛊方转数')} <select id="c-rank">${[1,2,3,4,5,6,7,8].map(r => `<option value="${r}">${r}</option>`).join('')}</select></label>
  <label>${L('Điểm Luyện đạo', 'Refinement path points', '炼道点数')} <input id="c-pts" type="number" min="0" step="100" value="0"></label>
  <label>${L('Thưởng (%)', 'Bonus (%)', '加成（%）')} <input id="c-bonus" type="number" min="0" step="1" value="0"></label>
  <span>${L('Thành công', 'Success', '成功率')}: <span class="result" id="c-out"></span></span>
</div>
${table([L('Chuyển', 'Rank', '转数'), L('Gốc', 'Base', '基础'), L('Mỗi điểm Luyện đạo', 'Per path point', '每点炼道'), L('Ví dụ: 1.000 điểm', 'At 1,000 points', '1000点时')],
  SUCCESS_BASE.map((b, i) => [i + 1, b + '%', '+' + SUCCESS_SCHOOL[i] + '%', Math.min(100, b + 1000 * SUCCESS_SCHOOL[i]) + '%']))}

<h2>${L('Được và mất', 'Rewards and penalties', '收益与代价')}</h2>
<ul>
  <li>${L('Thành công: +20 Luyện đạo.', 'Success: +20 Refinement path.', '成功：炼道+20。')}</li>
  <li>${L('Thất bại: phản phệ = chuyển của bạn × (cổ phương 1→5, 2→10, 3→10, 4→10, từ 5 trở lên → 1000).', 'Failure: backlash = your rank × (recipe rank 1→5, 2→10, 3→10, 4→10, 5 and above→1000).', '失败：反噬 = 你的转数 ×（蛊方一转5、二至四转10、五转及以上1000）。')}</li>
  <li>${L('Bỏ lỡ chặng (hoặc lò đầy 100% mà còn thiếu chặng): phản phệ = chuyển của bạn × 10, thay cho mức ở trên.', 'Missing a stage (or reaching 100% with a stage still unfed): backlash = your rank × 10 instead of the figure above.', '错过分段（或进度满100%仍缺料）：反噬 = 你的转数×10，以此代替上述数值。')}</li>
  <li>${L('Mọi lần thất bại: hồn phách hiện tại tụt xuống còn (hồn tối đa − 10 × chuyển của bạn).', 'On any failure your current soul drops to (maximum soul − 10 × your rank).', '任何失败都会使当前魂魄降至（魂魄上限 − 10×你的转数）。')}</li>
</ul>

<h2>${L('Lấy cổ phương', 'Getting recipes', '获取蛊方')}</h2>
<div class="cols">
  <div class="box">
    <h3>${L('Suy toán cổ phương', 'Deducing a recipe', '推算蛊方')}</h3>
    <p>${L('Trên bảng cổ phương trống của Cổ Chân Nhân, đặt đúng <b>loại</b> nguyên liệu chặng đầu vào tám ô rồi bấm Xác nhận (tốn một cổ phương trống). Nếu cách xếp trùng nhiều phương thì chọn ngẫu nhiên.', 'On Gu Zhen Ren’s blank-recipe board, place the <b>kinds</b> of the first-stage materials in the eight slots and press Confirm (consumes one blank recipe). If a layout matches several recipes one is picked at random.', '在蛊真人的空白蛊方界面，将首段蛊材的<b>种类</b>放入八格后点确认（消耗一张空白蛊方）。若摆法匹配多张蛊方则随机得其一。')}</p>
  </div>
  <div class="box">
    <h3>${L('Cổ tàn phương', 'Recipe fragments', '蛊方残方')}</h3>
    <p>${L('Tàn phương bắt đầu ở mức lĩnh ngộ 50%. Chuột phải mở <b>Tủ Suy Toán</b>, đặt vào ô cuộn đến khi đạt 100% để thành cổ phương hoàn chỉnh.', 'A fragment starts 50% understood. Right click opens the <b>Deduction Cabinet</b>; keep it in the scroll slot until 100% to get the full recipe.', '残方初始领悟50%。右键打开<b>推演柜</b>，置于卷轴格至100%即成完整蛊方。')}</p>
  </div>
  <div class="box">
    <h3>${L('Rơi từ dã thú', 'Drops from wild beasts', '野兽掉落')}</h3>
    ${table([L('Chuyển dã thú', 'Beast rank', '兽转数'), L('Tàn phương', 'Fragment', '残方'), L('Cổ trùng', 'The Gu itself', '蛊虫')], [['3', '1.5%', '0.2%'], ['4', '2%', '0.15%'], ['5+', '3%', '0.1%']])}
    <p>${L('Chỉ tính dã thú (không phải quái vanilla, không phải NPC) do người chơi hạ.', 'Only wild beasts (not vanilla mobs, not NPCs) killed by a player count.', '仅计玩家击杀的野兽（非原版怪物、非NPC）。')}</p>
  </div>
  <div class="box">
    <h3>${L('Đổi Công Huân', 'Buy with merit', '功勋兑换')}</h3>
    <p>${L('Cổ phương phàm đạo (mọi lưu phái, tới ngũ chuyển) giá 8 / 15 / 30 / 45 / 75 công huân theo chuyển 1–5.', 'Mortal recipes (all paths, up to rank 5) cost 8 / 15 / 30 / 45 / 75 merit for ranks 1–5.', '凡道蛊方（各流派，至五转）按一至五转售价 8 / 15 / 30 / 45 / 75 功勋。')} <a href="#/world">${L('Xem Công Huân', 'See merit', '查看功勋')}</a></p>
  </div>
</div>

<h2>${L('Nâng chuyển cổ', 'Upgraded Gu', '升转蛊')}</h2>
<p>${L('Một số cổ lên chuyển bằng hai con cùng loại chuyển dưới (kèm cổ tài). Sát thương theo chuyển mới, hiệu ứng +25% thời gian cho mỗi chuyển lên, tối đa ngũ chuyển.', 'Some Gu rank up from two of the same Gu one rank lower (plus materials). Damage follows the new rank; effects last +25% per rank gained, up to rank 5.', '部分蛊可用两只低一转的同种蛊（外加蛊材）升转。伤害按新转数计，效果时长每升一转+25%，上限五转。')}</p>

<h2>${L('Tiên cổ', 'Immortal Gu', '仙蛊')}</h2>
<p>${L('Công thức tiên cổ (cổ phương tiên) dùng ở <b>Luyện Cổ Đàn</b> của Cổ Tiên và tốn tiên nguyên. Mỗi nguyên liệu có mốc tiến độ tối thiểu, số lượng và có thể đòi bậc (chuyển người luyện). Xem chi tiết ở trang từng tiên cổ.', 'Immortal recipes are used at an immortal’s <b>Gu Refining Altar</b> and cost immortal essence. Each ingredient has a minimum progress, a count and possibly a tier (required rank). See each immortal Gu’s page.', '仙蛊蛊方在蛊仙的<b>炼蛊坛</b>使用并消耗仙元。每种材料有最低进度、数量，部分要求阶级（炼者转数）。详见各仙蛊页面。')}</p>
<div class="box warn"><p><b>${L('Hạn chế của bản global:', 'Global edition limits:', 'global 版限制：')}</b> ${L(
  'Cổ tài tiên của Tín đạo và Mộng đạo ghi “rơi từ Tiên Thú”, nhưng bản global không có Tiên Thú nên hiện <b>chưa có nguồn</b>; các tiên cổ hai đạo này chưa luyện được. Lò luyện lớn (Luyện Cổ Đài, Địa Hỏa, binh Tiên Hỏa) cũng không xuất hiện.',
  'Immortal materials of the Information and Dream paths say they drop from immortal beasts, but the global edition has no immortal beasts, so they currently <b>have no source</b> and those immortal Gu cannot be refined. The great refining furnace (refining terrace, earth fire, immortal-fire vessel) does not appear either.',
  '信道与梦道的仙材写着“由仙兽掉落”，但 global 版没有仙兽，因此目前<b>无法获得</b>，这两道的仙蛊暂时炼不出。大型炼炉（炼蛊台、地火、仙火器）在本版中也不会出现。')}</p></div>

<h2>${L('Chế tạo trên bàn thường', 'Crafting-table recipes', '工作台配方')}</h2>
${W.crafting.map(c => `<div class="box"><p><b>${ref(c.result)}</b>${c.shapeless ? ` <span class="tag">${L('xếp tự do', 'shapeless', '无序合成')}</span>` : ''}</p>
  <div class="slots" style="grid-template-columns:repeat(3,minmax(0,120px))">${c.grid.map(id => id ? `<div class="slot">${ic(id)}${ref(id, true)}</div>` : '<div class="slot empty"></div>').join('')}</div></div>`).join('')}
<p><a href="#/gu">${L('→ Tra cổ phương của từng cổ', '→ Find the recipe of each Gu', '→ 查阅各蛊的蛊方')}</a></p>`;
};

/* ---------------------------------------------------------------- arrangements */
PAGES.layout = function () {
  const G = [['Càn', 'Qian', '乾'], ['Tốn', 'Xun', '巽'], ['Khảm', 'Kan', '坎'], ['Cấn', 'Gen', '艮'], ['Khôn', 'Kun', '坤'], ['Chấn', 'Zhen', '震'], ['Ly', 'Li', '离'], ['Đoài', 'Dui', '兑']];
  return `
<h1>${L('Cách sắp xếp', 'How to arrange', '摆放方法')}</h1>

<h2 id="furnace">${L('1. Ô luyện cổ', '1. Refining slots', '一、炼蛊格')}</h2>
<p>${L('Một ô cuộn cho cổ phương, tám ô nguyên liệu đánh số Một → Tám. Vị trí từng nguyên liệu xem ở trang của mỗi cổ.', 'One scroll slot for the recipe, eight material slots numbered One → Eight. Each Gu’s page shows where every material goes.', '一个卷轴格放蛊方，八个蛊材格按一至八编号。各蛊页面标明每种蛊材的位置。')}</p>
<div class="slots">${[1,2,3,4,5,6,7,8].map(n => `<div class="slot empty"><i>${L('Ô', 'Slot', '格')} ${n}</i></div>`).join('')}</div>

<h2 id="board">${L('2. Bảng sát chiêu (bát quái)', '2. Killer-move board (eight trigrams)', '二、杀招盘（八卦）')}</h2>
<ol>
  <li>${L('Đặt <b>cổ quyển sát chiêu</b> vào ô cuộn.', 'Put the <b>killer move scroll</b> in the scroll slot.', '将<b>杀招蛊卷</b>放入卷轴格。')}</li>
  <li>${L('<b>Âm Ngư</b> và <b>Dương Ngư</b> là hai cổ hạch tâm.', 'The <b>Yin Fish</b> and <b>Yang Fish</b> hold the two core Gu.', '<b>阴鱼</b>与<b>阳鱼</b>放两只核心蛊。')}</li>
  <li>${L('Tám ô quẻ giữ cổ phụ; chiêu ghi “thứ tự nào cũng được” thì đặt quẻ nào cũng được.', 'The eight trigram slots hold the supporting Gu; where a move says “any order”, any trigram will do.', '八卦格放辅蛊；注明“顺序不限”的杀招可任意摆放。')}</li>
  <li>${L('Bấm <b>Xác nhận</b>, sau đó thi triển bằng phím <b>Z / X / C / V</b>.', 'Press <b>Confirm</b>, then cast with <b>Z / X / C / V</b>.', '点<b>确认</b>后，用 <b>Z / X / C / V</b> 施展。')}</li>
</ol>
${board({ scroll: L('Cổ quyển', 'Scroll', '蛊卷'), yin: L('Cổ hạch tâm 1', 'Core Gu 1', '核心蛊一'), yang: L('Cổ hạch tâm 2', 'Core Gu 2', '核心蛊二'), tri: G.map(() => L('Cổ phụ', 'Support Gu', '辅蛊')) })}
<ul>
  <li>${L('Cổ hao độ bền mỗi lần dùng; cổ đói thì chiêu không phát.', 'Gu lose durability per cast; a hungry Gu blocks the move.', '每次施展消耗蛊的耐久；蛊饥饿则无法发动。')}</li>
  <li>${L('Vạn Kiếm Quy Tông mở thêm 64 ô kiếm cổ; Vạn Kiếm Quy Tâm mở thêm 16 ô tiên cổ.', 'Myriad Swords Return to the Sect adds 64 sword Gu slots; Return to the Heart adds 16 immortal slots.', '万剑归宗另开64个剑蛊格；万剑归心另开16个仙蛊格。')}</li>
  <li>${L('Kiếm Độn Trảm không cần đặt: các cổ chỉ cần nằm trong túi.', 'Sword Escape Slash needs no board: the Gu only have to be in your inventory.', '剑遁斩无需摆盘，蛊在背包中即可。')}</li>
</ul>

<h2 id="chart">${L('3. Kiếm trận đồ', '3. Sword formation chart', '三、剑阵图')}</h2>
<ul>
  <li>${L('Kiếm Trận Đồ: chế trên bàn thường, <b>chuột phải</b> để mở, <b>Shift + chuột phải</b> để khởi/ngừng trận.', 'The Sword Formation Chart is crafted; <b>right click</b> opens it, <b>Shift + right click</b> starts or stops the formation.', '剑阵图由工作台合成；<b>右键</b>打开，<b>Shift+右键</b>启阵或停阵。')}</li>
  <li>${L('<b>Tâm trận</b>: cổ Kiếm đạo, không đói, chuyển ≥ yêu cầu của bản trận. Số tâm tối đa = nhỏ nhất của (8, chuyển của bạn, bậc trận + 1).', '<b>Core slots</b>: Sword Path Gu, not hungry, rank ≥ the version’s. Maximum cores = the smallest of (8, your rank, formation grade + 1).', '<b>阵心</b>：剑道蛊、不饥饿、转数≥该版本要求。阵心上限 = min(8, 你的转数, 阵阶+1)。')}</li>
  <li>${L('<b>Vị trí trên đồ</b>: kiếm thường hoặc cổ chuyển 1–5 (không dùng tiên cổ). Bậc 0 có 4 chỗ, mỗi bậc nhân đôi, tới 1024 chỗ; vòng 4, 4, 8, 16…', '<b>Chart places</b>: ordinary swords or rank 1–5 Gu (no immortal Gu). Grade 0 has 4 places, doubling each grade up to 1024; rings of 4, 4, 8, 16…', '<b>阵位</b>：普通剑或一至五转蛊（不可用仙蛊）。零阶4位，每阶翻倍，最高1024位；环数为 4、4、8、16…')}</li>
  <li>${L('Các nút trên đồ phải cân: nút nhẹ nhất / nặng nhất ≥ 70%.', 'Nodes must be balanced: lightest / heaviest ≥ 70%.', '各阵眼需均衡：最轻/最重 ≥ 70%。')}</li>
  <li>${L('Trừ lực theo vòng: lệch phù phép −15%, lệch loại kiếm −15%, trộn cổ với kiếm −20%, lệch chuyển cổ −15%.', 'Ring penalties: mismatched enchantments −15%, sword types −15%, Gu mixed with swords −20%, mismatched Gu ranks −15%.', '环内减益：附魔不一 −15%，剑种不一 −15%，蛊剑混放 −20%，蛊转不一 −15%。')}</li>
  <li>${L('Lệnh quản trị để xếp thử: <code>/kiemtran napday</code>.', 'Operators can fill a chart for testing with <code>/kiemtran napday</code>.', '管理员可用 <code>/kiemtran napday</code> 自动填满阵图测试。')}</li>
</ul>
<h3>${L('Ngũ hành giữa các kiếm trong trận', 'Five phases between the swords', '阵中五行')}</h3>
${phaseChart()}
<p>${L('Tám bát kiếm mang hành: Bàn Sơn, Tồi Thành = Thổ; Đoạn Giang = Thủy; Hàng Yêu = Mộc; Sắc Thần, Trích Tinh = Hỏa; còn lại = Kim.', 'Phases of the eight swords: Mountain-Moving and City-Breaking = Earth; River-Severing = Water; Demon-Subduing = Wood; God-Decreeing and Star-Plucking = Fire; the rest = Metal.', '八剑五行：搬山、摧城属土；断江属水；降妖属木；敕神、摘星属火；其余属金。')}</p>
${table([L('Quan hệ', 'Relation', '关系'), L('Hệ số', 'Effect', '影响')], [
  [L('Cạnh nhau cùng hành', 'Same phase, neighbours', '相邻同属'), '+10%'],
  [L('Cạnh nhau khác hành (không sinh khắc)', 'Other neighbours', '相邻他属'), '−5%'],
  [L('Cạnh nhau tương khắc', 'Neighbours that overcome', '相邻相克'), '−20%'],
  [L('Vòng trong sinh vòng ngoài', 'Inner feeds outer', '内生外'), '+10%'],
  [L('Vòng ngoài sinh vòng trong', 'Outer feeds inner', '外生内'), '−5%'],
  [L('Trong khắc ngoài', 'Inner overcomes outer', '内克外'), '−20%'],
  [L('Ngoài khắc trong', 'Outer overcomes inner', '外克内'), '−10%']])}
<p>${L('Hệ số chung của trận = 1 + trung bình các quan hệ.', 'The formation’s factor = 1 + the average of all relations.', '剑阵总系数 = 1 + 各关系的平均值。')}</p>`;
};

/* ---------------------------------------------------------------- commands */
PAGES.commandList = [
  { group: ['Người chơi', 'Players', '玩家'], cmds: [
    ['/conghuan', ['Xem công huân của mình.', 'Show your merit.', '查看自己的功勋。']],
    ['/kiemtran', ['Mở / xem kiếm trận.', 'Sword formation status.', '查看剑阵。']],
    ['/vungdac', ['Danh sách vùng đặc biệt gần nhất (chỉ thế giới Ngũ Vực).', 'Nearest special biomes (Five Regions worlds only).', '列出最近的特殊地域（仅限五域世界）。']],
    ['/daoduc', ['Xem điểm đạo đức (−100…100).', 'Show your morality (−100…100).', '查看道德值（−100…100）。']],
    ['/dokho', ['Xem và chỉnh bảng độ khó (chơi đơn).', 'Difficulty board.', '难度面板。']],
    ['/dokho xem', ['Xem độ khó đang dùng.', 'Show the current difficulty.', '查看当前难度。']],
    ['/tusat', ['Tự sát (có xác nhận).', 'Self-end (asks to confirm).', '自尽（需确认）。']],
    ['/tusat xacnhan', ['Xác nhận tự sát.', 'Confirm it.', '确认自尽。']],
    ['/tusat chedo', ['Bật/tắt bước xác nhận.', 'Toggle the confirmation step.', '开关确认步骤。']],
    ['/monggioi', ['Xem tỉ lệ vào Mộng giới.', 'Dream Realm chance.', '查看入梦几率。']],
    ['/monggioi tinh', ['Tỉnh giấc, rời Mộng giới.', 'Wake up and leave the Dream Realm.', '醒来离开梦界。']],
    ['/nguyet', ['Trăng đang là gì, còn mấy ngày, nơi giam trăng.', 'Current moon, days left, the moon prison.', '当前月相、剩余天数、囚月之地。']],
    ['/truongthanh khac <chữ Hán>', ['Khắc chữ lên Trường Thành (cần quyền: hạ dã thú từ lục chuyển).', 'Carve a character on the Wall (right earned by slaying a rank 6+ wild beast).', '在长城上刻字（斩杀六转以上野兽后获得权限）。']],
    ['/truongthanh xem', ['Xem trước khung khắc.', 'Preview the carving frame.', '预览刻字框。']],
    ['/truongthanh quyen', ['Số lượt khắc còn lại.', 'Carving rights left.', '剩余刻字次数。']],
    ['/truyna', ['Xem mình có bị truy nã không.', 'Are you wanted on the Wall?', '查看自己是否被通缉。']],
    ['/danhvong', ['Xem danh vọng.', 'Show your fame.', '查看声望。']],
    ['/tangkim', ['Xem số sao Tàng Kim Lệnh.', 'Show your Treasury Warrant stars.', '查看藏金令星数。']],
    ['/mienan [nguyenthach]', ['Nộp nguyên thạch xóa sao (10.000 mỗi sao).', 'Pay primeval stones to remove stars (10,000 each).', '缴纳元石消星（每星10000）。']],
    ['/tamhoan [nguyenthach]', ['Nộp nguyên thạch hoãn truy sát một giờ.', 'Pay to postpone the hunt by one hour.', '缴纳元石暂缓追杀一小时。']]
  ]},
  { group: ['Quản trị (OP cấp 2)', 'Operators (permission level 2)', '管理员（权限等级2）'], cmds: [
    ['/conghuan doi', ['Mở đổi công huân ở bất cứ đâu.', 'Open the merit exchange anywhere.', '任意地点打开功勋兑换。']],
    ['/conghuan cho <nguoi> <so>', ['Cộng công huân.', 'Give merit.', '给予功勋。']],
    ['/conghuan quan', ['Đặt Công Huân Quan.', 'Place a Merit Officer.', '放置功勋官。']],
    ['/conghuan quan xoa', ['Gỡ Công Huân Quan gần nhất (trong 16 khối).', 'Remove the nearest Merit Officer (within 16 blocks).', '移除最近的功勋官（16格内）。']],
    ['/kiemtran napday [tran] [loai]', ['Tự lấp đầy trận đồ đang cầm. tran: truong_xa, nhi_long, … hoặc vo_danh. loai: congphat, xuyenpha, hotro, hoiphuc, phongthu.', 'Fill the held chart. tran: truong_xa, nhi_long, … or vo_danh. loai: congphat (attack), xuyenpha (pierce), hotro (support), hoiphuc (heal), phongthu (guard).', '自动填满手持阵图。tran：truong_xa、nhi_long……或 vo_danh；loai：congphat（攻）、xuyenpha（破）、hotro（辅）、hoiphuc（疗）、phongthu（守）。']],
    ['/kiemtran hoc <tran|tatca>', ['Cho học trận (tatca = tất cả).', 'Learn a formation (tatca = all).', '习得剑阵（tatca = 全部）。']],
    ['/daoduc dat <nguoi> <-100..100>', ['Đặt điểm đạo đức.', 'Set morality.', '设置道德值。']],
    ['/dokho dat <tuychon> <0..5>', ['Đặt một mục độ khó.', 'Set one difficulty option.', '设置某项难度。']],
    ['/dokho macdinh', ['Trả độ khó về mặc định.', 'Reset difficulty.', '恢复默认难度。']],
    ['/thientu', ['Gốc của cây lệnh thiên tư (các lệnh dưới).', 'Root of the aptitude commands below.', '天资指令根节点（见下列子命令）。']],
    ['/thientu dat <nguoi> <1..6>', ['Đặt thiên tư.', 'Set aptitude grade.', '设置天资。']],
    ['/thientu boc <nguoi>', ['Cho bốc lại thiên tư.', 'Reroll aptitude.', '重新抽取天资。']],
    ['/mongcanh chon <token> <1..6>', ['Lệnh nội bộ khi bấm lựa chọn trong khung chat; không cần gõ.', 'Internal: sent when you click a choice in chat; no need to type it.', '内部指令：点击聊天选项时发送，无需手输。'], 'player'],
    ['/mongcanh thu <nguoi> [1..4]', ['Cho thử Mộng Cảnh Thí Luyện.', 'Start a Dreamland Trial for testing.', '开启梦境试炼（测试）。']],
    ['/monggioi vao [nguoi]', ['Đưa vào Mộng giới.', 'Send into the Dream Realm.', '送入梦界。']],
    ['/nguyet dat suong', ['Đặt Sương Nguyệt.', 'Set the Frost Moon.', '设为霜月。']],
    ['/nguyet dat xich', ['Đặt Xích Nguyệt.', 'Set the Crimson Moon.', '设为赤月。']],
    ['/nguyet dat lam', ['Đặt Lam Nguyệt.', 'Set the Azure Moon.', '设为蓝月。']],
    ['/nguyet dat hac', ['Đặt Hắc Nguyệt.', 'Set the Black Moon.', '设为黑月。']],
    ['/nguyet dat tu', ['Trả trăng về tự đổi theo lịch.', 'Return the moon to its calendar.', '恢复按历法轮换。']],
    ['/truongthanh choquyen <nguoi> <-100..100>', ['Thêm/bớt lượt khắc.', 'Give or take carving rights.', '增减刻字次数。']],
    ['/truongthanh taitruoc [<tu> <den>]', ['Tạo sẵn địa hình Trường Thành theo khoảng x.', 'Pregenerate the Wall across an x range.', '按 x 范围预生成长城。']],
    ['/truongthanh taitruoc dung', ['Dừng tạo sẵn.', 'Stop pregeneration.', '停止预生成。']],
    ['/truongthanh taitruoc tiendo', ['Xem tiến độ.', 'Show progress.', '查看进度。']],
    ['/truongthanh khoa bat', ['Bật khóa bảo vệ tường (đến khi khởi động lại).', 'Turn wall protection on (until restart).', '开启城墙保护（重启前有效）。']],
    ['/truongthanh khoa tat', ['Tắt khóa bảo vệ tường.', 'Turn wall protection off.', '关闭城墙保护。']],
    ['/truyna xoa <nguoi>', ['Xóa truy nã.', 'Lift a warrant.', '撤销通缉。']],
    ['/truyna dat <nguoi>', ['Truy nã một người.', 'Put a player on the warrant.', '通缉某玩家。']],
    ['/truyna volo <nguoi> <0..100>', ['Đặt số lần giết nhầm kiếm tu.', 'Set the accidental sword-cultivator kill count.', '设置误杀剑修次数。']],
    ['/danhvong dat <nguoi> <diem>', ['Đặt danh vọng.', 'Set fame.', '设置声望。']],
    ['/tangkim dat <nguoi> <0..20>', ['Đặt số sao.', 'Set warrant stars.', '设置星数。']],
    ['/dieudong <nguoi> chinhdao', ['Điều chính đạo truy sát người đó.', 'Send righteous hunters after the player.', '派正道追杀该玩家。']],
    ['/dieudong <nguoi> madao', ['Điều ma đạo truy sát.', 'Send demonic hunters.', '派魔道追杀。']],
    ['/dieudong <nguoi> thoi', ['Thu hồi lệnh điều động.', 'Call the order off.', '撤回追杀令。']],
    ['/truydao goi <nguoi>', ['Gọi ngay một đợt truy sát theo đạo đức.', 'Call a morality hunt wave now.', '立即召来一波道德追杀。']]
  ]}
];

PAGES.commands = function () {
  return `
<h1>${L('Câu lệnh', 'Commands', '指令')}</h1>
<p class="lead">${L('<code>&lt;…&gt;</code> bắt buộc, <code>[…]</code> tùy chọn. Tên lệnh là tiếng Việt không dấu.', '<code>&lt;…&gt;</code> is required, <code>[…]</code> optional. Command words are unaccented Vietnamese.', '<code>&lt;…&gt;</code> 必填，<code>[…]</code> 选填。指令词为无声调越南语。')}</p>
<div class="filters"><label>${L('Lọc', 'Filter', '筛选')} <input id="cmd-q" type="search"></label></div>
${PAGES.commandList.map(g => `<h2>${T(g.group)}</h2>
${table([L('Lệnh', 'Command', '指令'), L('Tác dụng', 'What it does', '作用')], g.cmds.filter(c => !c[2] || c[2] === 'player').map(c =>
  [`<span class="cmd"><button class="copy" type="button" data-copy="${esc(c[0].split(' <')[0].split(' [')[0])}">${L('Chép', 'Copy', '复制')}</button><code>${esc(c[0])}</code></span>`, T(c[1])]), 'cmdtable')}`).join('')}
<p>${L('Mọi lệnh quản trị cần quyền OP cấp 2; chơi đơn thì bật “Cho phép gian lận”.', 'Operator commands need permission level 2; in single player enable “Allow Cheats”.', '管理员指令需权限等级2；单人游戏请开启“允许作弊”。')}</p>`;
};

/* ---------------------------------------------------------------- world and systems */
PAGES.world = function () {
  const sections = [
    ['upkeep', L('Nuôi cổ và hao mòn', 'Gu upkeep and wear', '养蛊与损耗'), `
<ul>
  <li>${L('Mỗi cổ có độ bền 102; mòn quá 100 là đói, không dùng được. Dùng một lần thường mòn 5 (mỗi cổ có mức riêng).', 'Each Gu has 102 durability; past 100 wear it is hungry and unusable. A use usually wears 5 (each Gu has its own value).', '每只蛊耐久102；损耗超过100即饥饿无法使用。通常每次使用损耗5（各蛊不同）。')}</li>
  <li>${L('Cho ăn: <b>Shift + chuột phải</b>, thức ăn ở tay phụ. Có hỗ trợ mod autogufeed.', 'Feed: <b>Shift + right click</b> with food in the off hand. The autogufeed mod is supported.', '喂食：副手持食物，<b>Shift+右键</b>。支持 autogufeed 模组。')}</li>
  <li>${L('<b>Tiên cổ</b> mỗi họ ăn một món riêng (ghi ở dòng “Thức ăn” của từng cổ). Cùng họ ăn chung món, chuyển cao no ít hơn: thất chuyển còn một nửa, bát chuyển còn một phần tư mỗi miếng.', '<b>Immortal Gu</b>: each family eats its own food (the “Food” line on each Gu). All ranks share it, but higher ranks get less per piece: half at rank 7, a quarter at rank 8.', '<b>仙蛊</b>：每一系各有专属食料（见各蛊的“食料”一行）。同系通用，但转数越高每份饱腹越少：七转减半，八转仅四分之一。')}</li>
</ul>`],
    ['special', L('Cổ cần kích hoạt riêng', 'Gu that need waking', '需另行唤醒的蛊'), `
<p>${L('Vài cổ có luật riêng. Bấm vào tên để đọc điều kiện đầy đủ.', 'A few Gu follow their own rules. Open each for the full conditions.', '少数蛊另有规则，点名称查看完整条件。')}</p>
<ul>${['am_duong_kiem_co', 'ngu_hanh_kiem_co', 'van_dao_tien_co_6', 'tan_dao_kiem_co_1', 'kiem_hap_co'].filter(id => W.items[id]).map(id => `<li>${ref(id)}</li>`).join('')}</ul>
<p>${L('<b>Kiếm cổ lớn lên bằng chém giết:</b> một kiếm trong Bát Kiếm ở chuyển 5, 6, 7 đã tham chiến (dùng trong 20 giây gần nhất), khi bạn hạ dã thú cùng chuyển với nó thì được tính 1. Đủ 499 con thì lên một chuyển. Thú 5–6 chuyển chỉ tính ở Trường Thành; thú 7 chuyển tính ở đâu cũng được.', '<b>Swords grow by slaying:</b> one of the Eight Swords at rank 5, 6 or 7 that fought beside you (used in the last 20 seconds) counts each wild beast of its own rank you kill. At 499 it rises one rank. Rank 5–6 beasts count only at the Great Wall; rank 7 count anywhere.', '<b>剑蛊以杀成长：</b>五、六、七转的八剑若参战（20秒内用过），你每斩一只同转野兽记1数。满499升一转。五六转兽仅长城计数，七转不限地点。')}</p>`],
    ['merit', L('Công Huân', 'Merit', '功勋'), `
<ul>
  <li>${L('Chỉ dã thú sinh trên Kiếm Khí Trường Thành mới tính, và bạn phải gây trên 70% sát thương: tứ chuyển +1, ngũ chuyển +5, lục chuyển trở lên +100.', 'Only beasts born on the Sword Qi Great Wall count, and you must deal over 70% of the damage: rank 4 +1, rank 5 +5, rank 6+ +100.', '仅剑气长城上刷出的野兽计功，且须造成超过70%伤害：四转+1、五转+5、六转及以上+100。')}</li>
  <li>${L('Trên máy chủ, mỗi điểm độ khó cho thêm 5% công huân.', 'On servers, each difficulty point gives +5% merit.', '服务器上每点难度功勋+5%。')}</li>
  <li>${L('Đổi tại <b>Công Huân Quan</b> trong thành trên tường (đứng trong 8 khối).', 'Exchange at the <b>Merit Officer</b> in the city on the Wall (stand within 8 blocks).', '在城墙上城中的<b>功勋官</b>处兑换（8格内）。')}</li>
</ul>
${table([L('Món đổi', 'Item', '兑换物'), L('Giá (công huân)', 'Price (merit)', '价格（功勋）')], [
  [L('Một cổ ngũ chuyển bất kỳ', 'Any rank 5 Gu', '任一五转蛊'), '50'],
  [L('Cổ phương phàm đạo chuyển 1 / 2 / 3 / 4 / 5', 'Mortal recipe rank 1 / 2 / 3 / 4 / 5', '凡道蛊方 一至五转'), '8 / 15 / 30 / 45 / 75'],
  [L('Kiếm tiên cổ chuyển 6 / 7 / 8', 'Immortal sword Gu rank 6 / 7 / 8', '剑道仙蛊 六/七/八转'), '1300 / 5900 / 22000'],
  [L('Nâng kiếm tiên cổ 6→7 / 7→8', 'Raise an immortal sword Gu 6→7 / 7→8', '剑仙蛊升转 六→七 / 七→八'), '2000 / 12000'],
  [L('Cổ quyển sát chiêu ngũ chuyển (Vạn Kiếp, Lãm Nguyệt)', 'Rank 5 move scroll (Myriad Tribulations, Embrace the Moon)', '五转杀招蛊卷（万劫、揽月）'), '100'],
  [L('Cổ quyển tiên đạo chuyển 6 / 7 / 8', 'Immortal move scroll rank 6 / 7 / 8', '仙道蛊卷 六/七/八转'), '2000 / 6000 / 18000'],
  [L('Kiếm trận tâm đắc (theo bậc bản đầu)', 'Formation insight (by first version’s grade)', '剑阵心得（按初版阶）'), '5 · 15 · 40 · 500 · 2200 · 4000 · 6000 · 8000']])}
<p>${L('Tiên cổ, cổ quyển tiên đạo và tâm đắc đổi hàng mỗi 6 giờ thực (mỗi món 35% xuất hiện, mỗi thẻ ít nhất 3; 3 trận). Kiếm tiên cổ là độc nhất trên máy chủ. Kiếm cổ ngũ chuyển trong bát kiếm có thể thành tiên bằng cách trảm yêu 499 con trên tường.', 'Immortal Gu, immortal scrolls and insights rotate every 6 real hours (35% each, at least 3 per tab; 3 formations). Immortal sword Gu are unique per server. A rank 5 sword of the eight can become immortal by slaying 499 beasts on the Wall.', '仙蛊、仙道蛊卷与心得每现实6小时轮换（各35%出现，每页至少3件；阵法3座）。剑仙蛊全服唯一。八剑之五转蛊可在城墙斩妖499只后成仙。')}</p>`],
    ['wall', L('Kiếm Khí Trường Thành', 'Sword Qi Great Wall', '剑气长城'), `
<ul>
  <li>${L('Nằm ở cực bắc Bắc Nguyên, z = −462000; tường cao 100. Bên kia là Man Hoang.', 'Far north of the Northern Plains at z = −462000; the wall is 100 high. Beyond lies the Wild Barrens.', '位于北原极北，z = −462000；墙高100。墙外是蛮荒。')}</li>
  <li>${L('<b>Kiếm Tiên bằng kiếm:</b> ngũ chuyển đỉnh + Kiếm đạo ≥ 30.000, hạ đòn cuối bằng kiếm lên dã thú lục chuyển để mở thăng tiên. Phẩm phúc địa theo phần sát thương bằng kiếm: ≥50% → 1, ≥65% → 2, ≥80% → 3, >95% → 4.', '<b>Sword Immortal by the sword:</b> peak rank 5 with Sword Path ≥ 30,000, finish a wild rank 6 beast with a sword blow to begin ascension. Land grade follows sword damage share: ≥50% → 1, ≥65% → 2, ≥80% → 3, >95% → 4.', '<b>以剑证剑仙：</b>五转巅峰且剑道造诣≥30000，以剑给予六转野兽最后一击即开启升仙。福地品阶按剑伤占比：≥50%→1，≥65%→2，≥80%→3，>95%→4。')}</li>
  <li>${L('<b>Truy nã cấp cao:</b> cố ý giết Kiếm tu là truy nã ngay; giết nhầm quá 3 lần cũng vậy. Mỗi 30 giây một đợt 4 người, mạnh dần tới bậc 10, chỉ dừng khi thọ nguyên cạn hoặc quản trị xóa.', '<b>High warrant:</b> deliberately killing a sword cultivator triggers it at once; so do more than 3 accidents. A wave of 4 every 30 s, strength up to 10, ends only when your lifespan runs out or an operator lifts it.', '<b>高级通缉：</b>故意杀害剑修立即通缉；误杀超过3次亦然。每30秒一波4人，最高强度10，仅寿元耗尽或管理员撤销才停止。')}</li>
  <li>${L('<b>Truy nã vì giết kiếm tu:</b> cố ý giết thì bị truy nã ngay. Lỡ tay (đòn trúng kiếm tu đi kèm đòn lên dã thú, như chém quét) chỉ bị ghi lại, quá 3 lần mới truy nã. Kẻ bị truy nã bị săn ở bất cứ đâu, mỗi đợt 4 kiếm tu, đợt sau tới 30 giây sau khi đợt trước hết; mỗi tên bị giết làm đợt sau mạnh gấp đôi (tối đa 10 bậc), mỗi đòn của chúng trừ ít nhất 6% máu tối đa. Chỉ hết khi cạn thọ nguyên hoặc được OP xóa (<code>/truyna xoa</code>).', '<b>Warrant for killing sword cultivators:</b> a deliberate kill brings it at once. An accident (your blow caught one beside a beast, as a sweep does) is only counted; past 3 the warrant comes. Wanted players are hunted anywhere, 4 cultivators a wave, the next 30 seconds after a wave is gone; each hunter killed doubles the next waves’ strength (up to 10 steps), and each of their blows takes at least 6% of max health. It ends only when your lifespan runs out or an operator lifts it (<code>/truyna xoa</code>).', '<b>斩剑修通缉：</b>故意击杀立即通缉。误杀（攻击野兽时波及剑修，如横扫）仅记数，超过3次才通缉。被通缉者无论身在何处都遭追杀，每波4名剑修，上一波消失30秒后来下一波；每斩一名追兵，下一波强一倍（至多10层），其每击至少扣6%最大生命。仅寿元耗尽或管理员撤销（<code>/truyna xoa</code>）方止。')}</li>
</ul>`],
    ['moral', L('Đạo đức, truy sát, danh vọng', 'Morality, hunters, fame', '道德、追杀、声望'), `
<ul>
  <li>${L('Đạo đức ≤ −20: chính đạo và ma đạo cùng săn. ≥ 20: ma đạo săn.', 'Morality ≤ −20: hunted by righteous and demonic paths. ≥ 20: hunted by the demonic path.', '道德≤−20：正道与魔道追杀；≥20：魔道追杀。')}</li>
  <li>${L('Kẻ truy sát nhất chuyển khi |đạo đức| 20–29, mỗi 10 điểm +1 chuyển, tối đa 5. Số người mỗi đợt theo bậc danh vọng (tối đa 3), tối đa 5 đợt; dọn sạch được yên một giờ.', 'Hunters are rank 1 at |morality| 20–29, +1 rank per 10, max 5. Wave size follows your fame tier (up to 3), up to 5 waves; clear them all for an hour of peace.', '|道德| 20–29 时追杀者一转，每10点升一转，最高五转。每波人数随声望阶（至多3），至多5波；全数击退后安宁一小时。')}</li>
  <li>${L('Bậc danh vọng ở 100 / 600 / 1.600 / 5.000; từ 10.000 không ai dám động đến.', 'Fame tiers at 100 / 600 / 1,600 / 5,000; from 10,000 no one dares to hunt you.', '声望阶为 100/600/1600/5000；达10000无人敢犯。')}</li>
  <li>${L('<b>Tàng Kim Lệnh:</b> giết người bán cổ hoặc kẻ truy sát +1 sao (tối đa 20), mỗi sao tan sau 30 phút. Xóa bằng <code>/mienan</code> (10.000 nguyên thạch mỗi sao) hoặc hoãn bằng <code>/tamhoan</code> (10.000 × bậc danh vọng mỗi giờ), trả từ Nguyên Lão Cổ.', '<b>Treasury Warrant:</b> killing a Gu seller or a hunter adds a star (max 20), each fading after 30 minutes. Remove with <code>/mienan</code> (10,000 stones per star) or postpone with <code>/tamhoan</code> (10,000 × fame tier per hour), paid from the Primeval Elder Gu.', '<b>藏金令：</b>击杀卖蛊人或追杀者+1星（上限20），每星30分钟后消退。用 <code>/mienan</code> 消除（每星10000元石）或用 <code>/tamhoan</code> 暂缓（每小时 10000×声望阶），从元老蛊支付。')}</li>
</ul>`],
    ['talent', L('Thiên tư', 'Aptitude', '天资'), `
${table([L('Thiên tư', 'Aptitude', '天资'), L('Tỉ lệ', 'Chance', '几率'), L('Hệ số lĩnh ngộ', 'Comprehension ×', '领悟倍率')], [
  [L('Trí Khuyết', 'Dim Mind', '智缺'), '30%', '×0.4'], [L('Thường Tâm', 'Common Mind', '常心'), '30%', '×0.7'], [L('Linh Tâm', 'Keen Mind', '灵心'), '20%', '×1.1'],
  [L('Thông Tuệ', 'Bright Mind', '通慧'), '10%', '×1.5'], [L('Vô Cấu', 'Flawless Mind', '无垢'), '8%', '×2.0'], [L('Hợp Đạo', 'One with the Dao', '合道'), '2%', '×3.0']])}
<p>${L('Thiên tư được rút ngẫu nhiên một lần khi vào game và cố định mãi (chết không mất). ', 'Your aptitude is drawn once at random when you first join and is fixed for good (kept through death). ', '天资在首次进入游戏时随机抽取一次，之后固定不变（死亡不丢失）。')}${ref('cuon_thien_tu')}${L(' (chế trên bàn) chỉ dùng để xem thiên tư của mình. Càng cao trong lưu phái, điểm nhận càng giảm dần.', ' (craftable) only reveals your aptitude. Path gains diminish as your attainment grows.', '（可合成）只用于查看自己的天资。流派造诣越高，收益递减。')}</p>
<p>${L('Muốn đổi thiên tư chỉ có quản trị (OP cấp 2) dùng lệnh: <code>/thientu dat &lt;người&gt; &lt;1-6&gt;</code> đặt đúng bậc (1 = Trí Khuyết … 6 = Hợp Đạo), <code>/thientu boc &lt;người&gt;</code> rút lại ngẫu nhiên.', 'Only operators (permission level 2) can change it: <code>/thientu dat &lt;player&gt; &lt;1-6&gt;</code> sets a grade (1 = Dim Mind … 6 = One with the Dao), <code>/thientu boc &lt;player&gt;</code> draws again at random.', '只有管理员（权限等级2）能修改：<code>/thientu dat &lt;玩家&gt; &lt;1-6&gt;</code> 指定品阶（1＝智缺……6＝合道），<code>/thientu boc &lt;玩家&gt;</code> 重新随机抽取。')}</p>`],
    ['diff', L('Bảng độ khó', 'Difficulty board', '难度面板'), `
${table([L('Mục', 'Option', '项目'), L('Mức (điểm)', 'Levels (points)', '档位（点数）')], [
  [L('Sát thương quái', 'Mob damage', '怪物伤害'), L('Thường 0 · +40% 2 · +80% 4', 'Normal 0 · +40% 2 · +80% 4', '普通0 · +40% 2 · +80% 4')],
  [L('Máu quái', 'Mob health', '怪物生命'), '0 · +50% 2 · +100% 4'],
  [L('Cấp quái', 'Mob level', '怪物等级'), '0 · +2 2 · +4 4'],
  [L('Tinh anh', 'Elites', '精英'), L('Trọng địa 0 · ngoài 30% 2 · khắp nơi 4', 'Strongholds 0 · 30% outside 2 · everywhere 4', '仅重地0 · 野外30% 2 · 遍地4')],
  [L('Mật độ dã thú', 'Beast spawns', '野兽刷新'), L('Thưa 0 · 2 · 4', 'Thinned 0 · 2 · 4', '稀疏 0 · 2 · 4')],
  [L('Truy sát', 'Hunters', '追杀'), L('Thường 0 · +1 người 2 · +2 nhanh hơn 4', 'Normal 0 · +1 hunter 2 · +2, faster 4', '普通0 · 多1人 2 · 多2人且更快 4')],
  [L('Tắt truy sát', 'Hunting off', '关闭追杀'), L('Bật 0 · tắt −2', 'On 0 · off −2', '开0 · 关−2')],
  [L('Vật phẩm rơi', 'Drops', '掉落'), '100% 0 · 75% 1 · 50% 2 · 25% 4'],
  [L('Đường cong lưu phái', 'Path gain curve', '造诣递减'), L('Bật 0 (mặc định) · tắt −2', 'On 0 (default) · off −2', '开0（默认）· 关−2')],
  [L('Tường Trường Thành', 'Great Wall blocks', '城墙破坏'), L('Không phá được 0 (mặc định) · phá được −1', 'Unbreakable 0 (default) · breakable −1', '不可破坏0（默认）· 可破坏−1')]])}
<p>${L('Chơi đơn chỉnh tự do, không có thưởng. Máy chủ do quản trị đặt, mỗi điểm +5% công huân.', 'Free in single player, with no reward. On servers the admins set it, +5% merit per point.', '单人可自由调整且无奖励；服务器由管理员设置，每点功勋+5%。')}</p>`],
    ['mobs', L('Quái và tiên nguyên', 'Mobs and immortal essence', '怪物与仙元'), `
<ul>
  <li>${L('Quái có cấp: mỗi cấp +10% máu, giáp, sát thương và thêm +30% ở các cấp 3, 6, 9, 12 (tối đa cấp 13). 10% tinh anh trong trọng địa; dã thú mạnh sinh thưa hơn ngoài trọng địa.', 'Mobs have levels: +10% health, armour and damage each, plus another +30% at levels 3, 6, 9 and 12 (max 13). 10% are elites in strongholds; strong beasts spawn less often outside them.', '怪物有等级：每级生命、护甲、伤害+10%，第3、6、9、12级再+30%（最高13级）。重地内10%为精英；重地外强兽刷新较少。')} <a href="#/beasts">${L('→ Máy tính quái thú', '→ Beast calculator', '→ 兽类计算器')}</a></li>
  <li>${L('Tiên nguyên: lục chuyển dùng Thanh Đề, thất chuyển Hồng Táo, bát chuyển Bạch Lệ.', 'Immortal essence: rank 6 uses Green Grape, rank 7 Red Date, rank 8 White Litchi.', '仙元：六转青提、七转红枣、八转白荔。')}</li>
</ul>`],
    ['moon', L('Trăng ở Quảng Hàn Nguyệt Vực', 'Moons of the Vast Cold Moon Realm', '广寒月域的月相'), `
<p>${L('Sương Nguyệt → Xích Nguyệt → Lam Nguyệt luân phiên mỗi 15 ngày; mỗi lần đổi có 1/10 khả năng ra Hắc Nguyệt. Mỗi trăng có nguyệt thú riêng, cổ tài ghi rõ rơi từ con nào.', 'Frost → Crimson → Azure rotate every 15 days; each turn has a 1 in 10 chance of the Black Moon. Each moon has its own beasts; material tooltips name the source.', '霜月→赤月→蓝月每15日轮换；每次轮换有1/10几率为黑月。各月有专属月兽，蛊材说明标有来源。')}</p>`],
    ['dream', L('Mộng đạo', 'Dreams', '梦道'), `
<ul>
  <li>${L('<b>Mộng giới:</b> khi nằm ngủ trên giường, mỗi 2 giây có 0,01% × (1 + 3 × min(1, Mộng đạo / 50.000)) cơ hội (cây cối quanh tăng thêm). Tỉnh lúc 7 giờ sáng theo đồng hồ game, hồi 10 phút.', '<b>Dream Realm:</b> while asleep in a bed, every 2 s there is a 0.01% × (1 + 3 × min(1, Dream path / 50,000)) chance (nearby trees add to it). You wake at 7 a.m. on the game clock; cooldown 10 minutes.', '<b>梦界：</b>卧床睡眠时每2秒有 0.01% × (1 + 3×min(1, 梦道/50000)) 的几率（周围树木加成）。游戏时间早上7点醒来，冷却10分钟。')}</li>
  <li>${L('<b>Mộng Cảnh Thí Luyện:</b> tu luyện dưới lá anh đào hoặc đỗ quyên nở hoa. Đạt Chuẩn Tông Sư / Tông Sư / Chuẩn Đại Tông Sư / Đại Tông Sư nhận 500 / 1.300 / 3.200 / 7.000 Mộng đạo.', '<b>Dreamland Trial:</b> cultivate under cherry or flowering azalea leaves. Quasi Grandmaster / Grandmaster / Quasi Great / Great Grandmaster grant 500 / 1,300 / 3,200 / 7,000 Dream path.', '<b>梦境试炼：</b>在樱花或盛开杜鹃树叶下修炼。准宗师/宗师/准大宗师/大宗师分别获得梦道 500/1300/3200/7000。')} ${L('Trả lời câu hỏi bằng cách bấm trong khung chat; bị đánh trúng thì tỉnh, không được cũng không mất gì.', 'You answer by clicking in chat; any hit wakes you, with no reward and no penalty.', '在聊天栏点击作答；受击即醒，无奖无罚。')}</li>
  <li>${L('<b>Cây Phù Mộng:</b> cây anh đào đặc biệt thỉnh thoảng mọc ở chunk mới của thế giới thường. Ngủ dưới tán cộng thêm cơ hội mỗi lần gieo: cây thường +0,13%, cây to +0,3%, cổ thụ +1%. Chặt mất thân thì hết tác dụng.', '<b>Phu Mong trees:</b> special cherry trees that now and then grow in new overworld chunks. Sleeping under one adds to each roll: normal +0.13%, big +0.3%, ancient +1%. A felled trunk stops counting.', '<b>浮梦树：</b>主世界新区块偶尔生成的特殊樱树。树下睡眠每次判定加成：普通+0.13%、大树+0.3%、古树+1%。树干被砍则失效。')}</li>
  <li>${L('<b>Phá mộng:</b> đánh trúng kẻ đang ngủ vì cổ mộng đạo thì nó tỉnh, và giấc mơ vỡ nổ vào hồn phách nó.', '<b>Dream breaking:</b> strike a foe put to sleep by Dream Gu and it wakes, the broken dream bursting against its soul.', '<b>破梦：</b>击中被梦道蛊催眠者，其惊醒，碎梦在魂魄中爆开。')}</li>
  <li>${L('<b>Ác mộng:</b> gây hiệu ứng xấu (độc, héo, chậm, yếu, mù…) lên kẻ đang ngủ thì mỗi loại hóa thành một sinh vật trong mơ (tối đa 4). Sau 3 giây chúng đánh cùng lúc và hất kẻ đó ra khỏi mộng, không nổ phá mộng. Càng nhiều loại càng đau.', '<b>Nightmare:</b> harmful effects (poison, wither, slowness, weakness, blindness…) laid on a sleeper each become a dream creature (up to 4). After 3 seconds they strike together and throw it out of the dream, with no burst. More kinds hit harder.', '<b>噩梦：</b>对沉睡者施加负面效果（中毒、凋零、缓慢、虚弱、失明等），每种化为一梦中生物（至多4）。3秒后齐击并将其逐出梦境，不触发破梦。种类越多越痛。')}</li>
</ul>`],
    ['clan', L('Gia tộc và huyết mạch', 'Clans and bloodline', '家族与血脉'), `
<ul>
  <li>${L('Phải kết hôn rồi mới lập tộc: <code>/giatoc cauhon</code>, người kia <code>/giatoc dongy</code>, rồi <code>/giatoc lap &lt;tên&gt;</code>. Ly hôn: <code>/giatoc lyhon</code>. Cưới NPC là đám cưới của Guzhenren Library.', 'Marry first, then found a clan: <code>/giatoc cauhon</code>, the other player answers <code>/giatoc dongy</code>, then <code>/giatoc lap &lt;name&gt;</code>. Divorce: <code>/giatoc lyhon</code>. Marrying an NPC uses the Guzhenren Library wedding.', '先结婚再立族：<code>/giatoc cauhon</code>，对方 <code>/giatoc dongy</code>，然后 <code>/giatoc lap &lt;名称&gt;</code>。离婚：<code>/giatoc lyhon</code>。与 NPC 成婚走蛊真人 Library 的婚礼。')}</li>
  <li>${L('<b>Huyết mạch</b> (có khi lập tộc, ký Khế Ước hoặc đầu thai vào tộc): +20% tu luyện và +20% lưu phái chủ tu. Người được mời (<code>/giatoc moi</code>) là Khách Khanh, không có huyết mạch.', '<b>Bloodline</b> (from founding, signing the Contract or reincarnating into the clan): +20% cultivation and +20% main-path gain. Invited members (<code>/giatoc moi</code>) are Guest Elders with no bloodline.', '<b>血脉</b>（立族、签契约或投胎入族获得）：修炼与主修流派增益各 +20%。受邀者（<code>/giatoc moi</code>）为客卿，无血脉。')}</li>
  <li>${L('<b>Khế Ước:</b> <code>/giatoc khe</code> viết khế ước, người ký (đọc rồi Shift + chuột phải) bị rút thọ nguyên về 0 trong 30 giây, chết giữ đồ, sống lại là thành viên.', '<b>Contract:</b> <code>/giatoc khe</code> writes it; the signer (read, then Shift + right click) has lifespan drained to 0 over 30 seconds, keeps items on death and returns as a member.', '<b>契约：</b><code>/giatoc khe</code> 书写；签署者（阅读后 Shift + 右键）寿元在 30 秒内降为 0，死亡不掉落，复活后成为成员。')}</li>
  <li>${L('<b>Đầu thai:</b> <code>/giatoc dauthai &lt;cha hoặc mẹ&gt;</code>, người đó <code>/giatoc chophep</code>. Người đầu thai chết, nằm trong tử cung 5 phút (thêm 24 giờ thật nếu phối ngẫu là NPC) rồi sinh ra cạnh cha mẹ. Mỗi cha mẹ là người chơi mất vĩnh viễn 12% thọ nguyên (15% nếu phối ngẫu là NPC).', '<b>Reincarnation:</b> <code>/giatoc dauthai &lt;parent&gt;</code>, the parent runs <code>/giatoc chophep</code>. The player dies, rests in the womb 5 minutes (plus 24 real hours if the spouse is an NPC), then is born beside the parent. A player parent permanently loses 12% lifespan (15% with an NPC spouse).', '<b>投胎：</b><code>/giatoc dauthai &lt;父或母&gt;</code>，对方 <code>/giatoc chophep</code>。投胎者死亡后在子宫中待 5 分钟（配偶为 NPC 另加 24 小时真实时间），在父母身旁出生。玩家父母永久损失 12% 寿元（配偶为 NPC 则 15%）。')}</li>
  <li>${L('<b>Công trình và thú triều:</b> gia chủ ghi tối đa 10 khu bằng <code>/giatoc congtrinh them</code>. Gia tộc có công trình thì cứ 18 giờ có thú triều (chỉ khi có người của tộc online): đợt 5 có 15 Thú Hoàng, từ đợt 6 thêm Hoang Thú. Mất quá nhiều là bị diệt môn. Hy Vọng Đài (<code>/giatoc hyvongdai</code>) cạnh Nguyên Tuyền trong 12 khối thì sinh Hy Vọng Cổ.', '<b>Estates and beast tides:</b> the head records up to 10 zones with <code>/giatoc congtrinh them</code>. A clan with estates gets a beast tide every 18 hours (only while a member is online): wave 5 brings 15 Beast Kings, from wave 6 Wild Beasts join. Losing too much destroys the clan. A Hope Terrace (<code>/giatoc hyvongdai</code>) within 12 blocks of a Primeval Spring spawns Hope Gu.', '<b>产业与兽潮：</b>族长用 <code>/giatoc congtrinh them</code> 记录最多 10 个区域。有产业的家族每 18 小时遇一次兽潮（仅族人在线时）：第 5 波有 15 只兽皇，第 6 波起加入荒兽。损失过多则灭族。希望台（<code>/giatoc hyvongdai</code>）在元泉 12 格内会生成希望蛊。')}</li>
</ul>`],
    ['sect', L('Sơn môn và nhiệm vụ đường khẩu', 'Sect mountain and hall orders', '宗门与堂口任务'), `
<ul>
  <li>${L('Tông chủ chọn kiểu sơn môn một lần: núi (<code>/tongmon kieu nui</code>) hoặc thành trên đảo (<code>/tongmon kieu thanh</code>). Công trình mở theo cấp tông: Tụ Linh Trận, Tàng Thư Các, Tàng Bảo Các, Chấp Pháp Đường, Tiếp Dẫn Đài, Thăng Tiên Đài.', 'The sect head picks the layout once: mountain (<code>/tongmon kieu nui</code>) or island city (<code>/tongmon kieu thanh</code>). Buildings unlock with sect level: Spirit Gathering Array, Scripture Pavilion, Treasure Pavilion, Enforcement Hall, Reception Terrace, Ascension Terrace.', '宗主一次性选择山门样式：山（<code>/tongmon kieu nui</code>）或岛城（<code>/tongmon kieu thanh</code>）。建筑随宗门等级解锁：聚灵阵、藏书阁、藏宝阁、执法堂、接引台、升仙台。')}</li>
  <li>${L('Tàng Bảo Các là kho thật của tông, chia tầng theo chuyển: cất đồ được điểm, lấy đồ trừ điểm. Công trình bị phá còn dưới một nửa thì ngừng hoạt động, xây lại đến 90% mới dùng được.', 'The Treasure Pavilion is the sect’s real vault, tiered by rank: depositing earns points, taking spends them. A building below half health stops working until rebuilt to 90%.', '藏宝阁是宗门真实仓库，按转数分层：存入得点数，取出扣点数。建筑损毁过半即停用，修复到 90% 才能使用。')}</li>
  <li>${L('<b>Bảng nhiệm vụ đường khẩu:</b> <code>/tongmon nhiemvu</code>. Thưởng lấy từ Quỹ tông; người có quyền rút quỹ bật treo việc (mặc định tắt). Bốn loại: Thu nạp, Săn thú, Trừ ma (cần Guzhenren Library), Tuần tra (đi qua 2–3 công trình). Mỗi người tối đa 2 việc, hạn 40 phút, xong được nguyên thạch và điểm cống hiến.', '<b>Hall order board:</b> <code>/tongmon nhiemvu</code>. Rewards come from the sect treasury; those allowed to withdraw switch posting on (off by default). Four kinds: Collect, Hunt, Exorcise (needs Guzhenren Library), Patrol (visit 2–3 buildings). Up to 2 orders each, 40-minute limit, paying primeval stones and contribution points.', '<b>堂口任务榜：</b><code>/tongmon nhiemvu</code>。奖励取自宗门库；有取款权限者开启发布（默认关闭）。四类：收集、猎兽、除魔（需蛊真人 Library）、巡逻（经过 2–3 座建筑）。每人最多 2 项，限时 40 分钟，完成得元石与贡献点。')}</li>
</ul>`],
    ['starchart', L('Tinh Bàn trên trời sao', 'Star Board under the night sky', '星空星盘'), `
<ul>
  <li>${L('<b>Tinh Không Cổ</b> (5 chuyển) mở vòm trời đêm bán kính 32 khối trong 30 giây; <b>Tinh Huỳnh Cổ</b> dùng trong đó kéo thêm 20 giây (tối đa 2 phút). <b>Tinh Bàn Cổ</b> (bàn 4×4) chỉ dùng dưới trời sao của mình; tiên cổ Tinh Bàn 6–8 chuyển dùng bàn 9×9.', '<b>Starry Sky Gu</b> (rank 5) opens a 32-block night dome for 30 seconds; <b>Star Firefly Gu</b> used inside adds 20 seconds (2 minutes max). The <b>Star Board Gu</b> (4×4 board) works only under your own starry sky; the rank 6–8 immortal Star Board uses a 9×9 board.', '<b>星空蛊</b>（五转）开启半径 32 格的夜空穹顶，持续 30 秒；其中使用<b>星萤蛊</b>延长 20 秒（最多 2 分钟）。<b>星盘蛊</b>（4×4 盘）只能在自己的星空下使用；六至八转星盘仙蛊为 9×9 盘。')}</li>
  <li>${L('Chuột phải: khắc sao vào ngôi sao đang nhìn (mỗi sao hao 4 độ bền Điểm Tinh Cổ). Chuột trái: đổi loại sao (Sao, Hố Hút, Chấn Tinh, Tinh Vân, Tinh Tường, Dời Quân). Shift + chuột phải: khắc <b>cung</b> từ các sao thường vừa khắc (12 cung). Cung ban phước cho mình và đồng minh, hoặc gọi tinh thú theo chuyển của bàn. Shift khi hết sao mới: thu bàn.', 'Right click engraves a star on the star you look at (4 durability of a Star Dotting Gu each). Left click changes the star type (Star, Black Hole, Shock Star, Nebula, Star Wall, Shift Piece). Shift + right click engraves a <b>palace</b> from the ordinary stars just placed (12 palaces). Palaces bless you and allies or summon star beasts of the board’s rank. Shift with no new stars picks the board up.', '右键：在所视星点刻星（每颗消耗点星蛊 4 点耐久）。左键：切换星类型（星、黑洞、震星、星云、星墙、移子）。Shift + 右键：用刚刻的普通星刻<b>宫</b>（12 宫）。宫可为自己和盟友赐福，或召唤与星盘同转的星兽。无新星时按 Shift 收盘。')}</li>
</ul>`],
    ['realms', L('Hầm Ngục, Thiên Cung, Thủy Cung, Sinh Tử Môn', 'Dungeon, Sky Palace, Aquarium, Gate of Life and Death', '地牢、天宫、水宫、生死门'), `
<ul>
  <li>${L('<b>Hầm Ngục 10 tầng:</b> vào bằng vé (một mình hoặc tổ đội 4 người). Mỗi lần vào là bản đồ ngẫu nhiên, cuối mỗi tầng có phòng boss; dùng vé xong chờ 30 phút. Tầng 7–10 có boss Kraken, Minh Giới Kỵ Sĩ, Sa Trùng, Viêm Long; mỗi đòn boss trừ phần trăm máu tối đa. Lệnh <code>/hamnguc</code>.', '<b>10-floor Dungeon:</b> enter with a ticket (solo or a party of 4). Each run is a random map with a boss room at the end of each floor; 30-minute cooldown after a ticket. Floors 7–10 hold Kraken, Netherworld Knight, Sand Worm and Flame Dragon; each boss hit removes a percentage of max health. Command <code>/hamnguc</code>.', '<b>十层地牢：</b>凭票进入（单人或四人队）。每次随机地图，每层尽头为 Boss 房；用票后冷却 30 分钟。7–10 层有海怪、冥界骑士、沙虫、炎龙；Boss 每击扣最大生命百分比。命令 <code>/hamnguc</code>。')}</li>
  <li>${L('<b>Thiên Cung:</b> cung điện bay giữa lục địa 1536×1536 (hồ, sông, núi đá vôi, rừng tre và anh đào, 5 làng, thị trấn, Thiên Thê). <code>/thiencung</code> tới quảng trường, <code>/thiencung cung</code> tới cung, <code>/thiencung thoat</code> để về.', '<b>Sky Palace:</b> a flying palace over a 1536×1536 continent (lakes, rivers, limestone hills, bamboo and cherry woods, 5 villages, a town, the Sky Ladder). <code>/thiencung</code> goes to the plaza, <code>/thiencung cung</code> to the palace, <code>/thiencung thoat</code> returns.', '<b>天宫：</b>悬浮于 1536×1536 大陆之上的宫殿（湖、河、石灰岩山、竹林与樱林、5 个村庄、城镇、天梯）。<code>/thiencung</code> 到广场，<code>/thiencung cung</code> 到宫殿，<code>/thiencung thoat</code> 返回。')}</li>
  <li>${L('<b>Thủy Cung:</b> công viên dưới biển có đồ lặn và bình oxi (phím K), đồ bơi, vé, nhà hàng, cửa hàng (trả bằng Nguyên Thạch hoặc Nguyên Lão Cổ), cá voi khổng lồ biểu diễn và Thánh Khúc Biển Sâu (đuôi tiên cá).', '<b>Aquarium:</b> an undersea park with diving gear and oxygen tank (K), swimwear, tickets, a restaurant, shops (paid in primeval stones or Primeval Elder Gu), a giant performing whale and the Deep Sea Hymn (mermaid tail).', '<b>水宫：</b>海底乐园，有潜水装备与氧气瓶（K 键）、泳装、门票、餐厅、商店（以元石或元老蛊付款）、表演的巨鲸与深海圣曲（人鱼尾）。')}</li>
  <li>${L('<b>Sinh Tử Môn:</b> từ 3 chuyển, 30 phút một lần: <code>/sinhtumon</code>. Luyện hồn ở Lạc Phách Cốc, hồi hồn ở Hồ An Hồn.', '<b>Gate of Life and Death:</b> from rank 3, once per 30 minutes: <code>/sinhtumon</code>. Train the soul in Fallen Soul Valley, restore it at Soul Rest Lake.', '<b>生死门：</b>三转起，每 30 分钟一次：<code>/sinhtumon</code>。在落魄谷炼魂，在安魂湖回魂。')}</li>
</ul>`]];
  return `<h1>${L('Thế giới & hệ thống', 'World & systems', '世界与系统')}</h1>
<p>${sections.map(s => `<a class="tag" href="#/world/${s[0]}">${s[1]}</a>`).join(' ')}</p>
${sections.map(s => `<h2 id="${s[0]}">${s[1]}</h2>${s[2]}`).join('')}`;
};
