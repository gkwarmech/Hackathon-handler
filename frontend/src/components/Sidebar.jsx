import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard, Calendar, Users, Trophy, Settings, LogOut,
  Zap, ChevronRight, Menu, X
} from 'lucide-react';

const navItems = [
  { icon: <LayoutDashboard className="w-4 h-4" />, label: 'Overview', id: 'overview' },
  { icon: <Calendar className="w-4 h-4" />, label: 'Hackathons', id: 'hackathons' },
  { icon: <Users className="w-4 h-4" />, label: 'Teams', id: 'teams' },
  { icon: <Trophy className="w-4 h-4" />, label: 'Judging', id: 'judging' },
  { icon: <Settings className="w-4 h-4" />, label: 'Settings', id: 'settings' },
];

const Sidebar = ({ active, setActive, user, onLogout }) => {
  return (
    <aside className="sidebar w-64 min-h-screen flex flex-col py-6 px-4 flex-shrink-0">
      {/* Logo */}
      <Link to="/" className="flex items-center space-x-2 mb-10 px-2">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
          <Zap className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-lg text-white">Hacka<span className="gradient-text">Hub</span></span>
      </Link>

      {/* Nav */}
      <nav className="flex-1 space-y-1">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all group"
            style={{
              background: active === item.id ? 'rgba(99,102,241,0.15)' : 'transparent',
              color: active === item.id ? '#a5b4fc' : '#64748b',
              border: active === item.id ? '1px solid rgba(99,102,241,0.2)' : '1px solid transparent',
            }}
          >
            <div className="flex items-center space-x-3">
              <span style={{ color: active === item.id ? '#6366f1' : '#475569' }}>{item.icon}</span>
              <span>{item.label}</span>
            </div>
            {active === item.id && <ChevronRight className="w-3 h-3" />}
          </button>
        ))}
      </nav>

      {/* User footer */}
      <div className="mt-6 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center space-x-3 px-2 mb-4">
          <div className="avatar">{user?.username?.[0]?.toUpperCase()}</div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">{user?.username}</p>
            <span className="badge badge-upcoming">{user?.role}</span>
          </div>
        </div>
        <button onClick={onLogout}
          className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-colors"
          style={{ color: '#64748b' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(248,113,113,0.08)'; e.currentTarget.style.color = '#f87171'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#64748b'; }}>
          <LogOut className="w-4 h-4" />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
