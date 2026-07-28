import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  Plus, Calendar, Users, TrendingUp, Trophy, MoreVertical,
  Search, Filter, CheckCircle2, Clock, X, Loader2
} from 'lucide-react';

const StatCard = ({ icon, label, value, color, change }) => (
  <div className="stat-card" style={{ background: `linear-gradient(135deg, ${color}15 0%, ${color}08 100%)`, border: `1px solid ${color}20` }}>
    <div className="flex items-start justify-between mb-4">
      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${color}20`, color }}>
        {icon}
      </div>
      {change && (
        <span className="text-xs font-semibold px-2 py-1 rounded-full" style={{ background: 'rgba(34,197,94,0.12)', color: '#86efac' }}>
          {change}
        </span>
      )}
    </div>
    <p className="text-2xl font-black text-white mb-1">{value}</p>
    <p className="text-xs font-medium" style={{ color: '#64748b' }}>{label}</p>
  </div>
);

const CreateHackathonModal = ({ onClose, onCreated }) => {
  const [formData, setFormData] = useState({ title: '', description: '', start_date: '', end_date: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await axios.post('http://localhost:8000/hackathons/', formData);
      onCreated();
      onClose();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create hackathon.');
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-w-lg mx-4 rounded-2xl p-6 fade-in"
        style={{ background: '#0d1117', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Create New Hackathon</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg transition-colors" style={{ color: '#64748b' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="mb-4 px-4 py-3 rounded-lg text-sm" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#fca5a5' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: '#94a3b8' }}>Event Title</label>
            <input type="text" required placeholder="e.g., HackAI 2026" className="input-dark"
              value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: '#94a3b8' }}>Description</label>
            <textarea required rows={3} placeholder="What's this hackathon about?" className="input-dark resize-none"
              value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: '#94a3b8' }}>Start Date</label>
              <input type="date" required className="input-dark"
                value={formData.start_date} onChange={e => setFormData({ ...formData, start_date: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: '#94a3b8' }}>End Date</label>
              <input type="date" required className="input-dark"
                value={formData.end_date} onChange={e => setFormData({ ...formData, end_date: e.target.value })} />
            </div>
          </div>
          <div className="flex space-x-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors"
              style={{ background: 'rgba(255,255,255,0.05)', color: '#94a3b8', border: '1px solid rgba(255,255,255,0.08)' }}>
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary flex-1 flex items-center justify-center space-x-2 py-2.5">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Plus className="w-4 h-4" /><span>Create Event</span></>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const HackathonCard = ({ hackathon }) => {
  const now = new Date();
  const start = new Date(hackathon.start_date);
  const end = new Date(hackathon.end_date);
  const status = now < start ? 'upcoming' : now > end ? 'ended' : 'active';
  const statusConfig = {
    active: { label: 'Live', cls: 'badge-active' },
    upcoming: { label: 'Upcoming', cls: 'badge-upcoming' },
    ended: { label: 'Ended', cls: 'badge-ended' },
  };

  return (
    <div className="card-dark p-5 group">
      <div className="flex items-start justify-between mb-4">
        <span className={`badge ${statusConfig[status].cls}`}>{statusConfig[status].label}</span>
        <button className="opacity-0 group-hover:opacity-100 p-1 rounded transition-all" style={{ color: '#475569' }}>
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>
      <h3 className="font-bold text-white text-lg mb-2 leading-tight">{hackathon.title}</h3>
      <p className="text-sm mb-4 line-clamp-2" style={{ color: '#64748b' }}>{hackathon.description}</p>
      <div className="flex items-center justify-between pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex items-center space-x-1 text-xs" style={{ color: '#475569' }}>
          <Calendar className="w-3.5 h-3.5" />
          <span>{hackathon.start_date} → {hackathon.end_date}</span>
        </div>
      </div>
    </div>
  );
};

const OrganizerDashboard = () => {
  const [active, setActive] = useState('overview');
  const [hackathons, setHackathons] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { fetchHackathons(); }, []);

  const fetchHackathons = async () => {
    try {
      const res = await axios.get('http://localhost:8000/hackathons/');
      setHackathons(res.data);
    } catch (err) { console.error(err); }
  };

  const handleLogout = () => { logout(); navigate('/'); };

  const filtered = hackathons.filter(h =>
    h.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen" style={{ background: '#0a0f1e' }}>
      <Sidebar active={active} setActive={setActive} user={user} onLogout={handleLogout} />

      <main className="flex-1 overflow-auto">
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-8 h-16"
          style={{ background: 'rgba(10,15,30,0.8)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div>
            <h1 className="text-lg font-bold text-white">
              {active === 'overview' ? 'Overview' : active.charAt(0).toUpperCase() + active.slice(1)}
            </h1>
            <p className="text-xs" style={{ color: '#475569' }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <button onClick={() => setShowModal(true)} className="btn-primary flex items-center space-x-2 text-sm">
            <Plus className="w-4 h-4" />
            <span>New Hackathon</span>
          </button>
        </div>

        <div className="p-8">
          {active === 'overview' && (
            <div className="fade-in space-y-8">
              {/* Stat cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                <StatCard icon={<Calendar className="w-5 h-5" />} label="Total Events" value={hackathons.length} color="#6366f1" change="+2 this month" />
                <StatCard icon={<Users className="w-5 h-5" />} label="Total Teams" value="—" color="#06b6d4" />
                <StatCard icon={<TrendingUp className="w-5 h-5" />} label="Submissions" value="—" color="#10b981" />
                <StatCard icon={<Trophy className="w-5 h-5" />} label="Prizes Awarded" value="—" color="#f59e0b" />
              </div>

              {/* Recent hackathons */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-base font-bold text-white">Your Events</h2>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#475569' }} />
                      <input
                        type="text"
                        placeholder="Search events..."
                        className="input-dark pl-9 py-2 text-sm w-52"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {filtered.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {filtered.map(h => <HackathonCard key={h.id} hackathon={h} />)}
                  </div>
                ) : (
                  <div className="py-20 text-center rounded-2xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.08)' }}>
                    <div className="w-14 h-14 rounded-xl mx-auto flex items-center justify-center mb-4" style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.15)' }}>
                      <Calendar className="w-6 h-6" style={{ color: '#6366f1' }} />
                    </div>
                    <p className="text-base font-semibold text-white mb-2">No hackathons yet</p>
                    <p className="text-sm mb-5" style={{ color: '#475569' }}>Create your first event to get started.</p>
                    <button onClick={() => setShowModal(true)} className="btn-primary text-sm px-6 py-2">
                      Create Hackathon
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {active === 'hackathons' && (
            <div className="fade-in">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-white">All Hackathons</h2>
                <button onClick={() => setShowModal(true)} className="btn-primary flex items-center space-x-2 text-sm">
                  <Plus className="w-4 h-4" /><span>New Event</span>
                </button>
              </div>
              <div className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <table className="w-full table-dark">
                  <thead>
                    <tr>
                      <th className="text-left">Title</th>
                      <th className="text-left">Status</th>
                      <th className="text-left">Start Date</th>
                      <th className="text-left">End Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hackathons.map(h => {
                      const now = new Date();
                      const status = now < new Date(h.start_date) ? 'upcoming' : now > new Date(h.end_date) ? 'ended' : 'active';
                      return (
                        <tr key={h.id}>
                          <td className="font-medium text-white">{h.title}</td>
                          <td>
                            <span className={`badge ${status === 'active' ? 'badge-active' : status === 'upcoming' ? 'badge-upcoming' : 'badge-ended'}`}>
                              {status}
                            </span>
                          </td>
                          <td style={{ color: '#94a3b8' }}>{h.start_date}</td>
                          <td style={{ color: '#94a3b8' }}>{h.end_date}</td>
                        </tr>
                      );
                    })}
                    {hackathons.length === 0 && (
                      <tr><td colSpan={4} className="text-center py-8" style={{ color: '#475569' }}>No hackathons found</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {(active === 'teams' || active === 'judging' || active === 'settings') && (
            <div className="fade-in flex flex-col items-center justify-center py-32 text-center">
              <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-5"
                style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}>
                <Clock className="w-7 h-7" style={{ color: '#6366f1' }} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Coming soon</h3>
              <p className="text-sm" style={{ color: '#475569' }}>This section is under active development.</p>
            </div>
          )}
        </div>
      </main>

      {showModal && <CreateHackathonModal onClose={() => setShowModal(false)} onCreated={fetchHackathons} />}
    </div>
  );
};

export default OrganizerDashboard;
