import { useRef } from 'react';
import { ShellIcon } from '../desktop/components/DesktopIcons';
import { DesktopWindow } from '../desktop/components/DesktopWindow';
import { ProjectMedia } from './components/ProjectMedia';
import { PROJECT_CATEGORIES } from './config';
import { useProjects } from './hooks/useProjects';

export default function ProjectsView({ isVisible, title = 'File Explorer', icon = 'folder', onMinimize, onClose }) {
  const windowRef = useRef(null);
  const {
    activeCategory, location, locationName, folders, projects,
    selectedId, selectedFolder, selectedProject, query, setQuery, select,
    navigate, travel, canGoBack, canGoForward,
  } = useProjects();

  const items = [
    ...folders.map(folder => ({ ...folder, name: folder.label, kind: 'Folder', icon: 'folder' })),
    ...projects.map(project => ({ ...project, name: project.title, kind: 'Project', icon: 'file' })),
  ];

  function openFolder(nextLocation) {
    navigate(nextLocation);
    windowRef.current?.focus({ preventScroll: true });
  }

  return (
    <DesktopWindow title={title} icon={icon} isVisible={isVisible} windowRef={windowRef}
      onMinimize={onMinimize} onClose={onClose}>
      <div className="explorer-toolbar">
        <div className="explorer-history">
          <button type="button" className="shell-icon-button" aria-label="Back" disabled={!canGoBack} onClick={() => travel(-1)}>
            <ShellIcon name="back" />
          </button>
          <button type="button" className="shell-icon-button" aria-label="Forward" disabled={!canGoForward} onClick={() => travel(1)}>
            <ShellIcon name="forward" />
          </button>
          <button type="button" className="shell-icon-button" aria-label="Up to Projects"
            disabled={!activeCategory} onClick={() => openFolder('projects')}>
            <ShellIcon name="up" />
          </button>
        </div>
        <nav className="explorer-address" aria-label="Folder path">
          <ShellIcon name="folder" />
          {activeCategory ? (
            <>
              <button type="button" onClick={() => openFolder('projects')}>Projects</button>
              <ShellIcon name="chevron" />
              <span aria-current="location">{locationName}</span>
            </>
          ) : <span aria-current="location">Projects</span>}
        </nav>
        <label className="explorer-search">
          <ShellIcon name="search" />
          <input type="search" value={query} placeholder={`Search ${locationName}`}
            aria-label={`Search ${locationName}`} onChange={event => setQuery(event.target.value)} />
        </label>
      </div>

      <div className="explorer-content">
        <nav className="explorer-places" aria-label="Project folders">
          <span className="shell-section-label">Places</span>
          <button type="button" className="explorer-place" aria-current={location === 'projects' ? 'location' : undefined}
            onClick={() => openFolder('projects')}>
            <ShellIcon name="folder" /> Projects
          </button>
          {PROJECT_CATEGORIES.map(category => (
            <button key={category.id} type="button" className="explorer-place explorer-place-child"
              aria-current={location === category.id ? 'location' : undefined} onClick={() => openFolder(category.id)}>
              <ShellIcon name="folder" /> {category.label}
            </button>
          ))}
        </nav>

        <div className="explorer-main">
          <section className="explorer-list" aria-label={`${locationName} items`}>
            <div className="explorer-location">
              <h2>{locationName}</h2>
            </div>
            <div className="explorer-columns" aria-hidden="true"><span>Name</span><span>Kind</span></div>
            {items.length > 0 ? (
              <ul className="explorer-items">
                {items.map(item => (
                  <li key={item.id}>
                    <button type="button" className="explorer-item"
                      title={item.kind === 'Folder' ? 'Double-click to open folder' : undefined}
                      aria-label={`${item.name}, ${item.kind}`}
                      aria-pressed={selectedId === item.id}
                      onClick={event => {
                        const openNow = event.detail === 0 || event.nativeEvent.pointerType === 'touch';
                        if (openNow && item.icon === 'folder') openFolder(item.id);
                        else select(item.id);
                      }}
                      onDoubleClick={() => {
                        if (item.icon === 'folder') openFolder(item.id);
                      }}>
                      <span><ShellIcon name={item.icon} /> {item.name}</span>
                      <span>{item.kind}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : <p className="explorer-empty">No items match your search.</p>}
          </section>

          <section className="explorer-preview" aria-label="Preview">
            <p className="shell-section-label">Preview</p>
            {selectedProject ? (
              <article>
                <h3>{selectedProject.title}</h3>
                <p className="explorer-description">{selectedProject.description}</p>
                <ProjectMedia key={selectedProject.id} project={selectedProject} isVisible={isVisible} />
              </article>
            ) : selectedFolder ? (
              <div className="explorer-folder-preview">
                <ShellIcon name="folder" />
                <h3>{selectedFolder.label}</h3>
                <button type="button" className="shell-menu-item"
                  onClick={() => openFolder(selectedFolder.id)}>Open folder <ShellIcon name="forward" /></button>
              </div>
            ) : (
              <div className="explorer-empty-preview">
                <ShellIcon name="file" />
                <p>Select an item to preview it.</p>
              </div>
            )}
          </section>
        </div>
      </div>

      <footer className="explorer-status">
        <span>{items.length} {items.length === 1 ? 'item' : 'items'}</span>
        {(selectedFolder || selectedProject) && <span>1 selected</span>}
      </footer>
    </DesktopWindow>
  );
}
