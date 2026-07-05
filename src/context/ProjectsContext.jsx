import { createContext, useContext, useEffect, useState } from 'react';

const ProjectsContext = createContext(null);
const STORAGE_KEY = 'buildr.projects.v1';

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('Could not read saved projects', e);
  }
  return [
    {
      id: 'demo-1',
      name: 'My First Landing Page',
      elements: [],
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 3,
      updatedAt: Date.now() - 1000 * 60 * 60 * 5,
      accent: '#FF6B4A',
    },
  ];
}

export function ProjectsProvider({ children }) {
  const [projects, setProjects] = useState(loadInitial);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch (e) {
      console.warn('Could not save projects', e);
    }
  }, [projects]);

  function createProject(name) {
    const id = `proj-${Date.now()}`;
    const accents = ['#FF6B4A', '#3EC9B0', '#8B7CF6', '#F5C451'];
    const newProject = {
      id,
      name: name || 'Untitled project',
      elements: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
      accent: accents[Math.floor(Math.random() * accents.length)],
    };
    setProjects((prev) => [newProject, ...prev]);
    return id;
  }

  function getProject(id) {
    return projects.find((p) => p.id === id) || null;
  }

  function updateProjectElements(id, elements) {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, elements, updatedAt: Date.now() } : p))
    );
  }

  function renameProject(id, name) {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, name } : p)));
  }

  function deleteProject(id) {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  }

  function duplicateProject(id) {
    const source = getProject(id);
    if (!source) return null;
    const newId = `proj-${Date.now()}`;
    const copy = {
      ...source,
      id: newId,
      name: `${source.name} copy`,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setProjects((prev) => [copy, ...prev]);
    return newId;
  }

  function createProjectFromTemplate(template) {
    const id = `proj-${Date.now()}`;
    const newProject = {
      id,
      name: template.name,
      elements: template.elements.map((el, i) => ({ ...el, id: `${id}-el-${i}` })),
      createdAt: Date.now(),
      updatedAt: Date.now(),
      accent: template.accent || '#FF6B4A',
    };
    setProjects((prev) => [newProject, ...prev]);
    return id;
  }

  return (
    <ProjectsContext.Provider
      value={{
        projects,
        createProject,
        getProject,
        updateProjectElements,
        renameProject,
        deleteProject,
        duplicateProject,
        createProjectFromTemplate,
      }}
    >
      {children}
    </ProjectsContext.Provider>
  );
}

export function useProjects() {
  const ctx = useContext(ProjectsContext);
  if (!ctx) throw new Error('useProjects must be used within ProjectsProvider');
  return ctx;
}
