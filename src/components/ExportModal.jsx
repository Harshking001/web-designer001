import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ExportModal({ code, onClose }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, background: 'rgba(15,10,20,0.6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          onClick={(e) => e.stopPropagation()}
          className="card"
          style={{ width: 'min(720px, 92vw)', maxHeight: '80vh', display: 'flex', flexDirection: 'column' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: '1px solid var(--chrome-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <i className="bi bi-code-slash" style={{ color: 'var(--accent)' }} />
              <span style={{ fontWeight: 600, fontSize: 14 }}>Exported code</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                onClick={handleCopy}
                className="btn"
                style={{
                  background: copied ? '#2E7D5B' : 'var(--chrome-panel-light)',
                  color: '#fff', fontSize: 12, padding: '7px 12px',
                }}
              >
                <i className={`bi ${copied ? 'bi-check-lg' : 'bi-clipboard'}`} />
                {copied ? 'Copied' : 'Copy code'}
              </button>
              <button className="btn-icon" onClick={onClose}>
                <i className="bi bi-x-lg" />
              </button>
            </div>
          </div>
          <pre
            style={{
              margin: 0, padding: 20, overflow: 'auto', fontFamily: 'var(--font-mono)',
              fontSize: 12.5, lineHeight: 1.6, color: '#D9D2E8', background: 'var(--chrome-bg)',
            }}
          >
            {code}
          </pre>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
