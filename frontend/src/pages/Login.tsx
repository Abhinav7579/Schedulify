import { useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import api from '../api/axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data.token, {
        _id: res.data._id,
        name: res.data.name,
        email: res.data.email,
        role: res.data.role,
        departmentId: res.data.departmentId
      });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex flex-col" style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)' }}>
      {/* Header bar isolated from the login box */}
      <header style={{ padding: '1.25rem 2rem', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', backgroundColor: 'var(--surface-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
            <path d="M8 14h.01"></path>
            <path d="M12 14h.01"></path>
            <path d="M16 14h.01"></path>
            <path d="M8 18h.01"></path>
            <path d="M12 18h.01"></path>
            <path d="M16 18h.01"></path>
          </svg>
          <h1 style={{ color: 'var(--text-main)', fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>
            Schedulify
          </h1>
        </div>
        <div className="text-muted" style={{ fontSize: '0.9rem', fontWeight: 500 }}>
          Institutional Resource Management
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex" style={{ flex: 1, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'row' }}>

        {/* Left Side: Image Branding */}
        <div style={{ flex: '1 1 50%', position: 'relative', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100%' }}>
          <img src="/hero-image.png" alt="Timetable Illustration" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }} />
          {/* Overlay for a beautiful dark theme integration */}
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to right, rgba(15, 17, 26, 0.2), var(--bg-color))' }}></div>
          <div style={{ position: 'relative', zIndex: 1, padding: '3rem', maxWidth: '500px', alignSelf: 'flex-end', marginBottom: '10%', textShadow: '0 4px 12px rgba(0,0,0,0.8)' }}>
            <h2 style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1rem', lineHeight: 1.1 }}>Optimize<br />Your Time.</h2>
            <p style={{ fontSize: '1.15rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.6 }}>
              Intelligent scheduling that automatically avoids conflicts and masterfully organizes resources for students and educators alike.
            </p>
          </div>
        </div>

        {/* Right Side: Login Box Area */}
        <div className="flex justify-center items-center" style={{ flex: '1 1 50%', padding: '2rem', position: 'relative', background: 'var(--bg-color)' }}>

          {/* Subtle Background Glows for modern glassmorphism UX */}
          <div style={{ position: 'absolute', top: '10%', right: '25%', width: '30vw', height: '30vw', background: 'var(--primary)', opacity: '0.08', filter: 'blur(100px)', borderRadius: '50%', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: '15%', left: '20%', width: '25vw', height: '25vw', background: '#ec4899', opacity: '0.06', filter: 'blur(100px)', borderRadius: '50%', pointerEvents: 'none' }} />

          {/* Centered Login Box */}
          <div className="card animate-fade-in w-full" style={{ maxWidth: '440px', padding: '2.5rem', position: 'relative', zIndex: 10, backdropFilter: 'blur(16px)', backgroundColor: 'rgba(30, 30, 46, 0.7)', border: '1px solid rgba(255, 255, 255, 0.08)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
            <div className="mb-8 text-center">
              <h2 style={{ fontSize: '1.75rem', fontWeight: 600, marginBottom: '1.25rem' }}>Welcome Back</h2>

            </div>

            {error && (
              <div className="text-danger mb-6 text-center animate-fade-in" style={{ padding: '0.75rem', backgroundColor: 'rgba(239, 68, 68, 0.08)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(239, 68, 68, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group mb-5">
                <label className="form-label" style={{ fontWeight: 500 }}>Email Address</label>
                <input
                  type="email"
                  className="form-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="admin@timetable.com"
                  style={{ padding: '0.875rem 1rem', backgroundColor: 'rgba(15, 17, 26, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)' }}
                />
              </div>
              <div className="form-group mb-8">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <label className="form-label" style={{ margin: 0, fontWeight: 500 }}>Password</label>
                  <a href="#" style={{ fontSize: '0.8rem', color: 'var(--primary)', opacity: 0.9, textDecoration: 'none' }}>Forgot?</a>
                </div>
                <input
                  type="password"
                  className="form-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  style={{ padding: '0.875rem 1rem', backgroundColor: 'rgba(15, 17, 26, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)' }}
                />
              </div>
              <button type="submit" className="btn btn-primary w-full" style={{ padding: '0.875rem', fontSize: '1rem', fontWeight: 600, boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.3)' }}>
                Log In Securely
              </button>
            </form>
          </div>

          {/* Footer Area */}
          <div style={{ position: 'absolute', bottom: '2rem', left: 0, right: 0, textAlign: 'center', opacity: 0.5 }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-main)' }}>&copy; {new Date().getFullYear()} Schedulify. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
