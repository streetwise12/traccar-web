import { useMemo } from 'react';
import { createTheme } from '@mui/material/styles';
import palette from './palette';
import dimensions from './dimensions';
import components from './components';

export default (server, darkMode, direction) =>
  useMemo(
    () =>
      createTheme({
        typography: {
          fontFamily: "'Manrope Variable',Segoe UI,Helvetica Neue,Arial,sans-serif",
          fontWeightMedium: 600,
          fontWeightBold: 800,
          h6: { fontWeight: 800, letterSpacing: '-0.01em' },
          button: { textTransform: 'none', fontWeight: 700, letterSpacing: 0 },
        },
        shape: { borderRadius: 14 },
        palette: palette(server, darkMode),
        direction,
        dimensions,
        components,
      }),
    [server, darkMode, direction],
  );
