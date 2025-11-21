import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/Header';
import { initVantaBackground } from '../utils/vanta';

const SingleArtist = () => {
  const { id } = useParams();

  useEffect(() => {
    const timer = setTimeout(() => {
      initVantaBackground();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const artistData = {
    1: { name: 'Jewel Lee', image: '/assets/images/jesse-ramirez.jpg', genre: 'Pop' },
    2: { name: 'Frankie Stein', image: '/assets/images/sam-moqadam.jpg', genre: 'Electronic' },
    3: { name: 'Vishnu R Nair', image: '/assets/images/vishnu-r-nair.jpg', genre: 'Singer-Songwriter' },
    4: { name: 'Vidar Nordli', image: '/assets/images/vidar-nordli-mathisen.jpg', genre: 'Fusion' }
  };

  const artist = artistData[id] || artistData[1];

  return (
    <div className="overlay-body">
      <div id="vantajs-bg"></div>
      <Header />
      
      <section className="artists-banner">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="album-image">
                <div className="back-img" style={{backgroundImage: `url(${artist.image})`}}></div>
              </div>
              <h1 className="h1-title">{artist.name}</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="artists-details">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="artists-img">
                <div className="back-img" style={{backgroundImage: `url(${artist.image})`}}></div>
              </div>
              <div className="music-info">
                <h2 className="music-name">{artist.name}</h2>
                <p className="music-artist">{artist.genre}</p>
              </div>
            </div>
            <div className="col-lg-8">
              <div className="artists-tracklist">
                <h3 className="h3-title">Popular Tracks</h3>
                <ul>
                  <li>
                    <span className="artists-songs">Song Title 1</span>
                    <div className="music-controls">
                      <div className="music-controls-item play">
                        <i className="fas fa-play music-controls-item--icon"></i>
                      </div>
                    </div>
                  </li>
                  <li>
                    <span className="artists-songs">Song Title 2</span>
                    <div className="music-controls">
                      <div className="music-controls-item play">
                        <i className="fas fa-play music-controls-item--icon"></i>
                      </div>
                    </div>
                  </li>
                  <li>
                    <span className="artists-songs">Song Title 3</span>
                    <div className="music-controls">
                      <div className="music-controls-item play">
                        <i className="fas fa-play music-controls-item--icon"></i>
                      </div>
                    </div>
                  </li>
                </ul>
                
                <div className="about-album">
                  <h3 className="h3-title">About {artist.name}</h3>
                  <ul>
                    <li><strong>Genre:</strong> {artist.genre}</li>
                    <li><strong>Years Active:</strong> 2018 - Present</li>
                    <li><strong>Albums:</strong> 3</li>
                    <li><strong>Singles:</strong> 12</li>
                    <li><strong>Record Label:</strong> SpiffyPlay Records</li>
                  </ul>
                  <p>
                    {artist.name} is a talented musician who has been making waves in the {artist.genre.toLowerCase()} scene. 
                    Known for their unique sound and captivating performances, they have built a loyal fanbase and continue 
                    to push creative boundaries with each new release.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SingleArtist;