/* The addon's beasts and its new lands. Stats come from data.js (read from the sources); the words mirror MoonBeast, MoonBeasts.choose,
   TinhQuai, MongGioi, TruongThanhZone, TrongDia and EndemicSpawns. Portraits: tools/render_beasts.py. */
const MOONS = {
  SUONG: ['Sương Nguyệt', 'Frost Moon', '霜月', '#9ec9f0'], XICH: ['Xích Nguyệt', 'Crimson Moon', '赤月', '#e0524a'],
  LAM: ['Lam Nguyệt', 'Azure Moon', '蓝月', '#3f7fe0'], HAC: ['Hắc Nguyệt', 'Black Moon', '黑月', '#8a5fd0']
};
/* [model, moon, materials by rank, what its art does] */
const MOON_BEASTS = [
  ['moon_glow', 'SUONG', { 3: 'nguyet_hoa_phan', 4: 'ngan_huy_ti', 5: 'tho_nguyet_mao' }, ['Rắc bụi trăng quanh mình, gây chậm và yếu.', 'Scatters moon dust around itself, inflicting Slowness and Weakness.', '向四周撒出月尘，使人减速、虚弱。']],
  ['can_ve_anh_trang', 'SUONG', { 6: 'thiem_cung_ngoc_tuy' }, ['Quét một vòng quanh người, hất văng kẻ đến gần.', 'Sweeps all around itself and knocks foes back.', '横扫身周一圈，把人击飞。']],
  ['tu_te_anh_trang', 'SUONG', { 7: 'van_nguyet_quang_hoa' }, ['Bắn tia trăng, đồng thời hồi 10% máu cho đồng loại ở gần.', 'Fires a moonbeam and heals nearby moon beasts by 10%.', '射出月光，同时给附近的月兽回复 10% 生命。']],
  ['tu_te_anh_trang_ngoc', 'SUONG', { 7: 'thuy_nguyet_kinh_tinh' }, ['Giống Tư Tế Tuyết Nguyệt nhưng mặc áo màu ngọc.', 'Like the Snow Moon Priestess, robed in jade.', '和雪月祭司相似，身着碧衣。']],
  ['tu_te_anh_trang_han', 'SUONG', { 7: 'quang_han_nguyet_phach' }, ['Giống Tư Tế Tuyết Nguyệt nhưng mặc áo màu băng lam.', 'Like the Snow Moon Priestess, robed in icy blue.', '和雪月祭司相似，身着冰蓝衣。']],
  ['nu_hoang_trang_non', 'SUONG', { 8: 'trang_non_vuong_tuy' }, ['Trùm lớn, luân phiên ba chiêu: gọi 3 bướm 5 chuyển, quét lưỡi liềm rộng 14 khối, rọi trăng vào mọi kẻ địch trong 32 khối. Chỉ xuất hiện sát nơi giam trăng; bị hạ thì một ngày Minecraft sau mới trở lại.', 'The great boss rotates three attacks: summoning 3 rank 5 moths, a 14 block crescent sweep, and moonlight that strikes every foe within 32 blocks. It only appears right by the chained moon, and returns one Minecraft day after being slain.', '大首领，三招轮换：召出 3 只五转月蛾、14 格宽的月弧横扫、用月光打击 32 格内所有敌人。只在囚月处旁出现，被杀后过一个游戏日才会复生。']],
  ['huyet_lang_khach', 'XICH', { 4: 'han_nguyet_ngoc' }, ['Lướt tới chém liền hai nhát.', 'Dashes in and slashes twice.', '突进后连斩两刀。']],
  ['huyet_lang_khach_5', 'XICH', { 5: 'ngan_que_chi' }, ['Lướt tới chém liền hai nhát.', 'Dashes in and slashes twice.', '突进后连斩两刀。']],
  ['huyet_oan_nu', 'XICH', { 4: 'ngoc_thiem_to' }, ['Đứng từ xa gào oán, làm tối mắt và chậm mọi người trong 9 khối.', 'Hangs back and shrieks, inflicting Darkness and Slowness within 9 blocks.', '躲在远处哀嚎，9 格内的人会失明、减速。']],
  ['huyet_oan_nu_5', 'XICH', { 5: 'quang_han_bang_phach' }, ['Đứng từ xa gào oán, làm tối mắt và chậm mọi người trong 11 khối.', 'Hangs back and shrieks, inflicting Darkness and Slowness within 11 blocks.', '躲在远处哀嚎，11 格内的人会失明、减速。']],
  ['xich_thien_cau', 'XICH', { 3: 'nguyet_quang_sa' }, ['Vồ tới cắn, hút máu để tự hồi.', 'Pounces, bites and drains blood to heal itself.', '扑上来撕咬，吸血回复自身。']],
  ['xich_tuong_quan', 'XICH', { 6: 'huyet_nguyet_tinh_phach' }, ['Nhảy vào quét đao, hất văng mọi người.', 'Leaps in with a sweeping blade that knocks you back.', '跃入人群挥刀横扫，把人击飞。']],
  ['xich_song_hon', 'XICH', { 7: 'nguyet_que_than_moc' }, ['Tướng và oán hồn hợp làm một, quét đao trên diện rộng.', 'General and wraith fused into one, with a wide sweeping blade.', '将军与怨魂合为一体，挥刀横扫大片区域。']],
  ['lam_thanh_tuong', 'LAM', { 7: 'thai_am_chan_thuy' }, ['Đại tướng giáp xanh, quét đao và hất văng.', 'The azure-armoured warlord, whose sweeps send you flying.', '蓝甲大将，横扫将人击飞。']],
  ['lam_duc_su', 'LAM', { 5: 'lam_vu_linh' }, ['Đứng từ xa gọi 4 cột sáng giáng xuống.', 'Keeps its distance and calls down 4 pillars of light.', '从远处召下 4 道光柱。']],
  ['lam_duc_su_6', 'LAM', { 6: 'lam_vu_thien_linh' }, ['Đứng từ xa gọi 7 cột sáng giáng xuống.', 'Keeps its distance and calls down 7 pillars of light.', '从远处召下 7 道光柱。']],
  ['lam_tam', 'LAM', { 5: 'nguyet_tinh_hach' }, ['Một lõi bay, bắn tia vào mọi kẻ trong 8 khối.', 'A floating core that fires beams at everyone within 8 blocks.', '悬浮的核心，向 8 格内所有人发射光束。']],
  ['lam_tam_6', 'LAM', { 6: 'lam_nguyet_tam_hach' }, ['Một lõi bay, bắn tia vào mọi kẻ trong 11 khối.', 'A floating core that fires beams at everyone within 11 blocks.', '悬浮的核心，向 11 格内所有人发射光束。']],
  ['lam_chien_binh', 'LAM', { 5: 'lam_giap_phien' }, ['Lính mang khiên giáp, nhảy vào chém vòng.', 'A shield-bearing warrior that leaps in and sweeps.', '持盾的战士，跃入后横扫一圈。']],
  ['lam_chien_binh_6', 'LAM', { 6: 'lam_giap_thanh_phien' }, ['Lính mang khiên giáp, nhảy vào chém vòng.', 'A shield-bearing warrior that leaps in and sweeps.', '持盾的战士，跃入后横扫一圈。']],
  ['hac_nguyet_ky_si', 'HAC', { 6: 'vong_thu_han_tinh' }, ['Kỵ sĩ đánh bộ, nhảy vào quét đao.', 'A knight fighting on foot, who leaps in and sweeps.', '下马步战的骑士，跃入后挥刀横扫。']],
  ['hac_nguyet_thiet_ky', 'HAC', { 7: 'hac_nguyet_huyen_thiet' }, ['Thiết kỵ cưỡi ngựa, phi thẳng qua người bạn.', 'A mounted iron rider that charges straight through you.', '铁甲骑兵，纵马直接从你身上冲过去。']]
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
  return `<p>${L('Cổ nguyệt đạo sử dụng', 'Moon Gu it uses', '使用的月道蛊')}: ${mine.map(([r, what, cd]) => (Array.isArray(what) ? `<span class="tag immortal">${L('Sát chiêu', 'Killer move', '杀招')}</span> ${esc(T(what))}` : item(what)) + (rows.length > 1 && r > Math.min(...rows.map(x => x.rank)) ? ` <small>(${rankName(r)}+)</small>` : '') + ` <small>${cd / 20}${L(' giây', ' s', '秒')}</small>`).join(' · ')}</p>`;
};

const STAR_BEASTS = [
  ['bang_tinh_thu', ['bang_tinh_thu'], ['Nổ băng bán kính 10 khối, làm chậm nặng và đóng băng.', 'A 10 block ice nova that freezes and heavily slows.', '引发 10 格冰爆，冻住并大幅减速。']],
  ['hac_dieu_tinh_thu', ['hac_dieu_tinh_thu'], ['Quật đuôi tầm 6 khối, hất văng rất mạnh.', 'A 6 block tail whip with heavy knockback.', '甩尾攻击 6 格，击退极强。']],
  ['tu_vi_tinh_long', ['tu_vi_tinh_long', 'tu_vi_tinh_long_6', 'tu_vi_tinh_long_7'], ['Phun một luồng hơi tinh tú theo đường thẳng và đánh dấu kẻ trúng đòn. Bản 6–7 chuyển to hơn và phun xa hơn.', 'Breathes a straight line of starlight that marks whoever it hits. The rank 6–7 versions are bigger and reach further.', '沿直线喷出星息，并给命中者打上标记。六、七转版本体型更大，喷得更远。']],
  ['tram_tinh_kinh', ['tram_tinh_kinh', 'tram_tinh_kinh_7', 'tram_tinh_kinh_8'], ['Cá voi khổng lồ bơi trên trời, lao xuống húc; tiếng gầm hất văng và làm yếu cả một vùng. To gấp 15–22 lần mô hình.', 'A colossal whale that swims through the sky and dives to ram. Its roar throws back and weakens everyone over a wide area. It is 15–22 times the size of its model.', '在天上游的巨鲸，会俯冲撞人；一声咆哮能把大片范围内的人震飞并使其虚弱。体型是模型的 15 到 22 倍。']]
];

