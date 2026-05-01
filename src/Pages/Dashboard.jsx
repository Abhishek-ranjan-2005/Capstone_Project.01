import { NavLink, Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
 
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
 
  * { box-sizing: border-box; margin: 0; padding: 0; }
 
  .db-root {
    --purple: #7c6af7;
    --purple-light: #a78bfa;
    --purple-dim: rgba(124,106,247,0.12);
    --bg: #0e0e1a;
    --surface: #16162a;
    --surface2: #1e1e35;
    --border: rgba(124,106,247,0.18);
    --text: #f0efff;
    --muted: #7b7a9e;
    --green: #4ade80;
    --amber: #fbbf24;
    font-family: 'DM Sans', sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    overflow-x: hidden;
  }
 
  /* ── SIDEBAR ── */
  .db-sidebar {
    position: fixed;
    top: 0; left: 0;
    height: 100vh;
    width: 240px;
    background: var(--surface);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    padding: 28px 16px;
    gap: 6px;
    z-index: 100;
    transform: translateX(0);
    transition: transform 0.35s cubic-bezier(0.4,0,0.2,1);
    backdrop-filter: blur(16px);
  }
 
  .db-sidebar.closed {
    transform: translateX(-100%);
  }
 
  .db-logo {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 22px;
    color: var(--purple-light);
    padding: 0 12px 24px;
    letter-spacing: -0.5px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
 
  .db-logo-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: var(--purple);
    box-shadow: 0 0 10px var(--purple);
    animation: pulse-dot 2s ease-in-out infinite;
  }
 
  @keyframes pulse-dot {
    0%,100% { box-shadow: 0 0 6px var(--purple); }
    50%      { box-shadow: 0 0 18px var(--purple-light); }
  }
 
  .db-nav-link {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 11px 14px;
    border-radius: 10px;
    color: var(--muted);
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    transition: all 0.2s ease;
    position: relative;
    overflow: hidden;
  }
 
  .db-nav-link::before {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--purple-dim);
    border-radius: 10px;
    opacity: 0;
    transition: opacity 0.2s;
  }
 
  .db-nav-link:hover { color: var(--text); }
  .db-nav-link:hover::before { opacity: 1; }
 
  .db-nav-link.active {
    color: var(--purple-light);
    background: var(--purple-dim);
    border: 1px solid var(--border);
  }
 
  .db-nav-link.active .nav-indicator {
    opacity: 1;
    transform: scaleY(1);
  }
 
  .nav-indicator {
    position: absolute;
    left: 0; top: 20%; bottom: 20%;
    width: 3px;
    background: var(--purple);
    border-radius: 0 4px 4px 0;
    opacity: 0;
    transform: scaleY(0);
    transition: all 0.2s ease;
  }
 
  /* ── OVERLAY ── */
  .db-overlay {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.6);
    z-index: 90;
    backdrop-filter: blur(2px);
    animation: fade-in 0.2s ease;
  }
 
  .db-overlay.show { display: block; }
 
  @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
 
  /* ── MAIN ── */
  .db-main {
    margin-left: 240px;
    min-height: 100vh;
    padding: 32px 40px 60px;
    transition: margin-left 0.35s cubic-bezier(0.4,0,0.2,1);
  }
 
  .db-main.full { margin-left: 0; }
 
  /* ── TOPBAR ── */
  .db-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 40px;
  }
 
  .db-menu-btn {
    width: 40px; height: 40px;
    border-radius: 10px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--text);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 5px;
    transition: all 0.2s ease;
    padding: 0;
  }
 
  .db-menu-btn:hover { border-color: var(--purple); background: var(--purple-dim); }
 
  .hamburger-line {
    width: 18px; height: 2px;
    background: var(--text);
    border-radius: 2px;
    transition: all 0.3s ease;
    transform-origin: center;
  }
 
  .db-menu-btn.open .hamburger-line:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .db-menu-btn.open .hamburger-line:nth-child(2) { opacity: 0; transform: scaleX(0); }
  .db-menu-btn.open .hamburger-line:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
 
  .db-topbar-right {
    display: flex;
    align-items: center;
    gap: 12px;
  }
 
  .db-badge {
    padding: 6px 14px;
    border-radius: 20px;
    background: var(--purple-dim);
    border: 1px solid var(--border);
    font-size: 12px;
    color: var(--purple-light);
    font-weight: 500;
  }
 
  .db-avatar {
    width: 36px; height: 36px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--purple), var(--purple-light));
    display: flex; align-items: center; justify-content: center;
    font-size: 14px; font-weight: 700;
    color: white;
    cursor: pointer;
    border: 2px solid transparent;
    transition: border-color 0.2s;
  }
 
  .db-avatar:hover { border-color: var(--purple-light); }
 
  /* ── HERO ── */
  .db-hero {
    margin-bottom: 36px;
    animation: slide-up 0.5s ease both;
  }
 
  @keyframes slide-up {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
 
  .db-greeting {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--purple-light);
    margin-bottom: 8px;
  }
 
  .db-hero h1 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(28px, 4vw, 42px);
    font-weight: 800;
    line-height: 1.1;
    letter-spacing: -1px;
    margin-bottom: 10px;
  }
 
  .db-hero h1 span {
    background: linear-gradient(90deg, var(--purple), var(--purple-light));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
 
  .db-hero p {
    color: var(--muted);
    font-size: 15px;
  }
 
  /* ── STATS ── */
  .db-stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-bottom: 36px;
  }
 
  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 22px 20px;
    position: relative;
    overflow: hidden;
    cursor: default;
    transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
    animation: slide-up 0.5s ease both;
  }
 
  .stat-card:nth-child(1) { animation-delay: 0.05s; }
  .stat-card:nth-child(2) { animation-delay: 0.10s; }
  .stat-card:nth-child(3) { animation-delay: 0.15s; }
  .stat-card:nth-child(4) { animation-delay: 0.20s; }
 
  .stat-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--purple-dim);
    opacity: 0;
    transition: opacity 0.25s;
  }
 
  .stat-card:hover {
    transform: translateY(-4px);
    border-color: var(--purple);
    box-shadow: 0 12px 32px rgba(124,106,247,0.18);
  }
 
  .stat-card:hover::before { opacity: 1; }
 
  .stat-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
  }
 
  .stat-icon {
    font-size: 20px;
    width: 40px; height: 40px;
    border-radius: 10px;
    background: var(--surface2);
    display: flex; align-items: center; justify-content: center;
  }
 
  .stat-trend {
    font-size: 11px;
    padding: 3px 8px;
    border-radius: 20px;
    font-weight: 500;
  }
 
  .stat-trend.up   { background: rgba(74,222,128,0.12); color: var(--green); }
  .stat-trend.warm { background: rgba(251,191,36,0.12);  color: var(--amber); }
 
  .stat-value {
    font-family: 'Syne', sans-serif;
    font-size: 32px;
    font-weight: 800;
    line-height: 1;
    margin-bottom: 4px;
    letter-spacing: -1px;
  }
 
  .stat-label { font-size: 13px; color: var(--muted); }
 
  /* ── QUICK ACTIONS ── */
  .db-section-title {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 10px;
    letter-spacing: -0.3px;
  }
 
  .db-section-title::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }
 
  .actions-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    margin-bottom: 36px;
  }
 
  .action-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 24px 18px;
    text-decoration: none;
    color: var(--text);
    display: flex;
    flex-direction: column;
    gap: 10px;
    transition: all 0.25s ease;
    position: relative;
    overflow: hidden;
    animation: slide-up 0.5s ease both;
    cursor: pointer;
    group: true;
  }
 
  .action-card:nth-child(1) { animation-delay: 0.1s; }
  .action-card:nth-child(2) { animation-delay: 0.15s; }
  .action-card:nth-child(3) { animation-delay: 0.20s; }
  .action-card:nth-child(4) { animation-delay: 0.25s; }
 
  .action-card::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--purple), var(--purple-light));
    transform: scaleX(0);
    transition: transform 0.3s ease;
  }
 
  .action-card:hover {
    transform: translateY(-6px);
    border-color: var(--purple);
    box-shadow: 0 16px 40px rgba(124,106,247,0.2);
    background: var(--surface2);
  }
 
  .action-card:hover::after { transform: scaleX(1); }
 
  .action-icon {
    font-size: 24px;
    width: 48px; height: 48px;
    border-radius: 12px;
    background: var(--surface2);
    display: flex; align-items: center; justify-content: center;
    transition: background 0.25s;
  }
 
  .action-card:hover .action-icon {
    background: var(--purple-dim);
  }
 
  .action-card h3 {
    font-family: 'Syne', sans-serif;
    font-size: 15px;
    font-weight: 700;
  }
 
  .action-card p { font-size: 12px; color: var(--muted); }
 
  .action-arrow {
    margin-top: auto;
    font-size: 18px;
    color: var(--purple);
    opacity: 0;
    transform: translateX(-6px);
    transition: all 0.25s ease;
  }
 
  .action-card:hover .action-arrow {
    opacity: 1;
    transform: translateX(0);
  }
 
  /* ── RECENT RESUMES ── */
  .resume-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
 
  .resume-item {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 18px 22px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    transition: all 0.25s ease;
    animation: slide-up 0.5s ease both;
    cursor: pointer;
  }
 
  .resume-item:nth-child(1) { animation-delay: 0.1s; }
  .resume-item:nth-child(2) { animation-delay: 0.15s; }
  .resume-item:nth-child(3) { animation-delay: 0.2s; }
 
  .resume-item:hover {
    border-color: var(--purple);
    background: var(--surface2);
    transform: translateX(4px);
  }
 
  .resume-item-left {
    display: flex;
    align-items: center;
    gap: 14px;
  }
 
  .resume-thumb {
    width: 40px; height: 48px;
    border-radius: 8px;
    background: var(--purple-dim);
    border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
    flex-shrink: 0;
  }
 
  .resume-item h4 {
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 4px;
  }
 
  .resume-item p { font-size: 12px; color: var(--muted); }
 
  .resume-item-actions {
    display: flex;
    gap: 8px;
    flex-shrink: 0;
  }
 
  .btn-sm {
    padding: 7px 16px;
    border-radius: 8px;
    border: none;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    font-family: 'DM Sans', sans-serif;
  }
 
  .btn-edit {
    background: var(--purple-dim);
    color: var(--purple-light);
    border: 1px solid var(--border);
  }
 
  .btn-edit:hover {
    background: var(--purple);
    color: white;
    transform: scale(1.05);
  }
 
  .btn-delete {
    background: rgba(248,113,113,0.1);
    color: #f87171;
    border: 1px solid rgba(248,113,113,0.2);
  }
 
  .btn-delete:hover {
    background: rgba(248,113,113,0.25);
    transform: scale(1.05);
  }
 
  /* ── ACTIVITY BAR ── */
  .db-activity {
    margin-top: 36px;
  }
 
  .activity-bar-wrap {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 24px;
  }
 
  .activity-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 14px;
  }
 
  .activity-label {
    font-size: 12px;
    color: var(--muted);
    width: 120px;
    flex-shrink: 0;
  }
 
  .activity-track {
    flex: 1;
    height: 8px;
    background: var(--surface2);
    border-radius: 20px;
    overflow: hidden;
  }
 
  .activity-fill {
    height: 100%;
    border-radius: 20px;
    background: linear-gradient(90deg, var(--purple), var(--purple-light));
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 1.2s cubic-bezier(0.4,0,0.2,1);
  }
 
  .activity-fill.animate { transform: scaleX(1); }
 
  .activity-pct {
    font-size: 12px;
    font-weight: 600;
    color: var(--purple-light);
    width: 36px;
    text-align: right;
  }
 
  /* ── RESPONSIVE ── */
  @media (max-width: 1024px) {
    .db-stats       { grid-template-columns: repeat(2,1fr); }
    .actions-grid   { grid-template-columns: repeat(2,1fr); }
  }
 
  @media (max-width: 768px) {
    .db-sidebar { width: 220px; }
    .db-main    { margin-left: 0 !important; padding: 20px 16px 60px; }
    .db-stats   { grid-template-columns: repeat(2,1fr); gap: 12px; }
    .actions-grid { grid-template-columns: repeat(2,1fr); gap: 12px; }
    .stat-value { font-size: 26px; }
    .db-hero h1 { font-size: 26px; }
    .resume-item { flex-direction: column; align-items: flex-start; }
    .resume-item-actions { width: 100%; }
    .btn-sm { flex: 1; text-align: center; }
    .activity-label { width: 90px; font-size: 11px; }
  }
 
  @media (max-width: 480px) {
    .db-stats     { grid-template-columns: 1fr 1fr; }
    .actions-grid { grid-template-columns: 1fr 1fr; }
    .stat-card    { padding: 16px 14px; }
    .action-card  { padding: 18px 14px; }
    .db-topbar    { margin-bottom: 24px; }
  }
