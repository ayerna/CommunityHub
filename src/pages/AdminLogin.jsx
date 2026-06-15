import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { adminLogin } from '../lib/db';
import toast from 'react-hot-toast';

export default function AdminLogin() {
  const [email, setEmail]       = useState('admin@community.gov.in');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { data, error } = await adminLogin(email, password);
    if (error || !data) {
      setError(error?.message || 'Invalid credentials. Please try again.');
      setLoading(false);
      return;
    }

    sessionStorage.setItem('admin_session', JSON.stringify({ email, loginAt: new Date().toISOString() }));
    toast.success('Welcome back, Admin! 👋');
    navigate('/admin');
    setLoading(false);
  }

  return (
    <div className="page-wrapper" style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, var(--clr-primary-dark) 0%, var(--clr-primary) 60%, #1A5276 100%)',
      minHeight: '100vh', padding: 'var(--space-6)',
    }}>
      <div style={{
        background: 'white', borderRadius: 'var(--radius-2xl)',
        boxShadow: 'var(--shadow-xl)', width: '100%', maxWidth: 440,
        overflow: 'hidden', animation: 'slideUp 0.4s ease',
      }}>
        {/* Top Banner */}
        <div style={{
          background: 'linear-gradient(135deg, var(--clr-primary-dark), var(--clr-primary))',
          padding: 'var(--space-8)', textAlign: 'center',
        }}>
          <div style={{
            width: 64, height: 64, borderRadius: 'var(--radius-xl)',
            background: 'var(--clr-red)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto var(--space-4)',
          }}>
            <Heart size={28} color="white" fill="white" />
          </div>
          <h1 style={{ fontWeight: 800, fontSize: 'var(--font-size-xl)', color: 'white', marginBottom: 4 }}>
            Admin Dashboard
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 'var(--font-size-sm)' }}>
            Community Resource Hub India
          </p>
        </div>

        {/* Form */}
        <div style={{ padding: 'var(--space-8)' }}>
          <h2 style={{ fontWeight: 700, fontSize: 'var(--font-size-xl)', color: 'var(--clr-gray-800)', marginBottom: 'var(--space-2)' }}>
            Sign In
          </h2>
          <p style={{ color: 'var(--clr-gray-500)', fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-6)' }}>
            Use demo credentials: <code style={{ background: 'var(--clr-gray-100)', padding: '1px 6px', borderRadius: 4, fontSize: '0.8em' }}>Admin@1234</code>
          </p>

          {error && (
            <div style={{
              display: 'flex', gap: 'var(--space-3)', alignItems: 'center',
              background: 'var(--clr-red-50)', border: '1px solid var(--clr-red-100)',
              borderRadius: 'var(--radius-md)', padding: 'var(--space-3)',
              marginBottom: 'var(--space-4)', color: 'var(--clr-red)',
              fontSize: 'var(--font-size-sm)',
            }}>
              <AlertCircle size={16} style={{ flexShrink: 0 }} />
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="admin-email">Email Address</label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="form-control"
                placeholder="admin@community.gov.in"
                required
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="admin-password">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="admin-password"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="form-control"
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  style={{ paddingRight: '3rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', color: 'var(--clr-gray-400)',
                    cursor: 'pointer', padding: 4,
                  }}
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              style={{ width: '100%', justifyContent: 'center', marginTop: 'var(--space-2)' }}
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In to Dashboard'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
