import { useEffect, useRef, useState } from 'react';
import { DesktopWindow } from './DesktopWindow';
import { ShellIcon } from './DesktopIcons';
import { useMonitorScroll } from '../hooks/useMonitorScroll';
import './DesktopApps.css';

const resumeUrl = `${import.meta.env.BASE_URL}Michael-Rey-Belga-Resume.pdf`;

const references = [
  ['Henry Heffernan’s portfolio', 'https://henryheffernan.com/', 'The desk-to-monitor interaction, the desktop as a place to explore, and tactile mouse sounds.'],
  ['Soo-ah’s Room Folio', 'https://threejs-journey.com/selection/soo-ah-room-folio', 'The starting reference for modeling my room and the inspiration for the gradual day-to-night lighting.'],
  ['Jesse’s Ramen', 'https://www.jesse-zhou.com/', 'How a space can introduce its creator and present its credits.'],
  ['Bruno Simon’s portfolio', 'https://bruno-simon.com/', 'Room materials, shadows, and controls that help visitors recover if they get stuck.'],
  ['Idan Agam’s interactive portfolio', 'https://idanagamsde.vercel.app/notes/accessible-webgl-portfolio', 'Keyboard access and reduced motion in an interactive portfolio.'],
  ['Way to Go', 'https://www.aatoaa.com/waytogo', 'Vincent Morisset and collaborators’ use of outdoor sound, especially insects at night.'],
  ['Daniel’s Architect', null, 'A visual reference for model detail and surface textures.'],
];

const contactChannels = [
  { icon: 'email', label: 'Email', value: 'belgamichaelrey@gmail.com', url: 'mailto:belgamichaelrey@gmail.com', action: 'Write an email', color: '#ed876c', note: 'For collaborations, jobs, or a question about a project.' },
  { icon: 'github', label: 'GitHub', value: 'KhelProgramming', url: 'https://github.com/KhelProgramming', action: 'Open GitHub profile', color: '#c3a7f4', note: 'Source code and the projects behind the desktop.' },
  { icon: 'linkedin', label: 'LinkedIn', value: 'Michael Rey Belga', url: 'https://www.linkedin.com/in/michael-rey-belga-958404353/', action: 'Open LinkedIn profile', color: '#a9cafa', note: 'Connect with me professionally.' },
  { icon: 'resume', label: 'Résumé', value: 'Michael Rey Belga · PDF', url: resumeUrl, action: 'View résumé', color: '#d3e89a', note: 'Projects, skills, and internship experience.' },
];

function ContactIcon({ name }) {
  if (name === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M5 9h3v10H5zm1.5-5a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5zM10 9h3v1.4a3.2 3.2 0 0 1 2.8-1.6c2.5 0 3.7 1.5 3.7 4.2v6h-3v-5.4c0-1.4-.5-2.1-1.6-2.1-1.2 0-1.9.8-1.9 2.3V19h-3z"
        />
      </svg>
    );
  }

  if (name === 'github') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
      </svg>
    );
  }

  return <ShellIcon name={name} />;
}

function ArrowIcon({ external }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={external ? 'M5 15 15 5M7 5h8v8' : 'M3 10h13m-5-5 5 5-5 5'} />
    </svg>
  );
}

