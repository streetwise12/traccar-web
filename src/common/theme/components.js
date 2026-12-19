import { alpha } from '@mui/material/styles';

export default {
  MuiUseMediaQuery: {
    defaultProps: {
      noSsr: true,
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: alpha(theme.palette.text.primary, 0.04),
        borderRadius: 999,
        paddingLeft: 6,
        '& fieldset': {
          borderColor: 'transparent',
        },
        '&:hover fieldset': {
          borderColor: alpha(theme.palette.secondary.main, 0.5),
        },
        '&.Mui-focused': {
          backgroundColor: theme.palette.background.paper,
        },
        '&.MuiInputBase-multiline': {
          borderRadius: 18,
        },
      }),
    },
  },
  MuiSelect: {
    styleOverrides: {
      select: { paddingLeft: 14 },
    },
  },
  MuiInputLabel: {
    styleOverrides: {
      root: { fontWeight: 600 },
    },
  },
  MuiButton: {
    defaultProps: {
      disableElevation: true,
    },
    styleOverrides: {
      root: {
        borderRadius: 999,
        paddingLeft: 22,
        paddingRight: 22,
      },
      sizeMedium: {
        height: '42px',
      },
      containedPrimary: ({ theme }) => ({
        backgroundColor: theme.palette.secondary.main,
        color: theme.palette.secondary.contrastText,
        '&:hover': {
          backgroundColor: theme.palette.secondary.dark,
        },
      }),
    },
  },
  MuiFab: {
    styleOverrides: {
      root: { borderRadius: 18 },
    },
  },
  MuiIconButton: {
    styleOverrides: {
      root: { borderRadius: 12 },
    },
  },
  MuiAppBar: {
    defaultProps: {
      elevation: 0,
    },
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: theme.palette.primary.main,
        backgroundImage: 'none',
        color: theme.palette.primary.contrastText,
      }),
    },
  },
  MuiDrawer: {
    styleOverrides: {
      paper: ({ theme }) => ({
        backgroundImage: 'none',
        borderRight: `1px solid ${theme.palette.divider}`,
      }),
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: { backgroundImage: 'none' },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: { borderRadius: 22 },
    },
  },
  MuiDialog: {
    styleOverrides: {
      paper: { borderRadius: 24 },
    },
  },
  MuiMenu: {
    styleOverrides: {
      paper: { borderRadius: 16, marginTop: 4 },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: { fontWeight: 700 },
    },
  },
  MuiListItemButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        '&.Mui-selected': {
          backgroundColor: alpha(theme.palette.secondary.main, 0.14),
          '&:hover': {
            backgroundColor: alpha(theme.palette.secondary.main, 0.2),
          },
        },
      }),
    },
  },
  MuiListSubheader: {
    styleOverrides: {
      root: {
        fontWeight: 800,
        textTransform: 'uppercase',
        fontSize: '0.7rem',
        letterSpacing: '0.08em',
        lineHeight: '36px',
      },
    },
  },
  MuiBottomNavigation: {
    styleOverrides: {
      root: ({ theme }) => ({
        height: theme.dimensions.bottomBarHeight + 8,
      }),
    },
  },
  MuiBottomNavigationAction: {
    styleOverrides: {
      root: ({ theme }) => ({
        '&.Mui-selected': {
          color: theme.palette.secondary.main,
        },
      }),
    },
  },
  MuiTabs: {
    styleOverrides: {
      indicator: ({ theme }) => ({
        height: 3,
        borderRadius: 3,
        backgroundColor: theme.palette.secondary.main,
      }),
    },
  },
  MuiFormControl: {
    defaultProps: {
      size: 'small',
    },
  },
  MuiSnackbar: {
    defaultProps: {
      anchorOrigin: {
        vertical: 'bottom',
        horizontal: 'center',
      },
    },
  },
  MuiTooltip: {
    defaultProps: {
      enterDelay: 500,
      enterNextDelay: 500,
    },
    styleOverrides: {
      tooltip: { borderRadius: 10, fontWeight: 600 },
    },
  },
  MuiTableCell: {
    styleOverrides: {
      root: ({ theme }) => ({
        '@media print': {
          color: theme.palette.alwaysDark.main,
        },
      }),
      head: {
        fontWeight: 800,
      },
    },
  },
};
