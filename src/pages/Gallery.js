import React, { useEffect } from 'react';
import Header from '../components/Header';
import { initVantaBackground } from '../utils/vanta';

const Gallery = () => {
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
          <h1 className="h1-title">Gallery</h1>
        </div>
      </div>

      <div className="gallery-section inner-gallery-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="title">
                <h2 className="h2-title">Photo Gallery</h2>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flexbox">
          <div className="item">
            <img src="/assets/images/jesse-ramirez.jpg" alt="jesse-ramirez" />
          </div>
          <div className="item">
            <img src="/assets/images/karsten-winegeart.jpg" alt="karsten-winegeart" />
          </div>
          <div className="item">
            <img src="/assets/images/dimitri.jpg" alt="dimitri" />
          </div>
          <div className="item">
            <img src="/assets/images/sam-moqadam.jpg" alt="sam-moqadam" />
          </div>
          <div className="item">
            <img src="/assets/images/vidar-covre.jpg" alt="vidar-covre" />
          </div>
          <div className="item">
            <img src="/assets/images/colin-lloyd.jpg" alt="colin-lloyd" />
          </div>
          <div className="item">
            <img src="/assets/images/minh-pham.jpg" alt="minh-pham" />
          </div>
          <div className="item">
            <img src="/assets/images/vishnu-r-nair.jpg" alt="vishnu-r-nair" />
          </div>
          <div className="item">
            <img src="/assets/images/vidar-nordli-mathisen.jpg" alt="vidar-nordli-mathisen" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;