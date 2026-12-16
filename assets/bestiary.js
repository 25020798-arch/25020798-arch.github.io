/* The addon's beasts and its new lands. Stats come from data.js (read from the sources); the words mirror MoonBeast, MoonBeasts.choose,
   TinhQuai, MongGioi, TruongThanhZone, TrongDia and EndemicSpawns. Portraits: tools/render_beasts.py. */
const MOONS = {
  SUONG: ['Sương Nguyệt', 'Frost Moon', '霜月', '#9ec9f0'], XICH: ['Xích Nguyệt', 'Crimson Moon', '赤月', '#e0524a'],
  LAM: ['Lam Nguyệt', 'Azure Moon', '蓝月', '#3f7fe0'], HAC: ['Hắc Nguyệt', 'Black Moon', '黑月', '#8a5fd0']
};
/* [model, moon, materials by rank, what its art does] */
const MOON_BEASTS = [
  ['moon_glow', 'SUONG', { 3: 'nguyet_hoa_phan', 4: 'ngan_huy_ti', 5: 'tho_nguyet_mao' }, ['Tung bụi trăng quanh mình: làm chậm, yếu.', 'Bursts moon dust around itself: Slowness, Weakness.', '周身撒月尘：减速、虚弱。']],
  ['can_ve_anh_trang', 'SUONG', { 6: 'thiem_cung_ngoc_tuy' }, ['Quét vòng quanh người, hất văng.', 'A sweeping ring that knocks foes back.', '环身横扫并击退。']],
  ['tu_te_anh_trang', 'SUONG', { 7: 'van_nguyet_quang_hoa' }, ['Bắn tia trăng và hồi 10% máu cho đồng loại quanh đó.', 'A moonbeam; heals nearby moon beasts by 10%.', '射月光，并为周围月兽回复10%生命。']],
  ['tu_te_anh_trang_ngoc', 'SUONG', { 7: 'thuy_nguyet_kinh_tinh' }, ['Như Tư Tế Tuyết Nguyệt, áo màu ngọc.', 'Like the Snow Moon Priestess, in jade colours.', '同雪月祭司，碧色衣。']],
  ['tu_te_anh_trang_han', 'SUONG', { 7: 'quang_han_nguyet_phach' }, ['Như Tư Tế Tuyết Nguyệt, áo màu băng lam.', 'Like the Snow Moon Priestess, in cold blue.', '同雪月祭司，寒蓝衣。']],
  ['nu_hoang_trang_non', 'SUONG', { 8: 'trang_non_vuong_tuy' }, ['Trùm lớn, thay phiên ba chiêu: gọi 3 bướm 5 chuyển, quét lưỡi liềm 14 khối, bắn trăng vào mọi kẻ địch trong 32 khối. Chỉ hiện ở sát nơi giam trăng; chết thì một ngày Minecraft sau mới trở lại.', 'The great boss, with three arts in turn: calls 3 rank 5 moths, sweeps a 14 block crescent, strikes every foe within 32 blocks with moonlight. Only rises next to the chained moon; returns one Minecraft day after death.', '首领，三式轮换：召3只五转月蛾、14格月弧横扫、以月光击中32格内所有敌人。仅现于囚月处旁；死后一个游戏日方复生。']],
  ['huyet_lang_khach', 'XICH', { 4: 'han_nguyet_ngoc' }, ['Lướt tới, chém đôi liên tiếp.', 'Dashes in with a double slash.', '突进连斩两刀。']],
  ['huyet_lang_khach_5', 'XICH', { 5: 'ngan_que_chi' }, ['Lướt tới, chém đôi liên tiếp.', 'Dashes in with a double slash.', '突进连斩两刀。']],
  ['huyet_oan_nu', 'XICH', { 4: 'ngoc_thiem_to' }, ['Đứng xa, thét oán: tối mắt, làm chậm trong 9 khối.', 'Keeps away and shrieks: Darkness and Slowness within 9 blocks.', '远处尖啸：9格内失明、减速。']],
  ['huyet_oan_nu_5', 'XICH', { 5: 'quang_han_bang_phach' }, ['Đứng xa, thét oán: tối mắt, làm chậm trong 11 khối.', 'Keeps away and shrieks: Darkness and Slowness within 11 blocks.', '远处尖啸：11格内失明、减速。']],
  ['xich_thien_cau', 'XICH', { 3: 'nguyet_quang_sa' }, ['Vồ và cắn, hút máu hồi lại cho mình.', 'Pounces and bites, healing itself.', '扑咬并吸血自愈。']],
  ['xich_tuong_quan', 'XICH', { 6: 'huyet_nguyet_tinh_phach' }, ['Nhảy vào quét đao, hất văng.', 'Leaps in with a sweeping blade, knocking back.', '跃入横扫并击退。']],
  ['xich_song_hon', 'XICH', { 7: 'nguyet_que_than_moc' }, ['Tướng và oán hồn hợp một, quét đao diện rộng.', 'General and wraith in one, a wide sweep.', '将与魂合一，大范围横扫。']],
  ['lam_thanh_tuong', 'LAM', { 7: 'thai_am_chan_thuy' }, ['Tướng giáp xanh, quét đao và hất văng.', 'The azure warlord: sweeping blade and knockback.', '蓝甲大将，横扫击退。']],
  ['lam_duc_su', 'LAM', { 5: 'lam_vu_linh' }, ['Đứng xa, gọi 4 cột sáng từ trời xuống.', 'Stands off and drops 4 pillars of light.', '远处降下4道光柱。']],
  ['lam_duc_su_6', 'LAM', { 6: 'lam_vu_thien_linh' }, ['Đứng xa, gọi 7 cột sáng từ trời xuống.', 'Stands off and drops 7 pillars of light.', '远处降下7道光柱。']],
  ['lam_tam', 'LAM', { 5: 'nguyet_tinh_hach' }, ['Lõi bay, bắn tia vào mọi kẻ trong 8 khối.', 'A flying core that beams everyone within 8 blocks.', '浮空之核，射击8格内所有敌人。']],
  ['lam_tam_6', 'LAM', { 6: 'lam_nguyet_tam_hach' }, ['Lõi bay, bắn tia vào mọi kẻ trong 11 khối.', 'A flying core that beams everyone within 11 blocks.', '浮空之核，射击11格内所有敌人。']],
  ['lam_chien_binh', 'LAM', { 5: 'lam_giap_phien' }, ['Lính khiên giáp, nhảy vào chém vòng.', 'A shield warrior that leaps in and sweeps.', '持盾战士，跃入横扫。']],
  ['lam_chien_binh_6', 'LAM', { 6: 'lam_giap_thanh_phien' }, ['Lính khiên giáp, nhảy vào chém vòng.', 'A shield warrior that leaps in and sweeps.', '持盾战士，跃入横扫。']],
  ['hac_nguyet_ky_si', 'HAC', { 6: 'vong_thu_han_tinh' }, ['Kỵ sĩ bộ, nhảy vào quét đao.', 'A knight on foot who leaps in and sweeps.', '步行骑士，跃入横扫。']],
  ['hac_nguyet_thiet_ky', 'HAC', { 7: 'hac_nguyet_huyen_thiet' }, ['Thiết kỵ cưỡi ngựa, xông thẳng qua người.', 'A mounted rider that charges straight through.', '铁骑策马直冲。']]
];
/* MoonArts: the moon-path gu each beast works [lowest beast rank, gu item or killer move names, cooldown in ticks] and what every kind carries */
const MOON_MOVES = {
  SONG_NGUYET: [2, 'song_nguyet_co', 100], NGUYET_PHONG: [2, 'nguyet_phong_co', 140], NGUYET_SA: [2, 'nguyet_sa_co', 400], LOI_NGUYET: [3, 'loi_nguyet_co', 140],
  VIEM_NGUYET: [3, 'viem_nguyet_co', 140], NGUYET_BO: [3, 'nguyet_bo_co', 160], TU_NGUYET: [4, 'tu_nguyet_co', 220], HUYEN_NGUYET: [4, 'huyen_nguyet_co', 200],
  NGUYET_LUAN: [4, 'nguyet_luan_co', 500], MAN_NGUYET: [5, 'man_nguyet_co', 300], NGUYET_THUC: [5, 'nguyet_thuc_co', 400], VU_NGUYET: [5, 'vu_nguyet_co', 400],
  NGUYET_QUANG_TIEN: [6, 'nguyet_quang_tien_co', 300], NGUYET_NGHE_TIEN: [6, 'nguyet_nghe_tien_co', 900], NGUYET_MANG_TIEN: [6, 'nguyet_mang_tien_co', 260],
  THUY_NGUYET_TIEN: [7, 'thuy_nguyet_tien_co', 600], KINH_NGUYET_TIEN: [8, 'kinh_nguyet_tien_co', 900],
  VAN_NGUYET: [6, ['Vạn Nguyệt Triều Tông', 'Myriad Moons Pay Homage', '万月朝宗'], 700], QUANG_HAN: [6, ['Quảng Hàn Nguyệt Cung', 'Vast Cold Moon Palace', '广寒月宫'], 800],
  TINH_NGUYET: [6, ['Tinh Nguyệt Giao Huy', 'Star and Moon Radiance', '星月交辉'], 700], KINH_HOA: [6, ['Kính Hoa Thủy Nguyệt', 'Flowers in a Mirror, Moon in Water', '镜花水月'], 800]
};
const MOON_ARTS = {
  moon_glow: 'SONG_NGUYET NGUYET_SA NGUYET_BO TU_NGUYET MAN_NGUYET', xich_thien_cau: 'VIEM_NGUYET NGUYET_BO', huyet_lang_khach: 'VIEM_NGUYET HUYEN_NGUYET',
  huyet_oan_nu: 'TU_NGUYET NGUYET_PHONG', huyet_lang_khach_5: 'HUYEN_NGUYET NGUYET_THUC', huyet_oan_nu_5: 'TU_NGUYET NGUYET_THUC', lam_duc_su: 'VU_NGUYET NGUYET_SA',
  lam_tam: 'NGUYET_LUAN LOI_NGUYET', lam_chien_binh: 'HUYEN_NGUYET NGUYET_PHONG', can_ve_anh_trang: 'HUYEN_NGUYET NGUYET_SA QUANG_HAN', xich_tuong_quan: 'VIEM_NGUYET NGUYET_THUC VAN_NGUYET',
  lam_duc_su_6: 'VU_NGUYET SONG_NGUYET TINH_NGUYET', lam_tam_6: 'NGUYET_LUAN LOI_NGUYET TINH_NGUYET', lam_chien_binh_6: 'HUYEN_NGUYET NGUYET_PHONG VAN_NGUYET',
  hac_nguyet_ky_si: 'NGUYET_THUC NGUYET_BO KINH_HOA', tu_te_anh_trang: 'NGUYET_SA NGUYET_NGHE_TIEN NGUYET_QUANG_TIEN', tu_te_anh_trang_ngoc: 'VU_NGUYET NGUYET_NGHE_TIEN THUY_NGUYET_TIEN',
  tu_te_anh_trang_han: 'VU_NGUYET THUY_NGUYET_TIEN NGUYET_MANG_TIEN', xich_song_hon: 'NGUYET_THUC NGUYET_QUANG_TIEN NGUYET_MANG_TIEN', lam_thanh_tuong: 'LOI_NGUYET THUY_NGUYET_TIEN NGUYET_QUANG_TIEN',
  hac_nguyet_thiet_ky: 'NGUYET_BO NGUYET_MANG_TIEN NGUYET_QUANG_TIEN', nu_hoang_trang_non: 'MAN_NGUYET VU_NGUYET KINH_NGUYET_TIEN THUY_NGUYET_TIEN NGUYET_QUANG_TIEN QUANG_HAN VAN_NGUYET KINH_HOA'
};
/* the Gu and killer moves a beast works, given the highest rank it comes in; with several ranks the Gu say from which rank they join in */
const moonGu = (model, rows) => {
  const top = Math.max(...rows.map(r => r.rank));
  const mine = MOON_ARTS[model].split(' ').map(k => MOON_MOVES[k]).filter(m => m[0] <= top);
  return `<p>${L('Cổ trăng dùng', 'Moon Gu worked', '所用月道蛊')}: ${mine.map(([r, what, cd]) => (Array.isArray(what) ? `<span class="tag immortal">${L('Sát chiêu', 'Killer move', '杀招')}</span> ${esc(T(what))}` : item(what)) + (rows.length > 1 && r > Math.min(...rows.map(x => x.rank)) ? ` <small>(${rankName(r)}+)</small>` : '') + ` <small>${cd / 20}${L(' giây', ' s', '秒')}</small>`).join(' · ')}</p>`;
};

