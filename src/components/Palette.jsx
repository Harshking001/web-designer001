const ITEMS = [
  { type: 'text', label: 'Text', icon: 'bi-fonts' },
  { type: 'button', label: 'Button', icon: 'bi-square' },
  { type: 'shape', label: 'Shape', icon: 'bi-hexagon' },
  { type: 'container', label: 'Container', icon: 'bi-square-half' },
  { type: 'image', label: 'Image', icon: 'bi-image' },
];

export default function Palette() {
  function handleDragStart(e, type) {
    e.dataTransfer.setData('application/buildr-component', type);
    e.dataTransfer.effectAllowed = 'copy';
  }

  return (
    <div style={{ padding: 16, borderRight: '1px solid var(--chrome-border)', width: 180, flexShrink: 0 }}>
      <p className="field-label" style={{ marginBottom: 12 }}>Components</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {ITEMS.map((item) => (
          <div
            key={item.type}
            draggable
            onDragStart={(e) => handleDragStart(e, item.type)}
            className="card"
            style={{
              display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
              cursor: 'grab', fontSize: 13, background: 'var(--chrome-panel-light)',
            }}
          >
            <i className={`bi ${item.icon}`} style={{ color: 'var(--accent)' }} />
            {item.label}
          </div>
        ))}
      </div>
      <p style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 16, lineHeight: 1.5 }}>
        Drag a component onto the canvas. Click it to select and edit, double-click text to type.
      </p>
    </div>
  );
}
