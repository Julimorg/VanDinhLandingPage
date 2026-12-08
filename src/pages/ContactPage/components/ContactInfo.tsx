import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CallIcon from '@mui/icons-material/Call';
import ChatIcon from '@mui/icons-material/Chat';
import EmailIcon from '@mui/icons-material/Email';
import FacebookIcon from '@mui/icons-material/Facebook';
import PlaceIcon from '@mui/icons-material/Place';

import { CONTACT } from '@/config/site';

const rows = [
  { icon: <PlaceIcon />, label: 'Địa chỉ', value: CONTACT.address },
  {
    icon: <CallIcon />,
    label: 'Điện thoại',
    value: CONTACT.phone,
    href: `tel:${CONTACT.phoneRaw}`,
  },
  { icon: <ChatIcon />, label: 'Zalo', value: CONTACT.phone, href: CONTACT.zalo },
  { icon: <EmailIcon />, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: <FacebookIcon />, label: 'Facebook', value: 'Fanpage cửa hàng', href: CONTACT.facebook },
  { icon: <AccessTimeIcon />, label: 'Giờ mở cửa', value: CONTACT.hours },
];

export default function ContactInfo() {
  return (
    <div className="space-y-4">
      {rows.map((r) => {
        const body = (
          <>
            <div className="bg-brand-600 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white">
              {r.icon}
            </div>
            <div>
              <div className="text-ink/50 text-xs font-semibold tracking-wide uppercase">
                {r.label}
              </div>
              <div className="font-semibold">{r.value}</div>
            </div>
          </>
        );
        const cls =
          'flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-4 transition hover:shadow-lg';
        return r.href ? (
          <a
            key={r.label}
            href={r.href}
            target={r.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            className={cls}
          >
            {body}
          </a>
        ) : (
          <div key={r.label} className={cls}>
            {body}
          </div>
        );
      })}
    </div>
  );
}
