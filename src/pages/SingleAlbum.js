import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/Header';
import { initVantaBackground } from '../utils/vanta';

const SingleAlbum = () => {
  const { id } = useParams();

  useEffect(() => {
    const timer = setTimeout(() => {
      initVantaBackground();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const albumData = {
    1: { title: 'Broken Song', artist: 'Austin Neill', image: '/assets/images/austin-neill.jpg' },
    2: { title: 'Blue Ghost', artist: 'Joshua Fuller', image: '/assets/images/joshua-fuller.jpg' },
    3: { title: 'Altered Song', artist: 'Slim Emcee', image: '/assets/images/slim-emcee.jpg' }
  };

  const album = albumData[id] || albumData[1];

  return (
    <div className="overlay-body">
      <div id="vantajs-bg"></div>
      <Header />
      
      <section className="album-banner">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="album-image">
                <div className="back-img" style={{backgroundImage: `url(${album.image})`}}></div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="album-details">
                <div className="title">
                  <h1 className="h1-title">{album.title}</h1>
                  <span className="small-text">by {album.artist}</span>
                </div>
                
                <div className="album-songs-detail">
                  <div className="popular-songs">
                    <h4>Popular Songs</h4>
                    <ul>
                      <li>
                        <div className="songs-name">
                          <div className="back-img" style={{backgroundImage: `url(${album.image})`}}></div>
                          <h3 className="h3-title">Track 1</h3>
                        </div>
                        <div className="audio-box">
                          <div className="music-controls">
                            <div className="music-controls-item play">
                              <i className="fas fa-play music-controls-item--icon"></i>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="songs-name">
                          <div className="back-img" style={{backgroundImage: `url(${album.image})`}}></div>
                          <h3 className="h3-title">Track 2</h3>
                        </div>
                        <div className="audio-box">
                          <div className="music-controls">
                            <div className="music-controls-item play">
                              <i className="fas fa-play music-controls-item--icon"></i>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="songs-name">
                          <div className="back-img" style={{backgroundImage: `url(${album.image})`}}></div>
                          <h3 className="h3-title">Track 3</h3>
                        </div>
                        <div className="audio-box">
                          <div className="music-controls">
                            <div className="music-controls-item play">
                              <i className="fas fa-play music-controls-item--icon"></i>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="similar-artists">
                    <h4>Similar Artists</h4>
                    <ul>
                      <li>
                        <div className="songs-name similar-artists-box">
                          <div className="back-img" style={{backgroundImage: 'url(/assets/images/jesse-ramirez.jpg)'}}></div>
                          <div className="similar-artists-text">
                            <h3 className="h3-title">Jewel Lee</h3>
                            <span className="small-text">Pop Artist</span>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="songs-name similar-artists-box">
                          <div className="back-img" style={{backgroundImage: 'url(/assets/images/sam-moqadam.jpg)'}}></div>
                          <div className="similar-artists-text">
                            <h3 className="h3-title">Frankie Stein</h3>
                            <span className="small-text">Electronic</span>
                          </div>
                        </div>
                      </li>
                    </ul>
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

export default SingleAlbum;