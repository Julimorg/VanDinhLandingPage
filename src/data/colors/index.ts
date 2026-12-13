import type { ColorBrand } from '@/interface/product';
import { parseColors } from '@/utils/color';

/**
 * Danh sách bảng màu theo hãng. Dữ liệu màu được tải theo yêu cầu (lazy) để trang nhẹ.
 * Thêm hãng mới: tạo file dữ liệu 'mã|tên|hex' rồi khai báo ở đây.
 */
export const colorBrands: ColorBrand[] = [
  {
    id: 'mykolor',
    name: 'MyKolor',
    source: { label: 'mykolor.com', url: 'https://mykolor.com/danh-sach-bang-mau/' },
    collections: [
      {
        id: 'grand',
        name: 'MyKolor Grand',
        description: 'Bảng màu dòng Grand',
        load: () => import('./mykolor').then((m) => parseColors(m.mykolorGrand)),
      },
      {
        id: 'nana',
        name: 'MyKolor Nana',
        description: 'Bảng màu dòng Nana',
        load: () => import('./mykolor').then((m) => parseColors(m.mykolorNana)),
      },
      {
        id: 'passion',
        name: 'MyKolor Passion',
        description: 'Bảng màu dòng Passion',
        load: () => import('./mykolor').then((m) => parseColors(m.mykolorPassion)),
      },
      {
        id: 'touch',
        name: 'MyKolor Touch',
        description: 'Bảng màu dòng Touch',
        load: () => import('./mykolor').then((m) => parseColors(m.mykolorTouch)),
      },
    ],
  },
  {
    id: 'jotun',
    name: 'Jotun',
    source: {
      label: 'jotun.com',
      url: 'https://www.jotun.com/vn-en/decorative/interior/colours/colourcards/our-most-beautiful-colours',
    },
    collections: [
      {
        id: 'interior',
        name: 'Nội thất – 128 màu đẹp nhất',
        description: 'Our Most Beautiful Colours',
        load: () => import('./jotun').then((m) => parseColors(m.jotunInterior)),
      },
    ],
  },
  {
    id: 'atm',
    name: 'ATM',
    collections: [
      {
        id: 'spray',
        name: 'Sơn phun thông dụng',
        description: 'Bảng màu sơn xịt ATM + Hi-Temp',
        load: () => import('./atm').then((m) => parseColors(m.atmSpray)),
      },
      {
        id: 'fluorescent',
        name: 'Sơn phản quang',
        description: 'Fluorescent',
        load: () => import('./atm').then((m) => parseColors(m.atmFluorescent)),
      },
      {
        id: 'primer',
        name: 'Sơn lót chống rỉ',
        description: 'Anti-Rust Primer',
        load: () => import('./atm').then((m) => parseColors(m.atmPrimer)),
      },
      {
        id: 'motorcycle',
        name: 'Sơn xe máy & nhũ',
        description: 'Motorcycle Re-Spray, Gold, Candy',
        load: () => import('./atm').then((m) => parseColors(m.atmMotorcycle)),
      },
    ],
  },
  {
    id: 'bach-tuyet',
    name: 'Bạch Tuyết',
    collections: [
      // TODO: bổ sung bảng màu Bạch Tuyết (file 'mã|tên|hex') khi có catalogue.
      {
        id: 'catalogue',
        name: 'Bảng màu Bạch Tuyết',
        description: 'Đang cập nhật',
        load: () => Promise.resolve([]),
      },
    ],
  },
];

export const getColorBrand = (id: string) => colorBrands.find((b) => b.id === id);
