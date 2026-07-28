import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Zap, UserPlus, Eye, EyeOff, CheckCircle } from 'lucide-react';

const roles = [
  { value: 'participant', label: 'Participant', desc: 'Join hackathons and build projects', icon: '🚀' },
  { value: 'organizer', label: 'Organizer', desc: 'Create and manage hackathon events', icon: '🎯' },
  { value: 'judge', label: 'Judge', desc: 'Review and score project submissions', icon: '⚖️' },
];

const Register = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '', role: 'participant' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await axios.post('http://localhost:8000/auth/signup', formData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="gradient-bg min-h-screen flex items-center justify-center px-4 py-12">
      <div className="hero-blob" style={{ width: 400, height: 400, background: '#6366f1', top: '5%', right: '5%' }} />
      <div className="hero-blob" style={{ width: 300, height: 300, background: '#06b6d4', bottom: '10%', left: '5%' }} />

      <div className="relative w-full max-w-md fade-in">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-white">Hacka<span className="gradient-text">Hub</span></span>
          </Link>
        </div>

        <div className="glass rounded-2xl p-8" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-white mb-1">Create your account</h1>
            <p className="text-sm" style={{ color: '#64748b' }}>Join thousands of hackers on HackaHub</p>
          </div>

          {error && (
            <div className="mb-5 px-4 py-3 rounded-lg text-sm flex items-center space-x-2 fade-in"
              style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#fca5a5' }}>
              <span>⚠</span><span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-5">
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: '#94a3b8' }}>Username</label>
                <input type="text" required placeholder="johndoe" className="input-dark"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: '#94a3b8' }}>Email address</label>
                <input type="email" required placeholder="john@example.com" className="input-dark"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: '#94a3b8' }}>Password</label>
                <div className="relative">
                  <input type={showPassword ? 'text' : 'password'} required placeholder="Minimum 8 characters" className="input-dark pr-10"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: '#475569' }}>
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Role selector */}
            <div>
              <label className="block text-sm font-medium mb-3" style={{ color: '#94a3b8' }}>I want to join as</label>
              <div className="space-y-2">
                {roles.map(r => (
                  <button key={r.value} type="button"
                    onClick={() => setFormData({ ...formData, role: r.value })}
                    className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all"
                    style={{
                      background: formData.role === r.value ? 'rgba(99,102,241,0.12)' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${formData.role === r.value ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.06)'}`,
                    }}>
                    <span className="text-xl">{r.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold" style={{ color: formData.role === r.value ? '#a5b4fc' : '#e2e8f0' }}>{r.label}</p>
                      <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>{r.desc}</p>
                    </div>
                    {formData.role === r.value && <CheckCircle className="w-4 h-4" style={{ color: '#6366f1' }} />}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center space-x-2 py-3">
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>Create Account</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 text-center text-sm" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', color: '#64748b' }}>
            Already have an account?{' '}
            <Link to="/login" className="font-semibold" style={{ color: '#818cf8' }}>Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
