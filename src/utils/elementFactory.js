let counter = 0;
function nextId() {
  counter += 1;
  return `el-${Date.now()}-${counter}`;
}

// Defaults for each palette item a user can drag onto the canvas.
const DEFAULTS = {
  text: {
    width: 220,
    height: 50,
    content: 'Edit this text',
    style: { background: 'transparent', color: '#1E1728', fontSize: 20, borderRadius: 0, fontWeight: 600 },
  },
  button: {
    width: 160,
    height: 48,
    content: 'Click me',
    style: { background: '#FF6B4A', color: '#FFFFFF', fontSize: 15, borderRadius: 10, fontWeight: 600 },
  },
  shape: {
    width: 160,
    height: 120,
    content: '',
    style: { background: '#3EC9B0', color: '#FFFFFF', fontSize: 14, borderRadius: 16, fontWeight: 500 },
  },
  container: {
    width: 320,
    height: 200,
    content: '',
    style: { background: '#F1EEE6', color: '#1E1728', fontSize: 14, borderRadius: 12, fontWeight: 500 },
  },
  image: {
    width: 260,
    height: 170,
    content: '',
    style: { background: '#D9D4C7', color: '#1E1728', fontSize: 14, borderRadius: 12, fontWeight: 500 },
  },
};

export function createElement(type, x, y) {
  const base = DEFAULTS[type] || DEFAULTS.shape;
  const id = nextId();
  return {
    id,
    type,
    x: Math.max(0, Math.round(x - base.width / 2)),
    y: Math.max(0, Math.round(y - base.height / 2)),
    width: base.width,
    height: base.height,
    content: base.content,
    imageSeed: id,
    style: { ...base.style },
    animation: 'none',
  };
}
