import type { Feature, Step } from '@/interface/shop';

export const features: Feature[] = [
  {
    icon: 'stock',
    title: 'Đa dạng mặt hàng',
    description:
      'Từ sơn nhà, vật tư xây dựng đến nguyên liệu vẽ heo đất – gom đủ một chỗ, thợ khỏi chạy nhiều nơi.',
  },
  {
    icon: 'quality',
    title: 'Hàng chính hãng',
    description:
      'Nhập từ nhà sản xuất uy tín, rõ nguồn gốc, đúng chủng loại – chất lượng ổn định từng lô.',
  },
  {
    icon: 'price',
    title: 'Giá sỉ – lẻ hợp lý',
    description: 'Chiết khấu hấp dẫn cho thợ, xưởng vẽ heo đất, nhà thầu mua số lượng lớn.',
  },
  {
    icon: 'color',
    title: 'Pha màu theo yêu cầu',
    description: 'Pha đúng mã màu khách chọn, hỗ trợ phối màu nhũ – Kamai – kim tuyến cho heo đất.',
  },
  {
    icon: 'advice',
    title: 'Tư vấn tận tâm',
    description: 'Chọn đúng loại sơn, đúng quy trình thi công, tính định mức để tiết kiệm chi phí.',
  },
  {
    icon: 'delivery',
    title: 'Giao hàng nhanh',
    description: 'Giao tận công trình, tận xưởng trong khu vực – đảm bảo tiến độ thi công.',
  },
];

export const orderSteps: Step[] = [
  { title: 'Liên hệ tư vấn', description: 'Gọi điện, nhắn Zalo hoặc ghé cửa hàng để nói nhu cầu.' },
  {
    title: 'Chọn sản phẩm & màu',
    description: 'Được tư vấn loại sơn, định mức và chọn màu phù hợp.',
  },
  { title: 'Báo giá nhanh', description: 'Nhận báo giá rõ ràng, minh bạch theo số lượng.' },
  {
    title: 'Giao hàng tận nơi',
    description: 'Hàng được đóng gói cẩn thận và giao đến công trình, xưởng.',
  },
];

export const commitments = [
  'Hàng đúng chủng loại, rõ nguồn gốc',
  'Tư vấn trung thực, không bán dư thừa',
  'Hỗ trợ đổi trả khi hàng lỗi do nhà sản xuất',
  'Giá cạnh tranh cho khách mua sỉ và khách quen',
];

export const storyParagraphs = [
  'Cửa hàng của chúng tôi bắt đầu từ một tiệm sơn nhỏ phục vụ bà con trong khu dân cư. Càng ngày, nhu cầu của khách càng đa dạng: từ chủ nhà cần sơn tường, thợ xây cần vật tư, cho đến các xưởng vẽ heo đất cần màu nhũ, kim tuyến và bóng phủ.',
  'Hôm nay, chúng tôi là nhà phân phối nhiều dòng sơn và vật tư, tập trung vào hai nhóm hàng chính: sơn nhà – công trình và nguyên liệu cho nghề vẽ heo đất. Mỗi mặt hàng đều được chọn lọc kỹ để thợ yên tâm về chất lượng.',
  'Chúng tôi tin rằng một lon sơn tốt không chỉ làm đẹp ngôi nhà mà còn giúp người thợ làm nghề thuận lợi và có thu nhập tốt hơn.',
];
