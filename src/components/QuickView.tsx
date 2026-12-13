import CallIcon from '@mui/icons-material/Call';
import ChatIcon from '@mui/icons-material/Chat';
import CloseIcon from '@mui/icons-material/Close';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import { CONTACT } from '@/config/site';
import { ROUTES } from '@/constant/routes';
import { getBrand } from '@/data/brands';
import type { ShopItem } from '@/data/shopItems';
import { askShopOnZalo, inquiryText } from '@/utils/inquiry';

import BrandLogo from './BrandLogo';
import ProductIcon from './ProductIcon';

function Body({ item, onClose }: { item: ShopItem; onClose: () => void }) {
  const brand = item.brandId ? getBrand(item.brandId) : undefined;
  const [vi, setVi] = useState(0);
  const [size, setSize] = useState('');
  const v = item.variants[vi] ?? item.variants[0];
  const chosenSize = v?.sizes.includes(size) ? size : '';
  const hasVariants = item.variants.some((x) => x.label);

  return (
    <div className="relative">
      <IconButton
        aria-label="Đóng"
        onClick={onClose}
        sx={{ position: 'absolute', top: 8, right: 8, zIndex: 1, bgcolor: '#fff8' }}
      >
        <CloseIcon />
      </IconButton>
      <div className="from-cream to-line relative flex h-40 items-center justify-center bg-linear-to-br">
        <div className="grid-bg absolute inset-0 opacity-50" />
        {brand && item.kind && brand.logos?.[item.kind] ? (
          <BrandLogo brand={brand} kind={item.kind} className="relative h-16" />
        ) : (
          <ProductIcon name={item.icon} sx={{ fontSize: 72 }} className="relative" />
        )}
        <span className="text-ink/45 absolute right-3 bottom-2 text-[10px]">Ảnh đang cập nhật</span>
      </div>
      <div className="space-y-4 p-5">
        <div>
          <p className="text-ink/50 text-xs font-bold tracking-wider uppercase">
            {brand ? `${brand.name} · ` : ''}
            {item.categoryName}
          </p>
          <h2 className="mt-1 text-xl leading-snug font-bold">{item.name}</h2>
          {item.blurb && <p className="text-ink/60 mt-1 text-sm">{item.blurb}</p>}
        </div>

        {hasVariants && (
          <div>
            <p className="mb-2 text-xs font-bold tracking-wider uppercase">Màu / phiên bản</p>
            <div className="flex flex-wrap gap-2">
              {item.variants.map((x, i) => (
                <button
                  key={x.label}
                  type="button"
                  onClick={() => setVi(i)}
                  className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${i === vi ? 'bg-ink text-paper border-ink' : 'border-line hover:border-ink'}`}
                >
                  {x.label || 'Mặc định'}
                </button>
              ))}
            </div>
          </div>
        )}
        {v && v.sizes.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-bold tracking-wider uppercase">Quy cách</p>
            <div className="flex flex-wrap gap-2">
              {v.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s === chosenSize ? '' : s)}
                  className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${s === chosenSize ? 'bg-ink text-paper border-ink' : 'border-line hover:border-ink'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="bg-cream rounded-xl p-3 text-sm">
          <b>Giá:</b> liên hệ báo giá – nhận giá nhanh qua Zalo hoặc điện thoại.
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => askShopOnZalo(inquiryText(item, v?.label, chosenSize))}
            className="bg-ink text-paper inline-flex h-12 items-center justify-center gap-2 rounded-full font-semibold"
          >
            <ChatIcon sx={{ fontSize: 20 }} /> Hỏi giá qua Zalo
          </button>
          <a
            href={`tel:${CONTACT.phoneRaw}`}
            className="border-ink inline-flex h-12 items-center justify-center gap-2 rounded-full border font-semibold"
          >
            <CallIcon sx={{ fontSize: 20 }} /> Gọi {CONTACT.phone}
          </a>
        </div>
        <p className="text-ink/50 text-xs">
          Nội dung hỏi giá được sao chép sẵn – chỉ cần dán vào Zalo.{' '}
          {item.href && (
            <Link to={item.href} className="underline">
              Xem trang chi tiết
            </Link>
          )}
          {!item.href && (
            <Link to={ROUTES.contact} className="underline">
              Liên hệ cửa hàng
            </Link>
          )}
        </p>
      </div>
    </div>
  );
}

/** Xem nhanh một mặt hàng: chọn phiên bản/quy cách rồi gửi yêu cầu báo giá. */
export default function QuickView({
  item,
  onClose,
}: {
  item: ShopItem | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={!!item} onClose={onClose} fullWidth maxWidth="sm" scroll="body">
      {item && <Body key={item.id} item={item} onClose={onClose} />}
    </Dialog>
  );
}