/* Raised beast emperors (package thuhoang): Kind = their moves, ThuHoangRelic = the ornament, ThuHoangDrops/Tai/TienCo = the loot.
   Portraits: the four forms side by side (Guzhenren's own, then 6, 7, 8), cut from the mod's anh_thu_hoang/ban_moi_1712. */
const HOANG_RANKS = [
  [6, ['Hoang Thú', 'Desolate Beast', '荒兽'], 25e6, 1e6, 1.5, ['1–2 món A', '1–2 of A', 'A 1–2 个'], 2],
  [7, ['Thượng Cổ Hoang Thú', 'Ancient Desolate Beast', '上古荒兽'], 150e6, 5e6, 2, ['2–3 món A, 1–2 món B', '2–3 of A, 1–2 of B', 'A 2–3 个、B 1–2 个'], 5],
  [8, ['Thái Cổ Hoang Thú', 'Primordial Desolate Beast', '太古荒兽'], 800e6, 20e6, 3, ['4–6 món A, 3–4 món B', '4–6 of A, 3–4 of B', 'A 4–6 个、B 3–4 个'], 10]
];
const HOANG_SHAPES = {
  LANCE: ['phóng một tia thẳng tới chỗ bạn đứng, nổ rộng 3,5 khối', 'fires a straight bolt at where you stand that bursts 3.5 blocks wide', '朝你站的位置射出一道直线，炸开 3.5 格'],
  QUAKE: ['sóng chấn lan thành vòng quanh thân', 'a shockwave rings out around its body', '以自身为中心荡开一圈震波'],
  SKYFALL: ['giáng từ trời xuống từng người trong 32 khối (tối đa 5) và 4 điểm quanh mục tiêu, dưới đất có vòng báo trước', 'rains down from the sky on everyone within 32 blocks (up to 5) and 4 spots around its target, each marked on the ground first', '从天而降，砸向 32 格内的每个人（最多 5 人）和目标周围 4 处，落点地面会先出现光圈'],
  STORM: ['cuốn lốc xoáy quanh thân 3 giây, cứ 0,75 giây đánh một lần', 'spins a whirlwind around itself for 3 seconds, striking every 0.75 seconds', '在身周卷起旋风 3 秒，每 0.75 秒打一次'],
  VOLLEY: ['phóng một loạt lưỡi hình trăng khuyết bay thẳng tới', 'looses a fan of crescent blades straight ahead', '向前射出一排月牙形的刃'],
  DASH: ['lao thẳng vào người, chỗ dừng lại nổ thêm một vòng', 'charges straight at you and bursts where it stops', '直冲过来，停下处再炸开一圈'],
  FIELD: ['mở một vùng rộng 7–9 khối ngay chỗ bạn đứng, giữ 4 giây, mỗi giây đánh một lần', 'opens a 7–9 block field where you stand for 4 seconds, striking once a second', '在你脚下展开 7–9 格的领域，持续 4 秒，每秒打一次'],
  ORBS: ['thả 7 quả cầu lượn vòng rồi đuổi theo bạn', 'releases 7 orbs that weave about and chase you', '放出 7 颗绕飞的光球追着你打'],
  DRAIN: ['rút sinh khí mọi người trong 24 khối suốt 2 giây', 'drains everyone within 24 blocks for 2 seconds', '抽取 24 格内所有人的生机，持续 2 秒']
};
const HOANG_EFFECTS = {
  mabi: ['Ma túy', 'Paralysis', '麻痹'], bleed: ['Lưu Huyết', 'Bleeding', '流血'], crack: ['Toái giáp', 'Armor Break', '碎甲'], cold: ['Hàn Lạnh', 'Cold', '寒冷'],
  slow: ['Chậm chạp', 'Slowness', '缓慢'], weak: ['Suy yếu', 'Weakness', '虚弱'], dark: ['Bóng tối', 'Darkness', '黑暗'], wither: ['Khô héo', 'Wither', '凋零'],
  lev: ['Bay lên', 'Levitation', '飘浮'], blind: ['Mù', 'Blindness', '失明'], glow: ['Phát sáng', 'Glowing', '发光'], fatigue: ['Đào chậm', 'Mining Fatigue', '挖掘疲劳'],
  nausea: ['Buồn nôn', 'Nausea', '反胃'], poison: ['Độc', 'Poison', '中毒']
};
/* immortal materials of Co Tien a raised beast drops (A, B); zh falls back to the addon's English name like the whole-game pages */
const HOANG_MATS = {
  'cotienaddon:bach_ho_loi_cot': ['Bạch Hổ Lôi Cốt', 'White Tiger Thunder Bone'], 'cotienaddon:linh_vu_tien_tai': ['Linh Vũ Tiên Tài', 'Spirit Feather Immortal Material'],
  'cotienaddon:dung_nham_tuy': ['Dung Nham Tủy', 'Lava Marrow'], 'cotienaddon:nhat_dieu_hoa_tam': ['Nhật Diệu Hỏa Tâm', 'Sun Radiance Fire Heart'],
  'guzhenren:gu_cai_liu_shi_huang': ['Tiên tài Liễu Thạch Hoàng', 'Immortal Material - Willow Stone Yellow', '蛊材_柳黄石'], 'cotienaddon:o_chuy_hac_de': ['Ô Chuy Hắc Đề', 'Black Steed Dark Hoof'],
  'cotienaddon:kim_sa_tinh': ['Kim Sa Tinh', 'Golden Sand Crystal'], 'cotienaddon:thiet_quan_tien_tai': ['Thiết Quan Tiên Tài', 'Iron Crown Immortal Material'],
  'cotienaddon:bang_vien_bi': ['Băng Viên Bì', 'Ice Ape Hide'], 'cotienaddon:huyen_kinh_hai_tuy': ['Huyền Kình Hải Tủy', 'Profound Whale Sea Marrow'],
  'cotienaddon:vu_dao_toai_ngan': ['Vũ Đạo Toái Ngân', 'Space Dao Shard'], 'cotienaddon:khu_buc_khong_mac': ['Khư Bức Không Mạc', 'Ruin Bat Void Membrane'],
  'cotienaddon:thien_ma_linh_vu': ['Thiên Mã Linh Vũ', 'Sky Horse Spirit Feather'], 'cotienaddon:da_hoi_huyen_tuy': ['Dạ Hôi Huyền Tủy', 'Ye Hui Profound Marrow'],
  'cotienaddon:nien_xa_thoat_bi': ['Niên Xà Thoát Bì', 'Year Snake Shed Skin'], 'cotienaddon:thoi_gian_cuc_quang': ['Thời Gian Cực Quang', 'Time Aurora'],
  'cotienaddon:van_sinh_tru_tinh': ['Vân Sinh Trụ Tinh', 'Yun Sheng Pillar Essence'], 'cotienaddon:long_cong_khi_tinh': ['Long Công Khí Tinh', 'Long Gong Qi Essence'],
  'cotienaddon:moc_lan_tam': ['Mộc Lân Tâm', 'Wood Scale Heart'], 'cotienaddon:huyen_can_tien_tai': ['Huyền Căn Tiên Tài', 'Profound Root Immortal Material'],
  'cotienaddon:huyet_liem_tinh_nhan': ['Huyết Liêm Tinh Nhận', 'Blood Sickle Essence Blade'], 'cotienaddon:nghiet_long_tam_huyet': ['Nghiệt Long Tâm Huyết', 'Calamity Dragon Heart Blood'],
  'cotienaddon:hon_thu_u_hach': ['Hồn Thú U Hạch', 'Soul Beast Nether Core'], 'cotienaddon:nien_tho_nguyet_nhung': ['Niên Thố Nguyệt Nhung', 'Year Rabbit Moon Down'],
  'cotienaddon:han_tuy_tien_tai': ['Hàn Tủy Tiên Tài', 'Cold Marrow Immortal Material']
};
/* [Guzhenren id, name, Dao, moves [name, shape, effects, extra], ornament [name, what it does, seconds between uses at 6c or 0 = always on],
   own material (after the Hoang Thú / Thượng Cổ / Thái Cổ prefix), Co Tien materials A and B] */
