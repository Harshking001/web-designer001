import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

function timeAgo(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function ProjectCard({ project, onDuplicate, onDelete }) {
  const navigate = useNavigate();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="card"
      style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
    >
      <div
        onClick={() => navigate(`/workspace/${project.id}`)}
        style={{
          height: 120,
          background: `linear-gradient(135deg, ${project.accent}, var(--chrome-panel-light))`,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <i className="bi bi-layout-wtf" style={{ fontSize: 28, color: 'rgba(255,255,255,0.85)' }} />
        <span
          style={{
            position: 'absolute', top: 10, right: 10, fontSize: 11, fontFamily: 'var(--font-mono)',
            background: 'rgba(0,0,0,0.25)', color: '#fff', padding: '3px 8px', borderRadius: 999,
          }}
        >
          {project.elements.length} components
        </span>
      </div>

      <div style={{ padding: 16, flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div>
          <h3 style={{ fontSize: 15, marginBottom: 4 }}>{project.name}</h3>
          <p style={{ fontSize: 12, color: 'var(--text-faint)' }}>Edited {timeAgo(project.updatedAt)}</p>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
          <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center', fontSize: 13 }} onClick={() => navigate(`/workspace/${project.id}`)}>
            Open
          </button>
          <button className="btn-icon" title="Duplicate" onClick={() => onDuplicate(project.id)}>
            <i className="bi bi-copy" />
          </button>
          <button className="btn-icon" title="Delete" onClick={() => onDelete(project.id)}>
            <i className="bi bi-trash3" style={{ color: 'var(--danger)' }} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
