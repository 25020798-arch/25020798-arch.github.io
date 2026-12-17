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
    'Đây là wiki của <b>chanvokiem global</b> (NeoForge 1.21.1), bản mở rộng cho mod Cổ Chân Nhân (guzhenren_cotien). Mọi con số và tên gọi đều lấy trực tiếp từ mã nguồn của mod.',
    'This is the wiki for <b>chanvokiem global</b> (NeoForge 1.21.1), an addon for the Gu Zhen Ren mod (guzhenren_cotien). Every number and name here comes straight from the mod’s source code.',
    '这里是 <b>chanvokiem global</b>（NeoForge 1.21.1）的维基。本模组是蛊真人模组（guzhenren_cotien）的附属，所有数据和名称都直接取自模组源码。')}</p>
</section>
<h2>${L('Tra cứu', 'Browse', '查阅')}</h2>
<div class="grid">
  ${card('#/gu', L('Cổ trùng', 'Gu worms', '蛊虫'), L('Kiếm, Tinh, Mộng, Tín, Nguyệt đạo', 'Sword, Star, Dream, Information and Moon paths', '剑、星、梦、信、月五道'), count('gu') + ' ' + L('cổ', 'Gu', '只蛊'))}
  ${card('#/moves', L('Sát chiêu', 'Killer moves', '杀招'), L('Đặt cổ thế nào trên bảng bát quái', 'Where each Gu goes on the eight-trigram board', '每只蛊在八卦盘上怎么摆'), W.moves.length + ' ' + L('chiêu (tính cả các bậc)', 'entries (each rank counted)', '条（各转分别计算）'))}
  ${card('#/pham', L('Phàm đạo sát chiêu', 'Mortal killer-move scrolls', '凡道杀招蛊卷'), L('80 cổ quyển từ tam đến ngũ chuyển, đặt cổ vào ô nào cũng được', '80 scrolls of rank 3 to 5; the Gu can go in any slot', '80 张三至五转蛊卷，蛊放哪一格都行'), W.pham.length + ' ' + L('chiêu', 'moves', '招'))}
  ${card('#/formations', L('Kiếm trận', 'Sword formations', '剑阵'), L('Đồ hình, điều kiện và cách lấy', 'Charts, requirements and how to get them', '阵图、要求和获取方法'), W.forms.length + ' ' + L('trận + Vô Danh', 'formations + Nameless', '座阵 + 无名阵'))}
  ${card('#/bestiary', L('Quái trong mod', 'Bestiary', '异兽图鉴'), L('Nguyệt thú, tinh thú, thú hoàng 6–8 chuyển, kiếm tu, thú trong mộng', 'Moon beasts, star beasts, rank 6–8 beast emperors, sword cultivators and dream creatures', '月兽、星兽、六至八转兽皇、剑修、梦中异兽'))}
  ${card('#/biomes', L('Biome và cơ chế', 'Biomes and rules', '地域与机制'), L('Năm vùng đất mới và luật riêng của mỗi nơi', 'The five new lands and the rules of each', '五片新地域和各自的规则'))}
  ${card('#/beasts', L('Máy tính quái thú', 'Beast calculator', '兽类计算器'), L('Máu, giáp, sát thương, đồ rơi theo cấp và độ khó', 'Health, armour, damage and drops by level and difficulty', '查看各等级、各难度下的生命、护甲、伤害和掉落'))}
  ${card('#/refine', L('Luyện cổ', 'Gu refining', '炼蛊'), L('Cách luyện, tỉ lệ thành công và cổ phương', 'How refining works, success odds and recipes', '怎么炼、成功率多高、蛊方哪里来'))}
  ${card('#/layout', L('Cách sắp xếp', 'Arrangements', '摆放方法'), L('Ô luyện cổ, bảng sát chiêu, đồ hình kiếm trận và ngũ hành', 'Refining slots, the killer-move board, formation charts and the five phases', '炼蛊格、杀招盘、剑阵图和五行'))}
  ${card('#/materials', L('Cổ tài', 'Materials', '蛊材'), L('Dùng để làm gì, kiếm ở đâu', 'What they’re for and where to find them', '有什么用、去哪里找'), count('mat') + ' ' + L('loại của mod', 'from this addon', '种（本附属）'))}
  ${card('#/commands', L('Câu lệnh', 'Commands', '指令'), L('Cho người chơi và quản trị', 'For players and operators', '玩家和管理员指令'))}
  ${card('#/world', L('Thế giới & hệ thống', 'World & systems', '世界与系统'), L('Công huân, truy sát, Trường Thành, trăng và mộng', 'Merit, hunters, the Great Wall, moons and dreams', '功勋、追杀、长城、月相和梦境'))}
</div>
<h2>${L('Người mới bắt đầu', 'Getting started', '新手入门')}</h2>
<ol>
  <li>${L('Mod này dùng chung hệ thống với Cổ Chân Nhân: tu vi, chân nguyên, niệm đầu và Luyện Cổ.', 'The addon runs on Gu Zhen Ren’s own systems: cultivation rank, primeval essence, thoughts and Gu refining.', '本附属沿用蛊真人原有的体系：修为、真元、念头和炼蛊。')}</li>
  <li>${L('Cổ phương Kiếm đạo có thể ghép từ tàn phương do dã thú chuyển 3–5 rơi ra, hoặc tự suy toán trên bảng luyện cổ.', 'You get recipes from the fragments that rank 3–5 wild beasts drop, or work them out yourself on the refining board.', '蛊方可以靠三至五转野兽掉落的残方凑齐，也可以在炼蛊界面自己推算。')} <a href="#/refine">${L('Xem cách luyện', 'How refining works', '看看怎么炼蛊')}</a></li>
  <li>${L('Cho cổ ăn: cầm thức ăn ở tay phụ rồi nhấn <b>Shift + chuột phải</b>. Cổ đói thì không dùng được.', 'To feed a Gu, hold its food in your off hand and press <b>Shift + right click</b>. A hungry Gu won’t work.', '喂蛊：副手拿着食物，按 <b>Shift+右键</b>。蛊饿着就用不了。')}</li>
  <li>${L('Sau đó hãy ghép sát chiêu, lập kiếm trận và lên Kiếm Khí Trường Thành kiếm công huân.', 'From there, put together killer moves, raise sword formations and earn merit on the Sword Qi Great Wall.', '之后就可以组杀招、布剑阵，再去剑气长城挣功勋。')}</li>
</ol>`;
};

/* ---------------------------------------------------------------- refining */
const SUCCESS_BASE = [90, 80, 70, 40, 20, 15, 10, 5];
const SUCCESS_SCHOOL = [0.5, 0.2, 0.1, 0.05, 0.025, 0.015, 0.01, 0.005];

PAGES.refine = function () {
  return `
<h1>${L('Luyện cổ', 'Gu refining', '炼蛊')}</h1>
<p class="lead">${L('Việc luyện diễn ra trên bảng Luyện Cổ của Cổ Chân Nhân: cổ phương đặt ở ô cuộn, cổ tài đặt vào đúng vị trí trong tám ô.', 'Refining happens on Gu Zhen Ren’s refining board: the recipe goes in the scroll slot, and each material goes in its own place among the eight slots.', '炼蛊在蛊真人的炼蛊界面上进行：蛊方放进卷轴格，蛊材按规定位置放进八个格子。')}</p>

<h2>${L('Các bước', 'Steps', '步骤')}</h2>
<ol>
  <li>${L('Đặt <b>cổ phương</b> vào ô cuộn.', 'Put the <b>Gu recipe</b> in the scroll slot.', '将<b>蛊方</b>放入卷轴格。')}</li>
  <li>${L('Tám ô nguyên liệu được đánh tên từ <b>Một</b> đến <b>Tám</b>. Phải đặt đúng ô và <b>đúng số lượng</b>, ô không dùng thì để trống.', 'The eight material slots are numbered <b>One → Eight</b>. Use the exact slot and the <b>exact count</b>, and leave unused slots empty.', '八个蛊材格编号<b>一至八</b>。位置要放对，<b>数量要分毫不差</b>，用不到的格子空着。')}</li>
  <li>${L('Tu vi của bạn phải bằng hoặc cao hơn chuyển của cổ phương.', 'Your rank must be at least the rank of the recipe.', '你的转数不能低于蛊方的转数。')}</li>
  <li>${L('Bấm luyện rồi <b>giữ nguyên màn hình</b>. Mỗi phần trăm mất 1,5 giây, cả lò là 150 giây.', 'Start the refine and <b>keep the screen open</b>. Each percent takes 1.5 s, so a full run takes 150 s.', '开炼后<b>别关界面</b>。每 1% 要 1.5 秒，炼完一炉要 150 秒。')}</li>
  <li>${L('Với cổ tài chia chặng, đợi thanh tiến độ tới mốc <code>x%</code> rồi mới bỏ vào. Để quá <code>x+20%</code> là hỏng lò.', 'Some materials are added in stages: put them in once the bar reaches <code>x%</code>. Go past <code>x+20%</code> and the refine fails.', '有些蛊材要分段投入：进度到 <code>x%</code> 时放进去，过了 <code>x+20%</code> 还没放，这一炉就废了。')}</li>
</ol>
<div class="box warn"><p><b>${L('Lưu ý:', 'Careful:', '注意：')}</b> ${L(
  'Nguyên liệu bị tiêu ngay khi bắt đầu luyện. Nếu thất bại, chỉ cổ có phù phép Bản Mệnh Cổ (ben_ming_gu) hoặc phù phép giữ lại khi luyện (lian_gu_shi_bao_liu) được trả về.',
  'Materials are used up the moment you start. If the refine fails, you only get back a Gu that carries the Ben Ming (life-bound) enchantment (ben_ming_gu) or the keep-while-refining enchantment (lian_gu_shi_bao_liu).',
  '一开炼蛊材就没了。即使失败，也只有带“本命蛊”（ben_ming_gu）或“炼蛊时保留”（lian_gu_shi_bao_liu）附魔的蛊能拿回来。')}</p></div>

