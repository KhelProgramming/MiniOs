import { DesktopWindow } from './DesktopWindow';

const references = [
  [
    'Henry Heffernan’s portfolio',
    'https://henryheffernan.com/',
    'The desk-to-monitor interaction, the desktop as a place to explore, and tactile mouse sounds.',
  ],
  [
    'Soo-ah’s Room Folio',
    'https://threejs-journey.com/selection/soo-ah-room-folio',
    'The starting reference for modeling my room and the inspiration for the gradual day-to-night lighting.',
  ],
  [
    'Jesse’s Ramen',
    'https://www.jesse-zhou.com/',
    'How a space can introduce its creator and present its credits.',
  ],
  [
    'Bruno Simon’s portfolio',
    'https://bruno-simon.com/',
    'Room materials, shadows, and controls that help visitors recover if they get stuck.',
  ],
  [
    'Idan Agam’s interactive portfolio',
    'https://idanagamsde.vercel.app/notes/accessible-webgl-portfolio',
    'Keyboard access, reduced motion, and a direct path to the work.',
  ],
  [
    'Way to Go',
    'https://www.a-way-to-go.com/epk/index.html',
    'Vincent Morisset and collaborators’ use of outdoor sound, especially insects at night.',
  ],
  ['Daniel’s Architect', null, 'A visual reference for model detail and surface textures.'],
];

export function ContactView(props) {
  return (
    <DesktopWindow {...props} compact>
      <div className="desktop-app-content desktop-info" tabIndex={0}>
        <h2>Get in touch</h2>
        <p>For software development, web, and computer vision opportunities.</p>
        <ul className="desktop-info-links">
          <li><a href="mailto:belgamichaelrey@gmail.com">Email Michael</a></li>
          <li><a href="https://github.com/KhelProgramming" target="_blank" rel="noreferrer">GitHub · KhelProgramming</a></li>
          <li><a href="?view=portfolio#resume" target="_blank" rel="noreferrer">View résumé</a></li>
          <li><a href="?view=portfolio#work" target="_blank" rel="noreferrer">Selected work</a></li>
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
        <p>
          Forest wallpaper by{' '}
          <a href="https://unsplash.com/photos/AaqQLWm9UKE" target="_blank" rel="noreferrer">Yulya F on Unsplash</a>.
          {' '}Room ambience, music, and arcade cues are synthesized in the browser.
        </p>
      </div>
    </DesktopWindow>
  );
}