import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/auth.css';
import { FiMail, FiLock } from 'react-icons/fi';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(formData.email, formData.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-wrapper login-wrapper">
        <div className="auth-left">
          <div className="brand">
            <h1>💪 Digital Fitness</h1>
            <p>Your Personal Fitness Coach</p>
          </div>
          <div className="login-features">
            <div className="feature">
              <span>✓</span>
              <p>Track your daily calories and activities</p>
            </div>
            <div className="feature">
              <span>✓</span>
              <p>Get personalized workout recommendations</p>
            </div>
            <div className="feature">
              <span>✓</span>
              <p>Monitor your progress with charts</p>
            </div>
            <div className="feature">
              <span>✓</span>
              <p>Search nutrition database instantly</p>
            </div>
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-form-container login-form">
            <h2>Welcome Back!</h2>
            <p className="subtitle">Login to your account</p>

            {error && <div className="error-alert">{error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label>Email Address</label>
                <div className="input-wrapper">
                  <FiMail className="input-icon" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="input-wrapper">
                  <FiLock className="input-icon" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                  />
                </div>
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            <p className="auth-link">
              Don't have an account? <a href="/register">Sign up here</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