const STAR_BEASTS = [
  ['bang_tinh_thu', ['bang_tinh_thu'], ['Nổ băng 10 khối: làm chậm nặng và đóng băng.', 'Ice nova, 10 blocks: heavy Slowness and freezing.', '10格冰爆：重度减速并冰冻。']],
  ['hac_dieu_tinh_thu', ['hac_dieu_tinh_thu'], ['Quật đuôi 6 khối, hất văng mạnh.', 'Tail whip, 6 blocks, strong knockback.', '6格甩尾，强力击退。']],
  ['tu_vi_tinh_long', ['tu_vi_tinh_long', 'tu_vi_tinh_long_6', 'tu_vi_tinh_long_7'], ['Phun hơi thở tinh tú theo đường thẳng, đánh dấu kẻ trúng. Bản 6–7 chuyển to hơn, phun xa hơn.', 'Breathes a line of starlight and marks those hit. Ranks 6–7 are larger and reach further.', '直线吐息并标记命中者。六七转体型更大、射程更远。']],
  ['tram_tinh_kinh', ['tram_tinh_kinh', 'tram_tinh_kinh_7', 'tram_tinh_kinh_8'], ['Cá voi khổng lồ bơi trên trời, lao xuống húc; gầm hất văng và làm yếu trên diện rộng. To gấp 15–22 lần mô hình.', 'A colossal whale swimming the sky that dives to ram; its roar throws and weakens a wide area. 15–22 times the model’s size.', '遨游天空的巨鲸，俯冲撞击；咆哮大范围击退并致虚弱。体型为模型的15至22倍。']]
];

