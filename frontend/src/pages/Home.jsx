import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Zap, ArrowRight, Trophy, Users, Code2, Shield, CheckCircle,
  Github, Twitter, Globe, Star, TrendingUp, Award
} from 'lucide-react';

const stats = [
  { label: 'Hackathons Hosted', value: '2,400+' },
  { label: 'Teams Formed', value: '18,000+' },
  { label: 'Projects Submitted', value: '54,000+' },
  { label: 'Prizes Awarded', value: '$2.1M+' },
];

const features = [
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Role-Based Access',
    desc: 'Separate dashboards for Organizers, Participants, and Judges — everyone gets exactly what they need.',
    color: '#6366f1',
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Smart Team Management',
    desc: 'Create teams, invite members, and collaborate seamlessly within the platform.',
    color: '#06b6d4',
  },
  {
    icon: <Code2 className="w-6 h-6" />,
    title: 'Project Submissions',
    desc: 'Submit GitHub repos, live demos, and project descriptions all in one structured flow.',
    color: '#8b5cf6',
  },
  {
    icon: <Trophy className="w-6 h-6" />,
    title: 'Live Leaderboards',
    desc: 'Real-time scoring and leaderboard updates as judges submit their evaluations.',
    color: '#f59e0b',
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: 'Custom Judging Criteria',
    desc: 'Organizers define scoring rubrics, judges score independently — no spreadsheets needed.',
    color: '#10b981',
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: 'Automated Rankings',
    desc: 'Scores aggregate instantly. See winners the moment judging ends.',
    color: '#f43f5e',
  },
];

const testimonials = [
  { name: 'Arjun Sharma', role: 'Event Organizer @ IIT Delhi', text: 'HackaHub replaced 8 different spreadsheets and 3 Google Forms. Running our 500-person hackathon was actually enjoyable.', avatar: 'A' },
  { name: 'Priya Mehta', role: 'Participant', text: 'Finding a team, submitting our project, and watching the leaderboard update live — incredible experience.', avatar: 'P' },
  { name: 'Rahul Nair', role: 'Judge @ TechCorp', text: 'The judging interface is clean and fast. I scored 30 projects in under an hour with no confusion.', avatar: 'R' },
];

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="gradient-bg min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-4 grid-pattern overflow-hidden">
        {/* Glowing blobs */}
        <div className="hero-blob" style={{ width: 600, height: 600, background: '#6366f1', top: -200, left: -200 }} />
        <div className="hero-blob" style={{ width: 400, height: 400, background: '#8b5cf6', top: 100, right: -100 }} />
        <div className="hero-blob" style={{ width: 300, height: 300, background: '#06b6d4', bottom: -50, left: '40%' }} />

        <div className="relative max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full mb-8 text-sm font-medium fade-in"
            style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.25)', color: '#a5b4fc' }}>
            <span className="pulse-dot" />
            <span>Now in public beta — free for all organizers</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-tight mb-6 fade-in">
            Run World-Class<br />
            <span className="gradient-text">Hackathons</span><br />
            Without the Chaos
          </h1>

          <p className="text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed fade-in" style={{ color: '#94a3b8' }}>
            The all-in-one platform that replaces your spreadsheets, Google Forms,
            and group chats. Manage teams, judge projects, and celebrate winners — all in one place.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 fade-in">
            {user ? (
              <Link
                to={user.role === 'organizer' ? '/organizer' : '/participant'}
                className="btn-primary flex items-center space-x-2 text-base px-8 py-3"
              >
                <span>Go to Dashboard</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn-primary flex items-center space-x-2 text-base px-8 py-3">
                  <span>Start for Free</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/login"
                  className="flex items-center space-x-2 text-base px-8 py-3 rounded-lg font-semibold transition-all"
                  style={{ color: '#e2e8f0', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <span>Sign in</span>
                </Link>
              </>
            )}
          </div>

          {/* Social proof */}
          <div className="flex items-center justify-center space-x-1 fade-in" style={{ color: '#64748b' }}>
            <div className="flex -space-x-2">
              {['S','K','R','A','M'].map((l, i) => (
                <div key={i} className="avatar border-2" style={{ width: 32, height: 32, fontSize: '0.7rem', borderColor: '#0a0f1e', background: `hsl(${i * 60 + 240}, 70%, 55%)` }}>
                  {l}
                </div>
              ))}
            </div>
            <div className="flex items-center space-x-1 ml-3">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
            </div>
            <span className="text-sm ml-2" style={{ color: '#94a3b8' }}>Loved by 12,000+ hackers</span>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <p className="text-3xl sm:text-4xl font-black gradient-text mb-2">{s.value}</p>
              <p className="text-sm font-medium" style={{ color: '#64748b' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: '#6366f1' }}>Everything you need</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Built for every role</h2>
            <p className="text-lg max-w-xl mx-auto" style={{ color: '#64748b' }}>
              Whether you're organizing, hacking, or judging — HackaHub has a purpose-built experience for you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="card-dark p-6 group">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all group-hover:scale-110"
                  style={{ background: `${f.color}18`, border: `1px solid ${f.color}30`, color: f.color }}>
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Loved by the community</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="card-dark p-6">
                <div className="flex mb-3">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-sm leading-relaxed mb-5" style={{ color: '#94a3b8' }}>"{t.text}"</p>
                <div className="flex items-center space-x-3">
                  <div className="avatar">{t.avatar}</div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs" style={{ color: '#64748b' }}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass rounded-3xl p-12" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(139,92,246,0.08))', border: '1px solid rgba(99,102,241,0.2)' }}>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to run your hackathon?</h2>
            <p className="mb-8" style={{ color: '#94a3b8' }}>Join thousands of organizers who've made the switch. No credit card required.</p>
            {!user && (
              <Link to="/register" className="btn-primary inline-flex items-center space-x-2 text-base px-8 py-3">
                <span>Create Free Account</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="font-bold text-white text-sm">HackaHub</span>
            <span className="text-xs" style={{ color: '#334155' }}>© 2026</span>
          </div>
          <div className="flex items-center space-x-6">
            {[<Github className="w-4 h-4" />, <Twitter className="w-4 h-4" />, <Globe className="w-4 h-4" />].map((icon, i) => (
              <a key={i} href="#" className="transition-colors" style={{ color: '#475569' }}
                onMouseEnter={e => e.currentTarget.style.color = '#e2e8f0'}
                onMouseLeave={e => e.currentTarget.style.color = '#475569'}>
                {icon}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
