import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { initVantaBackground } from '../utils/vanta';
import '../assets/css/style.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const { register, isAuthenticated } = useAuth();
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
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (formData.name && formData.email && formData.password) {
      register({
        name: formData.name,
        email: formData.email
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
                  <h2 className="h2-title mt-3">Join SpiffyPlay</h2>
                  <p className="text-white">Create your music account</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                  <div className="form-input-wp">
                    <input
                      type="text"
                      name="name"
                      className="form-input"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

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

                  <div className="form-input-wp">
                    <input
                      type="password"
                      name="confirmPassword"
                      className="form-input"
                      placeholder="Confirm Password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-options">
                    <label className="checkbox-label">
                      <input type="checkbox" required /> I agree to the Terms & Conditions
                    </label>
                  </div>

                  <button type="submit" className="sec-btn auth-btn">
                    Create Account
                  </button>
                </form>

                <div className="auth-footer">
                  <p>Already have an account? <Link to="/login" className="auth-link">Sign in here</Link></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;