import { useEffect, useState } from 'react';
import { ANIMATION_OPTIONS } from '../utils/animations';

const GRADIENT_RE = /linear-gradient\(\s*(\d+)deg\s*,\s*(#[0-9a-fA-F]{3,8})\s*,\s*(#[0-9a-fA-F]{3,8})\s*\)/;

export default function Inspector({ element, onChange, onDelete }) {
  const [isGradient, setIsGradient] = useState(false);
  const [color1, setColor1] = useState('#FF6B4A');
  const [color2, setColor2] = useState('#3EC9B0');
  const [angle, setAngle] = useState(90);

  useEffect(() => {
    if (!element) return;
    const match = element.style.background.match(GRADIENT_RE);
    if (match) {
      setIsGradient(true);
      setAngle(Number(match[1]));
      setColor1(match[2]);
      setColor2(match[3]);
    } else {
      setIsGradient(false);
      if (/^#[0-9a-fA-F]{3,8}$/.test(element.style.background)) {
        setColor1(element.style.background);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [element?.id]);

  if (!element) {
    return (
      <div style={{ padding: 24, width: 260, flexShrink: 0, borderLeft: '1px solid var(--chrome-border)' }}>
        <p style={{ fontSize: 13, color: 'var(--text-faint)' }}>Select a component to edit its properties.</p>
      </div>
    );
  }

  function patchStyle(patch) {
    onChange({ ...element, style: { ...element.style, ...patch } });
  }

  function applyBackground(nextIsGradient, c1, c2, a) {
    const bg = nextIsGradient ? `linear-gradient(${a}deg, ${c1}, ${c2})` : c1;
    patchStyle({ background: bg });
  }

  return (
    <div style={{ padding: 18, width: 260, flexShrink: 0, borderLeft: '1px solid var(--chrome-border)', overflowY: 'auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <p className="field-label" style={{ marginBottom: 0 }}>Properties · {element.type}</p>
        <button className="btn-icon" title="Delete" onClick={() => onDelete(element.id)}>
          <i className="bi bi-trash3" style={{ color: 'var(--danger)' }} />
        </button>
      </div>

      {element.type !== 'image' && (
        <div style={{ marginBottom: 16 }}>
          <label className="field-label">Content</label>
          <textarea
            className="text-input"
            rows={2}
            value={element.content}
            onChange={(e) => onChange({ ...element, content: e.target.value })}
          />
        </div>
      )}

      <div style={{ marginBottom: 16 }}>
        <label className="field-label" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          Background
          <span style={{ display: 'flex', alignItems: 'center', gap: 6, textTransform: 'none', fontWeight: 400, fontSize: 12 }}>
            <input
              type="checkbox"
              checked={isGradient}
              onChange={(e) => {
                setIsGradient(e.target.checked);
                applyBackground(e.target.checked, color1, color2, angle);
              }}
            />
            Gradient
          </span>
        </label>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input
            type="color"
            value={color1}
            onChange={(e) => {
              setColor1(e.target.value);
              applyBackground(isGradient, e.target.value, color2, angle);
            }}
            style={{ width: 36, height: 32, border: 'none', background: 'none', cursor: 'pointer' }}
          />
          {isGradient && (
            <>
              <input
                type="color"
                value={color2}
                onChange={(e) => {
                  setColor2(e.target.value);
                  applyBackground(isGradient, color1, e.target.value, angle);
                }}
                style={{ width: 36, height: 32, border: 'none', background: 'none', cursor: 'pointer' }}
              />
              <input
                type="range"
                min="0"
                max="360"
                value={angle}
                onChange={(e) => {
                  setAngle(Number(e.target.value));
                  applyBackground(isGradient, color1, color2, Number(e.target.value));
                }}
                style={{ flex: 1 }}
              />
            </>
          )}
        </div>
      </div>

      {element.type !== 'image' && (
        <div style={{ marginBottom: 16 }}>
          <label className="field-label">Text color</label>
          <input
            type="color"
            value={element.style.color}
            onChange={(e) => patchStyle({ color: e.target.value })}
            style={{ width: 36, height: 32, border: 'none', background: 'none', cursor: 'pointer' }}
          />
        </div>
      )}

      <div style={{ marginBottom: 16 }}>
        <label className="field-label">Font size — {element.style.fontSize}px</label>
        <input
          type="range" min="10" max="48"
          value={element.style.fontSize}
          onChange={(e) => patchStyle({ fontSize: Number(e.target.value) })}
          style={{ width: '100%' }}
        />
      </div>

      <div style={{ marginBottom: 16 }}>
        <label className="field-label">Corner radius — {element.style.borderRadius}px</label>
        <input
          type="range" min="0" max="60"
          value={element.style.borderRadius}
          onChange={(e) => patchStyle({ borderRadius: Number(e.target.value) })}
          style={{ width: '100%' }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
        <div>
          <label className="field-label">Width</label>
          <input
            type="number"
            className="text-input"
            value={element.width}
            onChange={(e) => onChange({ ...element, width: Number(e.target.value) || 1 })}
          />
        </div>
        <div>
          <label className="field-label">Height</label>
          <input
            type="number"
            className="text-input"
            value={element.height}
            onChange={(e) => onChange({ ...element, height: Number(e.target.value) || 1 })}
          />
        </div>
      </div>

      <div>
        <label className="field-label">Animation</label>
        <select
          className="text-input"
          value={element.animation}
          onChange={(e) => onChange({ ...element, animation: e.target.value })}
        >
          {ANIMATION_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id}>{opt.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
