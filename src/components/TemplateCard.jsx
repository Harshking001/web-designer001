import { motion } from 'framer-motion';
import ElementRenderer from './ElementRenderer.jsx';

export default function TemplateCard({ template, onUse, onViewCode }) {
  const scale = 240 / 480;

  return (
    <motion.div layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card" style={{ overflow: 'hidden' }}>
      <div style={{ background: 'var(--canvas-bg)', height: 150, position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute', left: 0, top: 0, width: 480, height: template.canvasHeight,
            transform: `scale(${scale})`, transformOrigin: 'top left',
          }}
        >
          {template.elements.map((el, i) => (
            <ElementRenderer key={i} element={{ ...el, id: `preview-${i}`, imageSeed: `${template.id}-${i}` }} selected={false} editable={false} />
          ))}
        </div>
      </div>
      <div style={{ padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
          <h3 style={{ fontSize: 15 }}>{template.name}</h3>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: template.accent }} />
        </div>
        <p style={{ fontSize: 12, color: 'var(--text-faint)', marginBottom: 14 }}>by {template.author}</p>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center', fontSize: 13 }} onClick={() => onUse(template)}>
            Use template
          </button>
          <button className="btn btn-ghost" style={{ fontSize: 13 }} onClick={() => onViewCode(template)}>
            <i className="bi bi-code-slash" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
