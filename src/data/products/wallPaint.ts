import type { ProductSeed } from '@/interface/product';

const whites = ['#ffffff', '#f8f1e4', '#efe6d2', '#e5ecef'];
const warm = ['#f4a261', '#e9c46a', '#e76f51', '#f6bd60'];
const cool = ['#a8dadc', '#8ecae6', '#90be6d', '#b8c0ff'];

export const wallPaintProducts: ProductSeed[] = [
  {
    id: 'son-noi-that-min',
    name: 'Sơn nội thất mịn',
    categoryId: 'son-noi-that',
    brands: [
      'bach-tuyet',
      'kova',
      'mykolor',
      'dulux',
      'jotun',
      'nippon',
      'spec',
      'expo',
      'toa',
      'joton',
    ],
    icon: 'home',

    short: 'Bề mặt mịn lì, lên màu chuẩn, phù hợp phòng khách – phòng ngủ.',
    description:
      'Dòng sơn nội thất phổ thông cho độ phủ tốt, màu sắc đều và mịn. Phù hợp nhà ở, căn hộ, văn phòng cần thi công nhanh, tiết kiệm chi phí.',
    features: [
      'Độ phủ cao, ít hao sơn',
      'Bề mặt mịn lì, ít bám bụi',
      'Ít mùi, khô nhanh',
      'Pha được hàng nghìn màu theo bảng màu',
    ],
    uses: ['Tường & trần nhà trong nhà', 'Căn hộ, phòng khách, phòng ngủ', 'Văn phòng, cửa hàng'],
    packaging: ['5 lít', '18 lít'],
    swatches: [...whites, ...warm],
    featured: true,
    badge: 'Bán chạy',
  },
  {
    id: 'son-noi-that-lau-chui',
    name: 'Sơn nội thất bóng mờ lau chùi',
    categoryId: 'son-noi-that',
    brands: [
      'bach-tuyet',
      'kova',
      'mykolor',
      'dulux',
      'jotun',
      'nippon',
      'spec',
      'expo',
      'toa',
      'joton',
    ],
    icon: 'home',

    short: 'Lớp màng sơn bóng mờ, chùi rửa dễ dàng, chống bám bẩn.',
    description:
      'Dòng sơn cao cấp với màng sơn bền chắc, chịu được lau chùi nhiều lần – lý tưởng cho nhà có trẻ nhỏ, phòng bếp, hành lang.',
    features: [
      'Chùi rửa hiệu quả, giữ tường luôn sạch',
      'Kháng khuẩn, chống nấm mốc nhẹ',
      'Màu bền đẹp theo thời gian',
      'An toàn cho sức khỏe gia đình',
    ],
    uses: ['Phòng bếp, hành lang', 'Phòng trẻ em', 'Nhà hàng, khách sạn'],
    packaging: ['1 lít', '5 lít', '18 lít'],
    swatches: [...whites, ...cool],
  },
  {
    id: 'son-ngoai-that-ben-mau',
    name: 'Sơn ngoại thất bền màu',
    categoryId: 'son-ngoai-that',
    brands: [
      'bach-tuyet',
      'kova',
      'mykolor',
      'dulux',
      'jotun',
      'nippon',
      'spec',
      'expo',
      'toa',
      'joton',
    ],
    icon: 'building',

    short: 'Chịu nắng mưa khắc nghiệt, giữ màu tươi mới nhiều năm.',
    description:
      'Sơn ngoại thất gốc acrylic cho khả năng chống tia UV, chống phai màu và chống kiềm hóa, bảo vệ mặt tiền công trình trước thời tiết nhiệt đới.',
    features: [
      'Chống tia UV, chống phai màu',
      'Chống kiềm hóa, bong tróc',
      'Màng sơn đàn hồi, hạn chế nứt chân chim',
      'Dễ thi công, khô nhanh',
    ],
    uses: ['Mặt tiền nhà phố, biệt thự', 'Tường rào, cổng', 'Nhà xưởng, công trình'],
    packaging: ['5 lít', '18 lít'],
    swatches: [...warm, ...whites],
    featured: true,
    badge: 'Mới',
  },
  {
    id: 'son-ngoai-that-bong',
    name: 'Sơn ngoại thất bóng chống rêu mốc',
    categoryId: 'son-ngoai-that',
    brands: [
      'bach-tuyet',
      'kova',
      'mykolor',
      'dulux',
      'jotun',
      'nippon',
      'spec',
      'expo',
      'toa',
      'joton',
    ],
    icon: 'building',

    short: 'Bóng cao cấp, chống bám bẩn, kháng rêu mốc và tự làm sạch.',
    description:
      'Công nghệ chống bám bẩn giúp nước mưa cuốn trôi bụi, giữ mặt tiền sáng đẹp. Lớp phủ bóng sang trọng cho công trình cao cấp.',
    features: [
      'Hiệu ứng tự làm sạch khi gặp mưa',
      'Kháng rêu mốc, tảo',
      'Độ bóng cao, sang trọng',
      'Bảo vệ bề mặt vượt trội',
    ],
    uses: ['Biệt thự, khách sạn', 'Công trình yêu cầu thẩm mỹ cao'],
    packaging: ['1 lít', '5 lít'],
    swatches: [...cool, ...whites],
  },
  {
    id: 'son-lot-kiem-noi-that',
    name: 'Sơn lót kháng kiềm nội thất',
    categoryId: 'son-lot',
    brands: ['bach-tuyet', 'kova', 'mykolor', 'dulux', 'jotun', 'nippon', 'spec', 'expo', 'toa'],
    icon: 'layers',

    short: 'Chống kiềm, tăng bám dính, giúp màu sơn phủ lên chuẩn hơn.',
    description:
      'Lớp lót bắt buộc để bề mặt tường mới hoặc tường cũ đạt độ bám tốt nhất, ngăn kiềm từ vữa xi măng làm hỏng màu sơn phủ.',
    features: [
      'Kháng kiềm hiệu quả',
      'Tăng độ bám dính cho sơn phủ',
      'Tiết kiệm sơn màu',
      'Màu trắng đục dễ kiểm soát',
    ],
    uses: ['Tường mới trát', 'Tường cũ cần sơn lại'],
    packaging: ['5 lít', '18 lít'],
    swatches: ['#ffffff'],
  },
  {
    id: 'son-lot-kiem-ngoai-that',
    name: 'Sơn lót kháng kiềm ngoại thất',
    categoryId: 'son-lot',
    brands: ['bach-tuyet', 'kova', 'mykolor', 'dulux', 'jotun', 'nippon', 'spec', 'expo', 'toa'],
    icon: 'layers',

    short: 'Lớp lót chịu thời tiết, bảo vệ nền tường ngoài trời.',
    description:
      'Thẩm thấu sâu, chống kiềm và chống muối khoáng, tạo nền vững chắc cho lớp sơn ngoại thất bên ngoài.',
    features: [
      'Chống kiềm, chống muối khoáng',
      'Thẩm thấu sâu, bám dính mạnh',
      'Chịu mưa nắng tốt',
    ],
    uses: ['Mặt tiền', 'Tường rào, tường ngoài trời'],
    packaging: ['5 lít', '18 lít'],
    swatches: ['#ffffff'],
  },
  {
    id: 'chong-tham-mau',
    name: 'Chống thấm màu',
    categoryId: 'chong-tham',
    brands: ['kova', 'mykolor', 'dulux', 'jotun', 'nippon', 'toa'],
    icon: 'waterproof',

    short: 'Vừa chống thấm vừa trang trí, sơn trực tiếp lên tường ngoài.',
    description:
      'Sơn chống thấm pha màu, tạo màng đàn hồi ngăn nước thấm vào tường, giảm hiện tượng loang ố, bong tróc.',
    features: ['Màng đàn hồi, che phủ vết nứt nhỏ', 'Chống thấm tường đứng', 'Có nhiều màu sắc'],
    uses: ['Tường ngoài trời', 'Tường giáp mặt mưa'],
    packaging: ['5 kg', '18 kg'],
    swatches: ['#f8f1e4', '#a8dadc', '#e9c46a', '#cdb4db'],
    featured: true,
  },
  {
    id: 'chong-tham-tron-xi-mang',
    name: 'Chống thấm trộn xi măng',
    categoryId: 'chong-tham',
    brands: ['kova', 'mykolor', 'dulux', 'jotun', 'nippon', 'toa'],
    icon: 'waterproof',

    short: 'Chống thấm 2 thành phần cho sàn mái, nhà vệ sinh, bể nước.',
    description:
      'Hợp chất gốc xi măng polymer, trộn sẵn tỉ lệ, thi công bằng cọ hoặc rulo, tạo lớp chống thấm cứng bền trong môi trường ẩm ướt.',
    features: ['Bám dính tốt trên bê tông', 'Chịu áp lực nước', 'Dùng được cho khu vực ngâm nước'],
    uses: ['Nhà vệ sinh, ban công', 'Sàn mái, bể nước'],
    packaging: ['Bộ 6 kg', 'Bộ 20 kg'],
  },
  {
    id: 'chong-tham-san-mai',
    name: 'Chống thấm sàn mái gốc PU',
    categoryId: 'chong-tham',
    brands: ['kova', 'mykolor', 'dulux', 'jotun', 'nippon', 'toa'],
    icon: 'waterproof',

    short: 'Màng PU đàn hồi cao cho sân thượng, mái bê tông.',
    description:
      'Lớp màng liền mạch, co giãn theo nhiệt độ, chống tia UV, bảo vệ lâu dài cho các khu vực chịu mưa nắng trực tiếp.',
    features: ['Độ đàn hồi cao', 'Chịu UV, chịu nhiệt', 'Màng liền, không mối nối'],
    uses: ['Sân thượng, mái bằng', 'Sê-nô, ban công'],
    packaging: ['5 kg', '20 kg'],
  },
  {
    id: 'bot-tret-noi-that',
    name: 'Bột trét xi măng trong nhà',
    categoryId: 'bot-tret',
    brands: ['bach-tuyet', 'kova', 'mykolor', 'dulux', 'jotun', 'nippon', 'spec', 'expo'],
    icon: 'wall',

    short: 'Làm phẳng mịn tường trong nhà, dễ chà nhám.',
    description:
      'Bột trét gốc xi măng trắng, bám dính tốt, độ mịn cao, tạo bề mặt phẳng trước khi lăn sơn lót và sơn phủ.',
    features: ['Mịn, dễ thi công', 'Dễ chà nhám', 'Bám dính tốt'],
    uses: ['Tường & trần trong nhà'],
    packaging: ['Bao 40 kg'],
  },
  {
    id: 'bot-tret-ngoai-that',
    name: 'Bột trét xi măng ngoài trời',
    categoryId: 'bot-tret',
    brands: ['bach-tuyet', 'kova', 'mykolor', 'dulux', 'jotun', 'nippon', 'spec', 'expo'],
    icon: 'wall',

    short: 'Cường độ cao, chịu thời tiết cho tường ngoài trời.',
    description:
      'Công thức tăng cường polymer, chống nứt, chịu ẩm, đảm bảo bề mặt bền vững trước mưa nắng.',
    features: ['Chịu ẩm, chịu thời tiết', 'Chống nứt chân chim', 'Cường độ bám cao'],
    uses: ['Tường mặt tiền', 'Tường ngoài trời'],
    packaging: ['Bao 40 kg'],
  },
  {
    id: 'son-dau-go-sat',
    name: 'Sơn dầu gỗ & sắt',
    categoryId: 'son-go-sat',
    brands: ['bach-tuyet', 'kova', 'nippon', 'toa', 'joton'],
    icon: 'metal',

    short: 'Màng sơn bóng đẹp cho cửa gỗ, cửa sắt, lan can.',
    description:
      'Sơn dầu alkyd bám dính tốt trên gỗ và kim loại, màu sắc phong phú, độ bóng cao, bền thời tiết.',
    features: ['Bóng đẹp, bền màu', 'Bám dính tốt gỗ – sắt', 'Dễ thi công cọ, rulo, súng phun'],
    uses: ['Cửa gỗ, cửa sắt', 'Lan can, hàng rào', 'Đồ nội thất gỗ'],
    packaging: ['0.8 lít', '3 lít'],
    swatches: ['#ffffff', '#1a1a1a', '#8d6e63', '#c1121f', '#2a6f97'],
  },
  {
    id: 'son-chong-ri',
    name: 'Sơn chống rỉ',
    categoryId: 'son-go-sat',
    brands: ['bach-tuyet', 'kova', 'nippon', 'toa', 'joton'],
    icon: 'metal',

    short: 'Lớp lót chống rỉ, bảo vệ kim loại trước khi sơn phủ.',
    description:
      'Ngăn ngừa oxy hóa trên bề mặt sắt thép, kéo dài tuổi thọ của kết cấu và lớp sơn phủ bên ngoài.',
    features: ['Chống rỉ hiệu quả', 'Khô nhanh', 'Bám dính tốt trên thép'],
    uses: ['Khung sắt, mái tôn', 'Kết cấu thép'],
    packaging: ['0.8 lít', '3 lít', '17.5 lít'],
    swatches: ['#c1121f', '#6c757d'],
  },
  {
    id: 'son-epoxy-san',
    name: 'Sơn epoxy sàn nhà xưởng',
    categoryId: 'son-san',
    brands: ['kova', 'jotun', 'nippon'],
    icon: 'floor',

    short: 'Chịu mài mòn, chịu tải, dễ vệ sinh cho sàn công nghiệp.',
    description:
      'Hệ sơn epoxy 2 thành phần tạo bề mặt phẳng bóng, kháng hóa chất nhẹ, chống bụi – phù hợp nhà xưởng, bãi xe, kho.',
    features: ['Chịu mài mòn, chịu tải', 'Chống bụi, dễ vệ sinh', 'Kháng dầu, hóa chất nhẹ'],
    uses: ['Nhà xưởng, kho bãi', 'Bãi đỗ xe, garage'],
    packaging: ['Bộ 5 kg', 'Bộ 20 kg'],
    swatches: ['#2a9d8f', '#adb5bd', '#e9c46a', '#e63946'],
    badge: 'Công trình',
  },
];
