import { useEffect } from 'react';

export function useMonitorScroll(ref) {
  useEffect(() => {
    const area = ref.current;
    if (!area || window.parent === window) return;

    function handleWheel(event) {
      if (event.ctrlKey || event.shiftKey || !event.cancelable || event.defaultPrevented) return;
      const { deltaMode, deltaX, deltaY } = event;
      if (!deltaY || Math.abs(deltaX) > Math.abs(deltaY)) return;
      if (area.scrollHeight <= area.clientHeight) return;

      const unit = deltaMode === WheelEvent.DOM_DELTA_LINE ? 26
        : deltaMode === WheelEvent.DOM_DELTA_PAGE ? area.clientHeight : 1;

      event.preventDefault();
      area.scrollTop += deltaY * unit;
    }

    // The browser can miss native wheel scrolling on the transformed monitor.
    area.addEventListener('wheel', handleWheel, { passive: false });
    return () => area.removeEventListener('wheel', handleWheel);
  }, [ref]);
}
