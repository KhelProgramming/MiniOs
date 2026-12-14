import { useRef, useState } from 'react';
import { DesktopWindow } from '../desktop/components/DesktopWindow';
import { useMonitorScroll } from '../desktop/hooks/useMonitorScroll';
import portrait from './khel.webp';
import './AboutView.css';

const branchManagerExcerpt = `struct Branches
{
    char branchName[30];
    int budget, initialBudget;
    struct Branches *next1;
}; // linklist naman ini para sa mga branches.`;

const pages = [
  {
    date: '2023',
    tab: 'Getting started',
    title: 'How I found what I wanted to build',
    note: 'Bicol University',
    story: 'When I entered Bicol University in 2023, I wanted to understand how programs worked. I was also scared I might struggle in Computer Science because I knew so little about hardware or software. That curiosity was the reason I chose the degree, so I started with what I could build in C.',
  },
  {
    date: 'First year',
    tab: 'My first project',
    title: 'The first program I could call mine',
    note: 'C · Linked lists · CSV',
    story: <>
      I recently found <code>tryhard.c</code>, my first-year final project. It opens with “Welcome to Branch Manager!”
      I wrote it from scratch, by myself, without AI. It was a terminal program for managing store branches, stock,
      budgets, and expenses. I used linked lists to hold records and saved them in CSV files. The old Bikol comments
      took me right back. I’d left myself little explanations beside the code as I figured out how each part worked.
    </>,
    excerpt: branchManagerExcerpt,
  },
  {
    date: 'Years 2–3',
    tab: 'Trying everything',
    title: 'From Java to computer vision',
    note: 'Java · Databases · Computer vision',
    story: 'After building CRUD programs in C, I spent my second year learning databases, Java, and object-oriented programming. In my third year I got into machine learning and computer vision, and both now shape my fourth-year thesis. I wanted to get good at everything I was learning. After a while, I realized I was spreading my time across so many subjects that I hadn’t gone deep enough in any one to know what I wanted to do with it.',
  },
  {
    date: 'June–July 2026',
    tab: 'ALECO internship',
    title: 'Taking a model into a real workflow',
    note: 'ALECO Attendance · Project Arcade',
    story: 'During my software development internship at Albay Electric Cooperative, I built a camera-based attendance system as an individual project. I connected a Python recognition service to a Node.js backend and a React dashboard so staff could see entry and exit events and review the saved attendance records.',
  },
  {
    date: 'Fourth year',
    tab: 'What comes next',
    title: 'Models that people can use',
    note: 'Computer vision × Web development',
    story: 'It took me three and a half years to find a direction, and it clicked while building this portfolio. I want to train computer vision models and make them useful by building web apps around them. I’m drawn to the web because I want somebody to be able to open what I built and use it to solve a real problem. I still have a lot to learn as a web developer, and now I know what I want to do with those skills.',
  },
];

export default function AboutView(props) {
  const [pageNumber, setPageNumber] = useState(0);
  const readerRef = useRef(null);
  const page = pages[pageNumber];
  useMonitorScroll(readerRef);

  function openPage(index) {
    if (index === pageNumber || index < 0 || index >= pages.length) return;

    setPageNumber(index);
    readerRef.current.scrollTop = 0;
  }

  return (
    <DesktopWindow {...props} compact>
      <article ref={readerRef} tabIndex={0} className="about-notebook" aria-label="About Michael Rey Belga">
        <nav className="about-ribbons" aria-label="Notebook chapters">
          {pages.map(({ date, tab }, index) => (
            <button key={tab} type="button" aria-current={index === pageNumber ? 'page' : undefined}
              onClick={() => openPage(index)}>
              <span>{date}</span>
              <strong>{tab}</strong>
            </button>
          ))}
        </nav>

        <div className="about-spread">
          <aside className="about-profile">
            <figure className="about-portrait">
              <img src={portrait} alt="Portrait of Michael Rey Belga" width={2048} height={2048} />
              <figcaption>Michael Rey Belga</figcaption>
            </figure>
            <p>Computer Science<br />Bicol University</p>
          </aside>

          <section className="about-entry" aria-labelledby="notebook-page-title">
            <p className="about-period">{page.date}</p>
            <h2 id="notebook-page-title" aria-live="polite">{page.title}</h2>
            <p>{page.story}</p>
            {page.excerpt && (
              <details className="about-excerpt">
                <summary>Read a piece of <code>tryhard.c</code></summary>
                <pre><code>{page.excerpt}</code></pre>
              </details>
            )}
            <p className="about-note">{page.note}</p>
            <nav className="about-page-controls" aria-label="Turn notebook page">
              <button type="button" disabled={pageNumber === 0} onClick={() => openPage(pageNumber - 1)}>‹ Previous page</button>
              <span>Page {pageNumber + 1} of {pages.length}</span>
              <button type="button" disabled={pageNumber === pages.length - 1} onClick={() => openPage(pageNumber + 1)}>Next page ›</button>
            </nav>
          </section>
        </div>
      </article>
    </DesktopWindow>
  );
}
