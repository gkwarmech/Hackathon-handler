import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  Code2, Users, Trophy, Clock, Calendar, ArrowRight, Github, Globe,
  Plus, Loader2, X, CheckCircle, LayoutDashboard, TrendingUp
} from 'lucide-react';

const navItems = [
  { icon: <LayoutDashboard className="w-4 h-4" />, label: 'Overview', id: 'overview' },
  { icon: <Calendar className="w-4 h-4" />, label: 'Hackathons', id: 'hackathons' },
  { icon: <Users className="w-4 h-4" />, label: 'My Team', id: 'team' },
  { icon: <Code2 className="w-4 h-4" />, label: 'Projects', id: 'projects' },
  { icon: <Trophy className="w-4 h-4" />, label: 'Leaderboard', id: 'leaderboard' },
];

const HackathonRow = ({ hackathon, onJoin }) => {
  const now = new Date();
  const status = now < new Date(hackathon.start_date) ? 'upcoming' : now > new Date(hackathon.end_date) ? 'ended' : 'active';
  return (
    <div className="card-dark p-5 flex flex-col sm:flex-row sm:items-center gap-4">
      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2 mb-1">
          <h3 className="font-bold text-white truncate">{hackathon.title}</h3>
          <span className={`badge ${status === 'active' ? 'badge-active' : status === 'upcoming' ? 'badge-upcoming' : 'badge-ended'}`}>{status}</span>
        </div>
        <p className="text-sm mb-2 line-clamp-1" style={{ color: '#64748b' }}>{hackathon.description}</p>
        <div className="flex items-center space-x-1 text-xs" style={{ color: '#475569' }}>
          <Calendar className="w-3 h-3" />
          <span>{hackathon.start_date} → {hackathon.end_date}</span>
        </div>
      </div>
      <button
        className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all flex-shrink-0"
        style={{ background: 'rgba(99,102,241,0.12)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,0.2)' }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(99,102,241,0.2)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(99,102,241,0.12)'}
      >
        <span>View Details</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};

const CreateTeamModal = ({ hackathons, onClose, onCreated }) => {
  const [formData, setFormData] = useState({ name: '', hackathon_id: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:8000/teams/', { ...formData, hackathon_id: parseInt(formData.hackathon_id) });
      onCreated();
      onClose();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create team.');
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-w-md mx-4 rounded-2xl p-6 fade-in"
        style={{ background: '#0d1117', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Create a Team</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg transition-colors" style={{ color: '#64748b' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
            <X className="w-5 h-5" />
          </button>
        </div>
        {error && <div className="mb-4 px-4 py-3 rounded-lg text-sm" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#fca5a5' }}>{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: '#94a3b8' }}>Team Name</label>
            <input type="text" required placeholder="e.g., ByteBusters" className="input-dark"
              value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: '#94a3b8' }}>Select Hackathon</label>
            <select required className="input-dark" style={{ background: 'rgba(255,255,255,0.05)', appearance: 'auto' }}
              value={formData.hackathon_id} onChange={e => setFormData({ ...formData, hackathon_id: e.target.value })}>
              <option value="" style={{ background: '#1e293b' }}>Choose a hackathon...</option>
              {hackathons.map(h => <option key={h.id} value={h.id} style={{ background: '#1e293b' }}>{h.title}</option>)}
            </select>
          </div>
          <div className="flex space-x-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 py-2.5 rounded-lg text-sm font-medium"
              style={{ background: 'rgba(255,255,255,0.05)', color: '#94a3b8', border: '1px solid rgba(255,255,255,0.08)' }}>
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary flex-1 flex items-center justify-center space-x-2 py-2.5">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Users className="w-4 h-4" /><span>Create Team</span></>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const ParticipantDashboard = () => {
  const [active, setActive] = useState('overview');
  const [hackathons, setHackathons] = useState([]);
  const [myTeams, setMyTeams] = useState([]);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [hRes, tRes] = await Promise.allSettled([
        axios.get('http://localhost:8000/hackathons/'),
        axios.get('http://localhost:8000/teams/my-teams'),
      ]);
      if (hRes.status === 'fulfilled') setHackathons(hRes.value.data);
      if (tRes.status === 'fulfilled') setMyTeams(tRes.value.data);
    } catch (err) { console.error(err); }
  };

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="flex min-h-screen" style={{ background: '#0a0f1e' }}>
      {/* Custom participant sidebar */}
      <aside className="sidebar w-64 min-h-screen flex flex-col py-6 px-4 flex-shrink-0">
        <a href="/" className="flex items-center space-x-2 mb-10 px-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
            <Code2 className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg text-white">Hacka<span className="gradient-text">Hub</span></span>
        </a>
        <nav className="flex-1 space-y-1">
          {navItems.map(item => (
            <button key={item.id} onClick={() => setActive(item.id)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all"
              style={{
                background: active === item.id ? 'rgba(99,102,241,0.15)' : 'transparent',
                color: active === item.id ? '#a5b4fc' : '#64748b',
                border: active === item.id ? '1px solid rgba(99,102,241,0.2)' : '1px solid transparent',
              }}>
              <div className="flex items-center space-x-3">
                <span style={{ color: active === item.id ? '#6366f1' : '#475569' }}>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            </button>
          ))}
        </nav>
        <div className="mt-6 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center space-x-3 px-2 mb-4">
            <div className="avatar">{user?.username?.[0]?.toUpperCase()}</div>
            <div>
              <p className="text-sm font-semibold text-white">{user?.username}</p>
              <span className="badge badge-upcoming">{user?.role}</span>
            </div>
          </div>
          <button onClick={handleLogout}
            className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-colors"
            style={{ color: '#64748b' }}
            onMouseEnter={e => { e.currentTarget.style.color = '#f87171'; e.currentTarget.style.background = 'rgba(248,113,113,0.08)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.background = 'transparent'; }}>
            <X className="w-4 h-4" /><span>Sign out</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-8 h-16"
          style={{ background: 'rgba(10,15,30,0.8)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div>
            <h1 className="text-lg font-bold text-white">{active.charAt(0).toUpperCase() + active.slice(1)}</h1>
            <p className="text-xs" style={{ color: '#475569' }}>Welcome back, {user?.username}</p>
          </div>
          {active === 'team' && (
            <button onClick={() => setShowTeamModal(true)} className="btn-primary flex items-center space-x-2 text-sm">
              <Plus className="w-4 h-4" /><span>Create Team</span>
            </button>
          )}
        </div>

        <div className="p-8">
          {active === 'overview' && (
            <div className="space-y-8 fade-in">
              {/* Stat row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {[
                  { label: 'Active Hackathons', value: hackathons.length, icon: <Calendar className="w-5 h-5" />, color: '#6366f1' },
                  { label: 'My Teams', value: myTeams.length, icon: <Users className="w-5 h-5" />, color: '#06b6d4' },
                  { label: 'Projects Submitted', value: '—', icon: <Code2 className="w-5 h-5" />, color: '#10b981' },
                ].map((s, i) => (
                  <div key={i} className="rounded-xl p-5" style={{ background: `${s.color}12`, border: `1px solid ${s.color}20` }}>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${s.color}20`, color: s.color }}>{s.icon}</div>
                      <div>
                        <p className="text-xl font-black text-white">{s.value}</p>
                        <p className="text-xs font-medium" style={{ color: '#64748b' }}>{s.label}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Hackathons */}
              <div>
                <h2 className="text-base font-bold text-white mb-4">Upcoming & Active Hackathons</h2>
                <div className="space-y-3">
                  {hackathons.slice(0, 4).map(h => <HackathonRow key={h.id} hackathon={h} />)}
                  {hackathons.length === 0 && (
                    <div className="py-12 text-center rounded-xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.06)' }}>
                      <p className="text-sm" style={{ color: '#475569' }}>No active hackathons at the moment.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {active === 'hackathons' && (
            <div className="space-y-4 fade-in">
              {hackathons.map(h => <HackathonRow key={h.id} hackathon={h} />)}
            </div>
          )}

          {active === 'team' && (
            <div className="fade-in">
              {myTeams.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {myTeams.map(t => (
                    <div key={t.id} className="card-dark p-5">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(99,102,241,0.15)', color: '#6366f1' }}>
                          <Users className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-white">{t.name}</h3>
                          <p className="text-xs" style={{ color: '#64748b' }}>{t.members?.length || 1} member(s)</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all"
                          style={{ background: 'rgba(99,102,241,0.12)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,0.2)' }}>
                          Manage Team
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-32 text-center">
                  <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-5"
                    style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}>
                    <Users className="w-7 h-7" style={{ color: '#6366f1' }} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">No team yet</h3>
                  <p className="text-sm mb-6" style={{ color: '#475569' }}>Create a team to start competing.</p>
                  <button onClick={() => setShowTeamModal(true)} className="btn-primary flex items-center space-x-2 px-6 py-2.5">
                    <Plus className="w-4 h-4" /><span>Create a Team</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {(active === 'projects' || active === 'leaderboard') && (
            <div className="fade-in flex flex-col items-center justify-center py-32 text-center">
              <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-5"
                style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}>
                <Clock className="w-7 h-7" style={{ color: '#6366f1' }} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Coming soon</h3>
              <p className="text-sm" style={{ color: '#475569' }}>This section is under development.</p>
            </div>
          )}
        </div>
      </main>

      {showTeamModal && (
        <CreateTeamModal hackathons={hackathons} onClose={() => setShowTeamModal(false)} onCreated={fetchData} />
      )}
    </div>
  );
};

export default ParticipantDashboard;
