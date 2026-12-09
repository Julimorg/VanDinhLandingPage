import { createTheme, type ThemeOptions } from '@mui/material/styles';

const base: ThemeOptions = {
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: "'Roboto', system-ui, sans-serif",
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999, paddingInline: 24 } },
    },
    MuiTextField: { defaultProps: { variant: 'outlined', fullWidth: true } },
  },
};

export const lightTheme = createTheme({
  ...base,
  palette: {
    mode: 'light',
    primary: { main: '#0a0a0a', contrastText: '#fff' },
    secondary: { main: '#525252' },
    background: { default: '#ffffff', paper: '#ffffff' },
  },
});

export const piggyTheme = createTheme({
  ...base,
  palette: {
    mode: 'light',
    primary: { main: '#c2410c', dark: '#9a3412', contrastText: '#fff' },
    secondary: { main: '#2d1f17' },
    background: { default: '#fffdfa', paper: '#fffdfa' },
  },
});
