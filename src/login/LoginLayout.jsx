import { Paper } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import LogoImage from './LogoImage';
import loginBackground from '../resources/images/login-background.jpg';

const useStyles = makeStyles()((theme) => ({
  root: {
    display: 'flex',
    height: '100%',
  },
  paper: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '42%',
    minWidth: theme.spacing(56),
    overflowY: 'auto',
    [theme.breakpoints.down('md')]: {
      width: '100%',
      minWidth: 0,
    },
  },
  form: {
    maxWidth: theme.spacing(52),
    padding: theme.spacing(5),
    width: '100%',
  },
  image: {
    flex: 1,
    background: `url(${loginBackground}) center / cover no-repeat`,
    [theme.breakpoints.down('md')]: {
      display: 'none',
    },
  },
}));

const LoginLayout = ({ children }) => {
  const { classes } = useStyles();

  return (
    <main className={classes.root}>
      <Paper className={classes.paper} square elevation={0}>
        <form className={classes.form}>
          <LogoImage />
          {children}
        </form>
      </Paper>
      <div className={classes.image} />
    </main>
  );
};

export default LoginLayout;
