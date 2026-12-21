import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { AppBar, IconButton, Toolbar, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { makeStyles } from 'tss-react/mui';
import dayjs from 'dayjs';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import NavigationIcon from '@mui/icons-material/Navigation';
import PauseCircleIcon from '@mui/icons-material/PauseCircle';
import SignalWifiOffIcon from '@mui/icons-material/SignalWifiOff';
import RouteIcon from '@mui/icons-material/Route';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import BackIcon from '../common/components/BackIcon';
import { useTranslation } from '../common/components/LocalizationProvider';
import { useAttributePreference } from '../common/util/preferences';
import { formatAlarm, formatDistance, formatTime } from '../common/util/formatter';
import { prefixString } from '../common/util/stringUtils';
import fetchOrThrow from '../common/util/fetchOrThrow';

const alertTypes = new Set([
  'alarm',
  'deviceOverspeed',
  'deviceFuelDrop',
  'deviceFuelIncrease',
  'maintenance',
]);

const useStyles = makeStyles()((theme) => ({
  root: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: theme.palette.background.default,
  },
  content: {
    flex: 1,
    overflowY: 'auto',
    padding: theme.spacing(3),
    [theme.breakpoints.down('sm')]: {
      padding: theme.spacing(2),
    },
  },
  tiles: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: theme.spacing(2),
    marginBottom: theme.spacing(3),
    [theme.breakpoints.down('md')]: {
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
    [theme.breakpoints.down('sm')]: {
      gridTemplateColumns: '1fr',
    },
  },
  tile: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
    padding: theme.spacing(2.5),
    borderRadius: 24,
    background: theme.palette.background.paper,
    boxShadow: theme.shadows[1],
  },
  tileIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  tileValue: {
    fontSize: '1.9rem',
    fontWeight: 800,
    lineHeight: 1.1,
  },
  tileLabel: {
    color: theme.palette.text.secondary,
    fontWeight: 600,
    fontSize: '0.85rem',
  },
  panels: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: theme.spacing(2),
    [theme.breakpoints.down('md')]: {
      gridTemplateColumns: '1fr',
    },
  },
  panel: {
    padding: theme.spacing(2.5),
    borderRadius: 24,
    background: theme.palette.background.paper,
    boxShadow: theme.shadows[1],
  },
  panelTitle: {
    fontWeight: 800,
    marginBottom: theme.spacing(1.5),
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing(2),
    padding: theme.spacing(1, 0),
    borderBottom: `1px solid ${theme.palette.divider}`,
    '&:last-child': { borderBottom: 0 },
    cursor: 'pointer',
  },
  rowMain: {
    fontWeight: 700,
    fontSize: '0.9rem',
  },
  rowSub: {
    color: theme.palette.text.secondary,
    fontSize: '0.78rem',
  },
  bar: {
    height: 8,
    borderRadius: 4,
    background: alpha(theme.palette.secondary.main, 0.15),
    overflow: 'hidden',
    flex: 1,
    maxWidth: 140,
  },
  barFill: {
    height: '100%',
    borderRadius: 4,
    background: theme.palette.secondary.main,
  },
  empty: {
    color: theme.palette.text.secondary,
    padding: theme.spacing(2, 0),
  },
}));

const Tile = ({ icon, color, value, label, classes }) => (
  <div className={classes.tile}>
    <div className={classes.tileIcon} style={{ background: alpha(color, 0.14), color }}>
      {icon}
    </div>
    <div>
      <div className={classes.tileValue}>{value}</div>
      <div className={classes.tileLabel}>{label}</div>
    </div>
  </div>
);

