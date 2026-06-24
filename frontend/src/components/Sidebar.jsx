import { Link, useLocation } from 'react-router-dom';
import { FileText, LogOut } from 'lucide-react';
import '../styles/Sidebar.css';

export function Sidebar({ onLogout }) {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">BriefIQ</div>
        <p className="sidebar-tagline">Meeting Intelligence</p>
      </div>

      <nav className="sidebar-nav">
        <Link
          to="/dashboard"
          className={`nav-item ${location.pathname === '/dashboard' ? 'active' : ''}`}
        >
          <FileText size={18} />
          <span>Meetings</span>
        </Link>
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn-sidebar" onClick={onLogout}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
