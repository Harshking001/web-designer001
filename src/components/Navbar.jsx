import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/templates', label: 'Templates' },
];

export default function Navbar() {
  return (
    <header
      style={{
        borderBottom: '1px solid var(--chrome-border)',
        background: 'var(--chrome-bg)',
        position: 'sticky',
        top: 0,
        zIndex: 30,
      }}
    >
      <div
        className="page-shell"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 }}
      >
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <i className="bi bi-bounding-box-circles" style={{ color: 'var(--accent)', fontSize: 20 }} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18 }}>Buildr</span>
        </NavLink>

        <nav style={{ display: 'flex', gap: 4 }}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              style={({ isActive }) => ({
                padding: '8px 14px',
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 500,
                color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                background: isActive ? 'var(--chrome-panel-light)' : 'transparent',
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <NavLink to="/dashboard" className="btn btn-primary">
          <i className="bi bi-magic" />
          Open workspace
        </NavLink>
      </div>
    </header>
  );
}
