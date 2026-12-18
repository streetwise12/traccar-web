import { useTheme, useMediaQuery } from '@mui/material';
import { useSelector } from 'react-redux';
import { makeStyles } from 'tss-react/mui';
import Logo from '../resources/images/logo.svg?react';

const useStyles = makeStyles()((theme) => ({
  image: {
    alignSelf: 'center',
    maxWidth: '280px',
    maxHeight: '120px',
    width: 'auto',
    height: 'auto',
    display: 'block',
    margin: theme.spacing(0, 'auto', 3),
  },
  card: {
    alignSelf: 'center',
    background: '#ffffff',
    borderRadius: theme.spacing(1.5),
    padding: theme.spacing(1.5, 2),
    margin: theme.spacing(2),
    boxShadow: '0 4px 24px rgba(0, 0, 0, 0.35)',
    display: 'flex',
  },
  cardImage: {
    maxWidth: '240px',
    maxHeight: '120px',
    width: 'auto',
    height: 'auto',
  },
}));

const LogoImage = ({ color, onImage }) => {
  const theme = useTheme();
  const { classes } = useStyles();

  const expanded = !useMediaQuery(theme.breakpoints.down('lg'));

  const logo = useSelector((state) => state.session.server.attributes?.logo);
  const logoInverted = useSelector((state) => state.session.server.attributes?.logoInverted);

  if (logo) {
    if (expanded && logoInverted) {
      return <img className={classes.image} src={logoInverted} alt="" />;
    }
    return <img className={classes.image} src={logo} alt="" />;
  }
  if (onImage) {
    return (
      <div className={classes.card}>
        <Logo className={classes.cardImage} style={{ color }} />
      </div>
    );
  }
  return <Logo className={classes.image} style={{ color }} />;
};

export default LogoImage;