const HOANG = [
  ['fengleidianlanghuang', ['Phong Lôi Điện Lang Hoàng', 'Wind Thunder Lightning Wolf Monarch', '风雷电狼皇'], 'loi',
    [['Lôi Thương', 'LANCE', 'mabi'], ['Phong Lôi Đột', 'DASH', 'mabi'], ['Vạn Lôi Thiên Kiếp', 'SKYFALL', 'mabi']],
    ['Lôi Vân', ['Mây sét trên lưng giáng sét xuống mọi người trong 3–5 khối quanh mục tiêu (nửa đòn), kèm Ma túy.', 'The storm cloud on its back strikes everyone within 3–5 blocks of its target (half a blow) and paralyses them.', '背上的雷云劈向目标周围 3–5 格内所有人（半击），附带麻痹。'], 5],
    'Lôi Lang Nha', 'cotienaddon:bach_ho_loi_cot', 'cotienaddon:linh_vu_tien_tai'],
  ['jinhuomoyanxiong', ['Tẫn Hỏa Ma Diễm Hùng', 'Ember Demon Flame Bear', '烬火魔焰熊'], 'hoa',
    [['Ma Diễm Chưởng', 'QUAKE', '', ['đốt 8 giây', 'burns 8 s', '燃烧 8 秒']], ['Dung Nham Địa Ngục', 'FIELD', '', ['đốt 8 giây', 'burns 8 s', '燃烧 8 秒']], ['Kim Diễm Phần Thiên', 'SKYFALL', '', ['đốt 12 giây', 'burns 12 s', '燃烧 12 秒']]],
    ['Hỏa Sơn', ['Núi lửa trên lưng phun 1/2/3 tảng đá nóng (6/7/8 chuyển) xuống quanh mục tiêu, mỗi tảng gần nửa đòn và đốt 5 giây.', 'The volcano on its back hurls 1/2/3 molten rocks (rank 6/7/8) around its target, each almost half a blow and burning for 5 s.', '背上的火山向目标周围喷出 1/2/3 块熔岩（六/七/八转），每块近半击并燃烧 5 秒。'], 6],
    'Ma Diễm Hùng Đảm', 'cotienaddon:dung_nham_tuy', 'cotienaddon:nhat_dieu_hoa_tam'],
  ['shan_mai_di_yan_quan', ['Sơn Mạch Địa Nham Khuyển', 'Mountain Range Rock Dog', '山脉地岩犬'], 'tho',
    [['Địa Thứ', 'LANCE', 'slow'], ['Sơn Mạch Chấn', 'QUAKE', 'slow'], ['Vạn Sơn Trấn Đỉnh', 'SKYFALL', 'crack']],
    ['Sơn Nhạc', ['Dãy núi trên lưng luôn đỡ bớt 25/30/35% sát thương nó nhận. Thỉnh thoảng nó ném một tảng đá (0,7 đòn) làm chậm nặng.', 'The ridge on its back always takes 25/30/35% off the damage it receives. Now and then it hurls a boulder (0.7 blows) that heavily slows.', '背上的山脉始终抵消 25/30/35% 的伤害，并不时掷出巨石（0.7 击），造成重度缓慢。'], 7],
    'Địa Nham Khuyển Cốt', 'guzhenren:gu_cai_liu_shi_huang', 'cotienaddon:o_chuy_hac_de'],
  ['xiongshabaihu', ['Hung Sát Bạch Hổ', 'Ferocious White Tiger', '凶煞白虎'], 'kim',
    [['Đao Quang Hổ Trảo', 'VOLLEY', 'bleed'], ['Bạch Hổ Phác Sát', 'DASH', 'bleed'], ['Vạn Kiếm Triều Hổ', 'ORBS', 'crack']],
    ['Kiếm Trận', ['2/4/6 thanh tiên kiếm sau lưng rời vỏ đâm mục tiêu, mỗi thanh một phần tư đòn, kèm Lưu Huyết.', '2/4/6 immortal swords leave the sheaths on its back and stab its target, a quarter blow each, causing Bleeding.', '背后 2/4/6 把仙剑出鞘刺向目标，每把四分之一击，附带流血。'], 4],
    'Bạch Hổ Sát Trảo', 'cotienaddon:kim_sa_tinh', 'cotienaddon:thiet_quan_tien_tai'],
  ['hhongtaofuhailing', ['Hồng Đào Phúc Hải Linh Dương', 'Surging Tide Antelope', '洪涛覆海羚'], 'thuy',
    [['Thủy Tiễn', 'VOLLEY', 'slow'], ['Đào Hải Triều', 'QUAKE', 'slow', ['đẩy bạn ra xa', 'pushes you away', '把你推开']], ['Phúc Hải Tuyền Qua', 'STORM', 'cold', ['hút bạn vào giữa', 'pulls you in', '把你吸向中心']]],
    ['Hải Châu', ['Viên ngọc trong sừng san hô hồi 0,6/0,9/1,2% máu tối đa.', 'The pearl in its coral horns heals it by 0.6/0.9/1.2% of its max health.', '珊瑚角里的宝珠为它回复 0.6/0.9/1.2% 最大生命。'], 7],
    'Đào Hải Linh Giác', 'cotienaddon:bang_vien_bi', 'cotienaddon:huyen_kinh_hai_tuy'],
  ['ziyaojiexingbao', ['Tử Diệu Giới Hành Báo', 'Purple Glow Realm-Walking Leopard', '紫曜界行豹'], 'vu',
    [['Giới Không Trảo', 'VOLLEY', 'glow'], ['Phá Giới Thiểm', 'DASH', 'crack'], ['Không Gian Băng Liệt', 'FIELD', 'crack', ['hút bạn vào giữa', 'pulls you in', '把你吸向中心']]],
    ['Giới Liệt', ['Xé một vết nứt không gian, hiện ra ngay sau lưng mục tiêu rồi đánh 0,6 đòn.', 'Tears open a rift, steps out right behind its target and strikes for 0.6 blows.', '撕开空间裂缝，出现在目标身后，造成 0.6 击。'], 8],
    'Tử Diệu Báo Mâu', 'cotienaddon:vu_dao_toai_ngan', 'cotienaddon:khu_buc_khong_mac'],
  ['ji_feng_lve_yun_diao', ['Tật Phong Lược Vân Điêu', 'Gale Cloud-Skimming Eagle', '疾风掠云雕'], 'phong',
    [['Phong Nhận', 'VOLLEY', 'bleed'], ['Lược Vân Kích', 'DASH', 'lev'], ['Cửu Thiên Cương Phong', 'STORM', 'lev', ['hút bạn vào giữa', 'pulls you in', '把你吸向中心']]],
    ['Phong Lưu', ['Dải gió quanh thân luôn gạt bật tên và mọi thứ bắn vào nó. Thỉnh thoảng nó thổi văng kẻ đứng sát (0,2 đòn).', 'The wind around it always turns arrows and other projectiles aside. Now and then it blasts away anyone close (0.2 blows).', '身周的风带始终弹开箭矢等一切飞射物，并不时吹飞贴身的人（0.2 击）。'], 3],
    'Tật Phong Điêu Linh', 'cotienaddon:linh_vu_tien_tai', 'cotienaddon:thien_ma_linh_vu'],
  ['shentouguiduoxiao', ['Thần Thâu Quỷ Đoạt Tiêu', 'Master Thief Owl', '神偷诡夺枭'], 'thau',
    [['Quỷ Thủ Đoạt', 'DRAIN', '', ['mỗi người trúng hồi cho nó 1% máu', 'heals it 1% per victim hit', '每命中一人回复 1% 生命']], ['Vô Ảnh Thâu Tập', 'DASH', 'blind'], ['Vạn Đạo Thiết Thiên', 'ORBS', 'weak', ['mỗi người trúng hồi cho nó 1% máu', 'heals it 1% per victim hit', '每命中一人回复 1% 生命']]],
    ['Đạo Nhãn', ['Con mắt trộm lấy 1/2/3 hiệu ứng có lợi của mục tiêu về cho mình (giữ tối đa 30 giây). Không có gì để trộm thì đánh 0,3 đòn.', 'Its thieving eye steals 1/2/3 beneficial effects from its target for itself (kept up to 30 s). With nothing to steal it strikes for 0.3 blows.', '贼眼偷走目标 1/2/3 个增益效果归自己（最多保留 30 秒）；没得偷就造成 0.3 击。'], 5],
    'Quỷ Đoạt Tiêu Trảo', 'cotienaddon:da_hoi_huyen_tuy', 'cotienaddon:linh_vu_tien_tai'],
  ['shi_kong_zhen_yu_mang', ['Thời Không Trấn Ngục Mãng', 'Space-Time Prison-Suppressing Python', '时空镇狱蟒'], 'tru',
    [['Trụ Quang Tức', 'LANCE', 'slow'], ['Đình Trệ Thời Vực', 'FIELD', 'mabi'], ['Trấn Ngục Thời Không', 'STORM', 'mabi', ['hút bạn vào giữa', 'pulls you in', '把你吸向中心']]],
    ['Thời Luân', ['Vòng đồng hồ lớn làm mọi người trong 11/12/14 khối bị Chậm chạp và Đào chậm 3,5 giây.', 'The great clock slows the movement and mining of everyone within 11/12/14 blocks for 3.5 s.', '巨大的时轮让 11/12/14 格内所有人缓慢并挖掘疲劳 3.5 秒。'], 6],
    'Trấn Ngục Mãng Lân', 'cotienaddon:nien_xa_thoat_bi', 'cotienaddon:thoi_gian_cuc_quang'],
  ['yinyangshengsihe', ['Âm Dương Sinh Tử Hạc', 'Yin Yang Life Death Crane', '阴阳生死鹤'], 'khi',
    [['Âm Dương Khí Nhận', 'VOLLEY', 'wither'], ['Sinh Tử Luân', 'QUAKE', 'wither', ['mỗi người trúng hồi cho nó 3% máu', 'heals it 3% per victim hit', '每命中一人回复 3% 生命']], ['Âm Dương Đại Ma', 'STORM', 'wither', ['hút bạn vào giữa, mỗi lần trúng hồi cho nó 1% máu', 'pulls you in and heals it 1% per hit', '把你吸向中心，每次命中回复 1% 生命']]],
    ['Thái Cực', ['Vòng âm dương thay phiên: lần này hồi 0,5/0,7/0,9% máu, lần sau bắn tử khí vào mục tiêu (0,3 đòn) kèm Khô héo.', 'The yin-yang ring alternates: one turn heals 0.5/0.7/0.9% health, the next shoots death qi at its target (0.3 blows) with Wither.', '阴阳环轮流发动：一次回复 0.5/0.7/0.9% 生命，下一次向目标射出死气（0.3 击）并附带凋零。'], 4.5],
    'Âm Dương Hạc Vũ', 'cotienaddon:van_sinh_tru_tinh', 'cotienaddon:long_cong_khi_tinh'],
  ['bumiexuanwu', ['Bất Diệt Huyền Vũ', 'Undying Black Tortoise', '不灭玄武'], 'moc',
    [['Huyền Thủy Tiễn', 'LANCE', 'slow'], ['Quy Giáp Chấn', 'QUAKE', 'weak', ['mỗi người trúng hồi cho nó 5% máu', 'heals it 5% per victim hit', '每命中一人回复 5% 生命']], ['Bất Diệt Huyền Vực', 'FIELD', 'slow', ['mỗi lần trúng hồi cho nó 3% máu', 'heals it 3% per hit', '每次命中回复 3% 生命']]],
    ['Huyền Xà', ['Con rắn trên lưng tự mổ ngẫu nhiên một người ở gần (0,35 đòn), kèm Độc.', 'The snake on its back strikes a random foe nearby (0.35 blows) and poisons them.', '背上的蛇随机咬向附近一人（0.35 击），附带中毒。'], 2.5],
    'Huyền Vũ Giáp', 'cotienaddon:moc_lan_tam', 'cotienaddon:van_sinh_tru_tinh'],
  ['zhenbaoxuangui', ['Trấn Bảo Huyền Quy', 'Treasure-Guarding Mystic Turtle', '镇宝玄龟'], 'luat',
    [['Luật Văn Ấn', 'VOLLEY', 'fatigue'], ['Trấn Bảo Ấn Giáng', 'SKYFALL', 'mabi'], ['Vạn Luật Trấn Giới', 'FIELD', 'weak', ['hút bạn vào giữa, mỗi lần trúng hồi cho nó 3% máu', 'pulls you in and heals it 3% per hit', '把你吸向中心，每次命中回复 3% 生命']]],
    ['Bảo Bi', ['Tấm bia đá luôn giảm 30/35/40% sát thương nó nhận và dội lại người đánh 0,2/0,25/0,3 đòn (nhiều nhất mỗi giây một lần).', 'The stele always takes 30/35/40% off the damage it receives and strikes the attacker back for 0.2/0.25/0.3 blows (at most once a second).', '石碑始终减免 30/35/40% 的伤害，并反击攻击者 0.2/0.25/0.3 击（每秒最多一次）。'], 0],
    'Trấn Bảo Quy Giáp', 'cotienaddon:huyen_can_tien_tai', 'cotienaddon:thiet_quan_tien_tai'],
  ['qianlianguichenlu', ['Thiên Luyện Quy Trần Lộc', 'Thousand-Refined Dust-Return Deer', '千炼归尘鹿'], 'luyen',
    [['Luyện Hỏa Giác', 'DASH', '', ['đốt 8 giây', 'burns 8 s', '燃烧 8 秒']], ['Thiên Luyện Tỏa', 'FIELD', 'crack', ['đốt 8 giây', 'burns 8 s', '燃烧 8 秒']], ['Vạn Vật Quy Trần', 'QUAKE', 'crack', ['đốt 10 giây', 'burns 10 s', '燃烧 10 秒']]],
    ['Tỏa Liên', ['Xích sắt dưới chân quăng ra, kéo mục tiêu đứng xa hơn 4 khối về phía nó, đánh 0,3 đòn và làm chậm rất nặng.', 'The chains at its feet lash out, drag a target more than 4 blocks away towards it, strike for 0.3 blows and slow it hard.', '脚下的锁链甩出，把 4 格外的目标拖到身前，造成 0.3 击并重度减速。'], 6],
    'Thiên Luyện Lộc Giác', 'cotienaddon:kim_sa_tinh', 'cotienaddon:nhat_dieu_hoa_tam'],
  ['lixuemofu', ['Lịch Huyết Ma Bức', 'Blood-Dripping Demon Bat', '沥血魔蝠'], 'huyet',
    [['Huyết Thủ Ấn', 'LANCE', 'bleed', ['mỗi người trúng hồi cho nó 2% máu', 'heals it 2% per victim hit', '每命中一人回复 2% 生命']], ['Huyết Vũ', 'SKYFALL', 'bleed', ['mỗi người trúng hồi cho nó 2% máu', 'heals it 2% per victim hit', '每命中一人回复 2% 生命']], ['Huyết Hà Phệ Giới', 'DRAIN', 'bleed', ['mỗi lần trúng hồi cho nó 2% máu', 'heals it 2% per hit', '每次命中回复 2% 生命']]],
    ['Huyết Nguyệt', ['Trăng máu sau lưng: mỗi đòn nó đánh trúng hồi cho nó 0,4/0,6/0,8% máu tối đa.', 'The blood moon on its back: every blow it lands heals it by 0.4/0.6/0.8% of its max health.', '背后的血月：每次击中都为它回复 0.4/0.6/0.8% 最大生命。'], 0],
    'Lịch Huyết Bức Dực', 'cotienaddon:huyet_liem_tinh_nhan', 'cotienaddon:nghiet_long_tam_huyet'],
  ['hunshou', ['Hồn Thú Thú Hoàng', 'Soul Beast Monarch', '魂兽兽皇'], 'hon',
    [['Quỷ Diễm', 'ORBS', 'dark'], ['Nhiếp Hồn', 'DRAIN', 'dark', ['mỗi lần trúng hồi cho nó 1% máu', 'heals it 1% per hit', '每次命中回复 1% 生命']], ['Vạn Hồn Truy Mệnh', 'STORM', 'dark', ['hút bạn vào giữa', 'pulls you in', '把你吸向中心']]],
    ['Hồn Lâu', ['1/2/3 đầu lâu bay quanh lao vào cắn kẻ vừa đánh nó (mỗi cái 0,22 đòn), kèm Bóng tối.', '1/2/3 circling skulls bite whoever last hit it (0.22 blows each) and bring Darkness.', '1/2/3 颗绕飞的骷髅扑咬刚打过它的人（每颗 0.22 击），附带黑暗。'], 3],
    'Nhiếp Hồn Thú Hạch', 'cotienaddon:hon_thu_u_hach', 'cotienaddon:da_hoi_huyen_tuy'],
  ['huli_5', ['Yên Hà Vạn Tượng Hồ', 'Rouge Glow Myriad Fox', '胭霞万象狐'], 'tri',
    [['Hồ Hỏa', 'ORBS', 'nausea', ['đốt 4 giây', 'burns 4 s', '燃烧 4 秒']], ['Huyễn Ảnh Mê Vực', 'FIELD', 'nausea'], ['Cửu Vĩ Tinh Niệm', 'SKYFALL', 'dark', ['đốt 8 giây', 'burns 8 s', '燃烧 8 秒']]],
    ['Hộ Thân Hồ Hỏa', ['Ai đánh nó sẽ bị lửa hồ ly đánh trả 0,25/0,3/0,35 đòn và cháy 4/6/8 giây (nhiều nhất mỗi giây một lần).', 'Whoever hits it is struck back by fox fire for 0.25/0.3/0.35 blows and burns for 4/6/8 s (at most once a second).', '打它的人会被狐火反击 0.25/0.3/0.35 击并燃烧 4/6/8 秒（每秒最多一次）。'], 0],
    'Huyễn Ảnh Hồ Vĩ', 'cotienaddon:nien_tho_nguyet_nhung', 'cotienaddon:han_tuy_tien_tai'],
  ['mumeishujing_5', ['Mộc Mị Thụ Tinh', 'Tree Spirit', '木魅树精'], 'moc',
    [['Yêu Đằng Thứ', 'LANCE', 'poison'], ['Vạn Mộc Phùng Xuân', 'FIELD', 'slow', ['hút bạn vào giữa, mỗi lần trúng hồi cho nó 3% máu', 'pulls you in and heals it 3% per hit', '把你吸向中心，每次命中回复 3% 生命']],
      ['Nhân Quả Thần Thụ', '', '', ['Mọc lên một cây thần đứng 8 giây. Trong lúc đó, sát thương ai đánh vào thú đều thành “nhân”. Cây tàn thì mỗi người trong 40 khối nhận lại đúng ngần ấy (ít nhất nửa đòn, nhiều nhất 3 đòn) kèm Suy yếu và Xui xẻo 10 giây, còn thú hồi tối đa 10% máu. Đang đứng cây thì đừng dồn sát thương.', 'Raises a divine tree that stands for 8 seconds. Everything dealt to the beast meanwhile becomes a “cause”. When the tree withers, everyone within 40 blocks reaps exactly that much (between half a blow and 3 blows) plus 10 s of Weakness and Bad Luck, and the beast heals up to 10%. Hold back your burst while the tree stands.', '长出一棵神树，持续 8 秒。期间打在它身上的伤害都会变成“因”。神树枯萎时，40 格内每人都要承受等量的“果”（最少半击、最多 3 击），并虚弱、霉运 10 秒，它自己最多回复 10% 生命。神树还在时别猛攻。']]],
    ['Cổ Căn', ['Rễ cây trồi lên trói chân mọi người trong 3–5 khối quanh mục tiêu (0,25 đòn), gần như đứng im 2–3 giây.', 'Roots burst up and bind everyone within 3–5 blocks of its target (0.25 blows), all but rooting them for 2–3 s.', '树根破土而出，缠住目标周围 3–5 格内所有人（0.25 击），几乎定身 2–3 秒。'], 6.5],
    'Mộc Mị Thụ Tâm', 'cotienaddon:moc_lan_tam', 'cotienaddon:huyen_can_tien_tai']
];
const HOANG_PATHS = {
  loi: ['Lôi đạo', 'Lightning Path', '雷道'], hoa: ['Viêm đạo', 'Fire Path', '炎道'], tho: ['Thổ đạo', 'Earth Path', '土道'], kim: ['Kim đạo', 'Metal Path', '金道'],
  thuy: ['Thủy đạo', 'Water Path', '水道'], vu: ['Vũ đạo', 'Space Path', '宇道'], phong: ['Phong đạo', 'Wind Path', '风道'], thau: ['Thâu đạo', 'Theft Path', '偷道'],
  tru: ['Trụ đạo', 'Time Path', '宙道'], khi: ['Khí đạo', 'Qi Path', '气道'], moc: ['Mộc đạo', 'Wood Path', '木道'], luat: ['Luật đạo', 'Rule Path', '律道'],
  luyen: ['Luyện đạo', 'Refinement Path', '炼道'], huyet: ['Huyết đạo', 'Blood Path', '血道'], hon: ['Hồn đạo', 'Soul Path', '魂道'], tri: ['Trí đạo', 'Wisdom Path', '智道']
};
const gameLink = (id, names) => `<a href="#/game/i/${encodeURIComponent(id)}">${esc(names[LI] || names[1] || names[0])}</a>`;

