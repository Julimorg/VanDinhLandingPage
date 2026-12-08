import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

import { ROUTES } from '@/constant/routes';
import Seo from '@/seo/Seo';

export default function NotFoundPage() {
  return (
    <section className="container-x grid min-h-[80vh] place-items-center pt-24 text-center">
      <Seo title="Không tìm thấy trang" />
      <div>
        <div className="text-gradient font-display text-8xl font-extrabold">404</div>
        <p className="text-ink/70 mt-2 text-lg">Trang bạn tìm không tồn tại.</p>
        <Button component={Link} to={ROUTES.home} variant="contained" sx={{ mt: 3 }}>
          Về trang chủ
        </Button>
      </div>
    </section>
  );
}