const beastRows = model => W.beasts.filter(b => b.id === model || (b.group === 'moon' && b.id.replace(/_\d$/, '') === model));
const big = v => v >= 1e6 ? (v / 1e6).toLocaleString(['vi-VN', 'en-US', 'en-US'][LI], { maximumFractionDigits: 2 }) + [' triệu', 'M', 'M'][LI] : v.toLocaleString(['vi-VN', 'en-US', 'zh-CN'][LI]);
const statTable = rows => table([L('Chuyển', 'Rank', '转数'), L('Máu', 'Health', '生命'), L('Đòn', 'Blow', '攻击'), L('Giáp', 'Armour', '护甲'), L('Độ bền giáp', 'Toughness', '韧性')],
  rows.map(b => [rankName(b.rank), big(b.hp), big(b.dmg) + (b.share ? ' + ' + Math.round(b.share * 100) + '%' : ''), b.armor, b.tough || '—']));
const item = id => W.items[id] ? ref(id) : esc(id);
const creature = (model, name, meta, body) => `<article class="box beast"><div class="portrait"><img src="img/beast_${model}.png" alt="${esc(name)}" loading="lazy"></div><h3>${esc(name)}</h3>${meta}${body}</article>`;

function pageBestiary() {
  const moon = key => MOON_BEASTS.filter(m => m[1] === key).map(([model, , drops, art]) => {
    const rows = beastRows(model);
    return creature(model, famName(rows[0].n[LI]), `<p class="tags">${rows.map(r => `<span class="tag">${rankName(r.rank)}</span>`).join('')}</p>`,
      `<p>${T(art)}</p>${moonGu(model, rows)}${statTable(rows)}<p>${L('Rơi', 'Drops', '掉落')}: ${Object.entries(drops).map(([r, id]) => item(id)).join(' · ')}</p>`);
  }).join('');
  const star = STAR_BEASTS.map(([model, ids, art]) => {
    const rows = ids.map(id => W.beasts.find(b => b.id === id));
    return creature(model, famName(rows[0].n[LI]), `<p class="tags">${rows.map(r => `<span class="tag">${rankName(r.rank)}</span>`).join('')}</p>`, `<p>${T(art)}</p>${statTable(rows)}`);
  }).join('');
  return `<h1>${L('Quái trong mod', 'Bestiary', '异兽图鉴')}</h1>
<p class="lead">${L('Chỉ số dưới đây là chỉ số gốc. Cấp quái và bảng độ khó còn nhân lên: xem <a href="#/beasts">máy tính quái thú</a>.', 'The numbers below are base stats. Mob level and the difficulty board raise them: see the <a href="#/beasts">beast calculator</a>.', '以下为基础数值，怪物等级与难度面板会再提升：见<a href="#/beasts">兽类计算器</a>。')}</p>
<div class="box warn"><p>${L('Thú 6–8 chuyển có giáp và máu cực cao, đòn đánh hàng triệu. Đừng đến gần nếu chưa đủ mạnh.', 'Rank 6–8 beasts have huge armour and health and hit for millions. Stay away until you are strong enough.', '六至八转兽护甲与生命极高，攻击以百万计。实力不足切勿靠近。')}</p></div>
<h2>${L('Nguyệt thú (Quảng Hàn Nguyệt Vực)', 'Moon beasts (Vast Cold Moon Realm)', '月兽（广寒月域）')}</h2>
<p>${L('Nguyệt thú dùng chính cổ nguyệt đạo: cổ phàm theo chuyển của thú, sát chiêu từ lục chuyển, tiên cổ từ thất chuyển, bát chuyển có cả hai. Đòn là bội số đòn của chính thú nên cổ mạnh bằng kẻ dùng nó. Sát chiêu mở màn sau 10 giây, tiên cổ sau 4 giây, các chiêu cách nhau 3,5 giây; thú chọn loại cao nhất đã nghỉ xong (tầm 24 khối, bát chuyển 32). Cổ tiên của thú không rơi ra và không lấy mất cổ duy nhất của người chơi. Số giây cạnh mỗi cổ là thời gian hồi.', 'Moon beasts work the moon-path Gu themselves: mortal Gu by the beast’s rank, killer moves at rank 6, immortal Gu at rank 7, both at rank 8. A blow is a multiple of the beast’s own, so a Gu is as strong as its wielder. Killer moves open after 10 s, immortal Gu after 4 s, with 3.5 s between moves; it picks the highest tier that has rested (range 24 blocks, rank 8: 32). A beast’s immortal Gu never drops and never takes the one of its kind from the players. The seconds beside each Gu are its cooldown.', '月兽亲自使用月道蛊：凡蛊按其转数，六转起用杀招，七转起用仙蛊，八转两者兼有。攻击为自身攻击的倍数，故蛊与使用者一样强。杀招10秒后开场，仙蛊4秒后，招间隔3.5秒；优先使用已冷却的最高阶（射程24格，八转32格）。兽的仙蛊不会掉落，也不会夺走玩家的唯一仙蛊。每个蛊旁的秒数为冷却。')}</p>
<p>${L('Con nào xuất hiện tùy trăng đang lên. Đòn “+ %” là phần trăm máu tối đa của bạn bị trừ thêm mỗi đòn.', 'Which ones walk depends on the moon. “+ %” is an extra share of your max health taken by each blow.', '出现何种取决于当前月相。“+%”为每击额外扣除的最大生命比例。')}</p>
${Object.entries(MOONS).map(([key, m]) => `<h3 class="moon" style="border-color:${m[3]}">${T(m.slice(0, 3))}</h3><div class="beasts">${moon(key)}</div>`).join('')}
<h2>${L('Tinh thú (Vạn Tinh Phi Huỳnh)', 'Star beasts (Myriad Star Fireflies)', '星兽（万星飞萤）')}</h2>
<p>${L('Rơi cổ tài tinh đạo; kình và tinh long cao chuyển còn có thể rơi tiên tài.', 'They drop star path materials; the whales and higher dragons can drop immortal ones.', '掉落星道蛊材；巨鲸与高转星龙还可能掉落仙材。')} <a href="#/materials">${L('→ Cổ tài', '→ Materials', '→ 蛊材')}</a></p>
<div class="beasts">${star}</div>
<h2>${L('Những kẻ khác', 'Others', '其他')}</h2>
<div class="cols">
<div class="box"><h3>${L('Kiếm tu trên Trường Thành', 'Sword cultivators of the Wall', '长城剑修')}</h3>
<p>${L('Cổ sư chính đạo cầm kiếm, ngũ chuyển, tu kiếm đạo. Tuần tra và giữ thành, thay phiên dùng Phi Kiếm, Kiếm Ý, Kiếm Độn, Kiếm Mạc, mỗi đòn cổ 250.000 sát thương gốc (bị giáp giảm). Giết họ bị trừ đạo đức và có thể bị truy nã.', 'Righteous Gu masters with swords, rank 5, Sword Path. They patrol and guard the city, using sword Gu in turn for 250,000 base damage (cut by armour). Killing one costs morality and may bring a warrant.', '持剑的正道蛊师，五转剑道。巡逻守城，轮换催动飞剑、剑意、剑遁、剑幕蛊，每击基础伤害25万（受护甲减免）。击杀者扣道德，可能被通缉。')}</p></div>
<div class="box"><h3>${L('Sinh vật trong Mộng giới', 'Creatures of the Dream Realm', '梦界生灵')}</h3>
<p>${L('<b>Mộng Dương</b> (cừu hồng) rơi Mộng Vân Nhung. <b>Mộng Yểm</b> (bóng ma bay) chỉ có từ tầng 3 trở ra, rơi Ác Mộng Tinh Hoa. Đòn của sinh vật mộng trừ hồn phách: 2% hồn tối đa ở gần tâm, tới 14% ở vòng ngoài cùng (xem bảng 9 vòng).', '<b>Dream Sheep</b> (pink) drop dream fleece. <b>Nightmares</b> (flying phantoms) appear from tier 3 on and drop nightmare essence. Their blows drain soul: 2% of max near the centre, up to 14% in the outermost ring (see the ring table).', '<b>梦羊</b>（粉色）掉落梦云绒。<b>梦魇</b>（飞影）第3层起出现，掉落噩梦精华。梦中生灵攻击扣魂魄：近中心2%，远处至多14%（见九环表）。')}</p></div>
<div class="box"><h3>${L('Tinh Anh', 'Elites', '精英')}</h3>
<p>${L('Quái của mod Cổ Chân Nhân có thể thành Tinh Anh (10% trong trọng địa). Mỗi con 1–2 đặc tính (2–3 nếu cấp từ 10): Cuồng Nộ (+30% đòn), Giáp Dày (+10 giáp), Hồi Phục (1% máu/giây), Tốc Hành (+30% tốc), Phản Đòn (phản 15%), Hút Máu (hồi 20% sát thương gây ra), Bất Khuất (sống lại 1 lần với 1/3 máu).', 'Beasts may be elite (10% in strongholds), with 1–2 traits (2–3 from level 10): Fury (+30% damage), Plated (+10 armour), Regenerating (1% health/s), Swift (+30% speed), Thorns (reflects 15%), Leech (heals 20% of damage dealt), Undying (revives once at 1/3 health).', '野兽可成为精英（重地内10%），带1–2项特性（10级起2–3项）：狂怒（伤害+30%）、厚甲（护甲+10）、再生（每秒1%生命）、迅捷（速度+30%）、反伤（反弹15%）、吸血（回复所造成伤害的20%）、不屈（以1/3生命复活一次）。')}</p></div>
</div>`;
}