<h2>${L('Tỉ lệ thành công', 'Success chance', '成功率')}</h2>
<p>${L('Tỉ lệ = tỉ lệ gốc + điểm Luyện đạo × hệ số + thưởng (mỗi điểm thưởng là 1%).', 'Chance = base + Refinement path points × factor + bonus (each bonus point adds 1%).', '成功率 = 基础值 + 炼道点数 × 系数 + 加成（每点加成算 1%）。')}</p>
<div class="box calc">
  <label>${L('Chuyển cổ phương', 'Recipe rank', '蛊方转数')} <select id="c-rank">${[1,2,3,4,5,6,7,8].map(r => `<option value="${r}">${r}</option>`).join('')}</select></label>
  <label>${L('Điểm Luyện đạo', 'Refinement path points', '炼道点数')} <input id="c-pts" type="number" min="0" step="100" value="0"></label>
  <label>${L('Thưởng (%)', 'Bonus (%)', '加成（%）')} <input id="c-bonus" type="number" min="0" step="1" value="0"></label>
  <span>${L('Thành công', 'Success', '成功率')}: <span class="result" id="c-out"></span></span>
</div>
${table([L('Chuyển', 'Rank', '转数'), L('Gốc', 'Base', '基础'), L('Mỗi điểm Luyện đạo', 'Per Refinement point', '每点炼道'), L('Ví dụ: 1.000 điểm', 'With 1,000 points', '1000 点时')],
  SUCCESS_BASE.map((b, i) => [i + 1, b + '%', '+' + SUCCESS_SCHOOL[i] + '%', Math.min(100, b + 1000 * SUCCESS_SCHOOL[i]) + '%']))}

<h2>${L('Thành thì được gì, bại thì mất gì', 'Rewards and penalties', '成败的收益和代价')}</h2>
<ul>
  <li>${L('Thành công: +20 Luyện đạo.', 'Success: +20 Refinement path.', '成功：炼道+20。')}</li>
  <li>${L('Thất bại thì bị phản phệ = chuyển của bạn × hệ số của cổ phương (chuyển 1 → 5; chuyển 2, 3, 4 → 10; từ chuyển 5 trở lên → 1000).', 'Failing causes backlash equal to your rank × a figure set by the recipe: 5 for rank 1, 10 for ranks 2 to 4, 1000 for rank 5 and above.', '失败会遭反噬，数值 = 你的转数 × 蛊方系数（一转蛊方为 5，二至四转为 10，五转及以上为 1000）。')}</li>
  <li>${L('Nếu lỡ một chặng (hoặc lò đầy 100% mà vẫn thiếu chặng) thì phản phệ là chuyển của bạn × 10, thay cho mức ở trên.', 'If you miss a stage, or the bar hits 100% with a stage still unfed, the backlash is your rank × 10 instead.', '如果漏投了某一段（或者进度满了 100% 还缺料），反噬改按你的转数 × 10 计算。')}</li>
  <li>${L('Lần nào thất bại, hồn phách hiện tại cũng tụt xuống còn (hồn tối đa − 10 × chuyển của bạn).', 'Any failure also drops your current soul to your maximum soul minus 10 × your rank.', '另外，每次失败当前魂魄都会降到“魂魄上限 − 10×你的转数”。')}</li>
</ul>

<h2>${L('Lấy cổ phương', 'Getting recipes', '获取蛊方')}</h2>
<div class="cols">
  <div class="box">
    <h3>${L('Suy toán cổ phương', 'Deducing a recipe', '推算蛊方')}</h3>
    <p>${L('Mở bảng cổ phương trống của Cổ Chân Nhân, đặt đúng <b>loại</b> nguyên liệu của chặng đầu vào tám ô rồi bấm Xác nhận. Mỗi lần thử tốn một cổ phương trống. Nếu cách xếp khớp với nhiều cổ phương, bạn nhận ngẫu nhiên một trong số đó.', 'Open Gu Zhen Ren’s blank-recipe board, fill the eight slots with the right <b>kinds</b> of first-stage materials and press Confirm. Each attempt uses up one blank recipe. If your layout matches several recipes, you get one of them at random.', '打开蛊真人的空白蛊方界面，把第一阶段的蛊材按<b>种类</b>摆进八格，然后点确认。每次推算消耗一张空白蛊方。如果这个摆法对得上好几张蛊方，会随机给你一张。')}</p>
  </div>
  <div class="box">
    <h3>${L('Cổ tàn phương', 'Recipe fragments', '蛊方残方')}</h3>
    <p>${L('Tàn phương nhặt được đã lĩnh ngộ sẵn 50%. Nhấn chuột phải để mở <b>Tủ Suy Toán</b> và để tàn phương ở ô cuộn cho tới khi đạt 100%, khi đó nó thành cổ phương hoàn chỉnh.', 'A fragment starts out 50% understood. Right click to open the <b>Deduction Cabinet</b> and leave it in the scroll slot until it reaches 100% and becomes a full recipe.', '残方到手时已经领悟了 50%。右键打开<b>推演柜</b>，把它放在卷轴格里，等到 100% 就成了完整蛊方。')}</p>
  </div>
  <div class="box">
    <h3>${L('Rơi từ dã thú', 'Drops from wild beasts', '野兽掉落')}</h3>
    ${table([L('Chuyển dã thú', 'Beast rank', '兽转数'), L('Tàn phương', 'Fragment', '残方'), L('Cổ trùng', 'The Gu itself', '蛊虫本体')], [['3', '1.5%', '0.2%'], ['4', '2%', '0.15%'], ['5+', '3%', '0.1%']])}
    <p>${L('Chỉ tính khi người chơi hạ dã thú. Quái vanilla và NPC không rơi.', 'Only wild beasts killed by a player count. Vanilla mobs and NPCs drop nothing.', '只有玩家亲手击杀野兽才算，原版怪物和 NPC 不掉。')}</p>
  </div>
  <div class="box">
    <h3>${L('Đổi bằng công huân', 'Buy with merit', '功勋兑换')}</h3>
    <p>${L('Công Huân Quan bán cổ phương phàm đạo của mọi lưu phái, tới ngũ chuyển, giá 8 / 15 / 30 / 45 / 75 công huân ứng với chuyển 1–5.', 'Mortal recipes of every path, up to rank 5, cost 8 / 15 / 30 / 45 / 75 merit for ranks 1–5.', '各流派的凡道蛊方（最高五转）都能用功勋换，一至五转依次为 8 / 15 / 30 / 45 / 75 功勋。')} <a href="#/world">${L('Xem Công Huân', 'About merit', '功勋详情')}</a></p>
  </div>
</div>

<h2>${L('Nâng chuyển cổ', 'Ranking up a Gu', '蛊虫升转')}</h2>
<p>${L('Một số cổ có thể lên chuyển: ghép hai con cùng loại ở chuyển dưới, kèm thêm cổ tài. Cổ mới gây sát thương theo chuyển mới, hiệu ứng kéo dài thêm 25% cho mỗi chuyển tăng, tối đa ngũ chuyển.', 'Some Gu can rank up: combine two of the same Gu from one rank below, plus materials. The new Gu deals damage for its new rank, and its effects last 25% longer per rank gained, up to rank 5.', '有些蛊可以升转：用两只低一转的同种蛊加上蛊材炼成。伤害按新转数算，效果时间每升一转延长 25%，最高到五转。')}</p>

<h2>${L('Tiên cổ', 'Immortal Gu', '仙蛊')}</h2>
<p>${L('Tiên cổ phương được luyện tại <b>Luyện Cổ Đàn</b> của Cổ Tiên và tốn tiên nguyên. Mỗi nguyên liệu có số lượng riêng, chỉ bỏ vào được khi tiến độ đạt mốc tối thiểu, và có loại đòi người luyện đủ chuyển. Chi tiết xem ở trang của từng tiên cổ.', 'Immortal recipes are refined at a Gu Immortal’s <b>Gu Refining Altar</b> and cost immortal essence. Each ingredient has its own count and a progress mark before which it can’t be added; some also require a minimum rank. See each immortal Gu’s page for details.', '仙蛊蛊方要在蛊仙的<b>炼蛊坛</b>上炼，会消耗仙元。每种材料各有数量，进度达到指定值后才能投入，有些还要求炼蛊者达到一定转数。具体见各仙蛊页面。')}</p>
<div class="box warn"><p><b>${L('Hạn chế của bản global:', 'Global edition limits:', 'global 版限制：')}</b> ${L(
  'Theo mô tả trong game, cổ tài tiên của Tín đạo và Mộng đạo rơi từ Tiên Thú. Bản global lại không có Tiên Thú, nên những cổ tài này hiện <b>chưa kiếm được ở đâu</b>, và tiên cổ của hai đạo này chưa luyện được. Các lò luyện lớn (Luyện Cổ Đài, Địa Hỏa, binh Tiên Hỏa) cũng không có trong bản này.',
  'The in-game text says the immortal materials of the Information and Dream paths drop from immortal beasts. The global edition has no immortal beasts, so those materials currently <b>can’t be obtained</b> and neither can the immortal Gu of these two paths. The large refining furnaces (refining terrace, earth fire, immortal-fire vessel) aren’t in this edition either.',
  '游戏内说明写着信道和梦道的仙材由仙兽掉落，可 global 版里根本没有仙兽，所以这些仙材目前<b>拿不到</b>，这两道的仙蛊也就炼不出来。大型炼炉（炼蛊台、地火、仙火器）本版同样没有。')}</p></div>

<h2>${L('Chế tạo trên bàn thường', 'Crafting-table recipes', '工作台配方')}</h2>
${W.crafting.map(c => `<div class="box"><p><b>${ref(c.result)}</b>${c.shapeless ? ` <span class="tag">${L('xếp tự do', 'shapeless', '无序合成')}</span>` : ''}</p>
  <div class="slots" style="grid-template-columns:repeat(3,minmax(0,120px))">${c.grid.map(id => id ? `<div class="slot">${ic(id)}${ref(id, true)}</div>` : '<div class="slot empty"></div>').join('')}</div></div>`).join('')}
<p><a href="#/gu">${L('→ Tìm cổ phương của từng cổ', '→ Look up each Gu’s recipe', '→ 查各种蛊的蛊方')}</a></p>`;
};

/* ---------------------------------------------------------------- arrangements */
PAGES.layout = function () {
  const G = [['Càn', 'Qian', '乾'], ['Tốn', 'Xun', '巽'], ['Khảm', 'Kan', '坎'], ['Cấn', 'Gen', '艮'], ['Khôn', 'Kun', '坤'], ['Chấn', 'Zhen', '震'], ['Ly', 'Li', '离'], ['Đoài', 'Dui', '兑']];
  return `
