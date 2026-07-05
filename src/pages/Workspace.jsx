import { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProjects } from '../context/ProjectsContext.jsx';
import { createElement } from '../utils/elementFactory.js';
import { generateCode } from '../utils/codeGenerator.js';
import ElementRenderer from '../components/ElementRenderer.jsx';
import Palette from '../components/Palette.jsx';
import Inspector from '../components/Inspector.jsx';
import ExportModal from '../components/ExportModal.jsx';

export default function Workspace() {
  const { projectId } = useParams();
  const { getProject, updateProjectElements, renameProject } = useProjects();
  const project = getProject(projectId);

  const [elements, setElements] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [name, setName] = useState(project ? project.name : '');
  const [preview, setPreview] = useState(false);
  const [previewKey, setPreviewKey] = useState(0);
  const [showExport, setShowExport] = useState(false);
  const [saved, setSaved] = useState(true);

  const canvasRef = useRef(null);
  const loadedRef = useRef(null);
  const dragState = useRef(null);

  // Load elements once per project
  useEffect(() => {
    if (project && loadedRef.current !== project.id) {
      setElements(project.elements);
      setName(project.name);
      loadedRef.current = project.id;
      setSelectedId(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project?.id]);

  // Persist to context (autosave) whenever elements change
  useEffect(() => {
    if (!project || loadedRef.current !== project.id) return;
    setSaved(false);
    const t = setTimeout(() => {
      updateProjectElements(project.id, elements);
      setSaved(true);
    }, 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elements]);

  if (!project) {
    return (
      <div className="page-shell" style={{ paddingTop: 80, textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>This project doesn't exist (anymore).</p>
        <Link to="/dashboard" className="btn btn-primary">Back to dashboard</Link>
      </div>
    );
  }

  const selected = elements.find((el) => el.id === selectedId) || null;

  function handleDrop(e) {
    e.preventDefault();
    const type = e.dataTransfer.getData('application/buildr-component');
    if (!type) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left + canvasRef.current.scrollLeft;
    const y = e.clientY - rect.top + canvasRef.current.scrollTop;
    const el = createElement(type, x, y);
    setElements((prev) => [...prev, el]);
    setSelectedId(el.id);
  }

  function handleElementMouseDown(e, el) {
    if (preview) return;
    e.stopPropagation();
    setSelectedId(el.id);
    dragState.current = {
      id: el.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: el.x,
      origY: el.y,
    };
    window.addEventListener('mousemove', handleWindowMouseMove);
    window.addEventListener('mouseup', handleWindowMouseUp);
  }

  function handleWindowMouseMove(e) {
    const ds = dragState.current;
    if (!ds) return;
    const dx = e.clientX - ds.startX;
    const dy = e.clientY - ds.startY;
    setElements((prev) =>
      prev.map((el) =>
        el.id === ds.id ? { ...el, x: Math.max(0, ds.origX + dx), y: Math.max(0, ds.origY + dy) } : el
      )
    );
  }

  function handleWindowMouseUp() {
    dragState.current = null;
    window.removeEventListener('mousemove', handleWindowMouseMove);
    window.removeEventListener('mouseup', handleWindowMouseUp);
  }

  function handleUpdateElement(updated) {
    setElements((prev) => prev.map((el) => (el.id === updated.id ? updated : el)));
  }

  function handleDeleteElement(id) {
    setElements((prev) => prev.filter((el) => el.id !== id));
    setSelectedId(null);
  }

  function togglePreview() {
    setPreview((p) => !p);
    setPreviewKey((k) => k + 1);
    setSelectedId(null);
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 61px)' }}>
      {/* Toolbar */}
      <div
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '10px 18px', borderBottom: '1px solid var(--chrome-border)', gap: 12, flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Link to="/dashboard" className="btn-icon"><i className="bi bi-arrow-left" /></Link>
          <input
            className="text-input"
            style={{ width: 220, fontWeight: 600 }}
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => renameProject(project.id, name.trim() || 'Untitled project')}
          />
          <span style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>
            {saved ? 'Saved' : 'Saving…'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-ghost" onClick={togglePreview}>
            <i className={`bi ${preview ? 'bi-pencil' : 'bi-play-fill'}`} />
            {preview ? 'Edit' : 'Preview'}
          </button>
          <button className="btn btn-primary" onClick={() => setShowExport(true)}>
            <i className="bi bi-code-slash" /> Export code
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
        {!preview && <Palette />}

        <div style={{ flex: 1, overflow: 'auto', background: 'var(--chrome-bg)', padding: 24 }}>
          <div
            key={previewKey}
            ref={canvasRef}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onMouseDown={() => setSelectedId(null)}
            style={{
              position: 'relative', width: 900, minHeight: 620, margin: '0 auto',
              background: 'var(--canvas-bg)', borderRadius: 14, overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0,0,0,0.35)',
            }}
          >
            {elements.length === 0 && !preview && (
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#B7AE9C', fontSize: 14, textAlign: 'center', padding: 20 }}>
                Drag a component from the left onto this canvas to get started
              </div>
            )}
            {elements.map((el) => (
              <ElementRenderer
                key={el.id}
                element={el}
                selected={!preview && el.id === selectedId}
                editable={!preview}
                onMouseDown={(e) => handleElementMouseDown(e, el)}
              />
            ))}
          </div>
        </div>

        {!preview && <Inspector element={selected} onChange={handleUpdateElement} onDelete={handleDeleteElement} />}
      </div>

      {showExport && (
        <ExportModal code={generateCode(elements, name)} onClose={() => setShowExport(false)} />
      )}
    </div>
  );
}
