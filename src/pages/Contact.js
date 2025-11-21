import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import { initVantaBackground } from '../utils/vanta';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      initVantaBackground();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="overlay-body">
      <div id="vantajs-bg"></div>
      <Header />
      
      <div className="inner-banner">
        <div className="container">
          <h1 className="h1-title">Contact Us</h1>
        </div>
      </div>

      <section className="contact-us-sec">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="contact-us-form">
                <h3 className="h3-title">Get In Touch</h3>
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="row">
                    <div className="col-lg-6">
                      <input
                        type="text"
                        name="name"
                        className="form-input"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-lg-6">
                      <input
                        type="email"
                        name="email"
                        className="form-input"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <input
                    type="text"
                    name="subject"
                    className="form-input"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                  <textarea
                    name="message"
                    className="form-input"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                  <button type="submit" className="sec-btn">Send Message</button>
                </form>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="contact-us-detail">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="contact-box">
                      <h4 className="h4-title">Address</h4>
                      <a href="#">
                        <i className="fas fa-map-marker-alt"></i>
                        123 Music Street<br />
                        City, State 12345
                      </a>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="contact-box">
                      <h4 className="h4-title">Phone</h4>
                      <a href="tel:+1234567890">
                        <i className="fas fa-phone"></i>
                        +1 (234) 567-8900
                      </a>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="contact-box">
                      <h4 className="h4-title">Email</h4>
                      <a href="mailto:info@spiffyplay.com">
                        <i className="fas fa-envelope"></i>
                        info@spiffyplay.com
                      </a>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="contact-box">
                      <h4 className="h4-title">Website</h4>
                      <a href="#">
                        <i className="fas fa-globe"></i>
                        www.spiffyplay.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;