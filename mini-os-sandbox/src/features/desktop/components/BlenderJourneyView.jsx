import { useState } from 'react';
import { DesktopWindow } from './DesktopWindow';

const mediaPath = `${import.meta.env.BASE_URL}blender-journey/`;

export function BlenderJourneyView({ isVisible, ...props }) {
  const [animate, setAnimate] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const extension = isVisible && animate ? 'gif' : 'webp';

  return (
    <DesktopWindow {...props} isVisible={isVisible}>
      <article
        className="desktop-app-content blender-journey"
        tabIndex={0}
        aria-labelledby="blender-journey-title"
      >
        <div className="blender-journey-story">
          <header>
            <h2 id="blender-journey-title">From keyboard to room</h2>
            <p>
              My mobile portfolio started with a single object. When I moved
              the portfolio to the web, I wanted to build the room around it.
            </p>
            <button
              className="blender-journey-motion"
              type="button"
              onClick={() => setAnimate(value => !value)}
            >
              {animate ? 'Pause animations' : 'Play animations'}
            </button>
          </header>

          <section aria-labelledby="blender-journey-keyboard">
            <h3 id="blender-journey-keyboard">The keyboard came first</h3>
            <p>
              I modeled the keyboard and its custom keycaps for the mobile app.
              I kept that model when I started Between Deadlines, and it became
              the first familiar thing on my new desk.
            </p>
            <figure>
              <img
                src={`${mediaPath}keyboard-viewport.${extension}`}
                alt="Blender’s editor showing the keyboard mesh and its custom keycaps"
                width={960}
                height={600}
              />
              <figcaption>
                The keyboard in Blender, switching from wireframe to solid view.
              </figcaption>
            </figure>
          </section>

          <section aria-labelledby="blender-journey-room">
            <h3 id="blender-journey-room">A room to put it in</h3>
            <p>
              I worked on the room in my spare time. I started with the floor
              and walls, then filled the desk in with the monitor, lamp, laptop,
              and the keyboard I already had.
            </p>
            <figure>
              <img
                src={`${mediaPath}room-viewport.${extension}`}
                alt="The Blender editor as the room’s floor, walls, furniture, and desk details come into view"
                width={960}
                height={600}
                loading="lazy"
              />
              <figcaption>
                A 10-second walkthrough recorded in Blender, with the scene
                revealed in stages.
              </figcaption>
            </figure>
          </section>
        </div>
      </article>
    </DesktopWindow>
  );
}