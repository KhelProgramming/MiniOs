import arcadeIcon from '../../projects/arcade-media/icon-p.png';

export function MiniOsIcon({ className }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 32 32" fill="currentColor">
      <path d="M3 7 16 18 29 7v18h-5V16l-8 7-8-7v9H3z" />
      <path d="m19 12 7-6-3 6-4 3z" opacity=".65" />
    </svg>
  );
}

export function StartIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="8" cy="8" r="3.25" />
      <circle cx="16" cy="8" r="3.25" />
      <circle cx="8" cy="16" r="3.25" />
      <circle cx="16" cy="16" r="3.25" />
    </svg>
  );
}

export function FolderIcon({ className }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 32 32" fill="currentColor">
      <path d="M5 7h8l3 4h11a2 2 0 0 1 2 2v12H3V9a2 2 0 0 1 2-2Z" opacity=".6" />
      <path d="M5 12h22a2 2 0 0 1 2 2v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-9a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function DesktopAppIcon({ name }) {
  if (name === 'arcade') {
    return <img src={arcadeIcon} alt="" width={22} height={22} className="arcade-app-icon" />;
  }

  if (name === 'folder') {
    return <FolderIcon className="shell-folder-icon" />;
  }

  if (name === 'notebook') {
    return (
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" strokeWidth="1.6" strokeLinecap="round">
        <rect x="7" y="4" width="19" height="24" rx="3" fill="#f8f1df" stroke="#545936" />
        <path d="M11 4v24M15 12h7m-7 4h7m-7 4h5M5 10h4m-4 6h4" stroke="#545936" />
      </svg>
    );
  }

  if (name === 'browser') {
    return (
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="#2863b6" strokeWidth="2">
        <circle cx="16" cy="16" r="12.5" fill="#edf5ff" />
        <ellipse cx="16" cy="16" rx="5.5" ry="12.5" />
        <path d="M4 12h24M4 20h24" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M8 3h11l7 7v17a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
        fill="#fff"
        stroke="#52677e"
      />
      <path d="M19 3v7h7" fill="#e4effc" stroke="#52677e" />
      {name === 'project'
        ? <path d="m13 15-3 3 3 3m6-6 3 3-3 3m-2-7-2 8" stroke="#185cb9" />
        : <path d="M10 14h12m-12 4h12m-12 4h8" stroke="#66798b" />}
    </svg>
  );
}

const shellPaths = {
  back: 'M19 12H5m7-7-7 7 7 7',
  forward: 'M5 12h14m-7-7 7 7-7 7',
  up: 'M12 19V5m-7 7 7-7 7 7',
  chevron: 'm9 6 6 6-6 6',
  search: 'M15.5 15.5 21 21M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z',
  folder: 'M3 7V5h6l2 2h10v12H3Zm0 3h18',
  file: 'M6 3h8l4 4v14H6zm8 0v5h4M9 12h6m-6 4h6',
  network: 'M3 8a14 14 0 0 1 18 0M6 12a9 9 0 0 1 12 0m-9 4a4.5 4.5 0 0 1 6 0m-3 4h.01',
  lan: 'M3 5h18v11H3zm5 15h8m-4-4v4',
  volume: 'M4 9h4l5-4v14l-5-4H4zm12-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
  mute: 'M4 9h4l5-4v14l-5-4H4zm12 1 4 4m0-4-4 4',
  battery: 'M3 7h16v10H3zm18 3v4',
  power: 'M12 3v9m-5-6a8 8 0 1 0 10 0',
  sleep: 'M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z',
  minimize: 'M5 12h14',
  maximize: 'M5 5h14v14H5z',
  restore: 'M7 6V3h14v14h-3M3 7h14v14H3z',
  close: 'm6 6 12 12m0-12L6 18',
};

export function ShellIcon({ name, className }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={shellPaths[name]} />
    </svg>
  );
}