const DashboardPage = () => {
  const { classes } = useStyles();
  const t = useTranslation();
  const navigate = useNavigate();

  const devices = useSelector((state) => state.devices.items);
  const positions = useSelector((state) => state.session.positions);
  const distanceUnit = useAttributePreference('distanceUnit');

  const [summary, setSummary] = useState([]);
  const [events, setEvents] = useState([]);

  const idsKey = useMemo(() => Object.keys(devices).join(','), [devices]);

  useEffect(() => {
    const deviceIds = idsKey ? idsKey.split(',') : [];
    if (!deviceIds.length) {
      return undefined;
    }
    let active = true;
    const load = async () => {
      try {
        const now = dayjs();
        const query = (from) => {
          const params = new URLSearchParams({
            from: from.toISOString(),
            to: now.toISOString(),
          });
          deviceIds.forEach((id) => params.append('deviceId', id));
          return params;
        };
        const [summaryResponse, eventsResponse] = await Promise.all([
          fetchOrThrow(`api/reports/summary?${query(now.startOf('day'))}`, {
            headers: { Accept: 'application/json' },
          }),
          fetchOrThrow(`api/reports/events?${query(now.subtract(24, 'hour'))}`, {
            headers: { Accept: 'application/json' },
          }),
        ]);
        if (active) {
          setSummary(await summaryResponse.json());
          setEvents(await eventsResponse.json());
        }
      } catch {
        // keep the previous values on a failed refresh
      }
    };
    load();
    const timer = setInterval(load, 60000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [idsKey]);

  const counts = useMemo(() => {
    const result = { total: 0, moving: 0, stopped: 0, offline: 0 };
    Object.values(devices).forEach((device) => {
      result.total += 1;
      if (device.status !== 'online') {
        result.offline += 1;
      } else if ((positions[device.id]?.speed || 0) > 1) {
        result.moving += 1;
      } else {
        result.stopped += 1;
      }
    });
    return result;
  }, [devices, positions]);

  const totalDistance = summary.reduce((sum, item) => sum + (item.distance || 0), 0);
  const topDistance = [...summary]
    .filter((item) => item.distance > 0)
    .sort((a, b) => b.distance - a.distance)
    .slice(0, 6);
  const maxDistance = topDistance[0]?.distance || 1;
  const alerts = events.filter((event) => alertTypes.has(event.type));
  const recentEvents = [...alerts]
    .sort((a, b) => new Date(b.eventTime) - new Date(a.eventTime))
    .slice(0, 8);

  const eventLabel = (event) =>
    event.type === 'alarm' && event.attributes?.alarm
      ? formatAlarm(event.attributes.alarm, t)
      : t(prefixString('event', event.type));

  return (
    <div className={classes.root}>
      <AppBar position="static">
        <Toolbar>
          <IconButton color="inherit" edge="start" sx={{ mr: 2 }} onClick={() => navigate('/')}>
            <BackIcon />
          </IconButton>
          <Typography variant="h6">{t('dashboardTitle')}</Typography>
        </Toolbar>
      </AppBar>
      <div className={classes.content}>
        <div className={classes.tiles}>
          <Tile
            classes={classes}
            color="#1b2a3a"
            icon={<LocalShippingIcon />}
            value={counts.total}
            label={t('dashboardTotal')}
          />
          <Tile
            classes={classes}
            color="#2e9e5b"
            icon={<NavigationIcon />}
            value={counts.moving}
            label={t('dashboardMoving')}
          />
          <Tile
            classes={classes}
            color="#e0a100"
            icon={<PauseCircleIcon />}
            value={counts.stopped}
            label={t('dashboardStopped')}
          />
          <Tile
            classes={classes}
            color="#8a8f98"
            icon={<SignalWifiOffIcon />}
            value={counts.offline}
            label={t('dashboardOffline')}
          />
          <Tile
            classes={classes}
            color="#d90f1f"
            icon={<RouteIcon />}
            value={formatDistance(totalDistance, distanceUnit, t)}
            label={t('dashboardDistanceToday')}
          />
          <Tile
            classes={classes}
            color="#d90f1f"
            icon={<NotificationsActiveIcon />}
            value={alerts.length}
            label={t('dashboardAlerts')}
          />
        </div>
        <div className={classes.panels}>
          <div className={classes.panel}>
            <Typography className={classes.panelTitle}>{t('dashboardTopDistance')}</Typography>
            {topDistance.length ? (
              topDistance.map((item) => (
                <div
                  key={item.deviceId}
                  className={classes.row}
                  onClick={() => navigate(`/reports/summary?deviceId=${item.deviceId}`)}
                  role="presentation"
                >
                  <div className={classes.rowMain}>{item.deviceName}</div>
                  <div className={classes.bar}>
                    <div
                      className={classes.barFill}
                      style={{ width: `${(item.distance / maxDistance) * 100}%` }}
                    />
                  </div>
                  <div className={classes.rowSub}>
                    {formatDistance(item.distance, distanceUnit, t)}
                  </div>
                </div>
              ))
            ) : (
              <div className={classes.empty}>{t('sharedNoData')}</div>
            )}
          </div>
          <div className={classes.panel}>
            <Typography className={classes.panelTitle}>{t('dashboardRecentAlerts')}</Typography>
            {recentEvents.length ? (
              recentEvents.map((event) => (
                <div
                  key={event.id}
                  className={classes.row}
                  onClick={() => navigate(`/event/${event.id}`)}
                  role="presentation"
                >
                  <div>
                    <div className={classes.rowMain}>{eventLabel(event)}</div>
                    <div className={classes.rowSub}>{devices[event.deviceId]?.name}</div>
                  </div>
                  <div className={classes.rowSub}>{formatTime(event.eventTime, 'minutes')}</div>
                </div>
              ))
            ) : (
              <div className={classes.empty}>{t('sharedNoData')}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
