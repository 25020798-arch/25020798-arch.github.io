/* How to use and balance a sword formation, and the balance calculator. The rules mirror kiemdao/KiemTran.java. */
const FORM_UNIT = [0, 10, 50, 250, 1250, 12500, 25000, 50000, 100000, 200000];
/* what can lie on a que: name, weight (KiemTran.weight: sword value / 20; a Sword Path Gu counts double) */
const PIECES = [
  ['Kiếm gỗ / vàng|Wooden / golden sword|木剑/金剑', 1], ['Kiếm đá|Stone sword|石剑', 5], ['Kiếm sắt|Iron sword|铁剑', 25],
  ['Kiếm kim cương|Diamond sword|钻石剑', 125], ['Kiếm netherite|Netherite sword|下界合金剑', 625],
  ['Cổ khác 1 chuyển|Other Gu, rank 1|一转他道蛊', 5], ['Cổ khác 2 chuyển|Other Gu, rank 2|二转他道蛊', 25], ['Cổ khác 3 chuyển|Other Gu, rank 3|三转他道蛊', 125],
  ['Cổ khác 4 chuyển|Other Gu, rank 4|四转他道蛊', 625], ['Cổ khác 5 chuyển|Other Gu, rank 5|五转他道蛊', 6250],
  ['Cổ kiếm đạo 1 chuyển|Sword Path Gu, rank 1|一转剑道蛊', 10], ['Cổ kiếm đạo 2 chuyển|Sword Path Gu, rank 2|二转剑道蛊', 50],
  ['Cổ kiếm đạo 3 chuyển|Sword Path Gu, rank 3|三转剑道蛊', 250], ['Cổ kiếm đạo 4 chuyển|Sword Path Gu, rank 4|四转剑道蛊', 1250],
  ['Cổ kiếm đạo 5 chuyển|Sword Path Gu, rank 5|五转剑道蛊', 12500]
];
const fb = { form: '', ver: 0, a: 1, na: 3, b: 2, nb: 0, sharp: 0 };

/* que are dealt to the nodes in turn: the first pieces on que 1.., the second kind after them */
function formBalance() {
  const f = W.forms.find(x => x.id === fb.form), v = f.versions[Math.min(fb.ver, f.versions.length - 1)], n = f.nodes.length;
  const weigh = i => i <= 4 ? Math.max(1, Math.round(PIECES[i][1] * (1 + 0.2 * fb.sharp))) : PIECES[i][1];
  const nodes = new Array(n).fill(0), places = 4 << v.grade;
  const list = [...Array(Math.min(fb.na, places)).fill(weigh(fb.a)), ...Array(Math.max(0, Math.min(fb.nb, places - fb.na))).fill(weigh(fb.b))];
  list.forEach((w, i) => nodes[i % n] += w);
  const total = nodes.reduce((s, x) => s + x, 0), hi = Math.max(...nodes), lo = Math.min(...nodes);
  const need = n * 4 * FORM_UNIT[v.rank], balance = hi ? lo / hi : 0;
  return { f, v, n, nodes, places, total, need, balance, weight: weigh(fb.a), strength: balance * Math.min(2, total / need) };
}

