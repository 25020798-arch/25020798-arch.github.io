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
  <div class="stat"><span>${L('Cân bằng', 'Balance', '均衡')}</span><b>${pct(r.balance)}</b><small>${ok ? L('khởi động được', 'can start', '可启阵') : L('chưa khởi động được (cần ≥ 70%, ô nào cũng có)', 'cannot start (needs ≥ 70%, every node filled)', '无法启阵（需≥70%且各阵眼非空）')}</small></div>
  <div class="stat"><span>${L('Tổng nặng / yêu cầu', 'Weight / required', '总分量/需求')}</span><b>${r.total.toLocaleString()} / ${r.need.toLocaleString()}</b><small>${pct(r.total / r.need)}</small></div>
  <div class="stat"><span>${L('Uy lực từ sắp xếp', 'Strength from the layout', '布置威力')}</span><b>×${r.strength.toFixed(2)}</b><small>${L('chưa nhân hạch tâm, độ đều vòng, ngũ hành', 'before core, ring evenness and phases', '未计阵心、环整齐度、五行')}</small></div>
  <div class="stat"><span>${L('Để đạt ×1,00 chỉ bằng món thứ nhất', 'To reach ×1.00 with the first item alone', '仅用第一种达到×1.00')}</span><b>${full.toLocaleString()}</b><small>${full > r.places ? L(`đồ chỉ có ${r.places} quẻ: dùng món nặng hơn`, `the chart has only ${r.places} places: use heavier items`, `阵图仅${r.places}位：需更重之物`) : L('món', 'items', '件')}</small></div>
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
<h1>${L('Cách dùng và cân bằng kiếm trận', 'Using and balancing formations', '剑阵用法与均衡')}</h1>

<h2>${L('1. Chuẩn bị', '1. What you need', '一、准备')}</h2>
<ul>
  <li>${ref('kiem_tran_do')} ${L('(vật phẩm để bày trận).', '(the item you lay formations on).', '（布阵之物）。')}</li>
  ${li('Đã lĩnh ngộ trận đó (đổi ở Công Huân Quan, cao nhân tặng, hoặc tự ngộ bằng trận Vô Danh).', 'The formation learnt (from the Merit Officer, gifted by a master, or found with the Nameless formation).', '已参悟该阵（功勋官兑换、高人赠送或以无名阵自悟）。')}
  ${li('Một cổ kiếm đạo làm hạch tâm, chuyển không thấp hơn bản trận và không đang đói.', 'A Sword Path Gu as the core, of at least the version’s rank and not starving.', '一只剑道蛊作阵心，转数不低于阵版本且不饥饿。')}
  ${li('Kiếm thường hoặc cổ 1–5 chuyển để xếp lên quẻ (tiên cổ không được đặt lên quẻ).', 'Swords or rank 1–5 Gu for the places (immortal Gu cannot go there).', '剑或一至五转蛊放于阵位（仙蛊不可）。')}
  ${li('Đủ hồn phách tối đa, đủ bậc lưu phái Kiếm đạo và các lưu phái riêng của trận, đủ niệm đầu và chân nguyên (hoặc nguyên thạch).', 'Enough maximum soul, Sword Path attainment and the formation’s own path attainments, thoughts and primeval essence (or stones).', '足够的魂魄上限、剑道造诣与该阵所需流派、念头与真元（或元石）。')}
</ul>

