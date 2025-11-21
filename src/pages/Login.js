import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { initVantaBackground } from '../utils/vanta';
import '../assets/css/style.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
    const timer = setTimeout(() => {
      initVantaBackground();
    }, 100);
    return () => clearTimeout(timer);
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.email && formData.password) {
      login({
        email: formData.email,
        name: formData.email.split('@')[0]
      });
      navigate('/');
    }
  };

  return (
    <div className="overlay-body">
      <div id="vantajs-bg"></div>
      
      <div className="auth-container">
        <div className="container">
          <div className="row justify-content-center align-items-center" style={{minHeight: '100vh'}}>
            <div className="col-lg-5 col-md-7">
              <div className="auth-card">
                <div className="text-center mb-4">
                  <img src="/assets/images/Logo-new.svg" alt="SpiffyPlay" className="auth-logo" />
                  <h2 className="h2-title mt-3">Welcome Back</h2>
                  <p className="text-white">Sign in to your SpiffyPlay account</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                  <div className="form-input-wp">
                    <input
                      type="email"
                      name="email"
                      className="form-input"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-input-wp">
                    <input
                      type="password"
                      name="password"
                      className="form-input"
                      placeholder="Password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-options">
                    <label className="checkbox-label">
                      <input type="checkbox" /> Remember me
                    </label>
                    <Link to="/forgot-password" className="forgot-link">Forgot Password?</Link>
                  </div>

                  <button type="submit" className="sec-btn auth-btn">
                    Sign In
                  </button>
                </form>

                <div className="auth-footer">
                  <p>Don't have an account? <Link to="/register" className="auth-link">Sign up here</Link></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;