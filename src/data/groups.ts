import type { Category, EditionId, Group } from '@/interface/product';

export const groups: Group[] = [
  {
    id: 'son-nuoc',
    edition: 'main',
    name: 'Sơn nước',
    tagline: 'Nhiều hãng, đủ dòng',
    description:
      'Sơn nước nội – ngoại thất, sơn lót, chống thấm, bột trét xi măng và sơn đặc chủng từ các hãng phổ biến: Bạch Tuyết, Kova, MyKolor, Dulux, Jotun, Nippon...',
    icon: 'paint',
  },
  {
    id: 'vat-tu',
    edition: 'main',
    name: 'Vật tư công trình',
    tagline: 'Đủ đồ nghề cho thợ',
    description:
      'Rulo lăn sơn dầu, cọ, băng keo giấy, giấy nhám, keo silicone, bao tay, khẩu trang và dụng cụ cầm tay cho thợ sơn, thợ xây.',
    icon: 'tools',
  },
  {
    id: 'heo-dat',
    edition: 'piggy',
    name: 'Vật tư vẽ heo đất',
    tagline: 'Chuyên cho thợ vẽ heo đất',
    description:
      'Nhũ, Kamai, kim tuyến, xăng nhật, xăng NC, bóng PU, bóng NC, keo tìm và dụng cụ vẽ – đủ bộ cho xưởng vẽ heo đất.',
    icon: 'piggy',
  },
];

export const categories: Category[] = [
  // ---- Sơn nước
  {
    id: 'son-noi-that',
    group: 'son-nuoc',
    name: 'Sơn nội thất',
    description: 'Mịn màng, dễ lau chùi, an toàn cho gia đình.',
    icon: 'home',
  },
  {
    id: 'son-ngoai-that',
    group: 'son-nuoc',
    name: 'Sơn ngoại thất',
    description: 'Chống nắng mưa, chống rêu mốc, bền màu.',
    icon: 'building',
  },
  {
    id: 'son-lot',
    group: 'son-nuoc',
    name: 'Sơn lót kháng kiềm',
    description: 'Tăng độ bám dính, giữ màu sơn phủ đồng đều.',
    icon: 'layers',
  },
  {
    id: 'chong-tham',
    group: 'son-nuoc',
    name: 'Chống thấm',
    description: 'Bảo vệ tường, sàn mái, nhà vệ sinh khỏi thấm dột.',
    icon: 'waterproof',
  },
  {
    id: 'bot-tret',
    group: 'son-nuoc',
    name: 'Bột trét xi măng',
    description: 'Bột trét trong nhà và ngoài trời, làm phẳng tường.',
    icon: 'wall',
  },
  {
    id: 'son-go-sat',
    group: 'son-nuoc',
    name: 'Sơn dầu gỗ & sắt',
    description: 'Sơn dầu, sơn chống rỉ cho cửa, lan can, mái tôn.',
    icon: 'metal',
  },
  {
    id: 'son-san',
    group: 'son-nuoc',
    name: 'Sơn sàn công nghiệp',
    description: 'Epoxy, sơn nền nhà xưởng, bãi xe chịu mài mòn.',
    icon: 'floor',
  },
  // ---- Vật tư công trình
  {
    id: 'dung-cu-son',
    group: 'vat-tu',
    name: 'Lăn sơn & cọ',
    description: 'Rulo lăn sơn dầu, rulo sơn nước, cọ các cỡ, khay sơn.',
    icon: 'roller',
  },
  {
    id: 'vat-tu-phu',
    group: 'vat-tu',
    name: 'Vật tư phụ',
    description: 'Băng keo giấy, giấy nhám, màng che phủ.',
    icon: 'tape',
  },
  {
    id: 'keo-silicone',
    group: 'vat-tu',
    name: 'Keo & silicone',
    description: 'Silicone trám khe, keo dán xây dựng.',
    icon: 'glue',
  },
  {
    id: 'do-nghe',
    group: 'vat-tu',
    name: 'Bao tay & đồ nghề',
    description: 'Bao tay, khẩu trang, bay, dao trét và dụng cụ cầm tay.',
    icon: 'gloves',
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
export const getGroupsByEdition = (edition: EditionId) =>
  groups.filter((g) => g.edition === edition);
export const getCategory = (id: string) => categories.find((c) => c.id === id);
export const getCategoriesByGroup = (groupId: string) =>
  categories.filter((c) => c.group === groupId);
export const getCategoriesByEdition = (edition: EditionId) =>
  categories.filter((c) => getGroup(c.group)?.edition === edition);
