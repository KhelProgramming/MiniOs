import { useCallback, useEffect, useRef, useState } from 'react';
import wallpaper from './forest-canopy.avif';
import AboutView from '../about/AboutView';
import ArcadeView from '../projects/ArcadeView';
import { ContactView, CreditsView } from './components/DesktopApps';
import { DesktopAppIcon, MiniOsIcon, ShellIcon } from './components/DesktopIcons';
import { DesktopMenu } from './components/DesktopMenu';
import { Taskbar } from './components/Taskbar';
import { useDesktopSound } from './hooks/useDesktopSound';
import { BlenderJourneyView } from './components/BlenderJourneyView';
import { preloadDesktopMedia } from './preloadDesktopMedia';
import '../../App.css';

const desktopApps = [
  { id: 'projects', name: 'Projects', title: 'Project Arcade', label: 'Projects', icon: 'arcade', View: ArcadeView },
  { id: 'about', name: 'About', title: 'About', label: 'About', icon: 'notebook', View: AboutView },
  { id: 'contact', name: 'Contact', title: 'Contact', label: 'Contact', icon: 'contact', View: ContactView },
  { id: 'credits', name: 'Credits', title: 'Credits', label: 'Credits', icon: 'credits', View: CreditsView },
  {
  id: 'blender-journey',
  name: 'Blender Journey',
  title: 'Blender Journey',
  label: 'Blender Journey',
  icon: 'blender-journey',
  View: BlenderJourneyView,
},
];

function ShutdownScreen({ onFinish }) {
  const screenRef = useRef(null);

  useEffect(() => {
    screenRef.current?.focus({ preventScroll: true });
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(onFinish, reducedMotion ? 650 : 2000);
    return () => window.clearTimeout(timer);
  }, [onFinish]);

  return (
    <section ref={screenRef} tabIndex={-1} className="shell-power-screen shell-shutdown" aria-label="Shutting down MiniOs">
      <div className="shell-shutdown-status" role="status">
        <span className="shell-shutdown-spinner" aria-hidden="true" />
        <h1>Shutting down</h1>
      </div>
    </section>
  );
}

