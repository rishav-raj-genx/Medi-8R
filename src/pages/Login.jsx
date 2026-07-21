import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Building2, Mail, Lock, ArrowRight } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!role) {
      setError('Please select your role first.');
      return;
    }
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    
    try {
      await login({ email, password });
      navigate('/');
    } catch (err) {
      setError(err.message || 'Login failed.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-glow auth-glow--cyan" />
      <div className="auth-glow auth-glow--purple" />

      <div className="auth-card glass-panel">
        <div className="auth-header">
          <Link to="/" className="auth-logo">
            Medi-<span className="text-cyan logo-anim">8R</span>
          </Link>
          <h1>Welcome Back</h1>
          <p>Log in to access your dashboard and connections.</p>
        </div>

        {/* Role Selector */}
        <div className="auth-role-selector">
          <button
            type="button"
            className={`auth-role-btn ${role === 'creator' ? 'auth-role-btn--active-cyan' : ''}`}
            onClick={() => { setRole('creator'); setError(''); }}
          >
            <User size={20} />
            <span>I am a Creator</span>
          </button>
          <button
            type="button"
            className={`auth-role-btn ${role === 'brand' ? 'auth-role-btn--active-purple' : ''}`}
            onClick={() => { setRole('brand'); setError(''); }}
          >
            <Building2 size={20} />
            <span>I am a Brand</span>
          </button>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-input-group">
            <Mail size={18} className="auth-input-icon" />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth-input-group">
            <Lock size={18} className="auth-input-icon" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-skew btn-skew--cyan auth-submit-btn">
            <span>
              Log In <ArrowRight size={16} style={{ marginLeft: '6px', verticalAlign: 'middle' }} />
            </span>
          </button>
        </form>

        <p className="auth-switch">
          Don&apos;t have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