function hoangSection() {
  const cards = HOANG.map(([id, name, dao, moves, [relic, relicText, every], own, a, b]) => {
    const move = ([mname, shape, eff, extra], i) => {
      const what = shape ? [T(HOANG_SHAPES[shape]), eff ? L('gây ', 'inflicts ', '造成') + T(HOANG_EFFECTS[eff]) : '', extra ? T(extra) : ''].filter(Boolean).join('; ') : T(extra);
      return `<li><b>${esc(mname)}</b> <span class="tag">${rankName(6 + i)}+</span> ${what.charAt(0).toUpperCase() + what.slice(1)}${shape ? '.' : ''}</li>`;
    };
    return creature('th_' + id, T(name), `<p class="tags"><span class="tag path">${T(HOANG_PATHS[dao])}</span>${HOANG_RANKS.map(r => `<span class="tag immortal">${rankName(r[0])}</span>`).join('')}</p>`,
      `<p><small>${L('Gốc', 'Base form', '原型')}: ${gameLink('guzhenren:' + id, name)} · ${L('Trứng', 'Egg', '蛋')}: <code>hoang_trung_${id}_6</code> / <code>_7</code> / <code>_8</code></small></p>
<ul>${moves.map(move).join('')}</ul>
<p><b>${L('Đồ trang trí', 'Ornament', '饰物')} · ${esc(relic)}</b>: ${T(relicText)} <small>(${every ? L(`mỗi ${num(every)} giây ở 6 chuyển`, `every ${num(every)} s at rank 6`, `六转时每 ${num(every)} 秒`) : L('luôn có tác dụng', 'always on', '常驻')})</small></p>
<p>${L('Rơi', 'Drops', '掉落')}: ${esc(own)} <small>(${L('tiên tài riêng', 'its own material', '专属仙材')})</small> · A: ${gameLink(a, HOANG_MATS[a])} · B: ${gameLink(b, HOANG_MATS[b])}</p>`);
  }).join('');
  return `<h2>${L('Thú hoàng 6–8 chuyển (Hoang Thú)', 'Raised beast emperors, ranks 6–8 (Desolate Beasts)', '六至八转兽皇（荒兽）')}</h2>
<p>${L('17 thú hoàng của Cổ Chân Nhân có thêm bản lục, thất và bát chuyển: to hơn, mọc thêm bờm, gai, sừng, giáp, đồ trang trí, và có chiêu riêng theo đạo của chúng. Chúng vẫn là con thú gốc (cùng AI, cùng đồ rơi gốc), chỉ được nâng chuyển.', 'Seventeen of Gu Zhen Ren’s beast emperors have rank 6, 7 and 8 forms: bigger, grown with manes, spikes, horns, armour and ornaments, and with moves of their own Dao. Each is still the original creature (same AI, same original loot), only raised in rank.', '蛊真人的 17 种兽皇多了六、七、八转形态：体型更大，长出鬃毛、尖刺、角、甲和饰物，还有各自道路的招式。它们仍是原来的生物（同样的 AI 和原有掉落），只是转数提高了。')}</p>
<div class="box warn"><p>${L('Chúng <b>không tự sinh ra</b> trong thế giới. Chỉ gọi được bằng lệnh (cần quyền OP) hoặc trứng trong mục Trứng sinh sản của chế độ sáng tạo (tên “Trứng Hoang Thú: … (N chuyển)”).', 'They <b>never spawn on their own</b>. They only come from a command (operators only) or from the eggs in the creative Spawn Eggs tab (named “Trứng Hoang Thú: … (N chuyển)”).', '它们<b>不会自然生成</b>，只能用指令（需要 OP 权限）或创造模式“刷怪蛋”栏里的蛋（名为“Trứng Hoang Thú: …（N 转）”）召唤。')}</p>
<p><span class="cmd"><button class="copy" type="button" data-copy="/thuhoang goi xiongshabaihu 8">${L('Chép', 'Copy', '复制')}</button><code>/thuhoang goi xiongshabaihu 8</code></span></p></div>
${table([L('Chuyển', 'Rank', '转数'), L('Danh hiệu', 'Title', '称号'), L('Máu', 'Health', '生命'), L('Một đòn', 'One blow', '一击'), L('To gấp', 'Size', '体型'), L('Chiêu', 'Moves', '招式'), L('Tiên tài Cổ Tiên', 'Co Tien materials', '古仙仙材'), L('Tiên cổ', 'Immortal Gu', '仙蛊')],
  HOANG_RANKS.map(([r, title, hp, dmg, size, mats, gu]) => [rankName(r), T(title), big(hp), big(dmg), '×' + num(size), r - 5, T(mats), gu + '%']))}
<ul>
<li>${L('Mỗi đòn cắn hay chiêu đều tính theo “một đòn” ở bảng trên (trước giáp); chiêu thường mạnh gấp 1,5–2 lần, chiêu kéo dài thì mỗi nhịp yếu hơn. Các con số kiểu “0,3 đòn” bên dưới cũng tính theo đó.', 'Every bite and move is measured in the “one blow” above (before armour). Most moves hit 1.5–2 times as hard; lasting moves hit softer on each tick. Figures like “0.3 blows” below use the same unit.', '每次撕咬和招式都以上表的“一击”为单位（护甲前）。大多数招式是 1.5–2 倍，持续类招式每跳更低。下文“0.3 击”之类也按此计算。')}</li>
<li>${L('Thú 6 chuyển biết chiêu đầu, 7 chuyển hai chiêu, 8 chuyển cả ba. Mỗi chiêu được báo trước khoảng 1,2 giây (chữ đỏ trên màn hình và vòng sáng dưới đất), giữa hai chiêu nghỉ 5 giây, và luôn mở màn bằng chiêu mạnh nhất nó biết.', 'Rank 6 knows the first move, rank 7 two, rank 8 all three. Each move is announced about 1.2 s ahead (red text on screen and a ring on the ground), there are 5 s between moves, and it always opens with the strongest move it knows.', '六转会第一招，七转两招，八转三招全会。每招出手前约 1.2 秒有预警（屏幕红字和地面光圈），两招之间间隔 5 秒，并且总是先放它会的最强一招。')}</li>
<li>${L('Mỗi con có một món đồ trang trí với công năng riêng, chạy song song với chiêu khi có mục tiêu trong 40 khối. Bản 7 chuyển dùng nhanh hơn một phần sáu, 8 chuyển nhanh hơn một phần ba.', 'Each has an ornament with its own power, working alongside its moves while it has a target within 40 blocks. Rank 7 uses it a sixth more often and rank 8 a third more often.', '每只都有一件带特殊功能的饰物，在 40 格内有目标时与招式同时运作。七转快六分之一，八转快三分之一。')}</li>
<li>${L('Rơi thêm ngoài đồ gốc: 2–4 tiên tài riêng của con đó (mỗi chuyển một món: Hoang Thú…, Thượng Cổ…, Thái Cổ…), tiên tài của Cổ Tiên theo bảng trên, và có tỉ lệ rơi một tiên cổ đúng đạo, đúng chuyển mà trên server chưa ai có. Đạo nào không có tiên cổ ở chuyển đó thì không rơi.', 'On top of the original loot: 2–4 of its own immortal material (one per rank: Hoang Thú…, Thượng Cổ…, Thái Cổ…), Co Tien materials as in the table, and a chance of an immortal Gu of its Dao and rank that nobody on the server holds yet. If that Dao has none at that rank, none drops.', '原有掉落之外还有：2–4 个它的专属仙材（每转一种：Hoang Thú…、Thượng Cổ…、Thái Cổ…）、上表的古仙仙材，以及按概率掉落一只同道、同转、全服尚无人拥有的仙蛊。该道在这一转没有仙蛊就不掉。')}</li>
<li>${L('Lượng đồ rơi và tỉ lệ tiên cổ nhân theo phần sát thương người chơi gây ra, giống mọi con thú khác; nhưng không bị giảm theo cấp quái.', 'Drop amounts and the Gu chance scale with the players’ share of the damage, as for every beast, but are not cut by mob level.', '掉落数量和仙蛊概率按玩家造成的伤害占比计算，和其他野兽一样，但不受怪物等级削减。')}</li>
</ul>
<p>${L('Ảnh: từ trái sang là thú hoàng gốc, rồi bản 6, 7 và 8 chuyển. Tên chiêu là tên hiện trong game.', 'Pictures: from left to right, the original beast emperor, then the rank 6, 7 and 8 forms. Move names are as shown in game.', '图片从左到右：原版兽皇，然后是六、七、八转。招式名与游戏内显示一致。')}</p>
<div class="beasts hoang">${cards}</div>`;
}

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
<p class="lead">${L('Các con số dưới đây là chỉ số gốc. Cấp quái và bảng độ khó còn nhân thêm lên, xem <a href="#/beasts">máy tính quái thú</a>.', 'These are base stats. Mob level and the difficulty board push them higher; see the <a href="#/beasts">beast calculator</a>.', '下面是基础数值，实际还会随怪物等级和难度面板提高，见<a href="#/beasts">兽类计算器</a>。')}</p>
<div class="box warn"><p>${L('Thú 6–8 chuyển máu và giáp cực dày, mỗi đòn gây hàng triệu sát thương. Chưa đủ mạnh thì đừng lại gần.', 'Rank 6–8 beasts have enormous health and armour and hit for millions. Don’t go near them until you’re ready.', '六到八转的野兽血厚甲硬，一击就是上百万伤害。实力不够别靠近。')}</p></div>
<h2>${L('Nguyệt thú (Quảng Hàn Nguyệt Vực)', 'Moon beasts (Vast Cold Moon Realm)', '月兽（广寒月域）')}</h2>
<p>${L('Nguyệt thú cũng dùng cổ nguyệt đạo: cổ phàm ứng với chuyển của nó, từ lục chuyển có sát chiêu, từ thất chuyển có tiên cổ, bát chuyển có cả hai. Sát thương của chiêu tính theo bội số đòn đánh của chính con thú, nên thú càng mạnh cổ càng mạnh. Sát chiêu được tung sau 10 giây giao chiến, tiên cổ sau 4 giây, hai chiêu cách nhau 3,5 giây; thú luôn chọn chiêu bậc cao nhất đã hồi xong (tầm 24 khối, bát chuyển 32 khối). Tiên cổ của thú không rơi ra, cũng không chiếm mất con tiên cổ độc nhất của người chơi. Số giây ghi cạnh mỗi cổ là thời gian hồi.', 'Moon beasts wield moon-path Gu themselves: mortal Gu matching their rank, killer moves from rank 6, immortal Gu from rank 7, and both at rank 8. Damage is a multiple of the beast’s own hit, so the stronger the wielder, the stronger the Gu. Killer moves unlock 10 s into a fight and immortal Gu after 4 s, with 3.5 s between moves; the beast always picks the highest tier that is off cooldown (range 24 blocks, 32 at rank 8). A beast’s immortal Gu never drops, and it doesn’t use up the players’ one-of-a-kind copy. The seconds next to each Gu are its cooldown.', '月兽自己也会催动月道蛊：凡蛊随自身转数，六转起会用杀招，七转起会用仙蛊，八转两样都有。伤害按它本身攻击力的倍数计算，所以兽越强，蛊就越强。开战 10 秒后才放杀招，4 秒后放仙蛊，两招之间隔 3.5 秒；总是挑已经冷却好的最高阶招式（射程 24 格，八转 32 格）。兽身上的仙蛊不会掉落，也不占玩家的唯一仙蛊名额。蛊旁边标的秒数是冷却时间。')}</p>
<p>${L('Xuất hiện con nào là tùy trăng đang lên. Đòn ghi “+ %” nghĩa là mỗi cú đánh còn trừ thêm chừng đó phần trăm máu tối đa của bạn.', 'Which beasts appear depends on the current moon. “+ %” means each hit also takes that share of your max health.', '刷哪种怪看当前的月相。“+%”表示每一击还会额外扣掉这么多比例的最大生命。')}</p>
${Object.entries(MOONS).map(([key, m]) => `<h3 class="moon" style="border-color:${m[3]}">${T(m.slice(0, 3))}</h3><div class="beasts">${moon(key)}</div>`).join('')}
<h2>${L('Tinh thú (Vạn Tinh Phi Huỳnh)', 'Star beasts (Myriad Star Fireflies)', '星兽（万星飞萤）')}</h2>
<p>${L('Chúng rơi cổ tài tinh đạo; cá voi và tinh long chuyển cao còn có thể rơi tiên tài.', 'They drop star path materials, and the whales and higher-rank dragons can also drop immortal ones.', '它们掉落星道蛊材，巨鲸和高转星龙还有机会掉仙材。')} <a href="#/materials">${L('→ Cổ tài', '→ Materials', '→ 蛊材')}</a></p>
<div class="beasts">${star}</div>
${hoangSection()}
${desolateSection()}
<h2>${L('Những kẻ khác', 'Others', '其他')}</h2>
<div class="cols">
<div class="box"><h3>${L('Kiếm tu trên Trường Thành', 'Sword cultivators of the Wall', '长城剑修')}</h3>
<p>${L('Cổ sư chính đạo dùng kiếm, ngũ chuyển, tu Kiếm đạo. Họ tuần tra và giữ thành, thay phiên dùng Phi Kiếm, Kiếm Ý, Kiếm Độn và Kiếm Mạc; mỗi đòn cổ gây 250.000 sát thương gốc (giáp giảm được). Giết họ sẽ bị trừ đạo đức và có thể bị truy nã.', 'Sword-wielding Gu masters of the righteous path, rank 5, Sword Path. They patrol and guard the city, cycling through Flying Sword, Sword Intent, Sword Escape and Sword Screen Gu for 250,000 base damage per cast (reduced by armour). Killing one costs you morality and may earn you a warrant.', '使剑的正道蛊师，五转，修剑道。他们巡逻守城，轮流催动飞剑、剑意、剑遁、剑幕蛊，每一击基础伤害 25 万（护甲可减免）。杀了他们会扣道德，还可能被通缉。')}</p></div>
<div class="box"><h3>${L('Sinh vật trong Mộng giới', 'Creatures of the Dream Realm', '梦界生灵')}</h3>
<p>${L('<b>Mộng Dương</b> (cừu hồng) rơi Mộng Vân Nhung. <b>Mộng Yểm</b> (bóng ma bay) chỉ có từ tầng 3 trở đi, rơi Ác Mộng Tinh Hoa. Sinh vật trong mộng đánh vào hồn phách: ở gần tâm mỗi đòn trừ 2% hồn tối đa, ra tới vòng ngoài cùng là 14% (xem bảng 9 vòng).', '<b>Dream Sheep</b> (the pink ones) drop dream fleece. <b>Nightmares</b> (flying phantoms) only show up from tier 3 and drop nightmare essence. Dream creatures attack your soul: a hit takes 2% of your max soul near the centre and up to 14% in the outermost ring (see the ring table).', '<b>梦羊</b>（粉色的羊）掉梦云绒。<b>梦魇</b>（飞行的幽影）第 3 层起才有，掉噩梦精华。梦中生物打的是魂魄：靠近中心每击扣魂魄上限的 2%，最外环高达 14%（见九环表）。')}</p></div>
<div class="box"><h3>${L('Tinh Anh', 'Elites', '精英')}</h3>
<p>${L('Quái của mod Cổ Chân Nhân có thể là Tinh Anh (tỉ lệ 10% trong trọng địa). Mỗi con có 1–2 đặc tính, từ cấp 10 có 2–3: Cuồng Nộ (+30% sát thương), Giáp Dày (+10 giáp), Hồi Phục (mỗi giây 1% máu), Tốc Hành (+30% tốc độ), Phản Đòn (phản 15%), Hút Máu (hồi 20% sát thương gây ra), Bất Khuất (sống lại một lần với 1/3 máu).', 'Gu Zhen Ren beasts can spawn as elites (10% in strongholds). Each has 1–2 traits, or 2–3 from level 10: Fury (+30% damage), Plated (+10 armour), Regenerating (1% health per second), Swift (+30% speed), Thorns (reflects 15%), Leech (heals for 20% of damage dealt) and Undying (revives once at 1/3 health).', '蛊真人模组的野兽有可能是精英（重地内 10%）。每只带 1–2 个特性，10 级起带 2–3 个：狂怒（伤害+30%）、厚甲（护甲+10）、再生（每秒回 1% 生命）、迅捷（速度+30%）、反伤（反弹 15%）、吸血（按造成伤害的 20% 回血）、不屈（以 1/3 生命复活一次）。')}</p></div>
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
<p class="lead">${L('Các vùng này chỉ xuất hiện ở chunk mới. Trong thế giới Ngũ Vực, dùng <code>/vungdac</code> hoặc <code>/locate biome</code> để tìm.', 'These lands only generate in new chunks. In a Five Regions world, find them with <code>/vungdac</code> or <code>/locate biome</code>.', '这些地域只在新生成的区块里出现。五域世界可以用 <code>/vungdac</code> 或 <code>/locate biome</code> 找。')}</p>
${land('moon', '#6b7aa8', names.moon, [domain + L('Nam Cương', 'Southern Border', '南疆'), L('Nguyệt đạo', 'Moon Path', '月道'), stronghold],
    `<img class="shot" src="img/biome_moon.jpg" alt="${esc(names.moon)}" loading="lazy">` + list([
    L('Trời lúc nào cũng là đêm; vầng trăng vỡ trên cao đổi màu theo chu kỳ.', 'Night never ends here, and the broken moon overhead changes colour on a cycle.', '这里永远是黑夜，头顶那轮破碎的月亮按周期变色。'),
    L('Cảnh vật có hài cốt Cự Thú Nuốt Sao, mảnh trăng lơ lửng, hố trăng và tháp canh đổ nát. Cổ tài nguyệt đạo mọc rải rác khắp nơi (5 loại cây, 4 loại khoáng).', 'You’ll find the bones of the Star-Devouring Beast, floating shards of moon, craters and ruined watchtowers. Moon materials are scattered around (5 plants, 4 minerals).', '这里有噬星巨兽的遗骸、浮空的月亮碎片、月坑和倒塌的望楼。月道蛊材散落各处（5 种植株、4 种矿石）。'),
    L('Sương Nguyệt, Xích Nguyệt và Lam Nguyệt thay nhau mỗi 15 ngày; mỗi lần đổi có 1/10 khả năng ra Hắc Nguyệt. Gõ <code>/nguyet</code> để xem trăng và tọa độ nơi giam trăng.', 'The Frost, Crimson and Azure moons rotate every 15 days, with a 1 in 10 chance of the Black Moon at each change. <code>/nguyet</code> shows the current moon and where it is chained.', '霜月、赤月、蓝月每 15 天轮换，每次换月有 1/10 概率变成黑月。用 <code>/nguyet</code> 可查看当前月相和囚月坐标。'),
    L('Trăng tự thả nguyệt thú xuống quanh người chơi: tối đa 5 con ở gần bạn, trong đó không quá 2 con từ lục chuyển. Càng gần nơi giam trăng, thú càng cao chuyển: trùm chỉ có trong bán kính 500 khối, thú lục chuyển trong 1.500 khối. Trăng đổi thì lũ thú cũ tan biến.', 'The moon sends beasts down near players: at most 5 around you, and no more than 2 of rank 6 or higher. The closer you are to the chained moon, the higher their rank: the lords only appear within 500 blocks, rank 6 beasts within 1,500. When the moon changes, the old beasts fade away.', '月亮会在玩家身边降下月兽：最多 5 只，其中六转以上不超过 2 只。离囚月处越近，转数越高：首领只在 500 格内出现，六转在 1500 格内。换月后旧的月兽随即消散。')
  ]) + `<p><a href="#/bestiary">${L('→ Danh sách nguyệt thú', '→ Moon beasts', '→ 月兽名录')}</a></p>`)}