<h2>${L('2. Thao tác từng bước', '2. Step by step', '二、操作步骤')}</h2>
<ol>
  ${li('Cầm Kiếm Trận Đồ, chuột phải để mở (hoặc gõ <code>/kiemtran</code>). Chọn trận muốn bày.', 'Hold the chart and right-click (or type <code>/kiemtran</code>). Choose the formation.', '手持剑阵图右键打开（或输入<code>/kiemtran</code>），选择剑阵。')}
  ${li('Shift + bấm cổ kiếm đạo trong túi: con đầu tiên vào ô hạch tâm ở giữa.', 'Shift-click a Sword Path Gu in your bag: the first one goes into the core in the middle.', 'Shift点击背包中的剑道蛊：第一只进入中央阵心。')}
  ${li('Shift + bấm kiếm hoặc cổ: game tự xếp vào vòng đang có đúng loại đó (hoặc vòng trống), ưu tiên nút đang nhẹ nhất. Đây là cách dễ giữ cân bằng nhất.', 'Shift-click swords or Gu: the game puts each into a ring that already holds its like (or an empty ring), on the lightest node first. The easiest way to stay balanced.', 'Shift点击剑或蛊：游戏自动放入同类环（或空环），优先最轻的阵眼。这是保持均衡最简便的方法。')}
  ${li('Bỏ nguyên thạch vào 7 ô trận cơ nếu muốn thạch trả chân nguyên thay bạn (lục chuyển trở lên dùng tiên thạch).', 'Put primeval stones in the 7 stone slots to pay essence for you (immortal stones for rank 6+).', '将元石放入7个阵基格代付真元（六转以上用仙元石）。')}
  ${li('Bấm “Khởi động”. Ngoài bảng: Shift + chuột phải bằng Kiếm Trận Đồ để khởi động hoặc thu trận đang chọn.', 'Press “Start”. Outside the screen, Shift + right-click with the chart starts or withdraws the chosen formation.', '点击“启动”。界面外手持剑阵图Shift+右键可启动或收起所选剑阵。')}
  ${li('Trận đang chạy thì không đổi kiếm, cổ được; chỉ thêm hoặc rút nguyên thạch.', 'While it stands you cannot change swords or Gu; only stones can be added or taken.', '剑阵运转时不可更换剑蛊，只能增减元石。')}
</ol>

<h2>${L('3. Cân bằng là gì', '3. How balance works', '三、何为均衡')}</h2>
<ul>
  ${li('Mỗi trận có vài nút. Các quẻ được chia lần lượt cho các nút: trận 3 nút thì quẻ 1→nút 1, quẻ 2→nút 2, quẻ 3→nút 3, quẻ 4 lại →nút 1.', 'Each formation has a few nodes. Places are dealt to them in turn: with 3 nodes, place 1→node 1, 2→node 2, 3→node 3, 4→node 1 again.', '每阵有若干阵眼，阵位依次轮流分配：三阵眼时位1→眼1、位2→眼2、位3→眼3、位4又→眼1。')}
  ${li('<b>Cân bằng = nút nhẹ nhất / nút nặng nhất.</b> Phải từ 70% trở lên và nút nào cũng có đồ thì mới khởi động được.', '<b>Balance = lightest node / heaviest node.</b> It must be at least 70%, with every node filled, to start.', '<b>均衡=最轻阵眼/最重阵眼。</b>须≥70%且各阵眼非空方可启阵。')}
  ${li('Ví dụ Nhất Tự Trường Xà (3 nút) với 4 quẻ: 3 kiếm đá giống nhau là 100%. Thêm kiếm thứ 4 thì nút 1 nặng gấp đôi, cân bằng còn 50% và trận không chạy.', 'Example, the Single Line Serpent (3 nodes) with 4 places: 3 equal stone swords give 100%. A 4th doubles node 1, balance drops to 50% and it will not start.', '例：一字长蛇阵（3眼）4位：三把同样石剑为100%；加第四把则眼1加倍，均衡50%，无法启阵。')}
  ${li('Vì vậy hãy thêm đồ theo từng bộ bằng đúng số nút (3, 6, 9…).', 'So add items in sets the size of the node count (3, 6, 9…).', '因此应按阵眼数成组添加（3、6、9……）。')}
  ${li('Đủ uy lực khi mỗi nút nặng bằng 4 cổ kiếm đạo cùng chuyển với bản trận; nặng hơn vẫn tăng, tối đa gấp 2.', 'Full strength is reached when each node weighs four Sword Path Gu of the version’s rank; more still helps, up to 2×.', '每阵眼分量达四只同转剑道蛊即为满威力；更重仍增，至多2倍。')}
  ${li('Mỗi vòng quẻ nên cùng một loại. Trong một vòng: lệch phù phép −15%, lệch loại kiếm −15%, cổ lẫn kiếm −20%, lệch chuyển cổ −15%.', 'Keep each ring to one kind. Within a ring: mixed enchantments −15%, mixed sword types −15%, Gu with swords −20%, mixed Gu ranks −15%.', '每环宜用同类。环内：附魔不齐−15%，剑种不齐−15%，蛊剑混放−20%，蛊转不齐−15%。')}
  ${li('Ngũ hành (chỉ cổ kiếm đạo có hành): cạnh nhau trong vòng cùng hành +10%, khác hành −5%, khắc nhau −20%. Từ vòng trong ra vòng ngoài: sinh +10%, ngoài sinh trong −5%, trong khắc ngoài −20%, ngoài khắc trong −10%. Hệ số là trung bình mọi cặp.', 'Phases (only Sword Path Gu have one): neighbours on a ring, same +10%, other −5%, clashing −20%. From inner to outer: inner feeds outer +10%, outer feeds inner −5%, inner overcomes outer −20%, outer overcomes inner −10%. The factor is the average of all pairs.', '五行（仅剑道蛊有）：环上相邻同行+10%，异行−5%，相克−20%。由内向外：内生外+10%，外生内−5%，内克外−20%，外克内−10%。系数取所有对的平均。')}
  ${li('Uy lực cuối = cân bằng × min(2, nặng/yêu cầu) × (1 + 0,1 × số chuyển cổ tâm cao hơn bản trận) × độ đều vòng × ngũ hành.', 'Final strength = balance × min(2, weight/required) × (1 + 0.1 × core ranks above the version) × ring evenness × phase factor.', '最终威力=均衡×min(2,分量/需求)×(1+0.1×阵心高出版本的转数)×环整齐度×五行。')}
