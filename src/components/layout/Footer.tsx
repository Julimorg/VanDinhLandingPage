import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CallIcon from '@mui/icons-material/Call';
import EmailIcon from '@mui/icons-material/Email';
import PlaceIcon from '@mui/icons-material/Place';
import { Link } from 'react-router-dom';

import { CONTACT, SITE } from '@/config/site';
import { NAV_ITEMS } from '@/constant/routes';
import { getBrandsByKind, sortByPopularity } from '@/data/brands';
import { getGroupsByEdition } from '@/data/groups';
import { useEdition } from '@/hooks/useEdition';

import Logo from '../Logo';

export default function Footer() {
  const { edition, routes } = useEdition();
  return (
    <footer className="bg-night text-white/70">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed">
            {edition === 'main'
              ? `${SITE.slogan}. Dulux, Jotun, MyKolor… cùng bột trét, lăn sơn, cọ, bao tay và vật tư công trình.`
              : 'Chuyên vật tư vẽ heo đất: nhũ, Kamai, kim tuyến, xăng nhật, xăng NC, bóng PU, bóng NC, keo tìm.'}
          </p>
        </div>
        <div>
          <h4 className="mb-4 font-bold text-white">Điều hướng</h4>
          <ul className="space-y-2 text-sm">
            {NAV_ITEMS[edition].map((i) => (
              <li key={i.to}>
                <Link to={i.to} className="hover:text-white">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-bold text-white">
            {edition === 'main' ? 'Hãng sơn' : 'Danh mục'}
          </h4>
          <ul className="space-y-2 text-sm">
            {edition === 'main'
              ? sortByPopularity(getBrandsByKind('paint'), 'paint')
                  .slice(0, 6)
                  .map((b) => (
                    <li key={b.id}>
                      <Link to={`${routes.products}?brand=${b.id}`} className="hover:text-white">
                        {b.name}
                      </Link>
                    </li>
                  ))
              : getGroupsByEdition('piggy').map((g) => (
                  <li key={g.id}>
                    <Link to={routes.products} className="hover:text-white">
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
              <PlaceIcon fontSize="small" /> {CONTACT.address}
            </li>
            <li className="flex gap-2">
              <CallIcon fontSize="small" /> <a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a>
            </li>
            <li className="flex gap-2">
              <EmailIcon fontSize="small" /> {CONTACT.email}
            </li>
            <li className="flex gap-2">
              <AccessTimeIcon fontSize="small" /> {CONTACT.hours}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/40">
        © {new Date().getFullYear()} {SITE.name}. Bảo lưu mọi quyền.
      </div>
    </footer>
  );
}
