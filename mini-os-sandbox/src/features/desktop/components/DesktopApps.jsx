import { DesktopWindow } from './DesktopWindow';
import { ShellIcon } from './DesktopIcons';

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

const contactLinks = [
  ['email', 'Email Michael', 'mailto:belgamichaelrey@gmail.com'],
  ['github', 'GitHub · KhelProgramming', 'https://github.com/KhelProgramming'],
  ['linkedin', 'LinkedIn', 'https://www.linkedin.com/in/michael-rey-belga-958404353/'],
  ['resume', 'View résumé (PDF)', resumeUrl],
];

function ContactIcon({ name }) {
  if (name === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" rx="4" fill="#0a66c2" />
        <path
          fill="#fff"
          d="M5 9h3v10H5zm1.5-5a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5zM10 9h3v1.4a3.2 3.2 0 0 1 2.8-1.6c2.5 0 3.7 1.5 3.7 4.2v6h-3v-5.4c0-1.4-.5-2.1-1.6-2.1-1.2 0-1.9.8-1.9 2.3V19h-3z"
        />
      </svg>
    );
  }

  if (name === 'github') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" fill="#24292f">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
      </svg>
    );
  }

  return <ShellIcon name={name} />;
}

export function ContactView(props) {
  return (
    <DesktopWindow {...props} compact>
      <div className="desktop-app-content desktop-info" tabIndex={0}>
        <h2>Get in touch</h2>
        <p>For software development, web, and computer vision opportunities.</p>
        <ul className="desktop-info-links">
          {contactLinks.map(([icon, label, href]) => (
            <li key={icon}>
              <a
                className="desktop-contact-link"
                href={href}
                target={icon === 'email' ? undefined : '_blank'}
                rel="noreferrer"
              >
                <ContactIcon name={icon} />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </DesktopWindow>
  );
}

export function CreditsView(props) {
  return (
    <DesktopWindow {...props} compact>
      <div className="desktop-app-content desktop-info" tabIndex={0}>
        <h2>Between Deadlines</h2>
        <p>Room, MiniOS, and Project Arcade by Michael Rey Belga.</p>
        <h3>Room and interaction references</h3>
        <dl className="desktop-credit-list">
          {references.map(([title, url, note]) => (
            <div key={title}>
              <dt>{url ? <a href={url} target="_blank" rel="noreferrer">{title}</a> : title}</dt>
              <dd>{note}</dd>
            </div>
          ))}
        </dl>
        <h3>Artwork and sound</h3>
        <p>Forest wallpaper by <a href="https://unsplash.com/photos/AaqQLWm9UKE" target="_blank" rel="noreferrer">Yulya F on Unsplash</a>. Room ambience, music, and arcade cues are synthesized in the browser.</p>
      </div>
    </DesktopWindow>
  );
}