<h1>${L('Cách sắp xếp', 'How to arrange', '摆放方法')}</h1>

<h2 id="furnace">${L('1. Ô luyện cổ', '1. Refining slots', '一、炼蛊格')}</h2>
<p>${L('Gồm một ô cuộn để đặt cổ phương và tám ô nguyên liệu đánh số từ Một đến Tám. Nguyên liệu nào nằm ở ô nào thì xem ở trang của từng cổ.', 'There is one scroll slot for the recipe and eight material slots numbered One to Eight. Each Gu’s page shows which material goes where.', '一个卷轴格放蛊方，八个蛊材格从一到八编号。哪种蛊材放哪一格，见各蛊页面。')}</p>
<div class="slots">${[1,2,3,4,5,6,7,8].map(n => `<div class="slot empty"><i>${L('Ô', 'Slot', '格')} ${n}</i></div>`).join('')}</div>

<h2 id="board">${L('2. Bảng sát chiêu (bát quái)', '2. Killer-move board (eight trigrams)', '二、杀招盘（八卦）')}</h2>
<ol>
  <li>${L('Đặt <b>cổ quyển sát chiêu</b> vào ô cuộn.', 'Put the <b>killer move scroll</b> in the scroll slot.', '将<b>杀招蛊卷</b>放入卷轴格。')}</li>
  <li>${L('<b>Âm Ngư</b> và <b>Dương Ngư</b> là chỗ của hai cổ hạch tâm.', 'The two core Gu go in the <b>Yin Fish</b> and <b>Yang Fish</b> slots.', '两只核心蛊分别放在<b>阴鱼</b>和<b>阳鱼</b>。')}</li>
  <li>${L('Tám ô quẻ dành cho cổ phụ. Chiêu nào ghi “thứ tự nào cũng được” thì đặt vào quẻ nào cũng được.', 'The eight trigram slots are for the supporting Gu. If a move says “any order”, it doesn’t matter which trigram each one goes in.', '八个卦位放辅蛊。标着“顺序不限”的杀招，放哪个卦位都行。')}</li>
  <li>${L('Bấm <b>Xác nhận</b>, rồi thi triển bằng các phím <b>Z / X / C / V</b>.', 'Press <b>Confirm</b>, then cast with <b>Z / X / C / V</b>.', '点<b>确认</b>，之后按 <b>Z / X / C / V</b> 施展。')}</li>
</ol>
${board({ scroll: L('Cổ quyển', 'Scroll', '蛊卷'), yin: L('Cổ hạch tâm 1', 'Core Gu 1', '核心蛊一'), yang: L('Cổ hạch tâm 2', 'Core Gu 2', '核心蛊二'), tri: G.map(() => L('Cổ phụ', 'Support Gu', '辅蛊')) })}
<ul>
  <li>${L('Mỗi lần dùng chiêu, cổ bị hao độ bền. Chỉ cần một con đói là chiêu không phát.', 'Each cast wears down the Gu, and if one of them is hungry the move won’t fire.', '每放一次杀招，蛊的耐久都会下降；只要有蛊饿着，杀招就放不出来。')}</li>
  <li>${L('Vạn Kiếm Quy Tông mở thêm 64 ô kiếm cổ; Vạn Kiếm Quy Tâm mở thêm 16 ô tiên cổ.', 'Myriad Swords Return to the Sect opens 64 more slots for sword Gu; Myriad Swords Return to the Heart opens 16 more for immortal Gu.', '万剑归宗额外开放 64 个剑蛊格，万剑归心额外开放 16 个仙蛊格。')}</li>
  <li>${L('Riêng Kiếm Độn Trảm không cần xếp lên bảng, chỉ cần các cổ nằm trong túi đồ.', 'Sword Escape Slash doesn’t use the board; you only need the Gu in your inventory.', '剑遁斩不用摆盘，蛊放在背包里就行。')}</li>
</ul>

<h2 id="chart">${L('3. Đồ hình kiếm trận', '3. Sword formation chart', '三、剑阵图')}</h2>
<ul>
  <li>${L('Kiếm Trận Đồ chế trên bàn chế tạo thường. Nhấn <b>chuột phải</b> để mở, <b>Shift + chuột phải</b> để khởi hoặc thu trận.', 'You craft the Sword Formation Chart on a crafting table. <b>Right click</b> opens it; <b>Shift + right click</b> starts or stops the formation.', '剑阵图用工作台合成。<b>右键</b>打开，<b>Shift+右键</b>启阵或收阵。')}</li>
  <li>${L('<b>Tâm trận</b> phải là cổ Kiếm đạo, không đói và đủ chuyển mà bản trận yêu cầu. Số tâm tối đa bằng số nhỏ nhất trong ba số: 8, chuyển của bạn, bậc trận + 1.', '<b>Core slots</b> take Sword Path Gu that aren’t hungry and meet the version’s rank requirement. The maximum number of cores is the smallest of 8, your rank, and formation grade + 1.', '<b>阵心</b>只能放剑道蛊，蛊不能饿着，转数要达到该版本要求。阵心数量上限取三者中最小值：8、你的转数、阵阶+1。')}</li>
  <li>${L('<b>Vị trí trên đồ</b> đặt được kiếm thường hoặc cổ chuyển 1–5, không đặt được tiên cổ. Bậc 0 có 4 chỗ, mỗi bậc tăng gấp đôi, tới 1024 chỗ, chia thành các vòng 4, 4, 8, 16…', '<b>Chart places</b> take ordinary swords or rank 1–5 Gu, never immortal Gu. Grade 0 has 4 places and each grade doubles that, up to 1024, arranged in rings of 4, 4, 8, 16…', '<b>阵位</b>可以放普通剑或一至五转蛊，不能放仙蛊。零阶有 4 个位置，每升一阶翻一倍，最多 1024 个，按 4、4、8、16… 分圈排列。')}</li>
  <li>${L('Các nút trên đồ phải cân nhau: nút nhẹ nhất phải bằng ít nhất 70% nút nặng nhất.', 'Nodes must be balanced: the lightest has to be at least 70% of the heaviest.', '各阵眼要保持均衡：最轻的不能低于最重的 70%。')}</li>
  <li>${L('Vòng bị trừ lực nếu không đồng đều: phù phép khác nhau −15%, loại kiếm khác nhau −15%, trộn cổ với kiếm −20%, cổ khác chuyển −15%.', 'A ring loses power when it’s uneven: mixed enchantments −15%, mixed sword types −15%, Gu mixed with swords −20%, mixed Gu ranks −15%.', '一圈之内不整齐会削弱威力：附魔不一 −15%，剑的种类不一 −15%，蛊和剑混放 −20%，蛊的转数不一 −15%。')}</li>
  <li>${L('Muốn xếp thử, quản trị có thể dùng <code>/kiemtran napday</code>.', 'For testing, operators can fill a chart with <code>/kiemtran napday</code>.', '想试阵的话，管理员可以用 <code>/kiemtran napday</code> 一键填满阵图。')}</li>
</ul>
<h3>${L('Ngũ hành giữa các kiếm trong trận', 'The five phases between swords', '阵中剑的五行')}</h3>
${phaseChart()}
<p>${L('Mỗi kiếm trong Bát Kiếm mang một hành: Bàn Sơn và Tồi Thành thuộc Thổ, Đoạn Giang thuộc Thủy, Hàng Yêu thuộc Mộc, Sắc Thần và Trích Tinh thuộc Hỏa, còn lại thuộc Kim.', 'Each of the eight swords has a phase: Mountain-Moving and City-Breaking are Earth, River-Severing is Water, Demon-Subduing is Wood, God-Decreeing and Star-Plucking are Fire, and the rest are Metal.', '八剑各有五行：搬山、摧城属土，断江属水，降妖属木，敕神、摘星属火，其余属金。')}</p>
${table([L('Quan hệ', 'Relation', '关系'), L('Hệ số', 'Effect', '影响')], [
  [L('Cạnh nhau cùng hành', 'Same phase, neighbours', '相邻同属'), '+10%'],
  [L('Cạnh nhau khác hành nhưng không sinh khắc', 'Neighbours with no feeding or overcoming', '相邻且无生克'), '−5%'],
  [L('Cạnh nhau tương khắc', 'Neighbours that overcome', '相邻相克'), '−20%'],
  [L('Vòng trong sinh vòng ngoài', 'Inner feeds outer', '内生外'), '+10%'],
  [L('Vòng ngoài sinh vòng trong', 'Outer feeds inner', '外生内'), '−5%'],
  [L('Trong khắc ngoài', 'Inner overcomes outer', '内克外'), '−20%'],
  [L('Ngoài khắc trong', 'Outer overcomes inner', '外克内'), '−10%']])}