function formCalcOut() {
  const r = formBalance(), ok = r.balance >= 0.7 && r.nodes.every(x => x > 0) && r.places >= r.n;
  const pct = x => Math.round(x * 100) + '%';
  const full = Math.ceil(4 * FORM_UNIT[r.v.rank] / r.weight) * r.n;
  $('#fb-out').innerHTML = `<div class="stats">
  <div class="stat"><span>${L('Cân bằng', 'Balance', '均衡')}</span><b>${pct(r.balance)}</b><small>${ok ? L('khởi động được', 'ready to start', '可以启阵') : L('chưa khởi động được (cần ≥ 70% và nút nào cũng có đồ)', 'can’t start yet (needs ≥ 70% and every node filled)', '还不能启阵（需 ≥70%，且每个阵眼都不能空）')}</small></div>
  <div class="stat"><span>${L('Tổng nặng / yêu cầu', 'Weight / required', '总分量/需求')}</span><b>${r.total.toLocaleString()} / ${r.need.toLocaleString()}</b><small>${pct(r.total / r.need)}</small></div>
  <div class="stat"><span>${L('Uy lực từ sắp xếp', 'Power from the arrangement', '摆法带来的威力')}</span><b>×${r.strength.toFixed(2)}</b><small>${L('chưa tính hạch tâm, độ đều của vòng và ngũ hành', 'not counting the core, ring evenness or phases', '未计阵心、阵环整齐度和五行')}</small></div>
  <div class="stat"><span>${L('Số món cần để đạt ×1,00 nếu chỉ dùng món thứ nhất', 'Needed to reach ×1.00 with the first item alone', '只用第一种要达到 ×1.00 需')}</span><b>${full.toLocaleString()}</b><small>${full > r.places ? L(`đồ chỉ có ${r.places} chỗ, hãy dùng món nặng hơn`, `the chart only has ${r.places} places, so use heavier items`, `阵图只有 ${r.places} 个位置，换更重的东西`) : L('món', 'items', '件')}</small></div>
</div>
<p>${L('Sức nặng từng nút', 'Weight on each node', '各阵眼分量')}: ${r.nodes.map((w, i) => `<span class="tag">${esc(T(r.f.nodes[i]))}: ${w.toLocaleString()}</span>`).join(' ')}</p>`;
}

function formInput(el) {
  const id = el.id.slice(3);
  fb[id] = id === 'form' ? el.value : Math.max(0, +el.value || 0);
  if (id === 'form') { fb.ver = 0; const y = window.scrollY; render(); window.scrollTo(0, y); $('#fb-form').focus(); }
  else formCalcOut();
}