</ul>

<h2>${L('4. Máy tính cân bằng', '4. Balance calculator', '四、均衡计算器')}</h2>
<p>${L('Đồ được xếp vào quẻ theo thứ tự: hết món thứ nhất rồi đến món thứ hai.', 'Items go onto the places in order: all of the first kind, then the second.', '依次放入阵位：先放完第一种，再放第二种。')}</p>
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
  ${li('<b>Cổ trong trận (kể cả hạch tâm) mỗi giây mất 1% độ bền</b>, khởi động mất thêm 5. Cổ no đầy giữ được khoảng 1 phút rưỡi, rồi trận tự thu. Lấy cổ ra cho ăn (Shift + chuột phải, tay trái cầm thức ăn) rồi đặt lại.', '<b>Every Gu in the formation (core included) loses 1% durability a second</b>, plus 5 at the start. A fully fed Gu lasts about a minute and a half, then the formation withdraws. Take the Gu out, feed it (Shift + right-click with its food in the off hand) and put it back.', '<b>阵中蛊（含阵心）每秒损耗1%耐久</b>，启阵另扣5。喂饱的蛊约撑一分半钟，之后剑阵自收。取出喂食（副手持食，Shift+右键）再放回。')}
  ${li('Kiếm thường không mất độ bền trong trận.', 'Ordinary swords lose no durability in a formation.', '普通剑在阵中不损耗耐久。')}
  ${li('Mỗi 5 giây tốn chân nguyên: cổ hạch tâm bằng 2 lần thúc giục, mỗi cổ kiếm đạo trên quẻ 0,9 lần, mỗi kiếm 0,05% chân nguyên tối đa × chất lượng (đá 0,1; sắt 0,3; kim cương 0,5; netherite 0,7; mỗi phù phép +0,1); tất cả nhân hệ số chi phí của trận.', 'Every 5 s it costs essence: the core as two uses, each Sword Path Gu on a place 0.9 of a use, each sword 0.05% of max essence × quality (stone 0.1; iron 0.3; diamond 0.5; netherite 0.7; +0.1 per enchantment); all times the formation’s cost factor.', '每5秒耗真元：阵心按两次催动，阵位剑道蛊0.9次，每剑为真元上限0.05%×品质（石0.1、铁0.3、钻石0.5、下界合金0.7、每附魔+0.1）；再乘阵法系数。')}
  ${li('Niệm đầu hao mỗi giây. Cạn niệm đầu hoặc chân nguyên: vỡ trận, mất 20% máu, 60 giây sau mới bày lại.', 'Thoughts drain every second. Running out of thoughts or essence breaks the formation: −20% health, 60 s cooldown.', '念头每秒消耗。念头或真元耗尽则破阵：损失20%生命，冷却60秒。')}
</ul>`;
}
