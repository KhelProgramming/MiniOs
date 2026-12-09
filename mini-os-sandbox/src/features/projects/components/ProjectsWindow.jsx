import { useRef, useState } from 'react';
import { FolderIcon, ShellIcon } from '../../desktop/components/DesktopIcons';

export function ProjectsWindow({ children, isVisible, windowRef, onMinimize, onClose }) {
  const [isMaximized, setMaximized] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef(null);

  function startDrag(event) {
    if (event.button !== 0 || isMaximized || event.target.closest('button')) return;
    const rect = windowRef.current.getBoundingClientRect();
    const bounds = windowRef.current.parentElement.getBoundingClientRect();
    dragRef.current = {
      pointer: event.pointerId,
      startX: event.clientX, startY: event.clientY,
      x: offset.x, y: offset.y,
      left: bounds.left - rect.left, right: bounds.right - rect.right,
      top: bounds.top - rect.top, bottom: bounds.bottom - rect.bottom,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveWindow(event) {
    const drag = dragRef.current;
    if (drag?.pointer !== event.pointerId) return;
    setOffset({
      x: drag.x + Math.max(drag.left, Math.min(drag.right, event.clientX - drag.startX)),
      y: drag.y + Math.max(drag.top, Math.min(drag.bottom, event.clientY - drag.startY)),
    });
  }

  function endDrag() {
    dragRef.current = null;
  }

  function toggleMaximize() {
    endDrag();
    setMaximized(value => !value);
  }

  return (
    <section ref={windowRef} hidden={!isVisible} tabIndex={-1} aria-labelledby="projects-window-title"
      className="explorer-window" data-maximized={isMaximized}
      style={{ '--window-x': `${offset.x}px`, '--window-y': `${offset.y}px` }}>
      <header className="explorer-titlebar"
        onPointerDown={startDrag} onPointerMove={moveWindow}
        onLostPointerCapture={endDrag}
        onDoubleClick={event => {
          if (!event.target.closest('button')) toggleMaximize();
        }}>
        <h1 id="projects-window-title"><FolderIcon /> File Explorer</h1>
        <div className="explorer-window-actions">
          <button type="button" aria-label="Minimize Projects" onClick={onMinimize}>
            <ShellIcon name="minimize" />
          </button>
          <button type="button" aria-label={isMaximized ? 'Restore Projects window' : 'Maximize Projects'}
            onClick={toggleMaximize}>
            <ShellIcon name={isMaximized ? 'restore' : 'maximize'} />
          </button>
          <button type="button" className="explorer-close" aria-label="Close Projects" onClick={onClose}>
            <ShellIcon name="close" />
          </button>
        </div>
      </header>
      {children}
    </section>
  );
}