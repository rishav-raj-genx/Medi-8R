import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Building2, Mail, Lock, UserCircle, ArrowRight } from 'lucide-react';

const Signup = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!role) {
      setError('Please select your role first.');
      return;
    }
    if (!name || !email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    
    try {
      await signup({ name, email, password, role });
      navigate('/');
    } catch (err) {
      setError(err.message || 'Signup failed.');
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
          <h1>Create Your Account</h1>
          <p>Join the network and start connecting with opportunities.</p>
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
            <UserCircle size={18} className="auth-input-icon" />
            <input
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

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
              placeholder="Create password (min 6 chars)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-skew btn-skew--cyan auth-submit-btn">
            <span>
              Create Account <ArrowRight size={16} style={{ marginLeft: '6px', verticalAlign: 'middle' }} />
            </span>
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Log In</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
