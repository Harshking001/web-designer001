import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useProjects } from '../context/ProjectsContext.jsx';
import ProjectCard from '../components/ProjectCard.jsx';

export default function Dashboard() {
  const { projects, createProject, duplicateProject, deleteProject } = useProjects();
  const [newName, setNewName] = useState('');
  const navigate = useNavigate();

  const totalElements = projects.reduce((sum, p) => sum + p.elements.length, 0);
  const mostRecent = projects.slice().sort((a, b) => b.updatedAt - a.updatedAt)[0];

  function handleCreate() {
    const id = createProject(newName.trim() || 'Untitled project');
    setNewName('');
    navigate(`/workspace/${id}`);
  }

  return (
    <div className="page-shell" style={{ paddingTop: 40, paddingBottom: 80 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 28, marginBottom: 6 }}>Your projects</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Pick up where you left off, or start something new.</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            className="text-input"
            style={{ width: 220 }}
            placeholder="New project name…"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
          />
          <button className="btn btn-primary" onClick={handleCreate}>
            <i className="bi bi-plus-lg" /> New project
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 36 }}>
        <div className="card" style={{ padding: 18 }}>
          <p className="field-label">Ongoing projects</p>
          <p style={{ fontSize: 26, fontWeight: 700 }}>{projects.length}</p>
        </div>
        <div className="card" style={{ padding: 18 }}>
          <p className="field-label">Total components placed</p>
          <p style={{ fontSize: 26, fontWeight: 700 }}>{totalElements}</p>
        </div>
        <div className="card" style={{ padding: 18 }}>
          <p className="field-label">Last active</p>
          <p style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>{mostRecent ? mostRecent.name : '—'}</p>
        </div>
      </div>

      {projects.length === 0 ? (
        <div className="card" style={{ padding: 60, textAlign: 'center' }}>
          <i className="bi bi-inboxes" style={{ fontSize: 32, color: 'var(--text-faint)' }} />
          <p style={{ marginTop: 12, color: 'var(--text-muted)' }}>No projects yet — create your first one above.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: 16 }}>
          <AnimatePresence>
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onDuplicate={duplicateProject}
                onDelete={deleteProject}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
