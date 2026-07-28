import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Zap, LayoutDashboard, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const dashboardPath = user?.role === 'organizer' ? '/organizer' : user?.role === 'judge' ? '/judge' : '/participant';

  return (
    <nav className="sticky top-0 z-40" style={{ background: 'rgba(10, 15, 30, 0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white">Hacka<span className="gradient-text">Hub</span></span>
          </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center space-x-1">
            {['Features', 'Pricing', 'Docs'].map(item => (
              <a key={item} href="#" className="px-3 py-2 text-sm font-medium rounded-md transition-colors"
                style={{ color: '#94a3b8' }}
                onMouseEnter={e => e.target.style.color = '#e2e8f0'}
                onMouseLeave={e => e.target.style.color = '#94a3b8'}>
                {item}
              </a>
            ))}
          </div>

          {/* Auth actions */}
          <div className="flex items-center space-x-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="flex items-center space-x-2 px-3 py-2 rounded-lg transition-all text-sm"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#e2e8f0' }}
                >
                  <div className="avatar" style={{ width: 24, height: 24, fontSize: '0.7rem' }}>
                    {user.username?.[0]?.toUpperCase()}
                  </div>
                  <span className="font-medium hidden sm:block">{user.username}</span>
                  <ChevronDown className="w-3 h-3 opacity-60" />
                </button>

                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-52 rounded-xl overflow-hidden fade-in"
                    style={{ background: '#0d1117', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
                    <div className="p-3 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <p className="text-xs font-medium" style={{ color: '#64748b' }}>Signed in as</p>
                      <p className="text-sm font-semibold text-white mt-0.5">{user.username}</p>
                      <span className="badge badge-upcoming mt-1 inline-block">{user.role}</span>
                    </div>
                    <div className="p-1">
                      <Link
                        to={dashboardPath}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center space-x-2 w-full px-3 py-2 rounded-lg text-sm transition-colors"
                        style={{ color: '#94a3b8' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        <span>Dashboard</span>
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center space-x-2 w-full px-3 py-2 rounded-lg text-sm transition-colors"
                        style={{ color: '#f87171' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(248,113,113,0.08)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login"
                  className="text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                  style={{ color: '#94a3b8' }}>
                  Sign in
                </Link>
                <Link to="/register" className="btn-primary text-sm">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
