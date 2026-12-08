import CallIcon from '@mui/icons-material/Call';
import ChatIcon from '@mui/icons-material/Chat';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';

import { CONTACT } from '@/config/site';
import { useScrolled } from '@/hooks/useScrollPosition';

export default function FloatingContact() {
  const scrolled = useScrolled(400);
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-center gap-3 md:right-6 md:bottom-6">
      <Tooltip title="Lên đầu trang" placement="left">
        <Fab
          size="small"
          aria-label="Lên đầu trang"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          sx={{
            bgcolor: '#14213d',
            color: '#fff',
            transition: '.3s',
            opacity: scrolled ? 1 : 0,
            pointerEvents: scrolled ? 'auto' : 'none',
            '&:hover': { bgcolor: '#0b1226' },
          }}
        >
          <KeyboardArrowUpIcon />
        </Fab>
      </Tooltip>
      <Tooltip title="Chat Zalo" placement="left">
        <Fab color="info" aria-label="Zalo" href={CONTACT.zalo} target="_blank" rel="noreferrer">
          <ChatIcon />
        </Fab>
      </Tooltip>
      <Tooltip title={`Gọi ${CONTACT.phone}`} placement="left">
        <Fab
          color="primary"
          aria-label="Gọi điện"
          href={`tel:${CONTACT.phoneRaw}`}
          className="animate-pulse"
        >
          <CallIcon />
        </Fab>
      </Tooltip>
    </div>
  );
}
