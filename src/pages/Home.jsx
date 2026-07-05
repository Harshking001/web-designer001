import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const FEATURES = [
  {
    icon: 'bi-hand-index-thumb',
    title: 'Drag, drop, done',
    desc: 'Pull text, buttons, images, shapes and containers straight onto the canvas — no code required to start.',
  },
  {
    icon: 'bi-palette2',
    title: 'Gradients on tap',
    desc: 'Pick two colors and an angle, and every element can carry its own custom gradient background.',
  },
  {
    icon: 'bi-stars',
    title: 'Motion presets',
    desc: 'Fade, slide, zoom or bounce any element in — powered by real Framer Motion under the hood.',
  },
  {
    icon: 'bi-code-slash',
    title: 'Export clean code',
    desc: 'Every project turns into a ready-to-paste React component, animations and all.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="page-shell" style={{ paddingTop: 90, paddingBottom: 70 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 48, alignItems: 'center' }}>
          <motion.div initial="hidden" animate="show" variants={fadeUp}>
            <span
              style={{
                display: 'inline-block',
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                color: 'var(--accent-2)',
                background: 'rgba(62,201,176,0.12)',
                padding: '4px 10px',
                borderRadius: 999,
                marginBottom: 18,
              }}
            >
              VISUAL BUILDER · REAL CODE OUT
            </span>
            <h1 style={{ fontSize: 46, lineHeight: 1.1, marginBottom: 18 }}>
              Design pages by hand.
              <br />
              Ship them as code.
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: 17, maxWidth: 440, marginBottom: 30 }}>
              Buildr is a visual canvas for putting pages together — drag components, edit text inline,
              paint gradients, add motion — then export a real React component when you're happy.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <Link to="/dashboard" className="btn btn-primary" style={{ padding: '12px 22px' }}>
                <i className="bi bi-play-fill" /> Start building
              </Link>
              <Link to="/templates" className="btn btn-ghost" style={{ padding: '12px 22px' }}>
                Browse templates
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="card"
            style={{ padding: 20, position: 'relative', height: 340 }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 20,
                background: 'var(--canvas-bg)',
                borderRadius: 12,
                overflow: 'hidden',
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                style={{
                  position: 'absolute', left: 24, top: 24, width: 160, height: 20,
                  borderRadius: 4, background: '#1E1728', opacity: 0.85,
                }}
              />
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                style={{
                  position: 'absolute', left: 24, top: 56, width: 220, height: 12,
                  borderRadius: 4, background: '#1E1728', opacity: 0.35,
                }}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, duration: 0.5, type: 'spring', bounce: 0.5 }}
                style={{
                  position: 'absolute', left: 24, top: 90, width: 130, height: 38,
                  borderRadius: 8, background: 'linear-gradient(90deg,#FF6B4A,#8B7CF6)',
                }}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1, duration: 0.5 }}
                style={{
                  position: 'absolute', right: 24, bottom: 24, width: 120, height: 120,
                  borderRadius: 16, background: 'linear-gradient(135deg,#3EC9B0,#F5C451)',
                }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="page-shell" style={{ paddingBottom: 100 }}>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}
        >
          {FEATURES.map((f) => (
            <motion.div key={f.title} variants={fadeUp} className="card" style={{ padding: 22 }}>
              <i className={`bi ${f.icon}`} style={{ fontSize: 22, color: 'var(--accent)' }} />
              <h3 style={{ fontSize: 16, margin: '14px 0 8px' }}>{f.title}</h3>
              <p style={{ fontSize: 13.5, color: 'var(--text-muted)', lineHeight: 1.55 }}>{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA */}
      <section className="page-shell" style={{ paddingBottom: 110 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="card"
          style={{
            padding: '48px 40px',
            textAlign: 'center',
            background: 'linear-gradient(135deg, var(--chrome-panel), var(--chrome-panel-light))',
          }}
        >
          <h2 style={{ fontSize: 28, marginBottom: 12 }}>Your first page is five minutes away</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
            No account, no setup. Open the dashboard and start dragging.
          </p>
          <Link to="/dashboard" className="btn btn-primary" style={{ padding: '12px 26px' }}>
            <i className="bi bi-arrow-right" /> Go to dashboard
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
