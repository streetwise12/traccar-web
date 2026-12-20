import { ButtonBase, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { makeStyles } from 'tss-react/mui';
import deviceCategories from '../util/deviceCategories';
import { mapIconKey, mapIcons } from '../../map/core/preloadImages';
import { useTranslation } from './LocalizationProvider';

const useStyles = makeStyles()((theme) => ({
  label: {
    fontSize: '0.75rem',
    fontWeight: 700,
    color: theme.palette.text.secondary,
    margin: theme.spacing(0, 0, 0.75, 1.5),
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(76px, 1fr))',
    gap: theme.spacing(1),
  },
  tile: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing(0.5),
    padding: theme.spacing(1, 0.5),
    borderRadius: 16,
    border: `2px solid transparent`,
    background: alpha(theme.palette.text.primary, 0.05),
  },
  selected: {
    borderColor: theme.palette.secondary.main,
    background: alpha(theme.palette.secondary.main, 0.12),
  },
  icon: {
    width: 40,
    height: 30,
    objectFit: 'contain',
    filter: theme.palette.mode === 'dark' ? 'brightness(0) invert(1)' : 'none',
  },
  name: {
    fontSize: '0.68rem',
    lineHeight: 1.1,
    textAlign: 'center',
  },
}));

const CategoryPicker = ({ value, onChange }) => {
  const { classes, cx } = useStyles();
  const t = useTranslation();

  const current = value || 'default';
  const items = deviceCategories
    .map((category) => ({
      id: category,
      name: t(`category${category.replace(/^\w/, (c) => c.toUpperCase())}`),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div>
      <div className={classes.label}>{t('deviceCategory')}</div>
      <div className={classes.grid}>
        {items.map((item) => (
          <ButtonBase
            key={item.id}
            className={cx(classes.tile, current === item.id && classes.selected)}
            onClick={() => onChange(item.id)}
            title={item.name}
          >
            <img className={classes.icon} src={mapIcons[mapIconKey(item.id)]} alt="" />
            <Typography className={classes.name}>{item.name}</Typography>
          </ButtonBase>
        ))}
      </div>
    </div>
  );
};

export default CategoryPicker;