export function ContactView(props) {
  const [selected, setSelected] = useState(0);
  const channel = contactChannels[selected];
  const x = 100 + selected * 200;

  return (
    <DesktopWindow {...props} compact>
      <article className="contact-patch" aria-labelledby="patch-title" style={{ '--signal': channel.color }}>
        <header className="patch-heading">
          <div>
            <p className="feature-caption">Between Deadlines · Contact</p>
            <h2 id="patch-title">Drop me a line<span aria-hidden="true">.</span></h2>
          </div>
          <p className="patch-owner"><strong>Michael Rey Belga</strong><span>Web · Computer vision</span></p>
        </header>
        <div className="patch-hardware">
          <div className="patch-channels" role="group" aria-label="Contact channels">
            {contactChannels.map((entry, index) => (
              <button key={entry.icon} type="button" className="patch-channel"
                aria-controls="contact-signal" aria-pressed={index === selected}
                style={{ '--channel': entry.color }} onClick={() => setSelected(index)}>
                <span aria-hidden="true" className="feature-caption">0{index + 1}</span>
                <ContactIcon name={entry.icon} />
                <strong>{entry.label}</strong>
                <span className="patch-socket" aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="patch-wire" aria-hidden="true">
            <svg viewBox="0 0 800 58" preserveAspectRatio="none">
              <path d={`M${x} 0 C ${x} 54, 400 5, 400 58`} />
              <path d={`M${x} 0 C ${x} 54, 400 5, 400 58`} />
            </svg>
          </div>
          <section className="patch-signal" id="contact-signal" aria-label="Connected channel">
            <p className="feature-caption">Connected · {channel.label}</p>
            <div className="patch-signal-row">
              <div aria-live="polite">
                <h3>{channel.value}</h3>
                <p>{channel.note}</p>
              </div>
              <a className="feature-button" href={channel.url}
                target={channel.icon === 'email' ? undefined : '_blank'} rel="noreferrer">
                {channel.action} <ArrowIcon external={channel.icon !== 'email'} />
              </a>
            </div>
          </section>
        </div>
      </article>
    </DesktopWindow>
  );
}

function CreditsList({ listRef, copy = false }) {
  return (
    <dl className="end-roll-list" ref={listRef} aria-hidden={copy || undefined} inert={copy || undefined}>
      {references.map(([title, url, note]) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>{note}{url && (
            <a href={url} target="_blank" rel="noreferrer" aria-label={`Visit ${title}`}>
              <ArrowIcon external />
            </a>
          )}</dd>
        </div>
      ))}
      <div>
        <dt>Artwork and sound</dt>
        <dd>
          Forest wallpaper by <a href="https://unsplash.com/photos/AaqQLWm9UKE" target="_blank" rel="noreferrer">Yulya F on Unsplash</a>.
          {' '}Room ambience, music, and arcade cues are synthesized in the browser.
        </dd>
      </div>
    </dl>
  );
}

export function CreditsView({ isVisible, ...props }) {
  const [rolling, setRolling] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const viewportRef = useRef(null);
  const reelRef = useRef(null);
  useMonitorScroll(viewportRef);

  useEffect(() => {
    if (!isVisible || !rolling) return;

    const viewport = viewportRef.current;
    const reel = reelRef.current;
    let position = viewport.scrollTop;
    let previousTime;
    let frame;

    function scrollCredits(timestamp) {
      if (previousTime !== undefined && reel.offsetHeight) {
        const elapsed = Math.min(timestamp - previousTime, 48);
        position = (position + elapsed * 0.033) % reel.offsetHeight;
        viewport.scrollTop = position;
      }
      previousTime = timestamp;
      frame = window.requestAnimationFrame(scrollCredits);
    }

    frame = window.requestAnimationFrame(scrollCredits);
    return () => window.cancelAnimationFrame(frame);
  }, [isVisible, rolling]);

  function pauseRoll() {
    if (!rolling) return;
    const reelHeight = reelRef.current.offsetHeight;
    if (reelHeight && viewportRef.current.scrollTop >= reelHeight) {
      viewportRef.current.scrollTop %= reelHeight;
    }
    setRolling(false);
  }

  return (
    <DesktopWindow {...props} isVisible={isVisible} compact>
      <article className="end-roll" aria-labelledby="end-roll-title">
        <header className="end-roll-cover">
          <p className="feature-caption">Room · MiniOS · Project Arcade</p>
          <h2 id="end-roll-title">Between<br /> Deadlines</h2>
          <p>Created by Michael Rey Belga</p>
          <button type="button" className="feature-button" aria-controls="end-roll-credits"
            onClick={() => rolling ? pauseRoll() : setRolling(true)}>
            <svg viewBox="0 0 20 20" aria-hidden="true" fill="currentColor">
              <path d={rolling ? 'M6 4h3v12H6zm5 0h3v12h-3z' : 'm7 4 9 6-9 6z'} />
            </svg>
            {rolling ? 'Pause credits' : 'Resume credits'}
          </button>
        </header>
        <div className="end-roll-viewport" id="end-roll-credits" ref={viewportRef}
          tabIndex={0} aria-label="Credits and references" onFocus={pauseRoll}
          onWheel={pauseRoll} onTouchStart={pauseRoll}
          onPointerDown={event => { if (event.target === event.currentTarget) pauseRoll(); }}>
          <CreditsList listRef={reelRef} />
          {rolling && <CreditsList copy />}
        </div>
      </article>
    </DesktopWindow>
  );
}
