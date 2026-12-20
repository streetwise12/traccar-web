import { Typography } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { alpha } from '@mui/material/styles';
import { useTranslation } from './LocalizationProvider';
import PositionValue from './PositionValue';
import usePositionAttributes from '../attributes/usePositionAttributes';

const hidden = new Set([
  'motion',
  'distance',
  'totalDistance',
  'event',
  'type',
  'sat',
  'approximate',
  'archive',
  'index',
]);

const useStyles = makeStyles()((theme) => ({
  title: {
    fontWeight: 800,
    fontSize: '0.7rem',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: theme.palette.text.secondary,
    margin: theme.spacing(1.5, 0, 0.75),
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: theme.spacing(0.75),
  },
  tile: {
    backgroundColor: alpha(theme.palette.text.primary, 0.05),
    borderRadius: 12,
    padding: theme.spacing(0.75, 1.25),
    minWidth: 0,
  },
  label: {
    fontSize: '0.68rem',
    color: theme.palette.text.secondary,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  value: {
    fontWeight: 700,
    fontSize: '0.85rem',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
}));

const SensorGrid = ({ position, exclude = [] }) => {
  const { classes } = useStyles();
  const t = useTranslation();
  const positionAttributes = usePositionAttributes(t);

  const keys = Object.keys(position.attributes || {})
    .filter((key) => !hidden.has(key) && !exclude.includes(key))
    .filter((key) => {
      const value = position.attributes[key];
      return value !== null && value !== undefined && typeof value !== 'object';
    })
    .sort((a, b) => {
      const known = Number(Boolean(positionAttributes[b])) - Number(Boolean(positionAttributes[a]));
      return known || a.localeCompare(b, undefined, { numeric: true });
    });

  if (!keys.length) {
    return null;
  }

  return (
    <>
      <div className={classes.title}>{t('sensorsTitle')}</div>
      <div className={classes.grid}>
        {keys.map((key) => (
          <div key={key} className={classes.tile}>
            <div className={classes.label}>{positionAttributes[key]?.name || key}</div>
            <Typography component="div" className={classes.value}>
              <PositionValue position={position} attribute={key} />
            </Typography>
          </div>
        ))}
      </div>
    </>
  );
};

export default SensorGrid;
