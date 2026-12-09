import { useEffect, useRef, useState } from 'react';
import { DesktopAppIcon, MiniOsIcon, ShellIcon, StartIcon } from './DesktopIcons';

const clockFormatter = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: 'numeric' });
const dateFormatter = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
const monthFormatter = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' });
const weekdayFormatter = new Intl.DateTimeFormat(undefined, { weekday: 'short' });

function readNetwork() {
  const connection = navigator.connection;
  return { online: navigator.onLine, type: connection?.type };
}

function Calendar({ now }) {
  const [month, setMonth] = useState(() => new Date(now.getFullYear(), now.getMonth(), 1));
  const firstWeekday = month.getDay();
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const isCurrentMonth = month.getMonth() === now.getMonth() && month.getFullYear() === now.getFullYear();

  function moveMonth(offset) {
    setMonth(current => new Date(current.getFullYear(), current.getMonth() + offset, 1));
  }

  return (
    <>
      <div className="shell-calendar-header">
        <strong>{monthFormatter.format(month)}</strong>
        <div>
          <button type="button" className="shell-icon-button" aria-label="Previous month" onClick={() => moveMonth(-1)}>
            <ShellIcon name="back" />
          </button>
          <button type="button" className="shell-icon-button" aria-label="Next month" onClick={() => moveMonth(1)}>
            <ShellIcon name="forward" />
          </button>
        </div>
      </div>
      <div className="shell-calendar-grid">
        {Array.from({ length: 7 }, (_, day) => (
          <span key={day} className="shell-calendar-weekday">{weekdayFormatter.format(new Date(2024, 0, 7 + day))}</span>
        ))}
        {Array.from({ length: firstWeekday }, (_, index) => <span key={`blank-${index}`} />)}
        {Array.from({ length: days }, (_, index) => (
          <span key={index} aria-current={isCurrentMonth && index + 1 === now.getDate() ? 'date' : undefined}>
            {index + 1}
          </span>
        ))}
      </div>
    </>
  );
}

