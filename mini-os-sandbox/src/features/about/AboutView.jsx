import { DesktopWindow } from '../desktop/components/DesktopWindow';
import portrait from './khel.webp';
import './AboutView.css';

export default function AboutView(props) {
  return (
    <DesktopWindow {...props} compact>
      <article className="about-notebook" tabIndex={0} aria-label="About Michael Rey Belga">
        <figure className="about-portrait">
          <img
            src={portrait}
            alt="Portrait of Michael Rey Belga"
            width={2048}
            height={2048}
          />
          <figcaption>
            <strong>Michael Rey Belga</strong>
            <span>Computer Science student<br />Bicol University</span>
          </figcaption>
        </figure>

        <div className="about-entry">
          <time dateTime="2023">2023</time>
          <h2>How I found what I wanted to build</h2>
          <p>
            When I entered Bicol University in 2023, I wanted to understand how programs worked. I was also scared
            I might struggle in Computer Science because I knew so little about hardware or software. That curiosity
            was the reason I chose the degree, so I started with what I could build in C.
          </p>
        </div>
      </article>
    </DesktopWindow>
  );
}