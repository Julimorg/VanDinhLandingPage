# Sơn Văn Đỉnh – Landing Website

React 19 + Vite + TypeScript + Tailwind CSS v4 + Material UI + Three.js + anime.js.

```bash
npm install
npm run dev        # chạy dev
npm run build      # build production
npm run lint       # eslint
npm run format     # prettier
```

- Thông tin cửa hàng (SĐT, địa chỉ, Zalo...): `src/config/site.ts`
- Danh mục & sản phẩm: `src/data/groups.ts`, `src/data/products/*`
- Mỗi trang: `src/pages/<Page>/<Page>.tsx` + `components/`

## Hình ảnh (`public/images`)
- `brands/paint/` – logo các hãng sơn nước (Dulux, Jotun, MyKolor, Nippon, Kova, TOA)
- `brands/putty/` – logo hãng bột trét (Dulux, Maxilite)
- Hãng chưa có file logo sẽ hiển thị tên chữ. Thêm logo: bỏ file vào đúng thư mục rồi khai báo `logos` trong `src/data/brands.ts`.
