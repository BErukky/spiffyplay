import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { initVantaBackground } from '../utils/vanta';

const Albums = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      initVantaBackground();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="overlay-body">
      <div id="vantajs-bg"></div>
      <Header />
      
      <div className="inner-banner">
        <div className="container">
          <h1 className="h1-title">Albums</h1>
        </div>
      </div>

      <section className="album-section">
        <div className="container">
          <div className="album-row">
            <div className="albums-col">
              <Link to="/albums/1" className="albums-box">
                <div className="albums-cover">
                  <div className="back-img" style={{backgroundImage: 'url(/assets/images/austin-neill.jpg)'}}></div>
                </div>
                <div className="album-link">Broken Song</div>
              </Link>
            </div>
            <div className="albums-col">
              <Link to="/albums/2" className="albums-box">
                <div className="albums-cover">
                  <div className="back-img" style={{backgroundImage: 'url(/assets/images/joshua-fuller.jpg)'}}></div>
                </div>
                <div className="album-link">Blue Ghost</div>
              </Link>
            </div>
            <div className="albums-col">
              <Link to="/albums/3" className="albums-box">
                <div className="albums-cover">
                  <div className="back-img" style={{backgroundImage: 'url(/assets/images/slim-emcee.jpg)'}}></div>
                </div>
                <div className="album-link">Altered Song</div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Albums;