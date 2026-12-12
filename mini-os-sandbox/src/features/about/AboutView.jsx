import { useEffect, useRef } from 'react';
import { DesktopWindow } from '../desktop/components/DesktopWindow';
import portrait from './khel.webp';
import './AboutView.css';

const branchManagerExcerpt = `struct Branches
{
    char branchName[30];
    int budget, initialBudget;
    struct Branches *next1;
}; // linklist naman ini para sa mga branches.`;

export default function AboutView(props) {
  const notebookRef = useRef(null);

  useEffect(() => {
    if (window.parent === window) return;

    const notebook = notebookRef.current;

    function handleWheel(event) {
      if (event.ctrlKey || event.shiftKey || !event.cancelable || event.defaultPrevented) return;

      const { deltaMode, deltaX, deltaY } = event;
      if (!deltaY || Math.abs(deltaX) > Math.abs(deltaY)) return;
      if (notebook.scrollHeight <= notebook.clientHeight) return;

      let distance = deltaY;
      if (deltaMode === WheelEvent.DOM_DELTA_LINE) distance *= 26;
      if (deltaMode === WheelEvent.DOM_DELTA_PAGE) distance *= notebook.clientHeight;

      event.preventDefault();
      notebook.scrollTop += distance;
    }

    // Handle wheel scrolling explicitly inside the transformed monitor iframe.
    notebook.addEventListener('wheel', handleWheel, { passive: false });
    return () => notebook.removeEventListener('wheel', handleWheel);
  }, []);

  return (
    <DesktopWindow {...props} compact>
      <article
        ref={notebookRef}
        className="about-notebook"
        tabIndex={0}
        aria-label="About Michael Rey Belga"
      >
        <figure className="about-portrait">
          <img src={portrait} alt="Portrait of Michael Rey Belga" width={2048} height={2048} />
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

          <section className="about-chapter">
            <p className="about-period">First year</p>
            <h3>The first program I could call mine</h3>
            <p>
              I recently found <code>tryhard.c</code>, my first-year final project. It opens with
              “Welcome to Branch Manager!” I wrote it from scratch, by myself, without AI. It was a terminal
              program for managing store branches, stock, budgets, and expenses. I used linked lists to hold
              records and saved them in CSV files. The old Bikol comments took me right back. I’d left myself
              little explanations beside the code as I figured out how each part worked.
            </p>
            <details className="about-excerpt">
              <summary>Read a piece of <code>tryhard.c</code></summary>
              <pre><code>{branchManagerExcerpt}</code></pre>
            </details>
          </section>

          <section className="about-chapter">
            <p className="about-period">Second &amp; third years</p>
            <h3>Trying to learn everything</h3>
            <p>
              After building CRUD programs in C, I spent my second year learning databases, Java, and object-oriented
              programming. In my third year I got into machine learning and computer vision, and both now shape my
              fourth-year thesis. I wanted to get good at everything I was learning. After a while, I realized
              I was spreading my time across so many subjects that I hadn’t gone deep enough in any one to know
              what I wanted to do with it.
            </p>
          </section>

          <section className="about-chapter">
            <p className="about-period">Fourth year</p>
            <h3>Where I want to go next</h3>
            <p>
              It took me three and a half years to find a direction, and it clicked while building this portfolio.
              I want to train computer vision models and make them useful by building web apps around them.
              I’m drawn to the web because I want somebody to be able to open what I built and use it to solve
              a real problem. I still have a lot to learn as a web developer, and now I know what I want to do
              with those skills.
            </p>
          </section>
          <section className="about-chapter">
            <p className="about-period">June–July 2026</p>
            <h3>Albay Electric Cooperative</h3>
            <p>
              During my software development internship, I built a camera-based attendance system as an individual
              project. I connected a Python recognition service to a Node.js backend and a React dashboard so staff
              could see entry and exit events and review the saved attendance records.
            </p>
            <p>
              <a href="?view=portfolio#aleco" target="_blank" rel="noreferrer">Read the ALECO case study</a>
            </p>
          </section>
        </div>
      </article>
    </DesktopWindow>
  );
}
