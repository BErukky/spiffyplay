import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { initVantaBackground } from '../utils/vanta';

const Dashboard = () => {
  useEffect(() => {
    // Load external scripts
    const scripts = [
      '/assets/js/jquery-3.5.1.min.js',
      '/assets/js/bootstrap.min.js',
      '/assets/js/popper.min.js',
      '/assets/js/swiper-bundle.min.js',
      '/assets/js/font-awesome.min.js',
      '/assets/js/wow.min.js',
      '/assets/js/music-controls.js',
      '/assets/js/jquery.fancybox.min.js',
      '/assets/js/custom.js'
    ];

    scripts.forEach(src => {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      document.body.appendChild(script);
    });

    const timer = setTimeout(() => {
      initVantaBackground();
    }, 100);

    return () => {
      clearTimeout(timer);
      // Cleanup scripts on unmount
      scripts.forEach(src => {
        const script = document.querySelector(`script[src="${src}"]`);
        if (script) {
          document.body.removeChild(script);
        }
      });
    };
  }, []);

  return (
    <div className="overlay-body">
      <div id="vantajs-bg"></div>

      <Header />

      {/* Main Banner */}
      <section className="main-banner">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="banner-content">
                <h3 className="wow left-animation">One good thing about music,</h3>
                <h1 className="h1-title wow left-animation">
                  when it hits you, you feel no pain.
                </h1>
                <div className="banner-btn">
                  <a href="#" className="sec-btn wow left-animation">
                    <span><i className="fab fa-google-play"></i></span>google play
                  </a>
                  <a href="#" className="sec-btn hover-btn wow left-animation">
                    <span><i className="fab fa-amazon"></i></span>Amazon Music
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="banner-img wow right-animation">
                <div className="back-img" style={{ backgroundImage: 'url(/assets/images/alexander-shatov.jpg)' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Artist Section */}
      <section className="artist-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="title">
                <h2 className="h2-title wow fadeup-animation">artist</h2>
                <h4 className="h4-title wow fadeup-animation">Check out our Latest Artist</h4>
              </div>
            </div>
          </div>
          <div className="artist-row">
            <div className="row g-5">
              <div className="col-lg-6">
                <Link to="/artists/1" className="artist-box odd wow left-animation">
                  <div className="back-img" style={{ backgroundImage: 'url(/assets/images/jesse-ramirez.jpg)' }}>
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
                <Link to="/artists/2" className="artist-box even wow right-animation">
                  <div className="artist-content">
                    <p>Electronic music producer known for innovative beats and atmospheric soundscapes.</p>
                  </div>
                  <div className="back-img" style={{ backgroundImage: 'url(/assets/images/sam-moqadam.jpg)' }}>
                    <div className="rotate-text">
                      <span>Frankie Stein</span>
                    </div>
                  </div>
                </Link>
              </div>
              <div className="col-lg-6">
                <Link to="/artists/3" className="artist-box odd wow left-animation">
                  <div className="back-img" style={{ backgroundImage: 'url(/assets/images/vishnu-r-nair.jpg)' }}>
                    <div className="rotate-text">
                      <span>vishnu r nair</span>
                    </div>
                  </div>
                  <div className="artist-content">
                    <p>Singer-songwriter with powerful vocals and meaningful lyrics that resonate with audiences.</p>
                  </div>
                </Link>
              </div>
              <div className="col-lg-6">
                <Link to="/artists/4" className="artist-box even wow right-animation">
                  <div className="artist-content">
                    <p>Multi-instrumentalist creating fusion music that bridges different genres and cultures.</p>
                  </div>
                  <div className="back-img" style={{ backgroundImage: 'url(/assets/images/vidar-nordli-mathisen.jpg)' }}>
                    <div className="rotate-text">
                      <span>vidar nordli</span>
                    </div>
                  </div>
                </Link>
              </div>
              <div className="col-lg-12">
                <div className="btn-part wow fadeup-animation">
                  <Link to="/artists" className="sec-btn" title="view more">view more</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Albums Section */}
      <section className="albums-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="title">
                <h2 className="h2-title wow fadeup-animation">Albums</h2>
                <h4 className="h4-title wow fadeup-animation">Check out our Latest Albums</h4>
              </div>
            </div>
          </div>
          <div className="albums-row">
            <div className="row">
              <div className="col-lg-12">
                <div className="album-box-row">
                  <div className="row">
                    <div className="col-lg-4">
                      <Link to="/albums/1" className="album-box wow fadeup-animation">
                        <div className="back-img" style={{ backgroundImage: 'url(/assets/images/austin-neill.jpg)' }}></div>
                        <h3 className="h3-title">Broken Song</h3>
                        <h4 className="singer-name">
                          <span>austin neill</span>
                        </h4>
                      </Link>
                    </div>
                    <div className="col-lg-4">
                      <Link to="/albums/2" className="album-box middle-box wow fadeup-animation">
                        <div className="back-img" style={{ backgroundImage: 'url(/assets/images/joshua-fuller.jpg)' }}></div>
                        <h3 className="h3-title">Blue Ghost</h3>
                        <h4 className="singer-name">
                          <span>joshua fuller</span>
                        </h4>
                      </Link>
                    </div>
                    <div className="col-lg-4">
                      <Link to="/albums/3" className="album-box wow fadeup-animation">
                        <div className="back-img" style={{ backgroundImage: 'url(/assets/images/slim-emcee.jpg)' }}></div>
                        <h3 className="h3-title">Altered Song</h3>
                        <h4 className="singer-name">
                          <span>slim emcee</span>
                        </h4>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="btn-part wow fadeup-animation">
                  <Link to="/albums" className="sec-btn" title="view more">view more</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Music Controls */}
      <div className="lyrics-box" id="songs">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="title">
                <h2 className="h2-title wow fadeup-animation">Songs</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4">
              <div className="music-card__wrapper wow left-animation">
                <div className="music-card">
                  <div className="music-card__content">
                    <img className="music-image" src="/assets/images/nick-karvounis.jpg" alt="" />
                    <div className="music-info">
                      <h2 className="music-name">Frau Power</h2>
                      <p className="music-artist">nick karvounis</p>
                    </div>
                    <audio id="audio1" src="/assets/songs/Frau-Power.mp3"></audio>
                    <div className="music-progress">
                      <div id="progress-bar" className="music-progress-bar"></div>
                      <div className="music-progress__time">
                        <span className="music-progress__time-item music-current-time">00:00</span>
                        <span className="music-progress__time-item music-duration-time">00:00</span>
                      </div>
                    </div>
                    <div className="music-controls">
                      <div id="prev" className="music-controls-item">
                        <i className="fas fa-backward music-controls-item--icon"></i>
                      </div>
                      <div id="play" className="music-controls-item play">
                        <i className="fas fa-play music-controls-item--icon play-icon"></i>
                        <div className="play-icon-background"></div>
                      </div>
                      <div id="next" className="music-controls-item">
                        <i className="fas fa-forward music-controls-item--icon"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-8">
              <div className="music-list-row">
                <div className="row">
                  <div className="col-lg-6 col-md-6">
                    <div className="music-list-box wow right-animation">
                      <div className="music-list-image">
                        <div className="back-img" style={{ backgroundImage: 'url(/assets/images/austin-neill.jpg)' }}></div>
                      </div>
                      <div className="music-list-info">
                        <div className="music-info">
                          <h2 className="music-name">Broken Song</h2>
                          <p className="music-artist">austin neill</p>
                        </div>
                      </div>
                      <div className="music_controls">
                        <div className="music-controls-item play play_btn">
                          <i className="fas fa-play music-controls-item--icon play-icon"></i>
                          <div className="play-icon-background"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-6">
                    <div className="music-list-box wow right-animation">
                      <div className="music-list-image">
                        <div className="back-img" style={{ backgroundImage: 'url(/assets/images/joshua-fuller.jpg)' }}></div>
                      </div>
                      <div className="music-list-info">
                        <div className="music-info">
                          <h2 className="music-name">Blue Ghost</h2>
                          <p className="music-artist">joshua fuller</p>
                        </div>
                      </div>
                      <div className="music_controls">
                        <div className="music-controls-item play play_btn">
                          <i className="fas fa-play music-controls-item--icon play-icon"></i>
                          <div className="play-icon-background"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-6">
                    <div className="music-list-box wow right-animation">
                      <div className="music-list-image">
                        <div className="back-img" style={{ backgroundImage: 'url(/assets/images/slim-emcee.jpg)' }}></div>
                      </div>
                      <div className="music-list-info">
                        <div className="music-info">
                          <h2 className="music-name">Altered Song</h2>
                          <p className="music-artist">slim emcee</p>
                        </div>
                      </div>
                      <div className="music_controls">
                        <div className="music-controls-item play_btn">
                          <i className="fas fa-play music-controls-item--icon play-icon"></i>
                          <div className="play-icon-background"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-6">
                    <div className="music-list-box wow right-animation">
                      <div className="music-list-image">
                        <div className="back-img" style={{ backgroundImage: 'url(/assets/images/nick-karvounis.jpg)' }}></div>
                      </div>
                      <div className="music-list-info">
                        <div className="music-info">
                          <h2 className="music-name">Frau Power</h2>
                          <p className="music-artist">nick karvounis</p>
                        </div>
                      </div>
                      <div className="music_controls">
                        <div className="music-controls-item play_btn">
                          <i className="fas fa-play music-controls-item--icon play-icon"></i>
                          <div className="play-icon-background"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-6">
                    <div className="music-list-box wow right-animation">
                      <div className="music-list-image">
                        <div className="back-img" style={{ backgroundImage: 'url(/assets/images/felipe-portella.jpg)' }}></div>
                      </div>
                      <div className="music-list-info">
                        <div className="music-info">
                          <h2 className="music-name">Paranoia Overflow</h2>
                          <p className="music-artist">felipe portella</p>
                        </div>
                      </div>
                      <div className="music_controls">
                        <div className="music-controls-item play play_btn">
                          <i className="fas fa-play music-controls-item--icon play-icon"></i>
                          <div className="play-icon-background"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-6">
                    <div className="music-list-box wow right-animation">
                      <div className="music-list-image">
                        <div className="back-img" style={{ backgroundImage: 'url(/assets/images/minh-pham.jpg)' }}></div>
                      </div>
                      <div className="music-list-info">
                        <div className="music-info">
                          <h2 className="music-name">Black Hole</h2>
                          <p className="music-artist">minh pham</p>
                        </div>
                      </div>
                      <div className="music_controls">
                        <div className="music-controls-item play play_btn">
                          <i className="fas fa-play music-controls-item--icon play-icon"></i>
                          <div className="play-icon-background"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Section */}
      <section className="upcoming-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="title">
                <h2 className="h2-title wow fadeup-animation">Upcoming</h2>
              </div>
              <div className="upcoming-box">
                <div className="row">
                  <div className="col-lg-3 col-6">
                    <div className="countdown-box wow fadeup-animation">
                      <p><span id="days"></span> Days</p>
                    </div>
                  </div>
                  <div className="col-lg-3 col-6">
                    <div className="countdown-box wow fadeup-animation">
                      <p><span id="hours"></span> Hours</p>
                    </div>
                  </div>
                  <div className="col-lg-3 col-6">
                    <div className="countdown-box wow fadeup-animation">
                      <p><span id="minutes"></span> Minutes</p>
                    </div>
                  </div>
                  <div className="col-lg-3 col-6">
                    <div className="countdown-box wow fadeup-animation">
                      <p><span id="seconds"></span> Seconds</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Section */}
      <section className="event-section" id="events">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="title">
                <h2 className="h2-title wow fadeup-animation">event</h2>
                <h4 className="h4-title wow fadeup-animation">Check out our Latest events</h4>
              </div>
            </div>
          </div>
          <div className="event-row">
            <div className="row g-4">
              <div className="col-lg-6 col-md-12">
                <div className="event-box wow fadeup-animation" data-wow-delay="0.2s">
                  <span className="date-tag">20 <span>nov</span></span>
                  <div className="back-img" style={{ backgroundImage: 'url(/assets/images/karsten-winegeart.jpg)' }}></div>
                  <div className="event-content">
                    <Link to="/events" title="karsten Winegeart">karsten-winegeart</Link>
                    <span>Wakestock Festival</span>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12">
                <div className="event-box wow fadeup-animation" data-wow-delay="0.4s">
                  <span className="date-tag">30 <span>jul</span></span>
                  <div className="back-img" style={{ backgroundImage: 'url(/assets/images/colin-lloyd.jpg)' }}></div>
                  <div className="event-content">
                    <Link to="/events" title="Colin Lloyd">colin-lloyd</Link>
                    <span>Wakestock Festival</span>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12">
                <div className="event-box wow fadeup-animation" data-wow-delay="0.6s">
                  <span className="date-tag">7 <span>feb</span></span>
                  <div className="back-img" style={{ backgroundImage: 'url(/assets/images/dimitri.jpg)' }}></div>
                  <div className="event-content">
                    <Link to="/events" title="AfterHills Festival">AfterHills Festival</Link>
                    <span>Wakestock Festival</span>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12">
                <div className="event-box wow fadeup-animation" data-wow-delay="0.8s">
                  <span className="date-tag">31 <span>dec</span></span>
                  <div className="back-img" style={{ backgroundImage: 'url(/assets/images/jesse-ramirez.jpg)' }}></div>
                  <div className="event-content">
                    <Link to="/events" title="AfterHills Festival">AfterHills Festival</Link>
                    <span>Wakestock Festival</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <div className="gallery-section" id="gallery">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="title">
                <h2 className="h2-title wow fadeup-animation">gallery</h2>
              </div>
            </div>
          </div>
        </div>
        <div className="flexbox">
          <div className="item">
            <a href="/assets/images/jesse-ramirez.jpg" title="jesse-ramirez" data-fancybox="gallery">
              <img src="/assets/images/jesse-ramirez.jpg" alt="jesse-ramirez" />
            </a>
          </div>
          <div className="item">
            <a href="/assets/images/karsten-winegeart.jpg" title="karsten-winegeart" data-fancybox="gallery">
              <img src="/assets/images/karsten-winegeart.jpg" alt="karsten-winegeart" />
            </a>
          </div>
          <div className="item">
            <a href="/assets/images/dimitri.jpg" title="dimitri" data-fancybox="gallery">
              <img src="/assets/images/dimitri.jpg" alt="dimitri" />
            </a>
          </div>
          <div className="item">
            <a href="/assets/images/sam-moqadam.jpg" title="sam-moqadam" data-fancybox="gallery">
              <img src="/assets/images/sam-moqadam.jpg" alt="sam-moqadam" />
            </a>
          </div>
          <div className="item">
            <a href="/assets/images/vidar-covre.jpg" title="vidar-covre" data-fancybox="gallery">
              <img src="/assets/images/vidar-covre.jpg" alt="vidar-covre" />
            </a>
          </div>
          <div className="item">
            <a href="/assets/images/colin-lloyd.jpg" title="colin-lloyd" data-fancybox="gallery">
              <img src="/assets/images/colin-lloyd.jpg" alt="colin-lloyd" />
            </a>
          </div>
          <div className="item">
            <a href="/assets/images/minh-pham.jpg" title="minh-pham" data-fancybox="gallery">
              <img src="/assets/images/minh-pham.jpg" alt="minh-pham" />
            </a>
          </div>
          <div className="item">
            <a href="/assets/images/vishnu-r-nair.jpg" title="vishnu-r-nair" data-fancybox="gallery">
              <img src="/assets/images/vishnu-r-nair.jpg" alt="vishnu-r-nair" />
            </a>
          </div>
          <div className="item">
            <a href="/assets/images/vidar-nordli-mathisen.jpg" title="vidar-nordli-mathisen" data-fancybox="gallery">
              <img src="/assets/images/vidar-nordli-mathisen.jpg" alt="vidar-nordli-mathisen" />
            </a>
          </div>
        </div>
      </div>

      {/* Sponsor Section */}
      <div className="sponsor-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-2 col-md-4 col-6">
              <div className="sponsor-boxs">
                <img src="/assets/images/latin-music.svg" alt="latin-music" />
              </div>
            </div>
            <div className="col-lg-2 col-md-4 col-6">
              <div className="sponsor-boxs">
                <img src="/assets/images/jazz-music.svg" alt="jazz-music" />
              </div>
            </div>
            <div className="col-lg-2 col-md-4 col-6">
              <div className="sponsor-boxs">
                <img src="/assets/images/relax-music.svg" alt="relax-music" />
              </div>
            </div>
            <div className="col-lg-2 col-md-4 col-6">
              <div className="sponsor-boxs">
                <img src="/assets/images/classical-music.svg" alt="classical-music" />
              </div>
            </div>
            <div className="col-lg-2 col-md-4 col-6">
              <div className="sponsor-boxs">
                <img src="/assets/images/electronic-music.svg" alt="electronic-music" />
              </div>
            </div>
            <div className="col-lg-2 col-md-4 col-6">
              <div className="sponsor-boxs">
                <img src="/assets/images/rock-roll.svg" alt="rock-roll" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Gallery */}
      <div className="video-gallery">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="title">
                <h2 className="h2-title wow fadeup-animation">Video Gallery</h2>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="video-box wow fadeup-animation" data-wow-delay="0.2s">
                <div className="back-img" style={{ backgroundImage: 'url(/assets/images/ricardo-nunes.jpg)' }}>
                  <a href="/assets/video/video-gallery.mp4" data-fancybox title="Play">
                    <i className="fas fa-play"></i>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="video-box wow fadeup-animation" data-wow-delay="0.3s">
                <div className="back-img" style={{ backgroundImage: 'url(/assets/images/abhimanyu-jhingan.jpg)' }}>
                  <a href="/assets/video/video-gallery.mp4" data-fancybox title="Play">
                    <i className="fas fa-play"></i>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="video-box wow fadeup-animation" data-wow-delay="0.4s">
                <div className="back-img" style={{ backgroundImage: 'url(/assets/images/aditya-chinchure.jpg)' }}>
                  <a href="/assets/video/video-gallery.mp4" data-fancybox title="Play">
                    <i className="fas fa-play"></i>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="video-box wow fadeup-animation" data-wow-delay="0.5s">
                <div className="back-img" style={{ backgroundImage: 'url(/assets/images/nainoa-shizuru.jpg)' }}>
                  <a href="/assets/video/video-gallery.mp4" data-fancybox title="Play">
                    <i className="fas fa-play"></i>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="video-box wow fadeup-animation" data-wow-delay="0.6s">
                <div className="back-img" style={{ backgroundImage: 'url(/assets/images/hanny-naibaho.jpg)' }}>
                  <a href="/assets/video/video-gallery.mp4" data-fancybox title="Play">
                    <i className="fas fa-play"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* Footer */}
      < footer className="site-footer" >
        <div className="follow-us">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="title">
                  <h2 className="h2-title wow fadeup-animation">follow us</h2>
                </div>
              </div>
            </div>
            <div className="follow-us-row">
              <ul>
                <li className="wow fadeup-animation">
                  <a href="#" title="Facebook">
                    <span className="big-text">Fb</span>
                    <span className="small-text">Facebook</span>
                  </a>
                </li>
                <li className="wow fadeup-animation">
                  <a href="#" title="Spotify">
                    <span className="big-text">Sp</span>
                    <span className="small-text">Spotify</span>
                  </a>
                </li>
                <li className="wow fadeup-animation">
                  <a href="#" title="Instagram">
                    <span className="big-text">In</span>
                    <span className="small-text">Instagram</span>
                  </a>
                </li>
                <li className="wow fadeup-animation">
                  <a href="#" title="Youtube">
                    <span className="big-text">Yt</span>
                    <span className="small-text">Youtube</span>
                  </a>
                </li>
                <li className="wow fadeup-animation">
                  <a href="#" title="Twitter">
                    <span className="big-text">Tw</span>
                    <span className="small-text">Twitter</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="copyright">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6 text-left">
                <div className="footer-logo">
                  <a href="#" title="SpiffyPlay">SpiffyPlay</a>
                </div>
              </div>
              <div className="col-lg-6 text-right">
                <span className="copyright-text">© 2024 All Rights Reserved By SpiffyPlay.</span>
              </div>
            </div>
          </div>
        </div>
      </footer >
    </div >
  );
};

export default Dashboard;