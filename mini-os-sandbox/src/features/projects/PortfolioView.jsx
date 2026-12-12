import { useEffect } from 'react';
import { arcadeProjects } from './arcadeProjects';
import { ProjectDetails } from './ProjectDetails';
import './PortfolioView.css';

export default function PortfolioView() {
  useEffect(() => {
    function showSection() {
      const section = document.getElementById(window.location.hash.slice(1));
      section?.scrollIntoView();
      section?.focus({ preventScroll: true });
    }

    showSection();
    window.addEventListener('hashchange', showSection);
    return () => window.removeEventListener('hashchange', showSection);
  }, []);

  return (
    <main className="portfolio-reader">
      <header className="portfolio-reader-header">
        <a href="?">Open MiniOS</a>
        <nav aria-label="Portfolio">
          <a href="#work">Selected work</a>
          <a href="#resume">Résumé</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="work" tabIndex={-1}>
        <h1>Selected work</h1>
        <p>Michael Rey Belga · Computer Science student building web apps with computer vision.</p>
        <nav className="portfolio-cases" aria-label="Projects">
          {arcadeProjects.map(project => (
            <a key={project.id} href={`#${project.id}`}>{project.title}</a>
          ))}
        </nav>

        {arcadeProjects.map(project => {
          const shot = project.images[project.id === 'aleco' ? 1 : 0];

          return (
            <article key={project.id} id={project.id} tabIndex={-1}>
              <header className="portfolio-case-header">
                <div>
                  <p className="portfolio-project-type">{project.type}</p>
                  <h2>{project.title}</h2>
                  <p>{project.summary}</p>
                  <ul className="portfolio-cases" aria-label="Technology">
                    {project.stack.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </div>

                {project.demo ? (
                  <figure>
                    <video
                      src={project.demo.src}
                      poster={project.demo.poster}
                      controls
                      playsInline
                      preload="none"
                      aria-label={project.demo.label}
                    />
                    <figcaption>Recorded demo using sample attendance records.</figcaption>
                  </figure>
                ) : (
                  <img src={shot.src} alt={shot.alt} loading="lazy" />
                )}
              </header>
              <ProjectDetails project={project} />
            </article>
          );
        })}
      </section>

      <section className="portfolio-resume" id="resume" tabIndex={-1}>
        <h2>Michael Rey Belga</h2>
        <p>Computer Science student focused on web development and computer vision.</p>

        <h3>Experience</h3>
        <p><strong>Albay Electric Cooperative</strong> · Software development internship · June–July 2026</p>
        <p>Built a camera-based attendance system as an individual project, connecting a Python recognition service, a Node.js backend, a PostgreSQL database, and a React dashboard.</p>

        <h3>Education</h3>
        <p>Bicol University · BS Computer Science · 2023–present</p>

        <h3>Selected projects</h3>
        <ul className="portfolio-cases">
          {arcadeProjects.slice(0, 3).map(project => (
            <li key={project.id}><a href={`#${project.id}`}>{project.title}</a></li>
          ))}
        </ul>

        <h3>Contact</h3>
        <p>
          <a href="mailto:belgamichaelrey@gmail.com">belgamichaelrey@gmail.com</a>
          {' · '}<a href="https://github.com/KhelProgramming">GitHub</a>
        </p>
        <button type="button" onClick={() => window.print()}>Print / Save PDF</button>
      </section>

      <section id="contact" tabIndex={-1}>
        <h2>Get in touch</h2>
        <p>
          <a href="mailto:belgamichaelrey@gmail.com">Email Michael</a>
          {' · '}<a href="https://github.com/KhelProgramming">GitHub</a>
        </p>
      </section>
    </main>
  );
}