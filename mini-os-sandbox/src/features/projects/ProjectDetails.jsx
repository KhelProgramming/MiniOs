import { ALECO_FLOW } from './arcadeProjects';

export function ProjectDetails({ project }) {
  return (
    <div className="project-details">
      {project.id === 'aleco' && (
        <ol className="project-workflow" aria-label="Attendance system flow">
          {ALECO_FLOW.map(([step, note]) => (
            <li key={step}><strong>{step}</strong><span>{note}</span></li>
          ))}
        </ol>
      )}
      <dl className="project-facts">
        {project.points.map(([heading, body]) => (
          <div key={heading}><dt>{heading}</dt><dd>{body}</dd></div>
        ))}
      </dl>
      {project.repo && (
        <a href={project.repo} target="_blank" rel="noreferrer">Source and setup</a>
      )}
    </div>
  );
}