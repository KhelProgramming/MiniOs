import { useRef } from 'react';
import { DesktopWindow } from './DesktopWindow';
import { useMonitorScroll } from '../hooks/useMonitorScroll';
import './BlenderJourneyView.css';

const mediaPath = `${import.meta.env.BASE_URL}blender-journey/`;
const chapters = [
  {
    id: 'keyboard',
    title: 'The keyboard came first',
    description: 'I modeled the keyboard and its custom keycaps for the mobile app. I kept that model when I started Between Deadlines, and it became the first familiar thing on my new desk.',
    caption: 'The keyboard in Blender, switching from wireframe to solid view.',
    alt: 'Blender viewport showing the mechanical keyboard and its custom keycaps',
  },
  {
    id: 'room',
    title: 'A room to put it in',
    description: 'I worked on the room in my spare time. I started with the floor and walls, then filled the desk in with the monitor, lamp, laptop, and the keyboard I already had.',
    caption: 'The room in Blender, revealed in stages from the walls and floor to the furnished desk.',
    alt: 'Blender viewport showing the room, furniture, and desk setup',
  },
];

export function BlenderJourneyView({ isVisible, ...props }) {
  const scrollerRef = useRef(null);
  useMonitorScroll(scrollerRef);

  return (
    <DesktopWindow {...props} isVisible={isVisible}>
      <article className="blender-edit-bay" ref={scrollerRef} tabIndex={0} aria-labelledby="edit-bay-title">
        <div className="edit-bay-story">
          <header className="edit-bay-header">
            <h2 id="edit-bay-title">From keyboard to room</h2>
          </header>

          {chapters.map((chapter, index) => (
            <section key={chapter.id} className="edit-bay-chapter" aria-labelledby={`blender-story-${chapter.id}`}>
              <h3 id={`blender-story-${chapter.id}`}>{chapter.title}</h3>
              <p>{chapter.description}</p>
              <figure className="edit-bay-monitor">
                <picture>
                  <source media="(prefers-reduced-motion: reduce)" srcSet={`${mediaPath}${chapter.id}-viewport.webp`} />
                  <img src={`${mediaPath}${chapter.id}-viewport.${isVisible ? 'gif' : 'webp'}`}
                    alt={chapter.alt} width={960} height={600} loading={index === 0 ? 'eager' : 'lazy'} />
                </picture>
                <figcaption>{chapter.caption}</figcaption>
              </figure>
            </section>
          ))}
        </div>
      </article>
    </DesktopWindow>
  );
}