${land('star', '#33285a', names.star, [domain + L('Bắc Nguyên', 'Northern Plains', '北原'), L('Tinh đạo', 'Star Path', '星道'), stronghold],
    `<img class="shot" src="img/biome_star.jpg" alt="${esc(names.star)}" loading="lazy">` + list([
      L('Gồm một vùng lớn và 2 đốm nhỏ, có các cột tinh thể phát sáng, hố thiên thạch và nhiều mạch Tinh Tinh Thạch.', 'One large area plus 2 small patches, with glowing crystal spires, meteor craters and rich veins of star stone.', '一大片加两小块，有发光的晶柱、陨石坑和丰富的星晶石矿脉。'),
      L('6 loại cổ tài tinh đạo chỉ có ở đây (hái từ cây, ở hố thiên thạch và chân tinh trụ). Muốn luyện cổ tinh đạo từ 2 chuyển trở lên thì phải có chúng.', 'Six star materials are found only here (from plants, craters and the feet of the spires). You need them for Star Gu of rank 2 and up.', '有 6 种星道蛊材只在这里出产（植株、陨坑和晶柱脚下）。炼二转以上的星道蛊离不开它们。'),
      L('Ở đây chỉ sinh tinh thú và vài loại thú của Cổ Chân Nhân. Tinh thú chuyển càng cao càng hiếm; hiếm nhất là Tử Vi Long 6–7 chuyển và Kình 7–8 chuyển.', 'Only star beasts and a few Gu Zhen Ren beasts spawn here. Higher ranks are rarer, and the rank 8 whale is the rarest of all.', '这里只刷星兽和少数蛊真人野兽。转数越高越少见，八转巨鲸最难遇到。'),
      L('Chiêu Tinh Vực có thể tạm biến đất thường thành biome này. Vùng tạm đó không sinh quái, hết hạn thì đất trở lại như cũ.', 'The Star Domain move can temporarily turn ordinary land into this biome. Nothing spawns there, and the land reverts afterwards.', '星域杀招能暂时把普通土地变成这种地域。期间不刷怪，时间一到就复原。')
    ]) + `<p><a href="#/bestiary">${L('→ Danh sách tinh thú', '→ Star beasts', '→ 星兽名录')}</a></p>`)}