const LANDS = {
  moon: ['Quảng Hàn Nguyệt Vực', 'Vast Cold Moon Realm', '广寒月域'], star: ['Vạn Tinh Phi Huỳnh', 'Myriad Star Fireflies', '万星飞萤'],
  wall: ['Kiếm Khí Trường Thành', 'Sword Qi Great Wall', '剑气长城'], waste: ['Man Hoang', 'Wild Barrens', '蛮荒'], dream: ['Mộng giới', 'Dream Realm', '梦界']
};

/* MongVong: the nine rings of the dream, the health of a beast of that rank (a creature has a tenth) and the share of the soul one blow takes */
const DREAM_RINGS = [['Đào Hoa Mỹ Mộng', 'Peach Blossom Sweet Dream', '桃花美梦'], ['Đồng Niên Cố Mộng', 'Childhood Old Dream', '童年故梦'], ['Hoàng Lương Hư Mộng', 'Golden Millet Empty Dream', '黄粱虚梦'],
  ['Ly Biệt Sầu Mộng', 'Parting Sorrow Dream', '离别愁梦'], ['Mê Thất Loạn Mộng', 'Lost and Tangled Dream', '迷失乱梦'], ['Cô Tịch Hàn Mộng', 'Lonely Cold Dream', '孤寂寒梦'],
  ['Huyết Lệ Ác Mộng', 'Bloody Tears Nightmare', '血泪噩梦'], ['Vạn Niệm Tử Mộng', 'Deathly Thoughts Dream', '万念死梦'], ['Vô Gian Tuyệt Mộng', 'Abyssal Hopeless Dream', '无间绝梦']];