<p>${L('Hệ số chung của trận bằng 1 cộng trung bình của tất cả quan hệ.', 'The formation’s overall multiplier is 1 plus the average of all these relations.', '剑阵总系数 = 1 + 所有关系的平均值。')}</p>`;
};

/* ---------------------------------------------------------------- commands */
PAGES.commandList = [
  { group: ['Người chơi', 'Players', '玩家'], cmds: [
    ['/conghuan', ['Xem công huân của mình.', 'Show your merit.', '查看自己的功勋。']],
    ['/kiemtran', ['Mở và xem kiếm trận.', 'Check your sword formations.', '查看剑阵。']],
    ['/vungdac', ['Danh sách vùng đặc biệt gần nhất (chỉ thế giới Ngũ Vực).', 'Nearest special biomes (Five Regions worlds only).', '列出最近的特殊地域（仅限五域世界）。']],
    ['/daoduc', ['Xem điểm đạo đức (−100…100).', 'Show your morality (−100…100).', '查看道德值（−100…100）。']],
    ['/dokho', ['Xem và chỉnh bảng độ khó (khi chơi đơn).', 'Open the difficulty board (single player).', '打开难度面板（单人）。']],
    ['/dokho xem', ['Xem độ khó đang dùng.', 'Show the current difficulty.', '查看当前难度。']],
    ['/tusat', ['Tự kết liễu (game sẽ hỏi lại).', 'End your own life in game (asks you to confirm).', '自尽（会要求确认）。']],
    ['/tusat xacnhan', ['Xác nhận tự kết liễu.', 'Confirm the command above.', '确认自尽。']],
    ['/tusat chedo', ['Bật/tắt bước xác nhận.', 'Toggle the confirmation step.', '开关确认步骤。']],
    ['/monggioi', ['Xem tỉ lệ vào Mộng giới.', 'Dream Realm chance.', '查看入梦几率。']],
    ['/monggioi tinh', ['Tỉnh giấc, rời Mộng giới.', 'Wake up and leave the Dream Realm.', '醒来离开梦界。']],
    ['/nguyet', ['Xem trăng hiện tại, còn mấy ngày và nơi giam trăng.', 'Show the current moon, days left and the moon prison.', '查看当前月相、剩余天数和囚月之地。']],
    ['/truongthanh khac <chữ Hán>', ['Khắc chữ lên Trường Thành (phải từng hạ dã thú lục chuyển trở lên).', 'Carve a character on the Wall (unlocked by slaying a rank 6+ wild beast).', '在长城上刻字（斩过六转以上野兽才能用）。']],
    ['/truongthanh xem', ['Xem trước khung khắc.', 'Preview the carving frame.', '预览刻字框。']],
    ['/truongthanh quyen', ['Số lượt khắc còn lại.', 'Carving rights left.', '剩余刻字次数。']],
    ['/truyna', ['Xem mình có bị truy nã không.', 'Check whether you have a warrant on you.', '查看自己是否被通缉。']],
    ['/danhvong', ['Xem danh vọng.', 'Show your fame.', '查看声望。']],
    ['/tangkim', ['Xem số sao Tàng Kim Lệnh.', 'Show your Treasury Warrant stars.', '查看自己的藏金令星数。']],
    ['/mienan [nguyenthach]', ['Nộp nguyên thạch để xóa sao (10.000 mỗi sao).', 'Pay primeval stones to clear stars (10,000 each).', '交元石消星（每星 10000）。']],
    ['/tamhoan [nguyenthach]', ['Nộp nguyên thạch để hoãn truy sát một giờ.', 'Pay primeval stones to hold off the hunt for an hour.', '交元石换一小时免追杀。']]
  ]},
  { group: ['Quản trị (OP cấp 2)', 'Operators (permission level 2)', '管理员（权限等级2）'], cmds: [
    ['/conghuan doi', ['Mở đổi công huân ở bất cứ đâu.', 'Open the merit exchange anywhere.', '任意地点打开功勋兑换。']],
    ['/conghuan cho <nguoi> <so>', ['Cộng công huân.', 'Give merit.', '给予功勋。']],
    ['/conghuan quan', ['Đặt Công Huân Quan.', 'Place a Merit Officer.', '放置功勋官。']],
    ['/conghuan quan xoa', ['Gỡ Công Huân Quan gần nhất (trong 16 khối).', 'Remove the nearest Merit Officer (within 16 blocks).', '移除最近的功勋官（16格内）。']],
    ['/kiemtran napday [tran] [loai]', ['Tự xếp đầy trận đồ đang cầm. tran: truong_xa, nhi_long, … hoặc vo_danh. loai: congphat, xuyenpha, hotro, hoiphuc, phongthu.', 'Auto-fill the chart you’re holding. tran: truong_xa, nhi_long, … or vo_danh. loai: congphat (attack), xuyenpha (pierce), hotro (support), hoiphuc (heal), phongthu (guard).', '自动填满手持阵图。tran：truong_xa、nhi_long……或 vo_danh；loai：congphat（攻）、xuyenpha（破）、hotro（辅）、hoiphuc（疗）、phongthu（守）。']],
    ['/kiemtran hoc <tran|tatca>', ['Cho học trận (tatca = tất cả).', 'Learn a formation (tatca = all).', '习得剑阵（tatca = 全部）。']],
    ['/daoduc dat <nguoi> <-100..100>', ['Đặt điểm đạo đức.', 'Set morality.', '设置道德值。']],
    ['/dokho dat <tuychon> <0..5>', ['Đặt một mục độ khó.', 'Set one difficulty option.', '设置某项难度。']],
    ['/dokho macdinh', ['Đưa độ khó về mặc định.', 'Reset difficulty.', '恢复默认难度。']],
    ['/thientu', ['Lệnh gốc của nhóm lệnh thiên tư (xem các lệnh bên dưới).', 'Base command for the aptitude commands below.', '天资指令的主指令（子指令见下）。']],
    ['/thientu dat <nguoi> <1..6>', ['Đặt thiên tư.', 'Set aptitude grade.', '设置天资。']],
    ['/thientu boc <nguoi>', ['Cho rút lại thiên tư.', 'Reroll aptitude.', '重新抽取天资。']],
    ['/mongcanh chon <token> <1..6>', ['Lệnh nội bộ, tự chạy khi bạn bấm lựa chọn trong khung chat. Không cần gõ.', 'Internal command, sent when you click a choice in chat. You never need to type it.', '内部指令，点击聊天栏选项时自动执行，不用手动输入。'], 'player'],
    ['/mongcanh thu <nguoi> [1..4]', ['Cho thử Mộng Cảnh Thí Luyện.', 'Start a Dream Trial for testing.', '开启梦境试炼（测试）。']],
    ['/monggioi vao [nguoi]', ['Đưa vào Mộng giới.', 'Send into the Dream Realm.', '送入梦界。']],
    ['/nguyet dat suong', ['Đổi sang Sương Nguyệt.', 'Set the Frost Moon.', '设为霜月。']],
    ['/nguyet dat xich', ['Đổi sang Xích Nguyệt.', 'Set the Crimson Moon.', '设为赤月。']],
    ['/nguyet dat lam', ['Đổi sang Lam Nguyệt.', 'Set the Azure Moon.', '设为蓝月。']],
    ['/nguyet dat hac', ['Đổi sang Hắc Nguyệt.', 'Set the Black Moon.', '设为黑月。']],
    ['/nguyet dat tu', ['Cho trăng đổi theo lịch như bình thường.', 'Let the moon follow its normal calendar again.', '让月相恢复按历法轮换。']],
    ['/truongthanh choquyen <nguoi> <-100..100>', ['Thêm/bớt lượt khắc.', 'Give or take carving rights.', '增减刻字次数。']],
    ['/truongthanh taitruoc [<tu> <den>]', ['Tạo sẵn địa hình Trường Thành trong một khoảng x.', 'Pregenerate the Wall across an x range.', '按 x 范围预生成长城。']],
    ['/truongthanh taitruoc dung', ['Dừng tạo sẵn.', 'Stop pregeneration.', '停止预生成。']],
    ['/truongthanh taitruoc tiendo', ['Xem tiến độ.', 'Show progress.', '查看进度。']],
    ['/truongthanh khoa bat', ['Bật khóa bảo vệ tường (đến khi khởi động lại).', 'Turn wall protection on (until restart).', '开启城墙保护（重启前有效）。']],
    ['/truongthanh khoa tat', ['Tắt khóa bảo vệ tường.', 'Turn wall protection off.', '关闭城墙保护。']],
    ['/truyna xoa <nguoi>', ['Xóa lệnh truy nã.', 'Lift a warrant.', '撤销通缉。']],
    ['/truyna dat <nguoi>', ['Truy nã một người.', 'Put a warrant on a player.', '通缉某玩家。']],
    ['/truyna volo <nguoi> <0..100>', ['Đặt số lần giết nhầm kiếm tu.', 'Set a player’s count of accidental sword-cultivator kills.', '设置误杀剑修次数。']],
    ['/danhvong dat <nguoi> <diem>', ['Đặt danh vọng.', 'Set fame.', '设置声望。']],
    ['/tangkim dat <nguoi> <0..20>', ['Đặt số sao.', 'Set warrant stars.', '设置星数。']],
    ['/dieudong <nguoi> chinhdao', ['Cho chính đạo truy sát người đó.', 'Send righteous hunters after the player.', '派正道追杀该玩家。']],
    ['/dieudong <nguoi> madao', ['Cho ma đạo truy sát.', 'Send demonic hunters.', '派魔道追杀。']],
    ['/dieudong <nguoi> thoi', ['Rút lệnh truy sát đã phái.', 'Call off the hunters.', '撤回追杀令。']],
    ['/truydao goi <nguoi>', ['Gọi ngay một đợt truy sát theo đạo đức.', 'Call a morality hunt wave now.', '立即召来一波道德追杀。']],
    ['/thuhoang goi <loai> <6|7|8>', ['Gọi một thú hoàng 6–8 chuyển ngay tại chỗ (bấm Tab để xem 17 loài, xem trang Quái trong mod).', 'Summon a rank 6–8 beast emperor where you stand (Tab lists the 17 kinds; see the Bestiary).', '在原地召唤一只六至八转兽皇（按 Tab 查看 17 种，详见异兽图鉴）。']]
  ]}
];

PAGES.commands = function () {
  return `
<h1>${L('Câu lệnh', 'Commands', '指令')}</h1>
<p class="lead">${L('Trong đó <code>&lt;…&gt;</code> là bắt buộc, <code>[…]</code> là tùy chọn. Tên lệnh viết bằng tiếng Việt không dấu.', '<code>&lt;…&gt;</code> is required and <code>[…]</code> is optional. Command words are Vietnamese written without accent marks.', '<code>&lt;…&gt;</code> 为必填，<code>[…]</code> 为选填。指令本身是不带声调的越南语。')}</p>
<div class="filters"><label>${L('Lọc', 'Filter', '筛选')} <input id="cmd-q" type="search"></label></div>
${PAGES.commandList.map(g => `<h2>${T(g.group)}</h2>
${table([L('Lệnh', 'Command', '指令'), L('Tác dụng', 'What it does', '作用')], g.cmds.filter(c => !c[2] || c[2] === 'player').map(c =>
  [`<span class="cmd"><button class="copy" type="button" data-copy="${esc(c[0].split(' <')[0].split(' [')[0])}">${L('Chép', 'Copy', '复制')}</button><code>${esc(c[0])}</code></span>`, T(c[1])]), 'cmdtable')}`).join('')}
