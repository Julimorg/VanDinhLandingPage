import type { Category, Group } from '@/interface/product';

export const groups: Group[] = [
  {
    id: 'son-nha',
    name: 'Sơn nhà & công trình',
    tagline: 'Đẹp bền cùng thời gian',
    description:
      'Sơn nội – ngoại thất, sơn lót, chống thấm, bột trét, sơn gỗ sắt và sơn sàn cho nhà ở, nhà xưởng, công trình.',
    icon: 'home',
    gradient: ['#d62828', '#f77f00'],
  },
  {
    id: 'heo-dat',
    name: 'Vật tư vẽ heo đất',
    tagline: 'Màu rực rỡ cho từng chú heo',
    description:
      'Nhũ, kamai, kim tuyến, xăng nhật, xăng NC, bóng PU, bóng NC, keo và dụng cụ vẽ – đủ bộ cho xưởng vẽ heo đất.',
    icon: 'piggy',
    gradient: ['#7b2cbf', '#f72585'],
  },
  {
    id: 'vat-tu-xay-dung',
    name: 'Vật tư xây dựng nhỏ',
    tagline: 'Đủ đồ nghề cho thợ',
    description:
      'Cọ, rulo, băng keo giấy, giấy nhám, keo silicone, dụng cụ cầm tay và đồ bảo hộ cho thợ sơn, thợ xây.',
    icon: 'tools',
    gradient: ['#0077b6', '#00b4d8'],
  },
];

export const categories: Category[] = [
  // ---- Sơn nhà & công trình
  {
    id: 'son-noi-that',
    group: 'son-nha',
    name: 'Sơn nội thất',
    description: 'Mịn màng, dễ lau chùi, an toàn cho gia đình.',
    icon: 'home',
  },
  {
    id: 'son-ngoai-that',
    group: 'son-nha',
    name: 'Sơn ngoại thất',
    description: 'Chống nắng mưa, chống rêu mốc, bền màu.',
    icon: 'building',
  },
  {
    id: 'son-lot',
    group: 'son-nha',
    name: 'Sơn lót kháng kiềm',
    description: 'Tăng độ bám dính, giữ màu sơn phủ đồng đều.',
    icon: 'layers',
  },
  {
    id: 'chong-tham',
    group: 'son-nha',
    name: 'Chống thấm',
    description: 'Bảo vệ tường, sàn mái, nhà vệ sinh khỏi thấm dột.',
    icon: 'waterproof',
  },
  {
    id: 'bot-tret',
    group: 'son-nha',
    name: 'Bột trét tường',
    description: 'Làm phẳng bề mặt, che khuyết điểm trước khi sơn.',
    icon: 'wall',
  },
  {
    id: 'son-go-sat',
    group: 'son-nha',
    name: 'Sơn gỗ & sắt',
    description: 'Sơn dầu, sơn chống rỉ cho cửa, lan can, mái tôn.',
    icon: 'metal',
  },
  {
    id: 'son-san',
    group: 'son-nha',
    name: 'Sơn sàn công nghiệp',
    description: 'Epoxy, sơn nền nhà xưởng, bãi xe chịu mài mòn.',
    icon: 'floor',
  },
  // ---- Vật tư xây dựng nhỏ
  {
    id: 'dung-cu-son',
    group: 'vat-tu-xay-dung',
    name: 'Dụng cụ sơn',
    description: 'Cọ, rulo, khay sơn các kích cỡ.',
    icon: 'roller',
  },
  {
    id: 'vat-tu-phu',
    group: 'vat-tu-xay-dung',
    name: 'Vật tư phụ',
    description: 'Băng keo giấy, giấy nhám, màng che phủ.',
    icon: 'tape',
  },
  {
    id: 'keo-silicone',
    group: 'vat-tu-xay-dung',
    name: 'Keo & silicone',
    description: 'Silicone trám khe, keo dán xây dựng.',
    icon: 'glue',
  },
  {
    id: 'do-nghe',
    group: 'vat-tu-xay-dung',
    name: 'Đồ nghề & bảo hộ',
    description: 'Bay, dao trét, găng tay, khẩu trang.',
    icon: 'tools',
  },
  // ---- Vật tư vẽ heo đất
  {
    id: 'mau-nhu',
    group: 'heo-dat',
    name: 'Màu nhũ',
    description: 'Nhũ vàng, bạc, đồng cho lớp phủ ánh kim sang trọng.',
    icon: 'sparkle',
  },
  {
    id: 'kamai',
    group: 'heo-dat',
    name: 'Màu Kamai',
    description: 'Bảng màu Kamai đậm, lên màu chuẩn, phủ đẹp.',
    icon: 'palette',
  },
  {
    id: 'kim-tuyen',
    group: 'heo-dat',
    name: 'Kim tuyến',
    description: 'Kim tuyến nhiều cỡ hạt, nhiều màu lấp lánh.',
    icon: 'glitter',
  },
  {
    id: 'dung-moi',
    group: 'heo-dat',
    name: 'Xăng pha màu',
    description: 'Xăng nhật, xăng NC pha loãng, rửa cọ.',
    icon: 'solvent',
  },
  {
    id: 'bong-phu',
    group: 'heo-dat',
    name: 'Bóng phủ',
    description: 'Bóng PU, bóng NC phủ bảo vệ và tăng độ bóng.',
    icon: 'gloss',
  },
  {
    id: 'keo-ket-dinh',
    group: 'heo-dat',
    name: 'Keo tìm & keo dán',
    description: 'Keo tìm, keo dán dùng cho khâu hoàn thiện heo.',
    icon: 'glue',
  },
  {
    id: 'dung-cu-ve',
    group: 'heo-dat',
    name: 'Dụng cụ vẽ',
    description: 'Cọ vẽ, cọ chi tiết, bút và phụ kiện cho thợ vẽ.',
    icon: 'brush',
  },
];

export const getGroup = (id: string) => groups.find((g) => g.id === id);
export const getCategory = (id: string) => categories.find((c) => c.id === id);
export const getCategoriesByGroup = (groupId: string) =>
  categories.filter((c) => c.group === groupId);
