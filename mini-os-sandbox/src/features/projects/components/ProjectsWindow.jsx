import { FolderIcon } from '../../desktop/components/DesktopIcons';

export function ProjectsWindow({ children, isVisible, windowRef }) {
  return (
    <section
      ref={windowRef}
      hidden={!isVisible}
      tabIndex={-1}
      aria-labelledby="projects-window-title"
      className="absolute inset-x-2 top-2 bottom-2 z-10 flex flex-col overflow-hidden rounded-xl border border-line bg-window shadow-2xl outline-none md:inset-x-auto md:top-[8%] md:bottom-[2%] md:left-[clamp(4.5rem,8vw,8rem)] md:w-[min(78vw,66rem)]"
    >
      {children}
    </section>
  );
}

ProjectsWindow.Header = function Header({ onMinimize, onClose }) {
  return (
    <header className="flex shrink-0 items-center justify-between border-b border-line px-3 py-1 sm:px-4">
      <h1 id="projects-window-title" className="flex items-center gap-2 text-sm font-semibold sm:text-base">
        <FolderIcon className="size-5 text-accent" />
        Projects
      </h1>
      <div className="flex gap-1">
        <button
          type="button"
          aria-label="Minimize Projects"
          className="size-8 rounded-md text-lg hover:bg-panel"
          onClick={onMinimize}
        >
          −
        </button>
        <button
          type="button"
          aria-label="Close Projects"
          className="size-8 rounded-md text-lg hover:bg-panel"
          onClick={onClose}
        >
          ×
        </button>
      </div>
    </header>
  );
};

ProjectsWindow.Sidebar = function Sidebar({
  categories, activeCategoryId, projects, activeProjectId, onCategoryChange, onProjectChange,
}) {
  return (
    <nav
      aria-label="Project categories"
      className="shrink-0 overflow-auto border-b border-line bg-panel/40 p-2 md:w-41 md:border-r md:border-b-0"
    >
      <div className="flex flex-wrap gap-1 md:block md:space-y-1">
        {categories.map(category => (
          <button
            key={category.id}
            type="button"
            aria-pressed={activeCategoryId === category.id}
            className="rounded-md px-2.5 py-1.5 text-left text-xs font-medium hover:bg-panel aria-pressed:bg-accent/15 aria-pressed:text-accent sm:text-sm md:block md:w-full"
            onClick={() => onCategoryChange(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>

      <ul aria-label="Projects in category" className="mt-2 flex flex-wrap gap-1 border-t border-line pt-2 md:block md:space-y-1">
        {projects.map(project => (
          <li key={project.id}>
            <button
              type="button"
              aria-current={activeProjectId === project.id ? 'true' : undefined}
              className="rounded-md px-2.5 py-1.5 text-left text-xs text-muted hover:bg-panel aria-[current=true]:bg-panel aria-[current=true]:text-ink sm:text-sm md:w-full"
              onClick={() => onProjectChange(project.id)}
            >
              {project.title}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};
