import CallIcon from '@mui/icons-material/Call';
import ChatIcon from '@mui/icons-material/Chat';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';

import { CONTACT, PRICE_NOTE } from '@/config/site';
import { getBrand } from '@/data/brands';
import { getCategory, getGroup } from '@/data/groups';
import type { Product } from '@/interface/product';

export default function ProductInfo({ product }: { product: Product }) {
  const category = getCategory(product.categoryId);
  const group = getGroup(product.group);
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <Chip size="small" color="primary" label={group?.name} />
        <Chip size="small" variant="outlined" label={category?.name} />
      </div>
      <h1 className="mt-4 text-3xl font-bold md:text-5xl">{product.name}</h1>
      <p className="text-ink/70 mt-4 text-lg">{product.short}</p>
      <p className="text-ink/75 mt-4 leading-relaxed">{product.description}</p>

      {product.brands && (
        <div className="mt-6">
          <h3 className="mb-2 font-bold">Hãng sơn có sẵn</h3>
          <div className="flex flex-wrap gap-2">
            {product.brands.map((b) => (
              <Chip key={b} variant="outlined" label={getBrand(b)?.name} />
            ))}
          </div>
        </div>
      )}

      <h3 className="mt-8 mb-3 font-bold">Đặc điểm nổi bật</h3>
      <ul className="space-y-2">
        {product.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm md:text-base">
            <CheckCircleIcon fontSize="small" color="primary" className="mt-0.5" /> {f}
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="mb-2 font-bold">Ứng dụng</h3>
          <ul className="text-ink/75 list-disc space-y-1 pl-5 text-sm">
            {product.uses.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-2 font-bold">Quy cách đóng gói</h3>
          <div className="flex flex-wrap gap-2">
            {product.packaging.map((p) => (
              <Chip key={p} label={p} variant="outlined" />
            ))}
          </div>
        </div>
      </div>

      <div className="bg-cream mt-10 rounded-3xl p-5">
        <p className="text-ink/60 text-sm">Giá tham khảo</p>
        <p className="text-2xl font-black">{product.price ?? 'Liên hệ báo giá'}</p>
        <p className="text-ink/55 mt-1 text-xs">{PRICE_NOTE}</p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <Button
            variant="contained"
            size="large"
            href={`tel:${CONTACT.phoneRaw}`}
            startIcon={<CallIcon />}
          >
            Gọi {CONTACT.phone}
          </Button>
          <Button
            variant="outlined"
            size="large"
            href={CONTACT.zalo}
            target="_blank"
            rel="noreferrer"
            startIcon={<ChatIcon />}
          >
            Hỏi qua Zalo
          </Button>
        </div>
      </div>
    </div>
  );
}