export function Taskbar({
  apps, windows, onOpenApp, onToggleApp, taskbarButtons,
  areClickSoundsEnabled, onToggleClickSounds, onPower,
}) {
  const [now, setNow] = useState(() => new Date());
  const [panel, setPanel] = useState(null);
  const [network, setNetwork] = useState(readNetwork);
  const [battery, setBattery] = useState(null);
  const taskbarRef = useRef(null);
  const panelRef = useRef(null);
  const launcherRef = useRef(null);
  const trayRef = useRef(null);
  const calendarRef = useRef(null);
  const isStartOpen = panel === 'start' || panel === 'power';
  const timeLabel = clockFormatter.format(now);
  const dateLabel = dateFormatter.format(now);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    const updateNetwork = () => setNetwork(readNetwork());
    const connection = navigator.connection;
    window.addEventListener('online', updateNetwork);
    window.addEventListener('offline', updateNetwork);
    connection?.addEventListener?.('change', updateNetwork);
    let manager;
    let active = true;
    const updateBattery = () => setBattery({ level: Math.round(manager.level * 100), charging: manager.charging });

    navigator.getBattery?.().then(result => {
      if (!active) return;
      manager = result;
      updateBattery();
      manager.addEventListener('levelchange', updateBattery);
      manager.addEventListener('chargingchange', updateBattery);
    }).catch(() => {});

    return () => {
      active = false;
      window.clearInterval(timer);
      window.removeEventListener('online', updateNetwork);
      window.removeEventListener('offline', updateNetwork);
      connection?.removeEventListener?.('change', updateNetwork);
      manager?.removeEventListener('levelchange', updateBattery);
      manager?.removeEventListener('chargingchange', updateBattery);
    };
  }, []);

  useEffect(() => {
    if (!panel) return;
    panelRef.current?.querySelector('button')?.focus();
    function dismissOutside(event) {
      if (!taskbarRef.current?.contains(event.target)) setPanel(null);
    }
    function dismissOnEscape(event) {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      setPanel(null);
      const opener = isStartOpen ? launcherRef : panel === 'tray' ? trayRef : calendarRef;
      opener.current?.focus();
    }
    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('keydown', dismissOnEscape);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside);
      document.removeEventListener('keydown', dismissOnEscape);
    };
  }, [panel, isStartOpen]);

  const networkLabel = !network.online ? 'Offline'
    : network.type === 'ethernet' ? 'Ethernet connected'
      : network.type === 'wifi' ? 'Wi-Fi connected' : 'Online';
  const networkIcon = network.online && (
    network.type === 'ethernet' ? 'lan' : network.type === 'wifi' ? 'network' : null
  );
  const batteryLabel = battery
    ? `${battery.level}%${battery.charging ? ' · Charging' : ''}`
    : 'Status unavailable';

  function togglePanel(nextPanel) {
    setPanel(current => current === nextPanel ? null : nextPanel);
  }

  return (
    <footer ref={taskbarRef} className="shell-taskbar">
      <div className="shell-taskbar-apps" role="group" aria-label="Pinned apps">
        <button ref={launcherRef} type="button" className="shell-start-button"
          aria-label="MiniOs launcher" aria-expanded={isStartOpen}
          onClick={() => isStartOpen ? setPanel(null) : setPanel('start')}>
          <StartIcon />
          <span className="shell-start-label">Start</span>
        </button>
        <span className="shell-taskbar-divider" aria-hidden="true" />
        {apps.map(app => {
          const isActive = windows.active === app.id;
          return (
            <button key={app.id} type="button" className="shell-app-button"
              ref={button => { taskbarButtons.current[app.id] = button; }}
              title={app.label}
              aria-label={`${isActive ? 'Minimize' : 'Open'} ${app.name} from taskbar`}
              data-open={windows.open.includes(app.id)}
              aria-pressed={isActive}
              onClick={event => {
                setPanel(null);
                onToggleApp(app.id, event.currentTarget);
              }}>
              <DesktopAppIcon name={app.icon} />
            </button>
          );
        })}
      </div>
      <div className="shell-taskbar-system">
        <button ref={trayRef} type="button" className="shell-tray-button"
          aria-label="System tray" aria-expanded={panel === 'tray'} onClick={() => togglePanel('tray')}>
          {networkIcon && <span data-network-icon={network.type} title={networkLabel}><ShellIcon name={networkIcon} /></span>}
          <span title={areClickSoundsEnabled ? 'Desktop sounds on' : 'Desktop sounds off'}>
            <ShellIcon name={areClickSoundsEnabled ? 'volume' : 'mute'} />
          </span>
          <span className="shell-battery-icon" title={batteryLabel}>
            <ShellIcon name="battery" />
            {battery && <span aria-hidden="true" style={{ width: `${battery.level * 0.45}%` }} />}
          </span>
        </button>
        <span className="shell-taskbar-divider" aria-hidden="true" />
        <button ref={calendarRef} type="button" className="shell-clock-button"
          aria-label={`Calendar, ${timeLabel}, ${dateLabel}`} aria-expanded={panel === 'calendar'}
          onClick={() => togglePanel('calendar')}>
          <time dateTime={now.toISOString()}>{timeLabel}<span>{dateLabel}</span></time>
        </button>
      </div>

      {isStartOpen && (
        <section ref={panelRef} className="shell-flyout shell-launcher" aria-label="Start menu">
          <div className="shell-launcher-header">
            <span className="shell-mark"><MiniOsIcon /></span>
            <div><strong>MiniOs</strong><p>Michael’s desktop</p></div>
          </div>
          <div className="shell-launcher-apps" data-power={panel === 'power'}>
            <p className="shell-section-label">{panel === 'power' ? 'Power options' : 'Applications'}</p>
            {panel === 'power' ? (
              [
                ['sleep', 'Sleep', 'sleeping'],
                ['power', 'Shut down', 'shuttingDown'],
              ].map(([icon, label, mode]) => (
                <button key={mode} type="button" className="shell-menu-item" onClick={() => {
                  setPanel(null);
                  onPower(mode);
                }}>
                  <ShellIcon name={icon} /> {label}
                </button>
              ))
            ) : apps.map(app => (
              <button key={app.id} type="button" className="shell-launcher-file" onClick={() => {
                setPanel(null);
                onOpenApp(app.id, launcherRef.current);
              }}>
                <DesktopAppIcon name={app.icon} />
                <span>{app.label}</span>
              </button>
            ))}
          </div>
          <div className="shell-launcher-footer">
            {panel === 'power' ? (
              <button type="button" className="shell-menu-item" onClick={() => setPanel('start')}>
                <ShellIcon name="back" /> Back
              </button>
            ) : (
              <button type="button" className="shell-menu-item" onClick={() => setPanel('power')}>
                <ShellIcon name="power" /> Power
              </button>
            )}
          </div>
        </section>
      )}

      {panel === 'tray' && (
        <section ref={panelRef} className="shell-flyout shell-system-panel" aria-label="System settings">
          <h2>System</h2>
          <dl className="shell-status-list">
            <div><dt>Network</dt><dd>{networkLabel}</dd></div>
            <div><dt>Battery</dt><dd>{batteryLabel}</dd></div>
          </dl>
          <button type="button" className="shell-sound-toggle" aria-pressed={areClickSoundsEnabled}
            onClick={onToggleClickSounds}>
            <ShellIcon name={areClickSoundsEnabled ? 'volume' : 'mute'} /> Desktop sounds
            <span>{areClickSoundsEnabled ? 'On' : 'Off'}</span>
          </button>
        </section>
      )}

      {panel === 'calendar' && (
        <section ref={panelRef} className="shell-flyout shell-calendar" aria-label="Calendar">
          <Calendar now={now} />
        </section>
      )}
    </footer>
  );
}