`
 
const NAV = [
  { to: '/dashboard',          icon: '🏠', label: 'Dashboard' },
  { to: '/builder',            icon: '✏️',  label: 'Resume Builder' },
  { to: '/ats-checker',        icon: '🎯', label: 'ATS Checker' },
  { to: '/internship-checker', icon: '🔍', label: 'Internship Checker' },
  { to: '/latex-editor',       icon: '⚡', label: 'LaTeX Editor' },
]
 
const STATS = [
  { icon: '📄', value: '3',   label: 'Resumes Created',    trend: '+1', type: 'up' },
  { icon: '🎯', value: '85%', label: 'Avg ATS Score',      trend: '↑4%', type: 'up' },
  { icon: '🔍', value: '2',   label: 'Internships Checked', trend: 'New', type: 'warm' },
  { icon: '⚡', value: '1',   label: 'LaTeX Resumes',      trend: 'Active', type: 'warm' },
]
 
const ACTIONS = [
  { to: '/builder',            icon: '✏️',  title: 'Build Resume',       desc: 'Create a new resume' },
  { to: '/ats-checker',        icon: '🎯', title: 'Check ATS Score',    desc: 'Analyze your resume' },
  { to: '/internship-checker', icon: '🔍', title: 'Check Internships',  desc: 'Detect fake internships' },
  { to: '/latex-editor',       icon: '⚡', title: 'LaTeX Editor',       desc: 'Write resume in LaTeX' },
]
 
const RESUMES = [
  { title: 'Software Engineer Resume',   date: '21 April 2026' },
  { title: 'Frontend Developer Resume',  date: '20 April 2026' },
  { title: 'Full Stack Resume',          date: '19 April 2026' },
]
 
const SKILLS = [
  { label: 'Profile Complete',  pct: 80 },
  { label: 'ATS Optimisation',  pct: 85 },
  { label: 'Resume Strength',   pct: 70 },
]
 
function Dashboard() {
  const [open, setOpen] = useState(false)
  const fillRefs = useRef([])
 
  // animate bars on mount
  useEffect(() => {
    const t = setTimeout(() => {
      fillRefs.current.forEach(el => el && el.classList.add('animate'))
    }, 400)
    return () => clearTimeout(t)
  }, [])
 
  // close sidebar on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 768) setOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
 
  return (
    <div className="db-root">
      <style>{styles}</style>
 
      {/* Overlay for mobile */}
      <div
        className={`db-overlay ${open ? 'show' : ''}`}
        onClick={() => setOpen(false)}
      />
 
      {/* Sidebar */}
      <aside className={`db-sidebar ${open ? '' : 'closed'}`}>
        <div className="db-logo">
          <div className="db-logo-dot" />
          NextCV
        </div>
        {NAV.map(({ to, icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `db-nav-link ${isActive ? 'active' : ''}`}
            onClick={() => setOpen(false)}
          >
            <span className="nav-indicator" />
            <span>{icon}</span>
            <span>{label}</span>
          </NavLink>
        ))}
      </aside>
 
      {/* Main */}
      <main className={`db-main ${open ? '' : 'full'}`}>
 
        {/* Topbar */}
        <div className="db-topbar">
          <button
            className={`db-menu-btn ${open ? 'open' : ''}`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <div className="hamburger-line" />
            <div className="hamburger-line" />
            <div className="hamburger-line" />
          </button>
 
          <div className="db-topbar-right">
            <span className="db-badge">✨ Pro Plan</span>
            <div className="db-avatar">N</div>
          </div>
        </div>
 
        {/* Hero */}
        <div className="db-hero">
          <p className="db-greeting">Good morning 👋</p>
          <h1>Welcome Back,<br /><span>Resume Pro</span></h1>
          <p>Here's what's happening with your resumes today</p>
        </div>
 
        {/* Stats */}
        <div className="db-stats">
          {STATS.map(({ icon, value, label, trend, type }) => (
            <div className="stat-card" key={label}>
              <div className="stat-top">
                <div className="stat-icon">{icon}</div>
                <span className={`stat-trend ${type}`}>{trend}</span>
              </div>
              <div className="stat-value">{value}</div>
              <div className="stat-label">{label}</div>
            </div>
          ))}
        </div>
 
        {/* Quick Actions */}
        <h2 className="db-section-title">Quick Actions</h2>
        <div className="actions-grid">
          {ACTIONS.map(({ to, icon, title, desc }) => (
            <Link to={to} className="action-card" key={to}>
              <div className="action-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <div className="action-arrow">→</div>
            </Link>
          ))}
        </div>
 
        {/* Recent Resumes */}
        <h2 className="db-section-title">Recent Resumes</h2>
        <div className="resume-list">
          {RESUMES.map(({ title, date }) => (
            <div className="resume-item" key={title}>
              <div className="resume-item-left">
                <div className="resume-thumb">📄</div>
                <div>
                  <h4>{title}</h4>
                  <p>Last edited · {date}</p>
                </div>
              </div>
              <div className="resume-item-actions">
                <button className="btn-sm btn-edit">Edit</button>
                <button className="btn-sm btn-delete">Delete</button>
              </div>
            </div>
          ))}
        </div>
 
        {/* Activity / Profile Strength */}
        <div className="db-activity">
          <h2 className="db-section-title">Profile Strength</h2>
          <div className="activity-bar-wrap">
            {SKILLS.map(({ label, pct }, i) => (
              <div className="activity-row" key={label}>
                <span className="activity-label">{label}</span>
                <div className="activity-track">
                  <div
                    className="activity-fill"
                    ref={el => fillRefs.current[i] = el}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="activity-pct">{pct}%</span>
              </div>
            ))}
          </div>
        </div>
 
      </main>
    </div>
  )
}
 
export default Dashboard
 