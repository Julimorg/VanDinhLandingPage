import CssBaseline from '@mui/material/CssBaseline';
import type { ReactNode } from 'react';
import { BrowserRouter } from 'react-router-dom';

/** Global providers. MUI ThemeProvider lives in each edition layout (light / dark). */
export default function AppProvider({ children }: { children: ReactNode }) {
  return (
    <BrowserRouter>
      <CssBaseline />
      {children}
    </BrowserRouter>
  );
}