const DREAM_HP = [500, 1500, 5000, 35000, 370000, 32e6, 90e6, 650e6, 1.5e9];
const DREAM_SHARE = [2, 3, 4, 5, 6, 7, 9, 11, 14];

const DREAM_PLACES = [
  [['Cánh hoa hồng rơi', 'Pink petals', '粉色花簇'], 'mong_hoa_phan', 1], [['Mạng nhện', 'Cobweb', '蜘蛛网'], 'mong_ti', 1], [['Cụm thạch anh tím', 'Amethyst cluster', '紫水晶簇'], 'mong_tinh_sa', 2],
  [['Lan xanh', 'Blue orchid', '兰花'], 'thuy_lien_nhuy', 2], [['Linh lan', 'Lily of the valley', '铃兰'], 'giac_mong_lo', 2], [['Hoa đuốc', 'Torchflower', '火把花'], 'hoang_luong_me', 3],
  [['Cúc trắng', 'Oxeye daisy', '滨菊'], 'diep_mong_si_phan', 3], [['Thanh End', 'End rod', '末地烛'], 'bach_nhat_quang_phan', 4], [['Hắc diện thạch khóc', 'Crying obsidian', '哭泣的黑曜石'], 'hu_anh_tinh', 4],
  [['Khối thạch anh tím mọc', 'Budding amethyst', '紫水晶母岩'], 'dai_mong_ngoc', 4]
];

