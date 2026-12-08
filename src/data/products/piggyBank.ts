import type { ProductSeed } from '@/interface/product';

export const piggyBankProducts: ProductSeed[] = [
  {
    id: 'nhu-vang',
    name: 'Nhũ vàng',
    categoryId: 'mau-nhu',
    icon: 'sparkle',

    short: 'Ánh vàng kim sang trọng, lên màu sáng rực.',
    description:
      'Nhũ vàng cho lớp phủ ánh kim lấp lánh, dùng điểm nhấn hoặc phủ toàn thân heo đất, tượng gốm.',
    features: ['Ánh kim sáng', 'Dễ pha với bóng', 'Bám tốt trên men'],
    uses: ['Phủ toàn thân heo', 'Vẽ viền, hoa văn'],
    packaging: ['Lon nhỏ', 'Lon 1 kg'],
    swatches: ['#d4af37', '#e6c15a', '#b8860b'],
    featured: true,
    badge: 'Hot',
  },
  {
    id: 'nhu-bac',
    name: 'Nhũ bạc',
    categoryId: 'mau-nhu',
    icon: 'sparkle',

    short: 'Ánh bạc sáng, hợp phong cách hiện đại.',
    description: 'Nhũ bạc trong sáng, phủ đều mịn, phối cực đẹp cùng các màu Kamai.',
    features: ['Phủ mịn, sáng bóng', 'Dễ phối màu'],
    uses: ['Phủ nền', 'Điểm nhấn họa tiết'],
    packaging: ['Lon nhỏ', 'Lon 1 kg'],
    swatches: ['#c0c0c0', '#e5e5e5', '#9aa0a6'],
  },
  {
    id: 'nhu-dong',
    name: 'Nhũ đồng',
    categoryId: 'mau-nhu',
    icon: 'sparkle',

    short: 'Tông đồng cổ điển, ấm áp.',
    description: 'Nhũ đồng cho tông màu cổ điển, hợp heo đất phong cách vintage và đồ trang trí.',
    features: ['Tông ấm', 'Ánh kim sâu'],
    uses: ['Heo đất vintage', 'Trang trí gốm'],
    packaging: ['Lon nhỏ', 'Lon 1 kg'],
    swatches: ['#b87333', '#cd7f32'],
  },
  {
    id: 'kamai-bang-mau',
    name: 'Màu Kamai bảng màu cơ bản',
    categoryId: 'kamai',
    icon: 'palette',

    short: 'Bộ màu Kamai đậm, phủ đều, lên màu chuẩn.',
    description:
      'Bảng màu Kamai cơ bản: đỏ, vàng, xanh dương, xanh lá, cam, tím, hồng, trắng, đen – dễ pha trộn ra màu mới.',
    features: ['Màu đậm, tươi', 'Dễ pha trộn', 'Khô nhanh'],
    uses: ['Vẽ nền heo đất', 'Pha màu theo yêu cầu'],
    packaging: ['Lon 200 g', 'Lon 1 kg'],
    swatches: [
      '#e63946',
      '#ffb703',
      '#0077b6',
      '#2a9d8f',
      '#f77f00',
      '#7b2cbf',
      '#f72585',
      '#ffffff',
      '#111111',
    ],
    featured: true,
    badge: 'Bán chạy',
  },
  {
    id: 'kamai-pastel',
    name: 'Màu Kamai tông pastel',
    categoryId: 'kamai',
    icon: 'palette',

    short: 'Gam pastel nhẹ nhàng, dễ thương.',
    description: 'Nhóm màu Kamai pastel dành cho heo đất phong cách dễ thương, quà tặng trẻ em.',
    features: ['Màu dịu mắt', 'Phủ đều, ít vệt'],
    uses: ['Heo đất quà tặng', 'Đồ trang trí trẻ em'],
    packaging: ['Lon 200 g', 'Lon 1 kg'],
    swatches: ['#ffafcc', '#bde0fe', '#cdb4db', '#b9fbc0', '#fdffb6', '#ffd6a5'],
  },
  {
    id: 'kim-tuyen-min',
    name: 'Kim tuyến mịn',
    categoryId: 'kim-tuyen',
    icon: 'glitter',

    short: 'Hạt kim tuyến mịn, lấp lánh đều.',
    description: 'Kim tuyến hạt mịn trộn bóng hoặc rắc phủ, tạo hiệu ứng lấp lánh tinh tế.',
    features: ['Hạt mịn, đều', 'Nhiều màu'],
    uses: ['Trộn bóng PU, NC', 'Rắc lên keo'],
    packaging: ['Gói 100 g', 'Gói 500 g'],
    swatches: ['#f72585', '#4cc9f0', '#ffd60a', '#b5179e', '#ffffff'],
    featured: true,
  },
  {
    id: 'kim-tuyen-lon',
    name: 'Kim tuyến hạt lớn',
    categoryId: 'kim-tuyen',
    icon: 'glitter',

    short: 'Hạt to nổi bật, hiệu ứng rực rỡ.',
    description: 'Kim tuyến hạt lớn tạo bề mặt lấp lánh mạnh, ấn tượng cho heo đất trưng bày.',
    features: ['Hạt lớn, nổi bật', 'Ánh sáng mạnh'],
    uses: ['Điểm nhấn họa tiết', 'Heo trưng bày'],
    packaging: ['Gói 100 g', 'Gói 500 g'],
    swatches: ['#7209b7', '#f72585', '#fee440', '#00f5d4'],
  },
  {
    id: 'xang-nhat',
    name: 'Xăng nhật',
    categoryId: 'dung-moi',
    icon: 'solvent',

    short: 'Dung môi pha màu, rửa cọ chuyên dụng.',
    description:
      'Xăng nhật dùng pha loãng màu dầu, vệ sinh dụng cụ vẽ. Bay hơi nhanh, ít cặn. Bảo quản nơi thoáng mát, tránh lửa.',
    features: ['Bay hơi nhanh', 'Ít cặn', 'Pha loãng màu đều'],
    uses: ['Pha loãng màu', 'Rửa cọ'],
    packaging: ['Chai 1 lít', 'Can 5 lít', 'Can 18 lít'],
    featured: true,
  },
  {
    id: 'xang-nc',
    name: 'Xăng NC',
    categoryId: 'dung-moi',
    icon: 'solvent',

    short: 'Dung môi NC pha bóng NC, sơn NC.',
    description:
      'Xăng NC (thinner) chuyên dùng pha loãng bóng NC và các loại sơn gốc nitrocellulose, giúp màng sơn phẳng mịn.',
    features: ['Hòa tan tốt NC', 'Giúp màng sơn phẳng mịn'],
    uses: ['Pha bóng NC', 'Vệ sinh dụng cụ NC'],
    packaging: ['Chai 1 lít', 'Can 5 lít', 'Can 18 lít'],
  },
  {
    id: 'bong-pu',
    name: 'Bóng PU',
    categoryId: 'bong-phu',
    icon: 'gloss',

    short: 'Bóng PU 2 thành phần, bền, bóng sâu, chống trầy.',
    description:
      'Lớp bóng phủ PU tạo độ bóng sâu như thủy tinh, chống trầy, chống ố vàng, bảo vệ lớp màu bên dưới.',
    features: ['Bóng sâu, trong', 'Chống trầy xước', 'Chống ố vàng'],
    uses: ['Phủ bảo vệ heo đất', 'Phủ gỗ, đồ gốm'],
    packaging: ['Bộ 1 kg', 'Bộ 4 kg'],
    featured: true,
    badge: 'Chuyên dụng',
  },
  {
    id: 'bong-nc',
    name: 'Bóng NC',
    categoryId: 'bong-phu',
    icon: 'gloss',

    short: 'Bóng NC khô nhanh, dễ thi công.',
    description:
      'Bóng NC một thành phần, khô rất nhanh, dễ phun và quét, phù hợp sản xuất số lượng lớn.',
    features: ['Khô nhanh', 'Dễ thi công', 'Giá kinh tế'],
    uses: ['Phủ bóng heo đất', 'Sản xuất hàng loạt'],
    packaging: ['Lon 1 lít', 'Thùng 5 lít', 'Thùng 18 lít'],
  },
  {
    id: 'keo-tim',
    name: 'Keo tìm',
    categoryId: 'keo-ket-dinh',
    icon: 'glue',

    short: 'Keo kết dính dùng cho khâu hoàn thiện heo đất.',
    description:
      'Keo chuyên dụng cho thợ vẽ heo đất, dùng để dán, rắc kim tuyến, gắn chi tiết trang trí.',
    features: ['Dính chắc', 'Dễ thi công'],
    uses: ['Rắc kim tuyến', 'Gắn chi tiết trang trí'],
    packaging: ['Chai', 'Can'],
  },
  {
    id: 'co-ve-heo',
    name: 'Bộ cọ vẽ heo đất',
    categoryId: 'dung-cu-ve',
    icon: 'brush',

    short: 'Cọ lông mềm đủ cỡ: cọ nền, cọ chi tiết, cọ tô viền.',
    description:
      'Bộ cọ chuyên vẽ heo đất, gốm: đầu cọ mềm, giữ màu tốt, đủ cỡ từ cọ phủ nền đến cọ vẽ nét nhỏ.',
    features: ['Lông mềm, giữ màu', 'Đủ cỡ nét'],
    uses: ['Phủ nền', 'Vẽ chi tiết, viền'],
    packaging: ['Bộ 6 cây', 'Bộ 12 cây'],
    featured: true,
  },
  {
    id: 'but-ve-chi-tiet',
    name: 'Bút & cọ nét chi tiết',
    categoryId: 'dung-cu-ve',
    icon: 'brush',

    short: 'Vẽ mắt, mi, hoa văn nhỏ chuẩn xác.',
    description: 'Bút vẽ và cọ nét siêu nhỏ cho chi tiết khuôn mặt, hoa văn tinh xảo trên heo đất.',
    features: ['Đầu cọ nhỏ nét', 'Dễ điều khiển'],
    uses: ['Vẽ mắt, mặt', 'Hoa văn nhỏ'],
    packaging: ['Cây', 'Bộ 5 cây'],
  },
];