<p>${L('Lệnh quản trị cần quyền OP cấp 2. Nếu chơi đơn, hãy bật “Cho phép gian lận”.', 'Operator commands need permission level 2. In single player, turn on “Allow Cheats”.', '管理员指令需要权限等级 2；单人游戏要开启“允许作弊”。')}</p>`;
};

/* ---------------------------------------------------------------- world and systems */
PAGES.world = function () {
  const sections = [
    ['upkeep', L('Cho cổ ăn và độ bền', 'Feeding and wear', '喂养与损耗'), `
<ul>
  <li>${L('Mỗi cổ có 102 độ bền. Mòn quá 100 thì cổ đói và không dùng được. Một lần dùng thường hao 5, tùy từng cổ.', 'Every Gu has 102 durability. Once it has worn past 100, it’s hungry and unusable. A use usually costs 5, though this varies by Gu.', '每只蛊有 102 点耐久，损耗超过 100 就饿了，没法再用。用一次一般损耗 5 点，各蛊略有不同。')}</li>
  <li>${L('Cho ăn bằng cách cầm thức ăn ở tay phụ rồi nhấn <b>Shift + chuột phải</b>. Có hỗ trợ mod autogufeed.', 'To feed one, hold the food in your off hand and press <b>Shift + right click</b>. The autogufeed mod is supported.', '喂法：副手拿食物，按 <b>Shift+右键</b>。支持 autogufeed 模组。')}</li>
  <li>${L('Mỗi họ <b>tiên cổ</b> ăn một món riêng, ghi ở dòng “Thức ăn” của từng cổ. Các chuyển trong cùng họ ăn chung món, nhưng chuyển càng cao thì mỗi miếng càng ít no: thất chuyển còn một nửa, bát chuyển còn một phần tư.', 'Each family of <b>immortal Gu</b> eats its own food, listed on the Gu’s “Food” line. All ranks in a family share it, but higher ranks get less out of each piece: half at rank 7, a quarter at rank 8.', '每一系<b>仙蛊</b>都有自己专吃的东西，写在各蛊的“食料”一行。同系各转吃一样的，但转数越高每份越不顶饿：七转减半，八转只剩四分之一。')}</li>
</ul>`],
    ['special', L('Cổ có điều kiện kích hoạt riêng', 'Gu with special activation rules', '有特殊启用条件的蛊'), `
<p>${L('Một số cổ có luật riêng. Bấm vào tên để đọc đầy đủ điều kiện.', 'A few Gu have their own rules. Click a name to read the full conditions.', '少数蛊有自己的规矩，点名字看完整条件。')}</p>
<ul>${['am_duong_kiem_co', 'ngu_hanh_kiem_co', 'van_dao_tien_co_6', 'tan_dao_kiem_co_1', 'kiem_hap_co'].filter(id => W.items[id]).map(id => `<li>${ref(id)}</li>`).join('')}</ul>
<p>${L('<b>Kiếm cổ càng chém càng mạnh:</b> lấy một kiếm trong Bát Kiếm ở chuyển 5, 6 hoặc 7 vừa tham chiến (dùng trong 20 giây gần nhất), mỗi dã thú cùng chuyển bạn hạ được tính cho nó 1 con. Đủ 499 con thì nó lên một chuyển. Thú 5–6 chuyển chỉ tính khi hạ ở Trường Thành, thú 7 chuyển hạ ở đâu cũng tính.', '<b>Sword Gu grow by slaying:</b> if one of the Eight Swords at rank 5, 6 or 7 has just fought beside you (used in the last 20 seconds), each wild beast of the same rank you kill counts toward it. At 499 kills it rises a rank. Rank 5–6 beasts only count at the Great Wall; rank 7 beasts count anywhere.', '<b>剑蛊越杀越强：</b>八剑中五、六、七转的剑只要刚参过战（20 秒内用过），你每杀一只同转野兽就给它记一次。记满 499 升一转。五、六转的野兽要在长城杀才算，七转的在哪杀都算。')}</p>`],
    ['merit', L('Công Huân', 'Merit', '功勋'), `
<ul>
  <li>${L('Chỉ tính dã thú sinh ra trên Kiếm Khí Trường Thành, và bạn phải gây hơn 70% sát thương. Thưởng: tứ chuyển +1, ngũ chuyển +5, lục chuyển trở lên +100.', 'Only beasts that spawn on the Sword Qi Great Wall count, and you must deal more than 70% of the damage. Rank 4 gives +1, rank 5 gives +5, rank 6 and up gives +100.', '只有剑气长城上刷出的野兽才算，而且你要打出 70% 以上的伤害。四转 +1，五转 +5，六转及以上 +100。')}</li>
  <li>${L('Trên máy chủ, mỗi điểm độ khó được cộng thêm 5% công huân.', 'On servers, each difficulty point adds 5% merit.', '在服务器上，每 1 点难度让功勋多拿 5%。')}</li>
  <li>${L('Đổi đồ ở <b>Công Huân Quan</b> trong thành trên tường (phải đứng cách không quá 8 khối).', 'Trade it in with the <b>Merit Officer</b> in the city on the Wall (stand within 8 blocks).', '到长城城中的<b>功勋官</b>那里兑换（站在 8 格以内）。')}</li>
</ul>
${table([L('Món đổi', 'Item', '兑换物'), L('Giá (công huân)', 'Price (merit)', '价格（功勋）')], [
  [L('Một cổ ngũ chuyển bất kỳ', 'Any rank 5 Gu', '任一五转蛊'), '50'],
  [L('Cổ phương phàm đạo chuyển 1 / 2 / 3 / 4 / 5', 'Mortal recipe rank 1 / 2 / 3 / 4 / 5', '凡道蛊方 一至五转'), '8 / 15 / 30 / 45 / 75'],
  [L('Kiếm tiên cổ chuyển 6 / 7 / 8', 'Immortal sword Gu rank 6 / 7 / 8', '剑道仙蛊 六/七/八转'), '1300 / 5900 / 22000'],
  [L('Nâng kiếm tiên cổ 6→7 / 7→8', 'Raise an immortal sword Gu 6→7 / 7→8', '剑仙蛊升转 六→七 / 七→八'), '2000 / 12000'],
  [L('Cổ quyển sát chiêu ngũ chuyển (Vạn Kiếp, Lãm Nguyệt)', 'Rank 5 killer-move scroll (Myriad Tribulations, Embrace the Moon)', '五转杀招蛊卷（万劫、揽月）'), '100'],
  [L('Cổ quyển tiên đạo chuyển 6 / 7 / 8', 'Immortal move scroll rank 6 / 7 / 8', '仙道蛊卷 六/七/八转'), '2000 / 6000 / 18000'],
  [L('Tâm đắc kiếm trận (giá theo bậc của bản đầu)', 'Formation insight (priced by the grade of its first version)', '剑阵心得（按初版阵阶定价）'), '5 · 15 · 40 · 500 · 2200 · 4000 · 6000 · 8000']])}
<p>${L('Tiên cổ, cổ quyển tiên đạo và tâm đắc đổi mặt hàng sau mỗi 6 giờ thực: mỗi món có 35% cơ hội xuất hiện, mỗi thẻ có ít nhất 3 món (riêng kiếm trận là 3 trận). Mỗi kiếm tiên cổ là độc nhất trên máy chủ. Kiếm cổ ngũ chuyển trong Bát Kiếm cũng có thể lên tiên nếu trảm đủ 499 yêu thú trên tường.', 'The stock of immortal Gu, immortal scrolls and insights changes every 6 real-world hours: each item has a 35% chance to show up, with at least 3 per tab (3 formations). Each immortal sword Gu is unique on the server. A rank 5 sword of the eight can also become immortal by slaying 499 beasts on the Wall.', '仙蛊、仙道蛊卷和心得每现实 6 小时换一批货：每样东西有 35% 概率上架，每页至少 3 件（剑阵固定 3 座）。剑道仙蛊每种全服只有一只。八剑里的五转蛊在城墙上斩满 499 只妖兽，也能晋升为仙蛊。')}</p>`],
    ['wall', L('Kiếm Khí Trường Thành', 'Sword Qi Great Wall', '剑气长城'), `
