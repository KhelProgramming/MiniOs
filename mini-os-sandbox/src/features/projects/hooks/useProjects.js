import { useState } from 'react';
import { DEFAULT_CATEGORY_ID, PROJECTS } from '../config';

export function useProjects() {
  const [activeCategoryId, setActiveCategoryId] = useState(DEFAULT_CATEGORY_ID);
  const [activeProjectId, setActiveProjectId] = useState(null);

  const visibleProjects = PROJECTS.filter(project => project.categoryIds.includes(activeCategoryId));
  const activeProject = visibleProjects.find(project => project.id === activeProjectId) ?? visibleProjects[0];

  function selectCategory(categoryId) {
    setActiveCategoryId(categoryId);
    setActiveProjectId(null);
  }

  return {
    activeCategoryId,
    activeProject,
    visibleProjects,
    selectCategory,
    selectProject: setActiveProjectId,
  };
}
