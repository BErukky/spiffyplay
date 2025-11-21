import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { initVantaBackground } from '../utils/vanta';

const Artists = () => {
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
          <h1 className="h1-title">Artists</h1>
        </div>
      </div>

      <section className="artists-section">
        <div className="container">
          <div className="artist-row">
            <div className="row g-5">
              <div className="col-lg-6">
                <Link to="/artists/1" className="artist-box odd">
                  <div className="back-img" style={{backgroundImage: 'url(/assets/images/jesse-ramirez.jpg)'}}>
                    <div className="rotate-text">
                      <span>Jewel Lee</span>
                    </div>
                  </div>
                  <div className="artist-content">
                    <p>Talented musician with a unique sound that blends modern pop with classic influences.</p>
                  </div>
                </Link>
              </div>
              <div className="col-lg-6">
                <Link to="/artists/2" className="artist-box even">
                  <div className="artist-content">
                    <p>Electronic music producer known for innovative beats and atmospheric soundscapes.</p>
                  </div>
                  <div className="back-img" style={{backgroundImage: 'url(/assets/images/sam-moqadam.jpg)'}}>
                    <div className="rotate-text">
                      <span>Frankie Stein</span>
                    </div>
                  </div>
                </Link>
              </div>
              <div className="col-lg-6">
                <Link to="/artists/3" className="artist-box odd">
                  <div className="back-img" style={{backgroundImage: 'url(/assets/images/vishnu-r-nair.jpg)'}}>
                    <div className="rotate-text">
                      <span>Vishnu R Nair</span>
                    </div>
                  </div>
                  <div className="artist-content">
                    <p>Singer-songwriter with powerful vocals and meaningful lyrics that resonate with audiences.</p>
                  </div>
                </Link>
              </div>
              <div className="col-lg-6">
                <Link to="/artists/4" className="artist-box even">
                  <div className="artist-content">
                    <p>Multi-instrumentalist creating fusion music that bridges different genres and cultures.</p>
                  </div>
                  <div className="back-img" style={{backgroundImage: 'url(/assets/images/vidar-nordli-mathisen.jpg)'}}>
                    <div className="rotate-text">
                      <span>Vidar Nordli</span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Artists;