<ul>
  <li>${L('Trường Thành nằm ở cực bắc Bắc Nguyên, tại z = −462000, tường cao 100 khối. Phía bên kia là Man Hoang.', 'The Wall stands at the far north of the Northern Plains, at z = −462000, and is 100 blocks high. Beyond it lie the Wild Barrens.', '长城在北原最北端，位于 z = −462000，墙高 100 格。墙外就是蛮荒。')}</li>
  <li>${L('<b>Dùng kiếm chứng Kiếm Tiên:</b> khi đạt ngũ chuyển đỉnh phong và Kiếm đạo ≥ 30.000, hãy dùng kiếm ra đòn kết liễu một dã thú lục chuyển để mở màn thăng tiên. Phẩm phúc địa tùy tỉ lệ sát thương do kiếm gây ra: ≥50% → 1, ≥65% → 2, ≥80% → 3, >95% → 4.', '<b>Becoming a Sword Immortal:</b> at peak rank 5 with at least 30,000 Sword Path, land the killing blow on a wild rank 6 beast with a sword to begin your ascension. The grade of your blessed land depends on how much of the damage came from swords: ≥50% → 1, ≥65% → 2, ≥80% → 3, >95% → 4.', '<b>以剑证剑仙：</b>五转巅峰且剑道造诣达到 30000 后，用剑给一只六转野兽补上最后一击，即可开启升仙。福地品阶看剑造成的伤害占比：≥50% 为 1，≥65% 为 2，≥80% 为 3，>95% 为 4。')}</li>
  <li>${L('<b>Truy nã cấp cao:</b> cố ý giết Kiếm tu là bị truy nã ngay, lỡ tay quá 3 lần cũng vậy. Cứ 30 giây lại có một đợt 4 người kéo đến, mạnh dần tới bậc 10, và chỉ dừng khi bạn cạn thọ nguyên hoặc được quản trị xóa lệnh.', '<b>High warrant:</b> deliberately kill a sword cultivator and you’re wanted at once; the same goes for more than 3 accidents. A wave of 4 arrives every 30 s, growing up to strength 10, and it only ends when your lifespan runs out or an operator lifts the warrant.', '<b>高级通缉：</b>故意杀死剑修会立刻被通缉，误杀超过 3 次也一样。此后每 30 秒来一波 4 人，强度逐步涨到 10 级，直到你寿元耗尽或管理员撤销才会停。')}</li>
  <li>${L('<b>Truy nã vì giết kiếm tu:</b> cố ý giết thì bị truy nã ngay. Nếu chỉ lỡ tay (ví dụ chém quét vào dã thú trúng luôn kiếm tu) thì game ghi lại, quá 3 lần mới truy nã. Người bị truy nã bị săn ở bất cứ đâu, mỗi đợt 4 kiếm tu; đợt trước bị diệt hết thì 30 giây sau đợt mới tới. Mỗi tên bị giết khiến các đợt sau mạnh gấp đôi (tối đa 10 bậc), và mỗi đòn của chúng trừ ít nhất 6% máu tối đa. Lệnh truy nã chỉ hết khi bạn cạn thọ nguyên hoặc được OP xóa (<code>/truyna xoa</code>).', '<b>Warrant for killing sword cultivators:</b> kill one on purpose and you’re wanted at once. Accidents (say, a sweeping blow at a beast that also hits a cultivator) are only tallied; the warrant comes after more than 3. Once wanted, you’re hunted wherever you go by waves of 4 cultivators, each arriving 30 seconds after the last is wiped out. Every hunter you kill doubles the strength of later waves (up to 10 steps), and each of their hits takes at least 6% of your max health. It ends only when your lifespan runs out or an operator lifts it (<code>/truyna xoa</code>).', '<b>斩杀剑修通缉：</b>故意杀人，立刻通缉。如果只是误伤（比如横扫野兽时带到了剑修），系统先记一笔，超过 3 次才通缉。被通缉后走到哪追到哪，每波 4 名剑修，上一波死光 30 秒后下一波就到。每杀掉一名追兵，之后的追兵强度翻倍（最多 10 层），他们每一击至少扣掉你 6% 最大生命。只有寿元耗尽或管理员撤销（<code>/truyna xoa</code>）才算完。')}</li>
</ul>`],
    ['moral', L('Đạo đức, truy sát, danh vọng', 'Morality, hunters, fame', '道德、追杀、声望'), `
<ul>
  <li>${L('Đạo đức từ −20 trở xuống thì bị cả chính đạo lẫn ma đạo săn, từ 20 trở lên thì ma đạo săn.', 'At morality −20 or lower, both the righteous and demonic paths hunt you; at 20 or higher, the demonic path does.', '道德 ≤ −20 时，正道和魔道都会追杀你；≥ 20 时只有魔道来。')}</li>
  <li>${L('Khi |đạo đức| ở mức 20–29, kẻ truy sát là nhất chuyển; cứ thêm 10 điểm thì tăng một chuyển, tối đa 5. Số người mỗi đợt tùy bậc danh vọng (tối đa 3), nhiều nhất 5 đợt. Diệt sạch thì được yên một giờ.', 'At |morality| 20–29 the hunters are rank 1, and every further 10 points adds a rank, up to 5. Each wave’s size depends on your fame tier (up to 3), with at most 5 waves. Wipe them all out and you get an hour of peace.', '|道德| 在 20–29 时追兵为一转，每多 10 点升一转，最高五转。每波人数看声望阶（最多 3 人），最多 5 波。全部打退后能清静一小时。')}</li>
  <li>${L('Danh vọng lên bậc ở mốc 100 / 600 / 1.600 / 5.000. Từ 10.000 trở lên thì không ai dám động đến bạn.', 'Fame tiers start at 100 / 600 / 1,600 / 5,000. From 10,000 up, nobody dares to hunt you.', '声望分阶线为 100 / 600 / 1600 / 5000；达到 10000 就没人敢惹你了。')}</li>
  <li>${L('<b>Tàng Kim Lệnh:</b> mỗi lần giết người bán cổ hoặc kẻ truy sát, bạn bị thêm 1 sao (tối đa 20), mỗi sao tự mất sau 30 phút. Có thể xóa sao bằng <code>/mienan</code> (10.000 nguyên thạch mỗi sao) hoặc hoãn truy sát bằng <code>/tamhoan</code> (10.000 × bậc danh vọng mỗi giờ). Tiền trừ từ Nguyên Lão Cổ.', '<b>Treasury Warrant:</b> killing a Gu seller or a hunter earns you a star (up to 20), and each star fades after 30 minutes. Clear stars with <code>/mienan</code> (10,000 stones each) or buy time with <code>/tamhoan</code> (10,000 × fame tier per hour). Payment comes out of your Primeval Elder Gu.', '<b>藏金令：</b>每杀一个卖蛊人或追兵加 1 星（最多 20），每颗星 30 分钟后自行消失。可以用 <code>/mienan</code> 消星（每星 10000 元石），或用 <code>/tamhoan</code> 暂缓追杀（每小时 10000×声望阶）。费用从元老蛊里扣。')}</li>
</ul>`],
    ['talent', L('Thiên tư', 'Aptitude', '天资'), `
${table([L('Thiên tư', 'Aptitude', '天资'), L('Tỉ lệ', 'Chance', '几率'), L('Hệ số lĩnh ngộ', 'Comprehension ×', '领悟倍率')], [
  [L('Trí Khuyết', 'Dim Mind', '智缺'), '30%', '×0.4'], [L('Thường Tâm', 'Common Mind', '常心'), '30%', '×0.7'], [L('Linh Tâm', 'Keen Mind', '灵心'), '20%', '×1.1'],
  [L('Thông Tuệ', 'Bright Mind', '通慧'), '10%', '×1.5'], [L('Vô Cấu', 'Flawless Mind', '无垢'), '8%', '×2.0'], [L('Hợp Đạo', 'One with the Dao', '合道'), '2%', '×3.0']])}