${land('wall', '#9fb7c9', names.wall, [domain + L('cực bắc Bắc Nguyên', 'far north of the Northern Plains', '北原极北'), L('Kiếm đạo', 'Sword Path', '剑道'), stronghold],
    `<img class="shot" src="img/biome_wall.jpg" alt="${esc(names.wall)}" loading="lazy"><img class="shot" src="img/biome_wall_city.jpg" alt="${esc(L('Thành phố sau tường', 'The city behind the wall', '墙后城市'))}" loading="lazy">` + list([
      L('Tường chạy theo hướng đông tây ở z = −462000, cao 100, mặt trên rộng 33, có tháp canh, bậc thang và mộ kiếm tu. Phía sau tường là một thành phố.', 'The Wall runs east to west at z = −462000. It is 100 high and 33 wide on top, with watchtowers, stairways and the graves of sword cultivators. Behind it lies a city.', '城墙在 z = −462000 处东西延伸，高 100，顶宽 33，上有望楼、阶梯和剑修墓。墙后是一座城。'),
      L('Quanh tường chỉ thú ngũ và lục chuyển sống nổi, giáp gấp đôi, Thú Hoàng máu ×2, hoang thú máu ×5.', 'Only rank 5 and 6 beasts survive near the Wall. They have double armour; Beast Emperors have 2× health and desolate beasts 5×.', '城墙一带只有五、六转野兽能存活，护甲翻倍，兽皇生命 ×2，荒兽 ×5。'),
      L('Giết thú ở đây được điểm Kiếm đạo (ngũ chuyển 400, lục chuyển 3.000) và công huân.', 'Kills here earn Sword Path attainment (400 for rank 5, 3,000 for rank 6) and merit.', '在这里击杀可获得剑道造诣（五转 400，六转 3000）和功勋。'),
      L('Giết được hoang thú từ lục chuyển trở lên (ở đâu cũng được) thì có quyền khắc một chữ lên tường: <code>/truongthanh khac</code>.', 'Slay a desolate beast of rank 6 or higher, anywhere, and you earn the right to carve one character on the Wall: <code>/truongthanh khac</code>.', '斩杀一只六转以上荒兽（在哪都行），就能在城墙上刻一个字：<code>/truongthanh khac</code>。')
    ]) + `<p><a href="#/world/wall">${L('→ Công Huân và Trường Thành', '→ Merit and the Wall', '→ 功勋与长城')}</a></p>`)}