export default function DesktopView() {
  const [windows, setWindows] = useState(() => {
    const showProjects = new URLSearchParams(window.location.search).get('view') === 'projects';
    return { active: showProjects ? 'projects' : null, open: showProjects ? ['projects'] : [] };
  });
  const [powerState, setPowerState] = useState('awake');
  const powerButtonRef = useRef(null);
  const pressedButtons = useRef(new Set());
  const [selectedShortcut, setSelectedShortcut] = useState(null);
  const [menuPosition, setMenuPosition] = useState(null);
  const [refreshCount, setRefreshCount] = useState(0);
  const desktopRef = useRef(null);
  const desktopMenuRef = useRef(null);
  const appOpeners = useRef({});
  const taskbarButtons = useRef({});
  const isAwake = powerState === 'awake';
  const wakeDesktop = useCallback(() => setPowerState('awake'), []);
  const finishShutdown = useCallback(() => {
    setPowerState('off');
    if (window.parent !== window) window.parent.postMessage('minios:powered-off', '*');
  }, []);
  const { areClickSoundsEnabled, toggleClickSounds, playClick } = useDesktopSound();

  useEffect(() => {
    let active = true;
    const isEmbedded = window.parent !== window;

    if (isEmbedded) {
      const background = new Image();
      background.src = wallpaper;
      background.decode().catch(() => {}).then(() => {
        if (active) window.parent.postMessage('minios:ready', '*');
      });
    }

    preloadDesktopMedia().then(() => {
      if (active && isEmbedded) window.parent.postMessage('minios:media-ready', '*');
    });

    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (powerState === 'sleeping' || powerState === 'off') powerButtonRef.current?.focus();
    if (isAwake && document.activeElement === document.body) desktopRef.current?.focus({ preventScroll: true });
  }, [powerState, isAwake]);

  function changePower(mode) {
    closeMenuAndFocusDesktop();
    if (mode !== 'sleeping') {
      setWindows({ active: null, open: [] });
      setSelectedShortcut(null);
      appOpeners.current = {};
    }
    setPowerState(mode);
  }

  function openApp(id, opener) {
    appOpeners.current[id] = opener;
    setWindows(current => ({
      active: id,
      open: current.open.includes(id) ? current.open : [...current.open, id],
    }));
  }

  function hideApp(id, close = false) {
    setWindows(current => ({
      active: current.active === id ? null : current.active,
      open: close ? current.open.filter(app => app !== id) : current.open,
    }));
    const opener = appOpeners.current[id];
    const focusTarget = close && opener?.isConnected ? opener : taskbarButtons.current[id];
    focusTarget?.focus({ preventScroll: true });
  }

  function toggleApp(id, opener) {
    if (windows.active === id) {
      hideApp(id);
    } else {
      openApp(id, opener);
    }
  }

  function handleShortcutClick(event, id) {
    if (event.detail === 0 || event.nativeEvent.pointerType === 'touch') {
      openApp(id, event.currentTarget);
    } else {
      setSelectedShortcut(id);
    }
  }

  function handleDesktopContextMenu(event) {
    if (event.target !== event.currentTarget) return;

    event.preventDefault();
    setMenuPosition({ x: event.clientX, y: event.clientY });
  }

  function handleDesktopKeyDown(event) {
    if (event.target !== event.currentTarget) return;

    if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) {
      event.preventDefault();
      const desktop = event.currentTarget.getBoundingClientRect();
      setMenuPosition({ x: desktop.left + 16, y: desktop.top + 16 });
    }
  }

  function dismissMenu() {
    setMenuPosition(null);
  }

  function closeMenuAndFocusDesktop() {
    dismissMenu();
    desktopRef.current?.focus({ preventScroll: true });
  }

  function refreshDesktop() {
    setSelectedShortcut(null);
    setRefreshCount(count => count + 1);
    closeMenuAndFocusDesktop();
  }

  function handleOutsidePress(event) {
    if (menuPosition && event.button !== 2 && !desktopMenuRef.current?.contains(event.target)) {
      dismissMenu();
    }
  }

  function handleMouseDown(event) {
    if (!event.isTrusted || event.nativeEvent.sourceCapabilities?.firesTouchEvents) return;
    if (event.button !== 0 && event.button !== 2) return;
    pressedButtons.current.add(event.button);
    void playClick('press');
  }

  function handleMouseUp(event) {
    if (!event.isTrusted || event.nativeEvent.sourceCapabilities?.firesTouchEvents) return;
    if (pressedButtons.current.delete(event.button)) void playClick('release');
  }

  return (
    <div
      className="minios-shell"
      style={{ backgroundImage: `url("${wallpaper}")` }}
      onPointerDownCapture={handleOutsidePress}
      onMouseDownCapture={handleMouseDown}
      onMouseUpCapture={handleMouseUp}
    >
      <main
        ref={desktopRef}
        tabIndex={0}
        inert={!isAwake}
        aria-label="MiniOs desktop"
        aria-keyshortcuts="Shift+F10 ContextMenu"
        className="shell-desktop"
        onContextMenu={handleDesktopContextMenu}
        onKeyDown={handleDesktopKeyDown}
        onClick={event => {
          if (event.target === event.currentTarget) setSelectedShortcut(null);
        }}
      >
        <div key={refreshCount} className={`shell-shortcuts ${refreshCount ? 'motion-safe:animate-desktop-refresh' : ''}`}>
          {desktopApps.map(app => (
            <button key={app.id} type="button"
              title={`Double-click to open ${app.label}`}
              aria-label={`Open ${app.name} from desktop`}
              data-selected={selectedShortcut === app.id}
              onClick={event => handleShortcutClick(event, app.id)}
              onDoubleClick={event => openApp(app.id, event.currentTarget)}
              className="shell-desktop-shortcut">
              <span className="shell-shortcut-icon"><DesktopAppIcon name={app.icon} /></span>
              <span>{app.label}</span>
            </button>
          ))}
        </div>

        {desktopApps.filter(app => windows.open.includes(app.id)).map(app => (
          <app.View key={app.id} title={app.title} icon={app.icon}
            isVisible={isAwake && windows.active === app.id}
            {...(app.id === 'projects' && { areClickSoundsEnabled, toggleClickSounds })}
            onMinimize={() => hideApp(app.id)}
            onClose={() => hideApp(app.id, true)} />
        ))}
      </main>

      {isAwake && (
        <Taskbar
          apps={desktopApps}
          windows={windows}
          onOpenApp={openApp}
          onToggleApp={toggleApp}
          taskbarButtons={taskbarButtons}
          areClickSoundsEnabled={areClickSoundsEnabled}
          onToggleClickSounds={toggleClickSounds}
          onPower={changePower}
        />
      )}
      {powerState === 'sleeping' && (
        <section className="shell-power-screen" aria-label="MiniOs power">
          <span className="shell-mark"><MiniOsIcon /></span>
          <h1>MiniOs is asleep</h1>
          <button type="button" ref={powerButtonRef} className="shell-power-button" onClick={wakeDesktop}>
            <ShellIcon name="power" /> Wake
          </button>
        </section>
      )}
      {powerState === 'shuttingDown' && <ShutdownScreen onFinish={finishShutdown} />}
      {powerState === 'off' && (
        <section className="shell-power-screen shell-power-off" aria-label="MiniOs is off">
          <button type="button" ref={powerButtonRef} className="shell-power-button" onClick={wakeDesktop}>
            <ShellIcon name="power" /> Power on
          </button>
        </section>
      )}

      {menuPosition && (
        <DesktopMenu
          position={menuPosition}
          menuRef={desktopMenuRef}
          onRefresh={refreshDesktop}
          onDismiss={dismissMenu}
          onCancel={closeMenuAndFocusDesktop}
        />
      )}
    </div>
  );
}