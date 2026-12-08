import type { ProductSeed } from '@/interface/product';

export const hardwareProducts: ProductSeed[] = [
  {
    id: 'rulo-lan-son-dau',
    name: 'Rulo lăn sơn dầu',
    categoryId: 'dung-cu-son',
    icon: 'roller',
    short: 'Con lăn chuyên sơn dầu, sơn epoxy, không xơ lông, kháng dung môi.',
    description:
      'Rulo lăn sơn dầu lông ngắn chịu dung môi, cho bề mặt phẳng mịn khi sơn dầu, sơn epoxy, sơn gỗ và sắt. Kèm cán lăn và cán nối dài.',
    features: ['Kháng dung môi', 'Không xơ lông', 'Bề mặt sơn phẳng mịn'],
    uses: ['Sơn dầu, sơn epoxy', 'Sơn cửa, sàn'],
    packaging: ['Cái', 'Bộ cán + lô'],
    featured: true,
  },
  {
    id: 'bao-tay-soi',
    name: 'Bao tay sợi & bao tay len',
    categoryId: 'do-nghe',
    icon: 'gloves',
    short: 'Bao tay bảo hộ lao động cho thợ sơn, thợ xây.',
    description:
      'Bao tay sợi, bao tay len phủ cao su chống trơn, bảo vệ tay khi bốc vác vật tư, trát tường, thi công.',
    features: ['Chống trơn', 'Co giãn, êm tay', 'Giá kinh tế mua sỉ'],
    uses: ['Thi công xây dựng', 'Bốc xếp vật tư'],
    packaging: ['Đôi', 'Chục', 'Thùng'],
    featured: true,
  },
  {
    id: 'bao-tay-cao-su',
    name: 'Bao tay cao su chống hóa chất',
    categoryId: 'do-nghe',
    icon: 'gloves',
    short: 'Chống dung môi, hóa chất khi pha sơn.',
    description:
      'Bao tay cao su dày, kháng dung môi và hóa chất, dùng khi pha chế, thi công sơn dầu và vệ sinh dụng cụ.',
    features: ['Kháng dung môi', 'Dày, bền'],
    uses: ['Pha sơn, rửa dụng cụ'],
    packaging: ['Đôi'],
  },
  {
    id: 'co-quet-son',
    name: 'Cọ quét sơn các cỡ',
    categoryId: 'dung-cu-son',
    icon: 'brush',

    short: 'Cọ lông mềm, ít rụng, đủ cỡ từ 1" đến 4".',
    description:
      'Cọ quét sơn lông tổng hợp giữ sơn tốt, đường cọ mịn, ít để lại vệt. Đủ kích cỡ cho thợ sơn tường, cửa và đồ gỗ.',
    features: ['Lông mềm, ít rụng', 'Cán gỗ chắc tay', 'Đủ cỡ 1" – 4"'],
    uses: ['Sơn tường, cửa, đồ gỗ', 'Dặm góc, viền'],
    packaging: ['Cái', 'Bộ 5 cây'],
    featured: true,
  },
  {
    id: 'rulo-lan-son',
    name: 'Rulo lăn sơn',
    categoryId: 'dung-cu-son',
    icon: 'roller',

    short: 'Con lăn bền, thấm sơn đều, nhiều loại lông.',
    description:
      'Rulo lăn sơn tường lông ngắn, lông trung và lông dài cho bề mặt mịn hoặc nhám. Kèm cán lăn, cán nối dài.',
    features: ['Thấm và nhả sơn đều', 'Không xơ lông', 'Có cán nối dài'],
    uses: ['Lăn tường, trần', 'Sơn lót, sơn phủ'],
    packaging: ['Cái', 'Bộ cán + lô'],
  },
  {
    id: 'khay-thung-pha-son',
    name: 'Khay & thùng pha sơn',
    categoryId: 'dung-cu-son',
    icon: 'box',

    short: 'Khay lăn sơn, thùng nhựa pha sơn đủ dung tích.',
    description: 'Dụng cụ đựng và pha sơn tiện lợi, nhựa dày chịu va đập, dễ vệ sinh.',
    features: ['Nhựa dày bền', 'Dễ rửa sạch', 'Nhiều dung tích'],
    uses: ['Pha sơn, đựng sơn lăn'],
    packaging: ['Cái'],
  },
  {
    id: 'bang-keo-giay',
    name: 'Băng keo giấy che sơn',
    categoryId: 'vat-tu-phu',
    icon: 'tape',

    short: 'Dán viền gọn, bóc không để lại keo.',
    description:
      'Băng keo giấy dán che chắn khi sơn, đường viền sắc nét, dễ bóc, không làm hỏng bề mặt.',
    features: ['Dễ xé tay', 'Không để lại keo', 'Nhiều khổ'],
    uses: ['Che viền khi sơn', 'Dán góc, khung cửa'],
    packaging: ['Cuộn 2.4cm', 'Cuộn 4.8cm'],
  },
  {
    id: 'giay-nham',
    name: 'Giấy nhám các độ mịn',
    categoryId: 'vat-tu-phu',
    icon: 'sandpaper',

    short: 'Giấy nhám từ P80 đến P2000 cho tường, gỗ, sắt.',
    description: 'Giấy nhám chà tường, chà gỗ, chà sắt, chà bóng. Hạt mài bền, ít bị tắc nghẽn.',
    features: ['Hạt mài đều, bền', 'Đủ độ mịn P80 – P2000', 'Dùng khô và ướt'],
    uses: ['Chà tường sau bột trét', 'Chà gỗ, sắt, heo đất'],
    packaging: ['Tờ', 'Xấp 50 tờ'],
  },
  {
    id: 'mang-pe-che-phu',
    name: 'Màng PE che phủ',
    categoryId: 'vat-tu-phu',
    icon: 'box',

    short: 'Màng nilon che đồ đạc, sàn nhà khi thi công.',
    description: 'Màng PE mỏng trong, che phủ nội thất, sàn khỏi bụi và sơn bắn.',
    features: ['Khổ rộng', 'Dai, khó rách'],
    uses: ['Che đồ đạc', 'Che sàn, cửa'],
    packaging: ['Cuộn'],
  },
  {
    id: 'silicone-trung-khe',
    name: 'Keo silicone trám khe',
    categoryId: 'keo-silicone',
    icon: 'glue',

    short: 'Chống thấm, trám khe kính, nhôm, vệ sinh.',
    description:
      'Silicone trung tính và acid, bám dính tốt trên kính, nhôm, gạch men, chịu nước và nhiệt.',
    features: ['Chống nước', 'Linh hoạt, không nứt', 'Nhiều màu'],
    uses: ['Trám khe kính, nhôm', 'Nhà vệ sinh, bếp'],
    packaging: ['Tuýp 300 ml'],
    swatches: ['#ffffff', '#1a1a1a', '#ced4da'],
  },
  {
    id: 'keo-dan-da-nang',
    name: 'Keo dán đa năng',
    categoryId: 'keo-silicone',
    icon: 'glue',

    short: 'Dán gỗ, nhựa, kim loại, đá, gạch.',
    description: 'Keo dán chuyên dụng cho công trình và sửa chữa, độ bám dính cao.',
    features: ['Bám dính mạnh', 'Khô nhanh'],
    uses: ['Dán gạch, gỗ, nhựa'],
    packaging: ['Tuýp', 'Hộp'],
  },
  {
    id: 'bay-dao-tret',
    name: 'Bay & dao trét',
    categoryId: 'do-nghe',
    icon: 'tools',

    short: 'Dao trét bột, bay xây, bay inox đủ cỡ.',
    description: 'Dụng cụ trát, trét tường bền bỉ, lưỡi thép không gỉ, cán chắc tay.',
    features: ['Lưỡi inox', 'Cán bọc nhựa'],
    uses: ['Trét bột', 'Trát vữa'],
    packaging: ['Cái'],
  },
  {
    id: 'gang-tay-khau-trang',
    name: 'Bao tay & khẩu trang bảo hộ',
    categoryId: 'do-nghe',
    icon: 'shield',

    short: 'Bảo vệ thợ khi làm việc với sơn, dung môi, bụi.',
    description:
      'Đồ bảo hộ cho thợ sơn, thợ xây: găng tay chống hóa chất, khẩu trang than hoạt tính, kính bảo hộ.',
    features: ['Lọc mùi dung môi', 'Găng chống hóa chất'],
    uses: ['Thi công sơn', 'Pha chế màu'],
    packaging: ['Đôi', 'Hộp'],
  },
];