${land('waste', '#9a5a3a', names.waste, [L('Bên kia Trường Thành', 'Beyond the Wall', '长城之外'), L('Chiến trường', 'Battlefield', '战场')],
    `<img class="shot" src="img/biome_waste.jpg" alt="${esc(names.waste)}" loading="lazy">` + list([
      L('Trời đỏ nâu, tro bay mù mịt. Gần tường là chiến trường cháy sém với hố bom, máu khô, những thanh kiếm khổng lồ cắm xuống đất và chiến hào; xa hơn là đất hoang kéo đến tận rìa thế giới.', 'A rust-red sky thick with falling ash. First comes a scorched battlefield of craters, dried blood, giant swords stuck in the earth and trenches, then wasteland all the way to the edge of the world.', '天空赤褐，灰烬纷飞。靠墙是一片焦土战场，有弹坑、干涸的血迹、插在地上的巨剑和壕沟；再往外就是一直延伸到世界尽头的荒原。'),
      L('Xa hơn nữa có tháp công thành cháy rụi, xương yêu thú khổng lồ và trại của yêu tộc.', 'Further out stand burnt siege towers, the bones of giant beasts and demon camps.', '更远处有烧毁的攻城塔、巨兽骸骨和妖族营地。')
    ]))}
${land('dream', '#c9a6e8', names.dream, [L('Chiều không gian riêng', 'Its own dimension', '独立维度'), L('Mộng đạo', 'Dream Path', '梦道')],
    `<img class="shot" src="img/biome_dream.jpg" alt="${esc(names.dream)}" loading="lazy"><img class="shot" src="img/biome_dream_inn.jpg" alt="${esc(L('Quán kê Hoàng Lương', 'Golden Millet Inn', '黄粱客栈'))}" loading="lazy">` + list([
      L('Ngủ trên giường thì có cơ hội lạc vào đây (xem <a href="#/world/dream">Mộng đạo</a>). Bạn tỉnh lúc 7 giờ sáng theo giờ trong game, hoặc tỉnh ngay bằng <code>/monggioi tinh</code>; thời gian hồi 10 phút. Mỗi giấc mơ là một vùng riêng, không ai khác vào được và không được lưu lại.', 'Sleeping in a bed gives you a chance to end up here (see <a href="#/world/dream">Dreams</a>). You wake at 7 a.m. game time, or right away with <code>/monggioi tinh</code>, and there’s a 10 minute cooldown. Each dream is its own private region: nobody else is in it and it is never saved.', '在床上睡觉有概率进入梦界（见<a href="#/world/dream">梦道</a>）。游戏时间早上 7 点醒来，也可以用 <code>/monggioi tinh</code> 立刻醒来，冷却 10 分钟。每个梦都是独立的区域，别人进不来，也不会存档。'),
      L('Đồ trong túi được cất đi (trừ cổ mộng đạo) và trả lại khi bạn tỉnh. Không phá hay đặt khối được, chỉ hái được hoa lá và tinh thể. Lúc sắp chết thì giấc mộng vỡ và bạn tỉnh dậy.', 'Your inventory is set aside (except Dream Gu) and returned when you wake. You can’t break or place blocks, only gather the plants and crystals. A blow that would kill you just shatters the dream and wakes you.', '进梦后背包里的东西会暂时收走（梦道蛊除外），醒来归还。不能破坏或放置方块，只能采花草和晶体。受到致命伤时梦境破碎，人就醒了。'),
      L('Cổ tài chia 4 tầng theo khoảng cách tính từ tâm: dưới 400, dưới 1.000, dưới 1.800 khối và xa hơn. Càng xa tâm càng sâu, cổ tài càng quý. Thường thì bạn rơi vào chỗ nông: 60% trong 380 khối đầu, 28% đến 950, 10% đến 1.750, 2% xa hơn nữa.', 'Materials are split into 4 tiers by distance from the centre: under 400, under 1,000, under 1,800 blocks, and beyond. The deeper you go, the rarer they get. You usually arrive somewhere shallow: 60% within 380 blocks, 28% up to 950, 10% up to 1,750 and 2% further out.', '蛊材按离中心的距离分 4 层：400 格内、1000 格内、1800 格内和更远处，越深越稀有。一般会落在浅处：60% 在 380 格内，28% 到 950 格，10% 到 1750 格，2% 更远。'),
      L('Theo khoảng cách, mộng giới còn chia thành <b>9 vòng</b> (bảng dưới). Mỗi vòng là một giấc mơ khác nhau, sinh vật trong đó mạnh ngang thú cùng chuyển (máu bằng một phần mười). Từ vòng 3, có con cừu thực ra là sói đội lốt: lại gần trong 6 khối hoặc đánh nó là nó lột xác. Sinh vật rơi cổ tài đúng tầng của mình.', 'Distance also splits the realm into <b>9 rings</b> (table below). Each ring is a different dream, with creatures as strong as a beast of that rank but with a tenth of its health. From ring 3 on, some sheep are wolves in disguise: get within 6 blocks or hit one and it sheds the fleece. Creatures drop materials of their own tier.', '梦界按距离还分成 <b>9 环</b>（见下表）。每一环是一种不同的梦，里面的生物和同转野兽一样强，但生命只有十分之一。从第 3 环起，有些羊其实是披着羊皮的狼：走进 6 格内或打它一下，它就现原形。生物掉落所在层级的蛊材。'),
      L('<b>Quán kê Hoàng Lương</b> thỉnh thoảng xuất hiện trên đảo. Rương trong quán có 3 loại cổ tài mộng đạo đúng tầng bạn đang đứng (mỗi loại 1–3), 2 con cổ hoang mộng đạo 1–3 chuyển chưa luyện và 1 Mộng Đạo Tâm Đắc (chuột phải: +30 đến 60 lưu phái mộng đạo). Trong một giấc mơ, mỗi người chỉ lấy đầy được tối đa 3 rương. Với cổ hoang, giữ chuột phải 10 giây để luyện hóa, mỗi giây tốn chân nguyên, và bạn phải đủ chuyển.', 'A <b>Golden Millet inn</b> sometimes appears on an island. Its chest holds 3 kinds of dream material from your current tier (1–3 of each), 2 unrefined wild Dream Gu of rank 1–3 and 1 Dream Insight (right click for +30 to 60 Dream path). Each person can get at most 3 filled chests per dream. To refine a wild Gu, hold right click for 10 seconds; it costs essence every second and you need to be of its rank.', '岛上偶尔会出现<b>黄粱客栈</b>。客栈箱子里有 3 种当前层级的梦道蛊材（各 1–3 个）、2 只未炼化的一至三转梦道野蛊和 1 份梦道心得（右键可得梦道流派 +30 至 60）。每人每场梦最多开出 3 个满箱。炼化野蛊要按住右键 10 秒，每秒消耗真元，并且转数要够。')
    ]) + table([L('Hái ở', 'Gather from', '采自'), L('Được', 'Gives', '产出'), L('Tầng cổ tài', 'Material tier', '蛊材层级')], DREAM_PLACES.map(([block, id, tier]) => [T(block), item(id), tier])) + table([L('Vòng', 'Ring', '环'), L('Từ (khối)', 'From (blocks)', '起（格）'), L('Giấc mơ', 'Dream', '梦境'), L('Máu sinh vật', 'Creature health', '生灵生命'), L('Hồn phách mỗi đòn', 'Soul per blow', '每击魂魄')], DREAM_RINGS.map((r, i) => [i + 1 + (i === 8 ? ' (' + L('Á Tiên Tôn', 'Quasi Venerable', '亚仙尊') + ')' : ' · ' + rankName(i + 1)), i ? big([400, 700, 1000, 1400, 1800, 2300, 2900, 3600][i - 1]) : '0', T(r), big(DREAM_HP[i] / 10), DREAM_SHARE[i] + '%'])))}
