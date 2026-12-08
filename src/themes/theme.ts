import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: { main: '#d62828', dark: '#b01e1e', contrastText: '#fff' },
    secondary: { main: '#14213d' },
    background: { default: '#ffffff' },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: "'Be Vietnam Pro', system-ui, sans-serif",
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999, paddingInline: 24 } },
    },
    MuiTextField: { defaultProps: { variant: 'outlined', fullWidth: true } },
  },
});