<p>${L('Thiên tư được rút ngẫu nhiên một lần khi bạn vào game lần đầu và giữ nguyên mãi, kể cả khi chết. ', 'Your aptitude is rolled once, at random, when you first join, and it never changes, even when you die. ', '天资在第一次进游戏时随机抽一次，之后永远不变，死了也不会丢。')}${ref('cuon_thien_tu')}${L(' (chế trên bàn) chỉ để xem thiên tư của mình. Tu lưu phái càng cao thì mỗi lần nhận được càng ít điểm.', ' (craftable) only lets you check your aptitude. The further you advance in a path, the fewer points each gain gives.', '（可合成）只能用来查看自己的天资。流派造诣越高，每次获得的点数越少。')}</p>
<p>${L('Chỉ quản trị (OP cấp 2) mới đổi được thiên tư: <code>/thientu dat &lt;người&gt; &lt;1-6&gt;</code> đặt đúng bậc (1 = Trí Khuyết … 6 = Hợp Đạo), <code>/thientu boc &lt;người&gt;</code> cho rút lại ngẫu nhiên.', 'Only operators (permission level 2) can change it: <code>/thientu dat &lt;player&gt; &lt;1-6&gt;</code> sets a specific grade (1 = Dim Mind … 6 = One with the Dao), and <code>/thientu boc &lt;player&gt;</code> rerolls it at random.', '只有管理员（权限等级 2）能改天资：<code>/thientu dat &lt;玩家&gt; &lt;1-6&gt;</code> 指定品阶（1＝智缺……6＝合道），<code>/thientu boc &lt;玩家&gt;</code> 重新随机抽取。')}</p>`],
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
<p>${L('Chơi đơn thì chỉnh thoải mái nhưng không có thưởng. Trên máy chủ, quản trị là người đặt độ khó, mỗi điểm cộng thêm 5% công huân.', 'In single player you can set it however you like, but there’s no reward. On servers the admins set it, and each point adds 5% merit.', '单人游戏可以随意调，但没有额外奖励；服务器上由管理员设定，每点难度功勋 +5%。')}</p>`],
    ['mobs', L('Quái và tiên nguyên', 'Mobs and immortal essence', '怪物与仙元'), `
<ul>
  <li>${L('Quái có cấp. Mỗi cấp tăng 10% máu, giáp và sát thương, riêng cấp 3, 6, 9 và 12 được cộng thêm 30% (tối đa cấp 13). Trong trọng địa có 10% là tinh anh; ra ngoài trọng địa thì dã thú mạnh xuất hiện thưa hơn.', 'Mobs have levels. Each level adds 10% health, armour and damage, with an extra 30% at levels 3, 6, 9 and 12 (max 13). In strongholds 10% of them are elites; elsewhere, strong beasts spawn less often.', '怪物分等级：每升一级，生命、护甲、伤害 +10%，第 3、6、9、12 级再额外 +30%（最高 13 级）。重地里有 10% 是精英；重地之外强兽刷得少一些。')} <a href="#/beasts">${L('→ Máy tính quái thú', '→ Beast calculator', '→ 兽类计算器')}</a></li>
  <li>${L('Tiên nguyên: lục chuyển dùng Thanh Đề, thất chuyển Hồng Táo, bát chuyển Bạch Lệ.', 'Immortal essence: rank 6 uses Green Grape, rank 7 Red Date, rank 8 White Litchi.', '仙元：六转青提、七转红枣、八转白荔。')}</li>
</ul>`],
    ['moon', L('Trăng ở Quảng Hàn Nguyệt Vực', 'Moons of the Vast Cold Moon Realm', '广寒月域的月相'), `
<p>${L('Sương Nguyệt, Xích Nguyệt và Lam Nguyệt thay nhau mỗi 15 ngày; mỗi lần đổi trăng có 1/10 khả năng ra Hắc Nguyệt. Mỗi loại trăng có nguyệt thú riêng, mô tả cổ tài cho biết con nào rơi ra.', 'The Frost, Crimson and Azure moons take turns every 15 days, and each change has a 1 in 10 chance of bringing the Black Moon instead. Each moon has its own beasts, and a material’s tooltip tells you which one drops it.', '霜月、赤月、蓝月每 15 天轮换一次，每次换月有十分之一概率变成黑月。每种月亮都有专属月兽，蛊材说明里写着由谁掉落。')}</p>`],
    ['dream', L('Mộng đạo', 'Dreams', '梦道'), `
<ul>
  <li>${L('<b>Mộng giới:</b> khi ngủ trên giường, cứ 2 giây lại có 0,01% × (1 + 3 × min(1, Mộng đạo / 50.000)) cơ hội lạc vào mộng (cây cối xung quanh làm tăng cơ hội). Bạn tỉnh lúc 7 giờ sáng theo giờ trong game; thời gian hồi là 10 phút.', '<b>Dream Realm:</b> while you sleep in a bed, every 2 seconds there’s a 0.01% × (1 + 3 × min(1, Dream path / 50,000)) chance of slipping into it (nearby trees improve the odds). You wake at 7 a.m. game time, with a 10-minute cooldown.', '<b>梦界：</b>躺在床上睡觉时，每 2 秒有 0.01% × (1 + 3×min(1, 梦道/50000)) 的概率入梦（附近有树还能提高）。游戏时间早上 7 点醒来，冷却 10 分钟。')}</li>
  <li>${L('<b>Mộng Cảnh Thí Luyện:</b> xảy ra khi tu luyện dưới tán lá anh đào hoặc đỗ quyên nở hoa. Vượt qua ở bậc Chuẩn Tông Sư / Tông Sư / Chuẩn Đại Tông Sư / Đại Tông Sư được 500 / 1.300 / 3.200 / 7.000 Mộng đạo.', '<b>Dream Trial:</b> cultivate under cherry or flowering azalea leaves. Passing as Quasi Grandmaster / Grandmaster / Quasi Great / Great Grandmaster earns 500 / 1,300 / 3,200 / 7,000 Dream path.', '<b>梦境试炼：</b>在樱花树叶或开花的杜鹃树叶下修炼时触发。以准宗师/宗师/准大宗师/大宗师通过，分别获得 500/1300/3200/7000 梦道。')} ${L('Bạn trả lời bằng cách bấm vào đáp án trong khung chat. Bị đánh trúng là tỉnh, không được gì nhưng cũng không mất gì.', 'Answer by clicking in chat. Any hit wakes you up: no reward, but no penalty either.', '点聊天栏里的选项作答。挨打就会惊醒，没有奖励，也没有惩罚。')}</li>
  <li>${L('<b>Cây Phù Mộng:</b> loại anh đào đặc biệt, thỉnh thoảng mọc ở các chunk mới của thế giới thường. Ngủ dưới tán cây sẽ tăng cơ hội nhập mộng ở mỗi lượt tính: cây thường +0,13%, cây to +0,3%, cổ thụ +1%. Cây bị chặt mất thân thì hết tác dụng.', '<b>Phu Mong trees:</b> special cherry trees that occasionally grow in newly generated overworld chunks. Sleeping under one adds to each roll: +0.13% for a normal tree, +0.3% for a big one, +1% for an ancient one. Once the trunk is cut down, it stops working.', '<b>浮梦树：</b>一种特殊樱树，偶尔长在主世界新生成的区块里。睡在树下，每次判定都有加成：普通树 +0.13%，大树 +0.3%，古树 +1%。树干砍掉就没用了。')}</li>
  <li>${L('<b>Phá mộng:</b> đánh trúng kẻ đang ngủ do cổ mộng đạo, hắn sẽ tỉnh và giấc mộng vỡ ra, nổ thẳng vào hồn phách.', '<b>Dream breaking:</b> hit a foe that a Dream Gu has put to sleep and it wakes up, with the shattered dream bursting into its soul.', '<b>破梦：</b>打中被梦道蛊催眠的敌人，他会惊醒，破碎的梦境直接在魂魄里炸开。')}</li>
  <li>${L('<b>Ác mộng:</b> khi bạn gieo hiệu ứng xấu (độc, héo, chậm, yếu, mù…) lên kẻ đang ngủ, mỗi loại hóa thành một sinh vật trong mơ (tối đa 4). Sau 3 giây chúng đồng loạt tấn công rồi hất hắn ra khỏi mộng, không kèm vụ nổ phá mộng. Càng nhiều loại hiệu ứng thì càng đau.', '<b>Nightmare:</b> each harmful effect (poison, wither, slowness, weakness, blindness…) you put on a sleeper turns into a creature in their dream, up to 4. After 3 seconds they all strike at once and knock the sleeper out of the dream, without the dream-break burst. The more kinds of effect, the harder it hits.', '<b>噩梦：</b>给沉睡的敌人上负面效果（中毒、凋零、缓慢、虚弱、失明等），每种效果会在梦里化成一个怪物（最多 4 个）。3 秒后它们一齐扑上，把他赶出梦境，不会触发破梦爆炸。效果种类越多越疼。')}</li>
</ul>`],
    ['clan', L('Gia tộc và huyết mạch', 'Clans and bloodline', '家族与血脉'), `
<ul>
  <li>${L('Phải kết hôn trước rồi mới lập tộc được: một người dùng <code>/giatoc cauhon</code>, người kia <code>/giatoc dongy</code>, sau đó <code>/giatoc lap &lt;tên&gt;</code>. Muốn ly hôn dùng <code>/giatoc lyhon</code>. Cưới NPC thì làm theo đám cưới của Guzhenren Library.', 'You have to marry before founding a clan: one player uses <code>/giatoc cauhon</code>, the other replies <code>/giatoc dongy</code>, then run <code>/giatoc lap &lt;name&gt;</code>. To divorce, use <code>/giatoc lyhon</code>. Marrying an NPC goes through the Guzhenren Library wedding.', '立族之前要先成婚：一方用 <code>/giatoc cauhon</code> 求婚，另一方用 <code>/giatoc dongy</code> 答应，然后 <code>/giatoc lap &lt;名称&gt;</code> 立族。离婚用 <code>/giatoc lyhon</code>。跟 NPC 结婚则走蛊真人 Library 的婚礼流程。')}</li>
  <li>${L('<b>Huyết mạch</b> có được khi lập tộc, ký Khế Ước hoặc đầu thai vào tộc, cho +20% tu luyện và +20% lưu phái chủ tu. Người được mời bằng <code>/giatoc moi</code> làm Khách Khanh, không có huyết mạch.', '<b>Bloodline</b> comes from founding a clan, signing the Contract or being reborn into it, and gives +20% cultivation and +20% gain in your main path. Players invited with <code>/giatoc moi</code> join as Guest Elders, without bloodline.', '<b>血脉</b>通过立族、签契约或投胎入族获得，修炼和主修流派收益各 +20%。用 <code>/giatoc moi</code> 邀来的人是客卿，没有血脉。')}</li>
  <li>${L('<b>Khế Ước:</b> viết bằng <code>/giatoc khe</code>. Người ký đọc khế ước rồi nhấn Shift + chuột phải, thọ nguyên sẽ cạn dần về 0 trong 30 giây; chết không rơi đồ và sống lại đã là người trong tộc.', '<b>Contract:</b> write one with <code>/giatoc khe</code>. Whoever signs it (read it, then Shift + right click) has their lifespan drained to 0 over 30 seconds, keeps their items on death and comes back as a clan member.', '<b>契约：</b>用 <code>/giatoc khe</code> 书写。签约人看完后按 Shift + 右键，寿元会在 30 秒内耗尽，死后不掉东西，复活时就是族人了。')}</li>
  <li>${L('<b>Đầu thai:</b> dùng <code>/giatoc dauthai &lt;cha hoặc mẹ&gt;</code>, người đó đồng ý bằng <code>/giatoc chophep</code>. Người đầu thai chết đi, nằm trong tử cung 5 phút (nếu phối ngẫu là NPC thì thêm 24 giờ thực) rồi được sinh ra bên cạnh cha mẹ. Mỗi người chơi làm cha mẹ mất vĩnh viễn 12% thọ nguyên (15% nếu phối ngẫu là NPC).', '<b>Reincarnation:</b> use <code>/giatoc dauthai &lt;parent&gt;</code>, and the parent accepts with <code>/giatoc chophep</code>. You die, spend 5 minutes in the womb (plus 24 real hours if the parent’s spouse is an NPC), then are born next to them. Each player parent permanently loses 12% of their lifespan (15% with an NPC spouse).', '<b>投胎：</b>用 <code>/giatoc dauthai &lt;父或母&gt;</code>，对方用 <code>/giatoc chophep</code> 同意。投胎者死后要在胎中待 5 分钟（若父母的配偶是 NPC，再加现实 24 小时），然后出生在父母身边。当父母的玩家会永久损失 12% 寿元（配偶是 NPC 时为 15%）。')}</li>
  <li>${L('<b>Công trình và thú triều:</b> gia chủ ghi nhận tối đa 10 khu bằng <code>/giatoc congtrinh them</code>. Gia tộc có công trình sẽ hứng thú triều mỗi 18 giờ, chỉ khi có tộc nhân online: đợt 5 có 15 Thú Hoàng, từ đợt 6 có thêm Hoang Thú. Tổn thất quá nhiều thì bị diệt môn. Dựng Hy Vọng Đài (<code>/giatoc hyvongdai</code>) cách Nguyên Tuyền không quá 12 khối sẽ sinh ra Hy Vọng Cổ.', '<b>Estates and beast tides:</b> the clan head can register up to 10 areas with <code>/giatoc congtrinh them</code>. A clan with estates faces a beast tide every 18 hours, only while a member is online: wave 5 brings 15 Beast Kings, and Wild Beasts join from wave 6. Lose too much and the clan is wiped out. A Hope Terrace (<code>/giatoc hyvongdai</code>) within 12 blocks of a Primeval Spring produces Hope Gu.', '<b>产业与兽潮：</b>族长用 <code>/giatoc congtrinh them</code> 登记产业，最多 10 处。有产业的家族每 18 小时迎来一次兽潮（只在有族人在线时）：第 5 波出现 15 只兽皇，第 6 波起还有荒兽。损失太大就会灭族。在离元泉 12 格内建希望台（<code>/giatoc hyvongdai</code>）可以产出希望蛊。')}</li>
</ul>`],
    ['sect', L('Sơn môn và nhiệm vụ đường khẩu', 'Sect mountain and hall orders', '宗门与堂口任务'), `
<ul>
  <li>${L('Tông chủ chọn kiểu sơn môn một lần duy nhất: trên núi (<code>/tongmon kieu nui</code>) hoặc thành trên đảo (<code>/tongmon kieu thanh</code>). Công trình mở dần theo cấp tông: Tụ Linh Trận, Tàng Thư Các, Tàng Bảo Các, Chấp Pháp Đường, Tiếp Dẫn Đài, Thăng Tiên Đài.', 'The sect head picks a layout once and for all: a mountain (<code>/tongmon kieu nui</code>) or an island city (<code>/tongmon kieu thanh</code>). Buildings unlock as the sect levels up: Spirit Gathering Array, Scripture Pavilion, Treasure Pavilion, Enforcement Hall, Reception Terrace and Ascension Terrace.', '宗主选一次山门样式，选定不能改：山门（<code>/tongmon kieu nui</code>）或岛城（<code>/tongmon kieu thanh</code>）。建筑随宗门升级陆续解锁：聚灵阵、藏书阁、藏宝阁、执法堂、接引台、升仙台。')}</li>
  <li>${L('Tàng Bảo Các là kho đồ thật của tông, chia tầng theo chuyển: gửi đồ được điểm, lấy đồ bị trừ điểm. Công trình bị phá còn dưới một nửa thì ngừng hoạt động, phải xây lại tới 90% mới dùng được.', 'The Treasure Pavilion is the sect’s actual vault, with floors by rank: deposit items to earn points, spend points to take them out. A building damaged below half stops working until it’s rebuilt to 90%.', '藏宝阁是宗门真正存东西的仓库，按转数分层：存物得点数，取物扣点数。建筑损毁过半就停摆，修回 90% 才能继续用。')}</li>
  <li>${L('<b>Bảng nhiệm vụ đường khẩu:</b> <code>/tongmon nhiemvu</code>. Tiền thưởng trích từ Quỹ tông, và người có quyền rút quỹ là người bật chức năng treo nhiệm vụ (mặc định tắt). Có bốn loại: Thu nạp, Săn thú, Trừ ma (cần Guzhenren Library) và Tuần tra (đi qua 2–3 công trình). Mỗi người nhận tối đa 2 nhiệm vụ, hạn 40 phút, hoàn thành được nguyên thạch và điểm cống hiến.', '<b>Hall order board:</b> <code>/tongmon nhiemvu</code>. Rewards are paid from the sect treasury, and posting has to be switched on (off by default) by someone allowed to withdraw from it. There are four kinds: Collect, Hunt, Exorcise (needs Guzhenren Library) and Patrol (visit 2–3 buildings). You can hold up to 2 orders, each with a 40-minute limit, and finishing them earns primeval stones and contribution points.', '<b>堂口任务榜：</b><code>/tongmon nhiemvu</code>。赏金从宗门库里出，需要有取款权限的人开启发布功能（默认关闭）。任务分四类：收集、猎兽、除魔（需蛊真人 Library）、巡逻（走访 2–3 座建筑）。每人最多接 2 个，限时 40 分钟，完成可得元石和贡献点。')}</li>
</ul>`],
    ['starchart', L('Tinh Bàn trên trời sao', 'Star Board under the night sky', '星空星盘'), `
<ul>
  <li>${L('<b>Tinh Không Cổ</b> (5 chuyển) mở ra một vòm trời đêm bán kính 32 khối trong 30 giây. Dùng <b>Tinh Huỳnh Cổ</b> bên trong sẽ kéo dài thêm 20 giây (tối đa 2 phút). <b>Tinh Bàn Cổ</b> (bàn 4×4) chỉ dùng được dưới trời sao do chính bạn mở; tiên cổ Tinh Bàn 6–8 chuyển dùng bàn 9×9.', 'The <b>Starry Sky Gu</b> (rank 5) raises a night-sky dome with a 32-block radius for 30 seconds. Using the <b>Star Firefly Gu</b> inside it adds 20 seconds, up to 2 minutes. The <b>Star Board Gu</b> (4×4 board) only works under a starry sky you opened yourself; the rank 6–8 immortal Star Board uses a 9×9 board.', '<b>星空蛊</b>（五转）张开半径 32 格的夜空穹顶，持续 30 秒；在里面用<b>星萤蛊</b>可再延长 20 秒（最长 2 分钟）。<b>星盘蛊</b>（4×4 盘）只能在自己张开的星空下用；六至八转星盘仙蛊用 9×9 盘。')}</li>
  <li>${L('Nhấn chuột phải để khắc sao vào ngôi sao đang nhìn (mỗi sao tốn 4 độ bền của Điểm Tinh Cổ). Chuột trái để đổi loại sao (Sao, Hố Hút, Chấn Tinh, Tinh Vân, Tinh Tường, Dời Quân). Shift + chuột phải để khắc <b>cung</b> từ những sao thường vừa đặt (có 12 cung). Cung sẽ ban phước cho bạn và đồng minh, hoặc gọi ra tinh thú ứng với chuyển của bàn. Nếu không còn sao mới, nhấn Shift để thu bàn.', 'Right click to engrave a star where you’re looking (each one costs 4 durability of a Star Dotting Gu). Left click to switch star type: Star, Suction Pit, Shock Star, Nebula, Star Wall, Move Piece. Shift + right click turns the ordinary stars you just placed into a <b>palace</b> (there are 12). A palace either blesses you and your allies or summons star beasts of the board’s rank. When you have no new stars, Shift puts the board away.', '右键在注视的星点上刻星（每颗消耗点星蛊 4 点耐久），左键切换星的类型：星、吸引坑、震星、星云、星墙、移子。Shift+右键用刚刻下的普通星结成<b>宫</b>（共 12 宫），宫可以给自己和盟友加持，或召出与星盘同转的星兽。没有新刻的星时，按 Shift 收盘。')}</li>
</ul>`],
    ['realms', L('Hầm Ngục, Thiên Cung, Thủy Cung, Sinh Tử Môn', 'Dungeon, Sky Palace, Aquarium, Gate of Life and Death', '地牢、天宫、水宫、生死门'), `
<ul>
  <li>${L('<b>Hầm Ngục 10 tầng:</b> vào bằng vé, đi một mình hoặc tổ đội 4 người. Mỗi lần vào là một bản đồ ngẫu nhiên, cuối mỗi tầng có phòng boss. Dùng vé xong phải chờ 30 phút. Tầng 7–10 có Kraken, Minh Giới Kỵ Sĩ, Sa Trùng và Viêm Long; mỗi đòn của boss trừ theo phần trăm máu tối đa. Lệnh: <code>/hamnguc</code>.', '<b>10-floor Dungeon:</b> you need a ticket to get in, solo or as a party of 4. Every run generates a new random map with a boss room at the end of each floor, and there’s a 30-minute cooldown after using a ticket. Floors 7–10 hold the Kraken, the Netherworld Knight, the Sand Worm and the Flame Dragon, whose hits take a percentage of your max health. Command: <code>/hamnguc</code>.', '<b>十层地牢：</b>凭票进入，可单人或四人组队。每次进去地图都是随机的，每层尽头有 Boss 房；用过票后要等 30 分钟。7–10 层分别有海怪、冥界骑士、沙虫和炎龙，Boss 的每一下都按最大生命百分比扣血。指令：<code>/hamnguc</code>。')}</li>
  <li>${L('<b>Thiên Cung:</b> cung điện lơ lửng trên một lục địa 1536×1536 có hồ, sông, núi đá vôi, rừng tre và anh đào, 5 ngôi làng, một thị trấn và Thiên Thê. <code>/thiencung</code> đưa bạn tới quảng trường, <code>/thiencung cung</code> tới cung điện, <code>/thiencung thoat</code> để trở về.', '<b>Sky Palace:</b> a palace floating above a 1536×1536 continent with lakes, rivers, limestone hills, bamboo and cherry woods, 5 villages, a town and the Sky Ladder. <code>/thiencung</code> takes you to the plaza, <code>/thiencung cung</code> to the palace, and <code>/thiencung thoat</code> brings you back.', '<b>天宫：</b>一座悬在大陆上空的宫殿，下方是 1536×1536 的大陆，有湖泊、河流、石灰岩山、竹林和樱林、5 个村庄、一座城镇和天梯。<code>/thiencung</code> 到广场，<code>/thiencung cung</code> 到宫殿，<code>/thiencung thoat</code> 返回。')}</li>
  <li>${L('<b>Thủy Cung:</b> công viên dưới đáy biển, có đồ lặn và bình oxy (phím K), đồ bơi, vé vào cổng, nhà hàng, cửa hàng (trả bằng Nguyên Thạch hoặc Nguyên Lão Cổ), màn biểu diễn cá voi khổng lồ và Thánh Khúc Biển Sâu (cho bạn đuôi tiên cá).', '<b>Aquarium:</b> an undersea park with diving gear and an oxygen tank (K key), swimwear, admission tickets, a restaurant, shops (pay with primeval stones or Primeval Elder Gu), a giant performing whale and the Deep Sea Hymn, which gives you a mermaid tail.', '<b>水宫：</b>一座海底乐园：潜水装备和氧气瓶（K 键）、泳装、门票、餐厅、商店（用元石或元老蛊付款）、巨鲸表演，还有能让你长出人鱼尾的深海圣曲。')}</li>
  <li>${L('<b>Sinh Tử Môn:</b> từ 3 chuyển trở lên, 30 phút vào được một lần bằng <code>/sinhtumon</code>. Bên trong, bạn luyện hồn ở Lạc Phách Cốc và hồi hồn ở Hồ An Hồn.', '<b>Gate of Life and Death:</b> from rank 3 you can enter once every 30 minutes with <code>/sinhtumon</code>. Temper your soul in Fallen Soul Valley, then restore it at Soul Rest Lake.', '<b>生死门：</b>三转起可进，每 30 分钟一次，指令 <code>/sinhtumon</code>。在落魄谷炼魂，到安魂湖回魂。')}</li>
</ul>`]];
  return `<h1>${L('Thế giới & hệ thống', 'World & systems', '世界与系统')}</h1>
<p>${sections.map(s => `<a class="tag" href="#/world/${s[0]}">${s[1]}</a>`).join(' ')}</p>
${sections.map(s => `<h2 id="${s[0]}">${s[1]}</h2>${s[2]}`).join('')}`;
};