function pageFormGuide() {
  if (!fb.form) fb.form = W.forms[0].id;
  const f = W.forms.find(x => x.id === fb.form);
  const opt = (v, label, cur) => `<option value="${v}"${String(v) === String(cur) ? ' selected' : ''}>${label}</option>`;
  const pieces = cur => PIECES.map((p, i) => opt(i, three(p[0]) + ' · ' + p[1].toLocaleString(), cur)).join('');
  const num = (id, label, value) => `<label>${label}<input id="fb-${id}" type="number" min="0" value="${value}"></label>`;
  const sel = (id, label, options) => `<label>${label}<select id="fb-${id}">${options}</select></label>`;
  const li = (...a) => `<li>${L(...a)}</li>`;
  return `<p class="crumbs"><a href="#/formations">← ${L('Kiếm trận', 'Sword formations', '剑阵')}</a></p>
<h1>${L('Cách dùng và cân bằng kiếm trận', 'How to use and balance formations', '剑阵的用法与均衡')}</h1>

<h2>${L('1. Chuẩn bị', '1. What you need', '一、准备')}</h2>
<ul>
  <li>${ref('kiem_tran_do')} ${L('(vật phẩm dùng để bày trận).', '(the item you set formations up with).', '（用来布阵的物品）。')}</li>
  ${li('Đã lĩnh ngộ trận đó: đổi ở Công Huân Quan, được cao nhân tặng, hoặc tự ngộ bằng trận Vô Danh.', 'You’ve learnt the formation: from the Merit Officer, as a gift from a master, or by discovering it with the Nameless formation.', '已经习得这座阵：可以找功勋官兑换、由高人赠送，或用无名阵自行参悟。')}
  ${li('Một cổ Kiếm đạo làm hạch tâm, chuyển không thấp hơn bản trận và đang không đói.', 'A Sword Path Gu as the core, at least the version’s rank and not starving.', '一只剑道蛊当阵心，转数不低于阵的版本，且没有挨饿。')}
  ${li('Kiếm thường hoặc cổ 1–5 chuyển để đặt lên các quẻ (không đặt được tiên cổ).', 'Ordinary swords or rank 1–5 Gu to fill the places (immortal Gu can’t go there).', '普通剑或一至五转蛊，用来摆在各阵位上（仙蛊不能放）。')}
  ${li('Đủ hồn phách tối đa, đủ bậc Kiếm đạo và các lưu phái riêng mà trận đòi hỏi, đủ niệm đầu và chân nguyên (hoặc nguyên thạch).', 'Enough max soul, enough attainment in Sword Path and any other paths the formation asks for, and enough thoughts and primeval essence (or stones).', '魂魄上限、剑道以及该阵要求的其他流派造诣、念头和真元（或元石）都要够。')}
</ul>

<h2>${L('2. Thao tác từng bước', '2. Step by step', '二、操作步骤')}</h2>
<ol>
  ${li('Cầm Kiếm Trận Đồ và nhấn chuột phải để mở (hoặc gõ <code>/kiemtran</code>), rồi chọn trận muốn bày.', 'Hold the chart and right-click (or type <code>/kiemtran</code>), then pick a formation.', '手持剑阵图右键打开（或输入 <code>/kiemtran</code>），然后选要布的阵。')}
  ${li('Shift + bấm vào cổ Kiếm đạo trong túi: con đầu tiên sẽ vào ô hạch tâm ở giữa.', 'Shift-click a Sword Path Gu in your inventory. The first one goes into the core slot in the centre.', 'Shift 点击背包里的剑道蛊，第一只会进入中间的阵心。')}
  ${li('Shift + bấm vào kiếm hoặc cổ: game tự xếp vào vòng đang chứa đúng loại đó (hoặc vòng còn trống), ưu tiên nút đang nhẹ nhất. Đây là cách giữ cân bằng dễ nhất.', 'Shift-click swords or Gu and the game places them in a ring that already holds that kind (or an empty one), starting with the lightest node. It’s the easiest way to stay balanced.', 'Shift 点击剑或蛊，游戏会自动放进装着同类的那一环（或空环），并优先补最轻的阵眼。这是保持均衡最省事的办法。')}
  ${li('Nếu muốn dùng nguyên thạch trả chân nguyên thay mình, hãy bỏ chúng vào 7 ô trận cơ (lục chuyển trở lên dùng tiên thạch).', 'To have stones pay the essence cost for you, put primeval stones in the 7 stone slots (immortal stones at rank 6 and up).', '想让元石替你付真元，就把元石放进 7 个阵基格（六转以上用仙元石）。')}
  ${li('Bấm “Khởi động”. Khi không mở bảng, cầm Kiếm Trận Đồ và nhấn Shift + chuột phải để khởi hoặc thu trận đang chọn.', 'Press “Start”. With the screen closed, Shift + right-click with the chart starts or withdraws the selected formation.', '点“启动”。不打开界面时，手持剑阵图按 Shift+右键就能启动或收起当前选中的阵。')}
  ${li('Trận đang chạy thì không đổi được kiếm hay cổ, chỉ thêm bớt nguyên thạch.', 'While a formation is running you can’t swap swords or Gu; you can only add or remove stones.', '阵法运转时不能换剑换蛊，只能增减元石。')}
</ol>

<h2>${L('3. Thế nào là cân bằng', '3. What balance means', '三、什么是均衡')}</h2>
<ul>
  ${li('Mỗi trận có vài nút, và các quẻ được chia lần lượt cho các nút. Ví dụ trận 3 nút: quẻ 1 → nút 1, quẻ 2 → nút 2, quẻ 3 → nút 3, quẻ 4 lại quay về nút 1.', 'Each formation has a few nodes, and places are dealt to them in turn. With 3 nodes: place 1 → node 1, place 2 → node 2, place 3 → node 3, and place 4 goes back to node 1.', '每座阵有几个阵眼，阵位按顺序轮流分给它们。比如三个阵眼：位 1→眼 1，位 2→眼 2，位 3→眼 3，位 4 又回到眼 1。')}
  ${li('<b>Cân bằng = nút nhẹ nhất / nút nặng nhất.</b> Muốn khởi động, tỉ số này phải từ 70% trở lên và nút nào cũng phải có đồ.', '<b>Balance = lightest node / heaviest node.</b> To start, it must be at least 70% and no node can be empty.', '<b>均衡 = 最轻阵眼 / 最重阵眼。</b>要启阵，这个比值必须 ≥70%，而且每个阵眼都要有东西。')}
  ${li('Ví dụ trận Nhất Tự Trường Xà (3 nút) có 4 quẻ: đặt 3 kiếm đá giống nhau thì cân bằng 100%. Thêm thanh thứ 4, nút 1 nặng gấp đôi, cân bằng tụt còn 50% và trận không chạy.', 'Take the Single Line Serpent (3 nodes) with 4 places. Three identical stone swords give 100%. Add a fourth and node 1 gets twice the weight, balance drops to 50% and the formation won’t start.', '以一字长蛇阵（3 眼、4 位）为例：放 3 把一样的石剑是 100%；再加第 4 把，眼 1 重了一倍，均衡掉到 50%，阵就启不动了。')}
  ${li('Vì vậy nên thêm đồ theo từng bộ đúng bằng số nút (3, 6, 9…).', 'So add items in batches that match the number of nodes (3, 6, 9…).', '所以添东西要按阵眼数成组地加（3、6、9……）。')}
  ${li('Trận đạt đủ uy lực khi mỗi nút nặng bằng 4 cổ Kiếm đạo cùng chuyển với bản trận. Nặng hơn vẫn mạnh thêm, tối đa gấp 2.', 'You get full power when each node weighs as much as four Sword Path Gu of the version’s rank. Going heavier still helps, up to 2×.', '每个阵眼的分量相当于 4 只同版本转数的剑道蛊时，威力就满了；再重还能增强，最多到 2 倍。')}
  ${li('Mỗi vòng quẻ nên dùng cùng một loại. Trong một vòng: phù phép khác nhau −15%, loại kiếm khác nhau −15%, trộn cổ với kiếm −20%, cổ khác chuyển −15%.', 'Try to keep each ring to a single kind. Within a ring: mixed enchantments −15%, mixed sword types −15%, Gu mixed with swords −20%, mixed Gu ranks −15%.', '每一环最好放同一类东西。环内附魔不一 −15%，剑种不一 −15%，蛊剑混放 −20%，蛊转不一 −15%。')}
  ${li('Ngũ hành (chỉ cổ Kiếm đạo mới có hành). Hai ô cạnh nhau trong cùng vòng: cùng hành +10%, khác hành −5%, tương khắc −20%. Giữa vòng trong và vòng ngoài: trong sinh ngoài +10%, ngoài sinh trong −5%, trong khắc ngoài −20%, ngoài khắc trong −10%. Hệ số là trung bình của mọi cặp.', 'Five phases (only Sword Path Gu have one). Neighbours on the same ring: same phase +10%, different −5%, clashing −20%. Between inner and outer rings: inner feeds outer +10%, outer feeds inner −5%, inner overcomes outer −20%, outer overcomes inner −10%. The factor is the average over all pairs.', '五行（只有剑道蛊带五行）。同一环上相邻：同行 +10%，异行 −5%，相克 −20%。内外环之间：内生外 +10%，外生内 −5%，内克外 −20%，外克内 −10%。系数取所有组合的平均值。')}
  ${li('Uy lực cuối = cân bằng × min(2, nặng/yêu cầu) × (1 + 0,1 × số chuyển cổ tâm cao hơn bản trận) × độ đều vòng × ngũ hành.', 'Final strength = balance × min(2, weight/required) × (1 + 0.1 × core ranks above the version) × ring evenness × phase factor.', '最终威力=均衡×min(2,分量/需求)×(1+0.1×阵心高出版本的转数)×环整齐度×五行。')}
</ul>

<h2>${L('4. Máy tính cân bằng', '4. Balance calculator', '四、均衡计算器')}</h2>
<p>${L('Đồ được đặt lên quẻ theo thứ tự: hết món thứ nhất rồi mới đến món thứ hai.', 'Items fill the places in order: all of the first kind, then the second.', '按顺序摆上阵位：先放完第一种，再放第二种。')}</p>
<div class="box form">
  <div class="pair">${sel('form', L('Trận', 'Formation', '剑阵'), W.forms.map(x => opt(x.id, esc(T(x.title)), fb.form)).join(''))}
  ${sel('ver', L('Bản', 'Version', '版本'), f.versions.map((v, i) => opt(i, esc(T(v.name)) + ' · ' + rankName(v.rank), fb.ver)).join(''))}</div>
  <div class="pair">${sel('a', L('Món thứ nhất', 'First item', '第一种'), pieces(fb.a))}${num('na', L('Số lượng', 'Count', '数量'), fb.na)}</div>
  <div class="pair">${sel('b', L('Món thứ hai', 'Second item', '第二种'), pieces(fb.b))}${num('nb', L('Số lượng', 'Count', '数量'), fb.nb)}</div>
  ${num('sharp', L('Cấp Sắc Bén của kiếm', 'Sharpness level on the swords', '剑的锋利等级'), fb.sharp)}
</div>
<div id="fb-out"></div>

<h2>${L('5. Tiêu hao và giữ trận', '5. Upkeep', '五、维持消耗')}</h2>
<ul>
  ${li('<b>Mọi cổ trong trận, kể cả hạch tâm, mỗi giây mất 1% độ bền</b>; lúc khởi động mất thêm 5. Cổ ăn no trụ được khoảng 1 phút rưỡi, sau đó trận tự thu. Hãy lấy cổ ra cho ăn (cầm thức ăn ở tay trái, Shift + chuột phải) rồi đặt lại.', '<b>Every Gu in the formation, core included, loses 1% durability per second</b>, plus 5 when it starts. A fully fed Gu lasts about a minute and a half, after which the formation withdraws. Take the Gu out, feed it (food in your off hand, Shift + right-click) and put it back.', '<b>阵里的每只蛊（含阵心）每秒损耗 1% 耐久</b>，启阵时再扣 5。喂饱的蛊大约能撑一分半钟，之后剑阵自行收起。把蛊拿出来喂（副手拿食物，Shift+右键），再放回去。')}
  ${li('Kiếm thường không mất độ bền trong trận.', 'Ordinary swords lose no durability in a formation.', '普通剑在阵中不损耗耐久。')}
  ${li('Cứ 5 giây trận tốn một lần chân nguyên: cổ hạch tâm tính bằng 2 lần thúc giục, mỗi cổ Kiếm đạo trên quẻ 0,9 lần, mỗi thanh kiếm 0,05% chân nguyên tối đa × chất lượng (đá 0,1; sắt 0,3; kim cương 0,5; netherite 0,7; mỗi phù phép +0,1). Tổng lại nhân với hệ số chi phí của trận.', 'Every 5 s the formation draws essence: the core counts as two uses, each Sword Path Gu on a place as 0.9, and each sword costs 0.05% of your max essence × its quality (stone 0.1; iron 0.3; diamond 0.5; netherite 0.7; +0.1 per enchantment). The total is multiplied by the formation’s cost factor.', '每 5 秒扣一次真元：阵心算催动两次，阵位上的剑道蛊每只算 0.9 次，每把剑耗真元上限的 0.05%×品质（石 0.1、铁 0.3、钻石 0.5、下界合金 0.7，每个附魔 +0.1）。总和再乘阵法的消耗系数。')}
  ${li('Mỗi giây còn hao niệm đầu. Cạn niệm đầu hoặc chân nguyên thì trận vỡ, bạn mất 20% máu và phải chờ 60 giây mới bày lại được.', 'Thoughts also drain every second. If you run out of thoughts or essence, the formation breaks: you lose 20% health and must wait 60 s before setting up again.', '念头也在每秒消耗。念头或真元一旦耗尽就破阵，扣 20% 生命，60 秒后才能重新布阵。')}
</ul>`;
}
