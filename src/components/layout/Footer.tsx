import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CallIcon from '@mui/icons-material/Call';
import EmailIcon from '@mui/icons-material/Email';
import PlaceIcon from '@mui/icons-material/Place';
import { Link } from 'react-router-dom';

import { CONTACT, SITE } from '@/config/site';
import { NAV_ITEMS, ROUTES } from '@/constant/routes';
import { groups } from '@/data/groups';

import Logo from '../Logo';

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed">
            {SITE.slogan}. Sơn nhà, vật tư xây dựng và nguyên liệu vẽ heo đất – đủ bộ, đủ màu, giá
            tốt.
          </p>
        </div>
        <div>
          <h4 className="mb-4 font-bold text-white">Điều hướng</h4>
          <ul className="space-y-2 text-sm">
            {NAV_ITEMS.map((i) => (
              <li key={i.to}>
                <Link to={i.to} className="hover:text-gold">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-bold text-white">Ngành hàng</h4>
          <ul className="space-y-2 text-sm">
            {groups.map((g) => (
              <li key={g.id}>
                <Link to={`${ROUTES.products}?group=${g.id}`} className="hover:text-gold">
                  {g.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-bold text-white">Liên hệ</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2">
              <PlaceIcon fontSize="small" className="text-gold" /> {CONTACT.address}
            </li>
            <li className="flex gap-2">
              <CallIcon fontSize="small" className="text-gold" />{' '}
              <a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a>
            </li>
            <li className="flex gap-2">
              <EmailIcon fontSize="small" className="text-gold" /> {CONTACT.email}
            </li>
            <li className="flex gap-2">
              <AccessTimeIcon fontSize="small" className="text-gold" /> {CONTACT.hours}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {SITE.name}. Bảo lưu mọi quyền.
      </div>
    </footer>
  );
}