function pageBiomes() {
  const land = (id, colour, name, tags, body) => `<section class="land" id="${id}" style="--sky:${colour}"><h2>${name}</h2><p class="tags">${tags.map(t => `<span class="tag">${t}</span>`).join('')}</p>${body}</section>`;
  const list = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const domain = L('Ngũ Vực: ', 'Five Regions: ', '五域：');
  const stronghold = L('Trọng địa', 'Stronghold', '重地');
  const names = Object.fromEntries(Object.entries(LANDS).map(([k, v]) => [k, T(v)]));
  return `<h1>${L('Biome và cơ chế', 'Biomes and rules', '地域与机制')}</h1>
<p>${Object.entries(names).map(([k, v]) => `<a class="tag" href="#/biomes/${k}">${v}</a>`).join(' ')}</p>
<p class="lead">${L('Các vùng này chỉ sinh trong chunk mới. Thế giới Ngũ Vực dùng <code>/vungdac</code> hoặc <code>/locate biome</code> để tìm.', 'These lands only appear in newly generated chunks. In a Five Regions world use <code>/vungdac</code> or <code>/locate biome</code>.', '这些地域仅在新生成区块出现。五域世界可用<code>/vungdac</code>或<code>/locate biome</code>寻找。')}</p>
${land('moon', '#6b7aa8', names.moon, [domain + L('Nam Cương', 'Southern Border', '南疆'), L('Nguyệt đạo', 'Moon Path', '月道'), stronghold],
    `<img class="shot" src="img/biome_moon.jpg" alt="${esc(names.moon)}" loading="lazy">` + list([
    L('Trời luôn là đêm, mặt trăng trên cao vỡ vụn và đổi màu theo chu kỳ.', 'It is always night; the broken moon overhead changes colour.', '常夜不昼，头顶破月随周期变色。'),
    L('Cảnh: hài cốt Cự Thú Nuốt Sao, mảnh trăng lơ lửng, hố trăng, tháp canh đổ. Cổ tài nguyệt đạo mọc rải rác (5 loại cây, 4 loại khoáng).', 'Scenery: the bones of the Star-Devouring Beast, floating moon shards, craters, ruined towers. Moon materials grow here (5 plants, 4 minerals).', '景观：噬星巨兽遗骸、浮空月片、月坑、残塔。月道蛊材散生于此（5种植株、4种矿石）。'),
    L('Trăng Sương → Xích → Lam đổi mỗi 15 ngày; mỗi lần đổi có 1/10 ra Hắc Nguyệt. Xem bằng <code>/nguyet</code> (kèm tọa độ nơi giam trăng).', 'Frost → Crimson → Azure change every 15 days; each change has a 1 in 10 chance of the Black Moon. <code>/nguyet</code> shows it, with where the moon is chained.', '霜→赤→蓝每15日轮换，每次有1/10几率为黑月。<code>/nguyet</code>可查看及囚月坐标。'),
    L('Trăng tự thả nguyệt thú quanh người chơi (tối đa 5 con gần bạn, trong đó tối đa 2 con từ lục chuyển). Càng gần nơi giam trăng thú càng cao chuyển: trùm chỉ trong 500 khối, thú lục chuyển trong 1.500 khối. Đổi trăng thì thú cũ tan đi.', 'The moon sends beasts near players (at most 5 around you, at most 2 of rank 6+). The nearer to where the moon is chained, the higher the rank: lords within 500 blocks, rank 6 within 1,500. When the moon changes, the old beasts fade.', '月亮在玩家附近降下月兽（身边至多5只，其中六转以上至多2只）。越近囚月处转数越高：首领在500格内，六转在1500格内。换月则旧兽消散。')
  ]) + `<p><a href="#/bestiary">${L('→ Danh sách nguyệt thú', '→ Moon beasts', '→ 月兽名录')}</a></p>`)}
${land('star', '#33285a', names.star, [domain + L('Bắc Nguyên', 'Northern Plains', '北原'), L('Tinh đạo', 'Star Path', '星道'), stronghold],
    `<img class="shot" src="img/biome_star.jpg" alt="${esc(names.star)}" loading="lazy">` + list([
      L('Một vùng lớn và 2 đốm nhỏ: cột tinh thể phát sáng, hố thiên thạch, mạch Tinh Tinh Thạch dày.', 'One large region and 2 small patches: glowing crystal spires, meteor craters, rich star stone veins.', '一大片与两小块：发光晶柱、陨坑、丰富的星晶石矿脉。'),
      L('6 loại cổ tài tinh đạo chỉ có ở đây (hái từ cây, hố thiên thạch, chân tinh trụ). Cổ tinh đạo từ 2 chuyển cần chúng.', 'Six star materials found only here (plants, craters, spire feet). Star Gu of rank 2 and up need them.', '6种星道蛊材仅产于此（植株、陨坑、晶柱脚下）。二转以上星道蛊需用。'),
      L('Chỉ sinh tinh thú và vài thú của Cổ Chân Nhân. Tinh thú cao chuyển hiếm hơn: Tử Vi Long 6c/7c và Kình 7c/8c ít gặp nhất.', 'Only star beasts and a few Gu Zhen Ren beasts spawn. The higher ranks are rarer, the rank 8 whale rarest.', '仅刷星兽与少数蛊真人野兽。高转更稀有，八转巨鲸最罕见。'),
      L('Chiêu Tinh Vực có thể tạm biến đất thường thành biome này; trong vùng tạm đó không sinh quái, hết hạn đất trở lại như cũ.', 'The Star Domain art can turn land into this biome for a while; nothing spawns there, and it reverts.', '星域之术可暂将土地化为此地域；期间不刷怪，到时复原。')
    ]) + `<p><a href="#/bestiary">${L('→ Danh sách tinh thú', '→ Star beasts', '→ 星兽名录')}</a></p>`)}
${land('wall', '#9fb7c9', names.wall, [domain + L('cực bắc Bắc Nguyên', 'far north of the Northern Plains', '北原极北'), L('Kiếm đạo', 'Sword Path', '剑道'), stronghold],
    `<img class="shot" src="img/biome_wall.jpg" alt="${esc(names.wall)}" loading="lazy"><img class="shot" src="img/biome_wall_city.jpg" alt="${esc(L('Thành phố sau tường', 'The city behind the wall', '墙后城市'))}" loading="lazy">` + list([
      L('Tường chạy đông tây ở z = −462000, cao 100, mặt trên rộng 33, có tháp canh, bậc thang, mộ kiếm tu. Sau tường là một thành phố.', 'The wall runs east to west at z = −462000, 100 high, 33 wide on top, with watchtowers, stairs and sword graves. A city lies behind it.', '城墙东西走向，位于z=−462000，高100，顶宽33，有望楼、阶梯、剑修墓。墙后是一座城。'),
      L('Quanh tường chỉ thú ngũ và lục chuyển sống được; giáp gấp đôi, Thú Hoàng máu ×2, hoang thú máu ×5.', 'Only rank 5–6 beasts survive near the wall; double armour, Beast Emperors ×2 health, desolate beasts ×5.', '墙域仅五六转兽可存活；护甲翻倍，兽皇生命×2，荒兽×5。'),
      L('Giết thú ở đây được điểm Kiếm đạo (ngũ chuyển 400, lục chuyển 3.000) và Công Huân.', 'Kills here give Sword Path attainment (rank 5: 400, rank 6: 3,000) and merit.', '此处击杀得剑道造诣（五转400、六转3000）与功勋。'),
      L('Giết hoang thú từ lục chuyển (ở bất cứ đâu) được quyền khắc một chữ lên tường: <code>/truongthanh khac</code>.', 'Slaying a rank 6+ desolate beast (anywhere) earns the right to carve a character: <code>/truongthanh khac</code>.', '斩六转以上荒兽（任何地点）可在墙上刻一字：<code>/truongthanh khac</code>。')
    ]) + `<p><a href="#/world/wall">${L('→ Công Huân và Trường Thành', '→ Merit and the Wall', '→ 功勋与长城')}</a></p>`)}
${land('waste', '#9a5a3a', names.waste, [L('Bên kia Trường Thành', 'Beyond the Wall', '长城之外'), L('Chiến trường', 'Battlefield', '战场')],
    `<img class="shot" src="img/biome_waste.jpg" alt="${esc(names.waste)}" loading="lazy">` + list([
      L('Trời đỏ nâu, tro bay. Đầu tiên là chiến trường cháy xém (hố bom, máu khô, kiếm khổng lồ cắm đất, hào), sau đó là đất hoang đến mép thế giới.', 'A red-brown sky and falling ash. First a scorched battlefield (craters, dried blood, giant swords, trenches), then waste to the world’s edge.', '赤褐天空、灰烬飘扬。先是焦土战场（弹坑、血迹、插地巨剑、壕沟），再往外是直达世界边缘的荒地。'),
      L('Có tháp công thành cháy, xương yêu thú khổng lồ và trại yêu tộc ở xa hơn.', 'Burnt siege towers, giant beast bones and, further out, demon camps.', '有焚毁的攻城塔、巨兽骸骨，更远处是妖族营地。')
    ]))}
${land('dream', '#c9a6e8', names.dream, [L('Chiều không gian riêng', 'Its own dimension', '独立维度'), L('Mộng đạo', 'Dream Path', '梦道')],
    `<img class="shot" src="img/biome_dream.jpg" alt="${esc(names.dream)}" loading="lazy"><img class="shot" src="img/biome_dream_inn.jpg" alt="${esc(L('Quán kê Hoàng Lương', 'Golden Millet Inn', '黄粱客栈'))}" loading="lazy">` + list([
      L('Vào bằng cách ngủ trên giường (có tỉ lệ, xem <a href="#/world/dream">Mộng đạo</a>). Tỉnh lúc 7 giờ sáng theo đồng hồ game (hoặc <code>/monggioi tinh</code>), hồi 10 phút. Mỗi giấc mơ là một vùng riêng, không ai khác ở trong và không bao giờ được lưu.', 'Enter by sleeping in a bed (by chance, see <a href="#/world/dream">Dreams</a>). You wake at 7 a.m. on the game clock (or with <code>/monggioi tinh</code>), 10 minute cooldown. Every dream is a region of its own, shared with no other dreamer and never saved.', '卧床睡眠有几率进入（见<a href="#/world/dream">梦道</a>）。游戏时间早上7点醒来（或用<code>/monggioi tinh</code>提前醒来），冷却10分钟。每个梦境都是独立区域，不与他人共享，也不会保存。'),
      L('Đồ trong túi được cất (trừ cổ mộng đạo) và trả lại khi tỉnh. Không phá, không đặt khối được, chỉ hái được hoa lá và tinh thể. Sắp chết thì mộng vỡ, bạn tỉnh.', 'Your inventory is put away (except Dream Gu) and returned on waking. Nothing can be built or broken except the flora and crystals. A killing blow only shatters the dream.', '背包物品暂存（梦道蛊除外），醒时归还。仅可采摘花草晶体，不可破坏或放置。濒死则梦碎醒来。'),
      L('Cổ tài chia 4 tầng theo khoảng cách từ tâm: dưới 400, 1.000, 1.800 khối và xa hơn; xa tâm càng sâu, cổ tài càng hiếm. Bạn thường rơi vào chỗ nông (60% trong 380 khối đầu, 28% đến 950, 10% đến 1.750, 2% xa hơn).', 'Materials come in 4 tiers by distance from the centre: under 400, 1,000, 1,800 blocks and beyond; the deeper, the rarer. You usually land shallow (60% within 380 blocks, 28% to 950, 10% to 1,750, 2% further).', '蛊材按距中心分4层：400、1000、1800格以内及更远，越深越稀有。通常落在浅处（60%在380格内，28%至950格，10%至1750格，2%更远）。'),
      L('Chia theo khoảng cách còn có <b>9 vòng</b> (bảng dưới): mỗi vòng một giấc mơ riêng, sinh vật mạnh bằng thú cùng chuyển (một phần mười máu). Từ vòng 3 có cừu hóa sói: đến gần 6 khối hoặc đánh vào nó là nó lột xác. Sinh vật rơi cổ tài của tầng mình.', 'Distance also divides the realm into <b>9 rings</b> (table below): each its own dream, with creatures as strong as a beast of that rank (a tenth of its health). From ring 3 some sheep are wolves in disguise: come within 6 blocks or strike one and it throws off the fleece. Creatures drop the materials of their tier.', '距离还把梦界分为<b>9环</b>（见下表）：每环一种梦境，生灵强度相当于同转野兽（生命为其十分之一）。第3环起有披羊皮的狼：靠近6格或攻击它就会现形。生灵掉落所在层级的蛊材。'),
      L('<b>Quán kê Hoàng Lương</b> thỉnh thoảng nằm trên đảo. Rương trong quán chứa 3 loại cổ tài mộng đạo cùng tầng với chỗ đứng (mỗi loại 1–3), 2 cổ hoang mộng đạo 1–3 chuyển chưa luyện và 1 Mộng Đạo Tâm Đắc (chuột phải: +30 đến 60 lưu phái mộng đạo). Mỗi người chỉ lấy đầy tối đa 3 rương trong một giấc mơ. Cổ hoang: giữ chuột phải 10 giây, tốn chân nguyên mỗi giây, cần đạt đủ chuyển.', 'The <b>Golden Millet inn</b> now and then stands on an island. Its chest holds 3 kinds of dream materials of the tier you stand in (1–3 each), 2 unrefined wild dream Gu of rank 1–3 and 1 Dream Insight (right click: +30 to 60 Dream school). A dreamer gets at most 3 chests filled in one dream. A wild Gu: hold right click for 10 seconds, paying essence each second; you need its rank.', '<b>黄粱客栈</b>偶尔坐落于岛上。箱子里有与所在层级相同的3种梦道蛊材（各1–3个）、2只未炼化的一至三转梦道野蛊和1份梦道心得（右键：梦道流派+30至60）。每人每个梦境最多开满3个箱子。野蛊：按住右键10秒，每秒耗真元，须达到相应转数。')
    ]) + table([L('Hái ở', 'Gather from', '采自'), L('Được', 'Gives', '产出'), L('Tầng cổ tài', 'Material tier', '蛊材层级')], DREAM_PLACES.map(([block, id, tier]) => [T(block), item(id), tier])) + table([L('Vòng', 'Ring', '环'), L('Từ (khối)', 'From (blocks)', '起（格）'), L('Giấc mơ', 'Dream', '梦境'), L('Máu sinh vật', 'Creature health', '生灵生命'), L('Hồn phách mỗi đòn', 'Soul per blow', '每击魂魄')], DREAM_RINGS.map((r, i) => [i + 1 + (i === 8 ? ' (' + L('Á Tiên Tôn', 'Quasi Venerable', '亚仙尊') + ')' : ' · ' + rankName(i + 1)), i ? big([400, 700, 1000, 1400, 1800, 2300, 2900, 3600][i - 1]) : '0', T(r), big(DREAM_HP[i] / 10), DREAM_SHARE[i] + '%'])))}
<h2>${L('Luật chung về vùng đất', 'Rules for all lands', '地域通则')}</h2>
${list([
    L('<b>Trọng địa</b> (biome đặc thù của Cổ Chân Nhân, biome sao, trăng và vùng Trường Thành): quái cấp 8–13, có Tinh Anh, thú yếu 1–3 chuyển bị thưa bớt.', '<b>Strongholds</b> (special Gu Zhen Ren biomes, the star and moon lands, the Wall): level 8–13, elites, fewer rank 1–3 beasts.', '<b>重地</b>（蛊真人特殊地域、星月地域与长城）：怪物8–13级，有精英，一至三转兽减少。'),
    L('<b>Ngoài trọng địa</b>: quái cấp 1–3 trong 1.000 khối quanh thành, 4–7 khi xa hơn; thú 4 chuyển trở lên bị thưa bớt.', '<b>Elsewhere</b>: level 1–3 within 1,000 blocks of a town, 4–7 further out; rank 4+ beasts are thinned.', '<b>重地外</b>：城镇1000格内1–3级，更远4–7级；四转以上兽减少。'),
    L('Vùng đặc thù chỉ sinh sinh vật của chính nó, không có zombie, xương khô hay thú của mod khác.', 'Special biomes spawn only their own creatures: no zombies, skeletons or other mods’ beasts.', '特殊地域只刷本地生灵，没有僵尸、骷髅或其他模组的野兽。'),
    L('Ngũ Vực: mỗi châu giữ biome riêng thành một vùng rất lớn và vài đốm nhỏ, tránh điểm xuất phát. Ở Tây Mạc ba biome cỏ được thay bằng cát.', 'Five Regions: each region keeps its own biomes as one huge area plus small patches, away from spawn. The three western biomes are turned to sand.', '五域：各域专属地域为一大片加数小块，远离出生点。西漠三处草地化为沙地。')
  ])}`;
}
