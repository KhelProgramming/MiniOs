import { useState } from 'react';
import { PROJECT_CATEGORIES, PROJECTS } from '../config';

const ROOT = 'projects';

export function useProjects() {
  const [history, setHistory] = useState({ entries: [ROOT], index: 0 });
  const [selectedId, setSelectedId] = useState(null);
  const [query, setQuery] = useState('');
  const location = history.entries[history.index];
  const activeCategory = PROJECT_CATEGORIES.find(category => category.id === location);
  const locationName = activeCategory?.label ?? 'Projects';
  const term = query.trim().toLowerCase();
  const folders = activeCategory ? [] : PROJECT_CATEGORIES.filter(category => category.label.toLowerCase().includes(term));
  const projects = activeCategory
    ? PROJECTS.filter(project => project.categoryIds.includes(activeCategory.id) && project.title.toLowerCase().includes(term))
    : term ? PROJECTS.filter(project => project.title.toLowerCase().includes(term)) : [];
  const selectedFolder = folders.find(folder => folder.id === selectedId);
  const selectedProject = projects.find(project => project.id === selectedId);

  function resetSelection() {
    setSelectedId(null);
    setQuery('');
  }

  function navigate(nextLocation) {
    if (nextLocation === location) return;
    setHistory(current => ({
      entries: [...current.entries.slice(0, current.index + 1), nextLocation],
      index: current.index + 1,
    }));
    resetSelection();
  }

  function travel(step) {
    const nextIndex = history.index + step;
    if (nextIndex < 0 || nextIndex >= history.entries.length) return;
    setHistory(current => ({ ...current, index: nextIndex }));
    resetSelection();
  }

  return {
    activeCategory, location, locationName, folders, projects, selectedId, selectedFolder, selectedProject,
    query, setQuery, select: setSelectedId, navigate, travel,
    canGoBack: history.index > 0,
    canGoForward: history.index < history.entries.length - 1,
  };
}