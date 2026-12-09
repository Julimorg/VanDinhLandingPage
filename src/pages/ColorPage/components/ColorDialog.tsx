import ChatIcon from '@mui/icons-material/Chat';
import CheckIcon from '@mui/icons-material/Check';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import { useState } from 'react';

import { CONTACT } from '@/config/site';
import type { PaintColor } from '@/interface/product';
import { hexToRgb } from '@/utils/color';

interface Props {
  color: PaintColor | null;
  brandName: string;
  collectionName: string;
  onClose: () => void;
}

export default function ColorDialog({ color, brandName, collectionName, onClose }: Props) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    if (!color) return;
    await navigator.clipboard?.writeText(color.hex.toUpperCase());
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <Dialog
      open={!!color}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{ paper: { sx: { borderRadius: 4, overflow: 'hidden' } } }}
    >
      {color && (
        <>
          <div className="h-48" style={{ background: color.hex }} />
          <div className="space-y-4 p-6">
            <div>
              <p className="text-ink/50 text-xs font-semibold tracking-widest uppercase">
                {brandName} · {collectionName}
              </p>
              <h3 className="mt-1 text-2xl font-black">{color.name}</h3>
              <p className="text-ink/60">
                Mã màu: <b className="text-ink">{color.code}</b>
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-cream rounded-xl p-3">
                <dt className="text-ink/50">HEX</dt>
                <dd className="font-bold">{color.hex.toUpperCase()}</dd>
              </div>
              <div className="bg-cream rounded-xl p-3">
                <dt className="text-ink/50">RGB</dt>
                <dd className="font-bold">{hexToRgb(color.hex).join(', ')}</dd>
              </div>
            </dl>
            <p className="text-ink/50 text-xs">
              Màu hiển thị trên màn hình chỉ mang tính tham khảo, có thể khác màu sơn thực tế. Vui
              lòng xem bảng màu mẫu tại cửa hàng.
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button
                variant="outlined"
                onClick={copy}
                startIcon={copied ? <CheckIcon /> : <ContentCopyIcon />}
              >
                {copied ? 'Đã chép' : 'Chép mã HEX'}
              </Button>
              <Button
                variant="contained"
                href={CONTACT.zalo}
                target="_blank"
                rel="noreferrer"
                startIcon={<ChatIcon />}
              >
                Hỏi pha màu này
              </Button>
            </div>
          </div>
        </>
      )}
    </Dialog>
  );
}
