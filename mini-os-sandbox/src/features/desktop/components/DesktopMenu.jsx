import { useLayoutEffect, useRef } from 'react';

export function DesktopMenu({ position, menuRef, onRefresh, onDismiss, onCancel }) {
  const refreshButtonRef = useRef(null);

  useLayoutEffect(() => {
    refreshButtonRef.current?.focus();
  }, [position]);

  return (
    <div
      ref={menuRef}
      role="menu"
      aria-label="Desktop menu"
      className="fixed z-30 w-40 rounded-lg border border-line bg-window p-1 shadow-xl"
      style={{
        left: `clamp(4px, ${position.x}px, calc(100% - 10rem - 4px))`,
        top: `clamp(4px, ${position.y}px, calc(100% - 3rem))`,
      }}
      onContextMenu={event => event.preventDefault()}
      onBlur={onDismiss}
    >
      <button
        ref={refreshButtonRef}
        type="button"
        role="menuitem"
        className="flex h-9 w-full items-center gap-2 rounded-md px-2 text-left text-sm hover:bg-panel focus:bg-panel"
        onClick={onRefresh}
        onKeyDown={event => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            onCancel();
          }
        }}
      >
        <svg aria-hidden="true" className="size-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 4v6h-6m6 0a8 8 0 1 0 0 7" />
        </svg>
        Refresh
      </button>
    </div>
  );
}