<h2>${L('Luật chung về vùng đất', 'Rules for all lands', '地域通则')}</h2>
${list([
    L('<b>Trọng địa</b> (các biome đặc thù của Cổ Chân Nhân, biome sao, trăng và vùng Trường Thành): quái cấp 8–13, có Tinh Anh, thú yếu 1–3 chuyển xuất hiện ít hơn.', '<b>Strongholds</b> (Gu Zhen Ren’s special biomes, the star and moon lands and the Wall): mobs are level 8–13, elites appear, and weak rank 1–3 beasts are less common.', '<b>重地</b>（蛊真人的特殊地域、星月地域和长城一带）：怪物 8–13 级，有精英，一至三转的弱兽刷得少。'),
    L('<b>Ngoài trọng địa</b>: trong 1.000 khối quanh thành, quái cấp 1–3; xa hơn là cấp 4–7, và thú từ 4 chuyển trở lên xuất hiện ít hơn.', '<b>Everywhere else</b>: mobs are level 1–3 within 1,000 blocks of a town and 4–7 further out, and beasts of rank 4 and up are less common.', '<b>重地之外</b>：离城镇 1000 格内怪物 1–3 级，更远处 4–7 级；四转以上的野兽刷得少。'),
    L('Vùng đặc thù chỉ sinh sinh vật riêng của nó, không có zombie, bộ xương hay thú của mod khác.', 'Special biomes only spawn their own creatures: no zombies, skeletons or beasts from other mods.', '特殊地域只刷自己的生物，不会出现僵尸、骷髅或别的模组的野兽。'),
    L('Ở Ngũ Vực, mỗi châu có biome riêng gồm một vùng rất rộng và vài đốm nhỏ, nằm xa điểm xuất phát. Ở Tây Mạc, ba biome cỏ được thay bằng cát.', 'In the Five Regions, each region has its own biomes: one huge area plus a few small patches, away from spawn. In the Western Desert, the three grassy biomes are replaced with sand.', '五域中每一域都有自己的专属地域：一大片加几小块，远离出生点。西漠的三种草地地域改成了沙地。')
  ])}`;
}
