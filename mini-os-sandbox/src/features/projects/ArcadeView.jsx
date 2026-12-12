import { useEffect, useRef, useState } from 'react';
import { DesktopWindow } from '../desktop/components/DesktopWindow';
import { arcadeProjects } from './arcadeProjects';
import { ProjectDetails } from './ProjectDetails';
import './ArcadeView.css';

const assets = import.meta.glob('./arcade-media/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
});
const asset = name => assets['./arcade-media/' + name];
const art = (name, id) => asset(name + '-' + id + '.png');
const theme = id => ({ backgroundImage: 'url("' + art('scene', id) + '")' });

const cues = {
  select: [262, 349, 523],
  back: [392, 262],
  tick: [440],
};

export default function ArcadeView({
  isVisible,
  title,
  icon,
  onMinimize,
  onClose,
  areClickSoundsEnabled,
  toggleClickSounds,
}) {
  const [current, setCurrent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [shotIndex, setShotIndex] = useState(0);
  const [showDemo, setShowDemo] = useState(false);
  const timer = useRef(null);
  const context = useRef(null);
  const levelTitle = useRef(null);
  const video = useRef(null);
  const grid = useRef(null);
  const previousProject = useRef(null);

  useEffect(() => () => {
    clearTimeout(timer.current);
    if (context.current) void context.current.close().catch(() => {});
  }, []);

  useEffect(() => {
    if (isVisible && current) levelTitle.current?.focus({ preventScroll: true });
  }, [current, isVisible, loading]);

  useEffect(() => {
    if (isVisible && !current && previousProject.current !== null) {
      grid.current?.querySelectorAll('button')[previousProject.current]?.focus({
        preventScroll: true,
      });
    }
  }, [current, isVisible]);

  useEffect(() => {
    if (!isVisible) video.current?.pause();
  }, [isVisible]);

  async function play(cue) {
    const Audio = window.AudioContext ?? window.webkitAudioContext;
    if (!areClickSoundsEnabled || !Audio) return;

    try {
      const audio = context.current ??= new Audio();
      if (audio.state !== 'running') await audio.resume();
      if (audio.state !== 'running') return;

      const start = audio.currentTime;

      cues[cue].forEach((frequency, index) => {
        const time = start + index * .077;
        const oscillator = audio.createOscillator();
        const envelope = audio.createGain();

        oscillator.type = 'triangle';
        oscillator.frequency.value = frequency;
        envelope.gain.setValueAtTime(.001, time);
        envelope.gain.exponentialRampToValueAtTime(.11, time + .012);
        envelope.gain.exponentialRampToValueAtTime(.001, time + .095);
        oscillator.connect(envelope);
        envelope.connect(audio.destination);
        oscillator.onended = () => {
          oscillator.disconnect();
          envelope.disconnect();
        };
        oscillator.start(time);
        oscillator.stop(time + .1);
      });
    } catch {
      // Arcade stays playable when audio is unavailable.
    }
  }

  function open(entry, index) {
    clearTimeout(timer.current);
    previousProject.current = index;
    setHovered(null);
    setCurrent(entry);
    setShotIndex(entry.id === 'aleco' ? 1 : 0);
    setShowDemo(false);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setLoading(!reducedMotion);
    void play('select');

    if (!reducedMotion) {
      timer.current = setTimeout(() => setLoading(false), 640);
    }
  }

  function back() {
    clearTimeout(timer.current);
    setLoading(false);
    setCurrent(null);
    setHovered(null);
    setShowDemo(false);
    void play('back');
  }

  function navigateIcons(event) {
    const direction = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[event.key];
    if (!direction || event.target.tagName !== 'BUTTON') return;
    if (Math.abs(direction) === 3 && !window.matchMedia('(max-width: 520px)').matches) return;

    const buttons = [...grid.current.querySelectorAll('button')];
    const next = buttons.indexOf(event.target) + direction;
    const index = Math.abs(direction) === 1 ? (next + buttons.length) % buttons.length : next;

    if (!buttons[index]) return;
    event.preventDefault();
    buttons[index].focus();
    void play('tick');
  }

  const shot = current?.images[shotIndex];
  const demo = current?.demo;
  const isPlaying = showDemo && demo;
  const sprite = entry => (
    <img className="sprite" src={art('icon', entry.arcadeId)} alt="" width={36} height={36} />
  );

  return (
    <DesktopWindow
      title={title}
      icon={icon}
      isVisible={isVisible}
      onMinimize={onMinimize}
      onClose={onClose}
    >
      <div
        className="project-arcade"
        onKeyDown={event => {
          if (event.key === 'Escape' && current && !document.fullscreenElement) {
            event.preventDefault();
            event.stopPropagation();
            back();
          }
        }}
      >
        <div className="cabinet">
          <div className="glass">
            <div className="game" data-level={current?.arcadeId}>
              {!current ? (
                <div className="game-scene gallery-scene" style={theme('lobby')}>
                  <div className="logo">
                    <h2 className="arcade-logo-text">Project<span>Arcade</span></h2>
                  </div>
                  <div className="icon-grid" ref={grid} onKeyDown={navigateIcons} aria-label="Projects">
                    {arcadeProjects.map((entry, index) => (
                      <button
                        key={entry.id}
                        type="button"
                        className="project-icon"
                        data-project={entry.arcadeId}
                        title={entry.title}
                        aria-label={entry.title}
                        onFocus={() => setHovered(entry.title)}
                        onBlur={() => setHovered(null)}
                        onPointerEnter={() => setHovered(entry.title)}
                        onPointerLeave={() => setHovered(null)}
                        onClick={() => open(entry, index)}
                      >
                        {sprite(entry)}
                        <span className="project-icon-label" aria-hidden="true">
                          {entry.id === 'quickmart-pos' ? <>QuickMart<wbr />POS</> : entry.title}
                        </span>
                      </button>
                    ))}
                  </div>
                  <p className="project-name game-label">{hovered ?? 'Select a project'}</p>
                </div>
              ) : loading ? (
                <div className="loading-scene" role="status">
                  {sprite(current)}
                  <h2 tabIndex={-1} ref={levelTitle}>Loading {current.title}</h2>
                  <div className="loading-meter" aria-hidden="true"><span /></div>
                </div>
              ) : (
                <section className="game-scene level-scene" style={theme(current.arcadeId)}>
                  <header className="level-header">
                    {sprite(current)}
                    <div>
                      <h2 tabIndex={-1} ref={levelTitle}>{current.title}</h2>
                      <p className="level-type">{current.type}</p>
                    </div>
                  </header>

                  <div className="level-layout">
                    <div className="level-media">
                      <figure className="playback">
                        {isPlaying ? (
                          <video
                            ref={video}
                            src={demo.src}
                            poster={demo.poster}
                            aria-label={demo.label}
                            controls
                            playsInline
                            autoPlay
                            muted
                            loop={demo.loop}
                            onError={() => setShowDemo(false)}
                          />
                        ) : (
                          <img src={shot.src} alt={shot.alt} />
                        )}
                      </figure>

                      <nav className="level-tabs" aria-label="Project screenshots">
                        {current.images.map((image, index) => (
                          <button
                            key={image.src}
                            type="button"
                            aria-pressed={!showDemo && shotIndex === index}
                            onClick={() => {
                              setShotIndex(index);
                              setShowDemo(false);
                              void play('tick');
                            }}
                          >
                            {image.label}
                          </button>
                        ))}
                      </nav>
                    </div>

                    <aside className="level-copy">
                      <p>{current.summary}</p>
                      <ul className="tags" aria-label="Technology">
                        {current.stack.map(word => <li key={word}>{word}</li>)}
                      </ul>
                      <h3>{showDemo ? 'Recorded demo' : shot.label}</h3>
                      <p>{showDemo ? 'A walkthrough with sample records.' : shot.alt}</p>
                      {demo && (
                        <button
                          className="play-button"
                          type="button"
                          onClick={() => setShowDemo(value => !value)}
                        >
                          {showDemo ? 'Show screenshots' : 'Play recorded demo'}
                        </button>
                      )}
                    </aside>
                  </div>

                  <details className="arcade-case-details">
                    <summary>{current.id === 'web-portfolio' ? 'Build notes' : 'Project details'}</summary>
                    <ProjectDetails project={current} />
                  </details>

                  <a
                    className="arcade-direct-link"
                    href={`?view=portfolio#${current.id}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Read {current.id === 'web-portfolio' ? 'the build notes' : 'the case study'} in a new tab
                  </a>
                </section>
              )}
            </div>
          </div>

          <footer className="console">
            <div className="hardware" aria-hidden="true">
              <i className="joystick" />
              <i className="cap pink" />
              <i className="cap gold" />
              <i className="cap mint" />
            </div>

            {current ? (
              <button type="button" onClick={back}>Back to gallery</button>
            ) : (
              <p>
                Choose a project or use arrow keys and Enter{' '}
                <a href="?view=portfolio#work" target="_blank" rel="noreferrer">Selected work</a>
              </p>
            )}

            <button type="button" aria-pressed={areClickSoundsEnabled} onClick={toggleClickSounds}>
              Sound {areClickSoundsEnabled ? 'on' : 'off'}
            </button>
          </footer>
        </div>
      </div>
    </DesktopWindow>
  );
}
