import { Typography } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { alpha } from '@mui/material/styles';
import { useTranslation } from './LocalizationProvider';
import { formatSensorValue, parseSensors, sensorValue } from '../util/sensors';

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

const SensorGrid = ({ device, position }) => {
  const { classes } = useStyles();
  const t = useTranslation();

  const sensors = parseSensors(device).filter((sensor) => sensor.visible);

  if (!sensors.length) {
    return null;
  }

  return (
    <>
      <div className={classes.title}>{t('sensorsTitle')}</div>
      <div className={classes.grid}>
        {sensors.map((sensor) => (
          <div key={sensor.id} className={classes.tile} title={sensor.description || undefined}>
            <div className={classes.label}>{sensor.name || sensor.parameter}</div>
            <Typography component="div" className={classes.value}>
              {formatSensorValue(sensor, sensorValue(sensor, position), t)}
            </Typography>
          </div>
        ))}
      </div>
    </>
  );
};

export default SensorGrid;
