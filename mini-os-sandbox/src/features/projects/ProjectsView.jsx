import { useEffect, useRef } from 'react';
import { ProjectMedia } from './components/ProjectMedia';
import { ProjectsWindow } from './components/ProjectsWindow';
import { PROJECT_CATEGORIES } from './config';
import { useProjects } from './hooks/useProjects';

export default function ProjectsView({ isVisible, onMinimize, onClose }) {
  const windowRef = useRef(null);
  const {
    activeCategoryId, activeProject, visibleProjects, selectCategory, selectProject,
  } = useProjects();

  useEffect(() => {
    if (isVisible) windowRef.current?.focus();
  }, [isVisible]);

  return (
    <ProjectsWindow isVisible={isVisible} windowRef={windowRef}>
      <ProjectsWindow.Header onMinimize={onMinimize} onClose={onClose} />
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <ProjectsWindow.Sidebar
          categories={PROJECT_CATEGORIES}
          activeCategoryId={activeCategoryId}
          projects={visibleProjects}
          activeProjectId={activeProject?.id}
          onCategoryChange={selectCategory}
          onProjectChange={selectProject}
        />
        <div className="min-h-0 min-w-0 flex-1 overflow-y-auto px-3 py-2.5 sm:px-4">
          {activeProject ? (
            <article>
              <h2 className="text-xl leading-tight font-bold sm:text-2xl">{activeProject.title}</h2>
              <p className="mt-1 text-sm text-muted">{activeProject.description}</p>
              <ProjectMedia key={activeProject.id} project={activeProject} isVisible={isVisible} />
            </article>
          ) : (
            <p className="text-sm text-muted">No projects published in this category yet.</p>
          )}
        </div>
      </div>
    </ProjectsWindow>
  );
}
