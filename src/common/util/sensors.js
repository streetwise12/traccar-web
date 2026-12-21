export const parseSensors = (device) => {
  try {
    const list = JSON.parse(device?.attributes?.sensors || '[]');
    return Array.isArray(list) ? list.filter((item) => item && typeof item === 'object') : [];
  } catch {
    return [];
  }
};

export const serializeSensors = (list) => (list.length ? JSON.stringify(list) : undefined);

export const newSensor = () => ({
  id: Math.random().toString(36).slice(2, 10),
  name: '',
  parameter: '',
  type: 'number',
  unit: '',
  multiplier: 1,
  offset: 0,
  role: 'other',
  visible: true,
  description: '',
});

const numberOr = (value, fallback) => {
  if (value === '' || value === null || value === undefined) {
    return fallback;
  }
  const number = Number(value);
  return Number.isNaN(number) ? fallback : number;
};

export const sensorValue = (sensor, position) => {
  if (!position || !sensor.parameter) {
    return null;
  }
  const { attributes } = position;
  let raw;
  if (attributes && Object.hasOwn(attributes, sensor.parameter)) {
    raw = attributes[sensor.parameter];
  } else if (Object.hasOwn(position, sensor.parameter)) {
    raw = position[sensor.parameter];
  }
  if (raw === undefined || raw === null || raw === '') {
    return null;
  }
  switch (sensor.type) {
    case 'onoff':
      return (
        raw === true || ['true', 'on', 'yes'].includes(String(raw).toLowerCase()) || Number(raw) > 0
      );
    case 'text':
      return String(raw);
    default: {
      const number = Number(raw);
      if (Number.isNaN(number)) {
        return String(raw);
      }
      return number * numberOr(sensor.multiplier, 1) + numberOr(sensor.offset, 0);
    }
  }
};

export const formatSensorValue = (sensor, value, t) => {
  if (value === null) {
    return '—';
  }
  switch (sensor.type) {
    case 'onoff':
      return value ? t('sensorOn') : t('sensorOff');
    case 'text':
      return value;
    default:
      return typeof value === 'number'
        ? `${Number(value.toFixed(2))}${sensor.unit ? ` ${sensor.unit}` : ''}`
        : value;
  }
};
