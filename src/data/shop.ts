import type { Feature, Step } from '@/interface/shop';

export const features: Feature[] = [
  {
    icon: 'stock',
    title: 'Nhiều hãng, đủ dòng',
    description:
      'Dulux, Jotun, MyKolor, Nippon, Bạch Tuyết, Kova… – so sánh và chọn hãng phù hợp ngân sách ngay tại một địa chỉ.',
  },
  {
    icon: 'quality',
    title: 'Hàng chính hãng',
    description: 'Nhập từ nhà sản xuất và nhà phân phối uy tín, rõ nguồn gốc, đúng chủng loại.',
  },
  {
    icon: 'price',
    title: 'Giá sỉ – lẻ hợp lý',
    description: 'Chiết khấu cho thợ, nhà thầu và khách mua số lượng lớn.',
  },
  {
    icon: 'color',
    title: 'Pha màu theo bảng màu',
    description: 'Pha đúng mã màu theo bảng màu của hãng, đồng nhất giữa các lần mua.',
  },
  {
    icon: 'advice',
    title: 'Tư vấn định mức',
    description: 'Chọn đúng dòng sơn, đúng quy trình, tính số lượng vừa đủ để tiết kiệm chi phí.',
  },
  {
    icon: 'delivery',
    title: 'Giao hàng tận công trình',
    description: 'Giao nhanh trong khu vực, đảm bảo tiến độ thi công.',
  },
];

export const orderSteps: Step[] = [
  { title: 'Liên hệ tư vấn', description: 'Gọi điện, nhắn Zalo hoặc ghé cửa hàng để nói nhu cầu.' },
  { title: 'Chọn hãng & màu', description: 'Được tư vấn hãng sơn, định mức và chọn màu phù hợp.' },
  { title: 'Báo giá nhanh', description: 'Nhận báo giá rõ ràng, minh bạch theo số lượng.' },
  {
    title: 'Giao hàng tận nơi',
    description: 'Hàng được đóng gói cẩn thận và giao đến công trình.',
  },
];

export const commitments = [
  'Hàng đúng chủng loại, rõ nguồn gốc',
  'Tư vấn trung thực, không bán dư thừa',
  'Hỗ trợ đổi trả khi hàng lỗi do nhà sản xuất',
  'Giá cạnh tranh cho khách mua sỉ và khách quen',
];

export const storyParagraphs = [
  'Vạn Dinh bắt đầu từ một tiệm sơn nhỏ phục vụ bà con trong khu dân cư. Nhu cầu của khách ngày một đa dạng: chủ nhà cần sơn tường, thợ cần vật tư công trình, và các xưởng vẽ heo đất cần nguyên liệu chuyên dụng.',
  'Hôm nay, Vạn Dinh là đại lý phân phối sơn nước của nhiều hãng phổ biến tại Việt Nam, cùng bột trét, dụng cụ sơn và vật tư công trình. Song song đó, cửa hàng có mảng riêng cho vật tư vẽ heo đất.',
  'Chúng tôi tin một lon sơn tốt không chỉ làm đẹp ngôi nhà mà còn giúp người thợ thi công thuận lợi và yên tâm về chất lượng.',
];

export const piggySteps: Step[] = [
  { title: 'Làm nền', description: 'Phủ màu Kamai hoặc nhũ làm lớp nền đồng đều cho thân heo.' },
  {
    title: 'Vẽ chi tiết',
    description: 'Dùng cọ nét vẽ mắt, mặt, hoa văn; pha loãng bằng xăng nhật khi cần.',
  },
  {
    title: 'Điểm kim tuyến',
    description: 'Quét keo tìm rồi rắc kim tuyến để tạo hiệu ứng lấp lánh.',
  },
  {
    title: 'Phủ bóng',
    description: 'Hoàn thiện bằng bóng PU hoặc bóng NC để bảo vệ và tăng độ bóng.',
  },
];
