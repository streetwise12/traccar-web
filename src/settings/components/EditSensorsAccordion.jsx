import { useEffect, useState } from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Autocomplete,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import { makeStyles } from 'tss-react/mui';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { useTranslation } from '../../common/components/LocalizationProvider';
import { newSensor, parseSensors, serializeSensors } from '../../common/util/sensors';

const useStyles = makeStyles()((theme) => ({
  details: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
  },
  card: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: theme.spacing(1.5),
    padding: theme.spacing(2),
    borderRadius: 20,
    background: alpha(theme.palette.text.primary, 0.04),
  },
  full: {
    gridColumn: '1 / -1',
  },
  footer: {
    gridColumn: '1 / -1',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
}));

const EditSensorsAccordion = ({ item, setItem }) => {
  const { classes } = useStyles();
  const t = useTranslation();

  const [detected, setDetected] = useState({});
  const sensors = parseSensors(item);

  useEffect(() => {
    if (!item?.id) {
      return;
    }
    (async () => {
      try {
        const response = await fetch(`api/positions?deviceId=${item.id}`);
        if (response.ok) {
          const positions = await response.json();
          setDetected(positions[0]?.attributes || {});
        }
      } catch {
        // detected values are only a convenience
      }
    })();
  }, [item?.id]);

  const update = (list) => {
    const attributes = { ...item.attributes };
    const serialized = serializeSensors(list);
    if (serialized) {
      attributes.sensors = serialized;
    } else {
      delete attributes.sensors;
    }
    setItem({ ...item, attributes });
  };

  const change = (id, patch) =>
    update(sensors.map((sensor) => (sensor.id === id ? { ...sensor, ...patch } : sensor)));

  const parameters = Object.keys(detected).filter((key) => typeof detected[key] !== 'object');

  return (
    <Accordion>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography variant="subtitle1">{t('sensorsTitle')}</Typography>
      </AccordionSummary>
      <AccordionDetails className={classes.details}>
        {!sensors.length && (
          <Typography variant="body2" color="textSecondary">
            {t('sensorNone')}
          </Typography>
        )}
        {sensors.map((sensor) => (
          <div key={sensor.id} className={classes.card}>
            <TextField
              label={t('sharedName')}
              value={sensor.name}
              onChange={(e) => change(sensor.id, { name: e.target.value })}
            />
            <Autocomplete
              freeSolo
              options={parameters}
              value={sensor.parameter}
              onInputChange={(e, value) => e && change(sensor.id, { parameter: value })}
              getOptionLabel={(option) => String(option)}
              renderOption={({ key, ...props }, option) => (
                <li key={key} {...props}>
                  {option}
                  <Typography variant="caption" color="textSecondary" sx={{ ml: 1 }}>
                    {String(detected[option])}
                  </Typography>
                </li>
              )}
              renderInput={(params) => <TextField {...params} label={t('sensorParameter')} />}
            />
            <TextField
              select
              label={t('sensorType')}
              value={sensor.type}
              onChange={(e) => change(sensor.id, { type: e.target.value })}
            >
              <MenuItem value="number">{t('sensorTypeNumber')}</MenuItem>
              <MenuItem value="onoff">{t('sensorTypeOnOff')}</MenuItem>
              <MenuItem value="text">{t('sensorTypeText')}</MenuItem>
            </TextField>
            <TextField
              select
              label={t('sensorRole')}
              value={sensor.role}
              onChange={(e) => change(sensor.id, { role: e.target.value })}
            >
              <MenuItem value="fuel">{t('sensorRoleFuel')}</MenuItem>
              <MenuItem value="ignition">{t('sensorRoleIgnition')}</MenuItem>
              <MenuItem value="odometer">{t('sensorRoleOdometer')}</MenuItem>
              <MenuItem value="other">{t('sensorRoleOther')}</MenuItem>
            </TextField>
            {sensor.type === 'number' && (
              <>
                <TextField
                  label={t('sensorUnit')}
                  value={sensor.unit}
                  onChange={(e) => change(sensor.id, { unit: e.target.value })}
                />
                <TextField
                  type="number"
                  label={t('sensorMultiplier')}
                  value={sensor.multiplier}
                  onChange={(e) => change(sensor.id, { multiplier: e.target.value })}
                />
                <TextField
                  type="number"
                  label={t('sensorOffset')}
                  value={sensor.offset}
                  onChange={(e) => change(sensor.id, { offset: e.target.value })}
                />
              </>
            )}
            <TextField
              className={classes.full}
              label={t('sharedDescription')}
              value={sensor.description}
              onChange={(e) => change(sensor.id, { description: e.target.value })}
            />
            <div className={classes.footer}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={sensor.visible}
                    onChange={(e) => change(sensor.id, { visible: e.target.checked })}
                  />
                }
                label={t('sensorVisible')}
              />
              <IconButton
                color="error"
                onClick={() => update(sensors.filter((it) => it.id !== sensor.id))}
              >
                <DeleteIcon />
              </IconButton>
            </div>
          </div>
        ))}
        <Button
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={() => update([...sensors, newSensor()])}
        >
          {t('sensorAdd')}
        </Button>
      </AccordionDetails>
    </Accordion>
  );
};

export default EditSensorsAccordion;
