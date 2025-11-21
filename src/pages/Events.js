import React, { useEffect } from 'react';
import Header from '../components/Header';
import { initVantaBackground } from '../utils/vanta';

const Events = () => {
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
      
      <section className="events-inner-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="title">
                <h1 className="h1-title">Upcoming Events</h1>
              </div>
            </div>
          </div>
          
          <div className="row">
            <div className="col-lg-8">
              <div className="event-banner">
                <div className="back-img" style={{backgroundImage: 'url(/assets/images/karsten-winegeart.jpg)'}}></div>
              </div>
              <div className="about-tour">
                <h3 className="h3-title">Summer Music Festival 2024</h3>
                <p>Join us for an unforgettable night of music featuring top artists from around the world. Experience live performances, amazing sound quality, and an electric atmosphere that will keep you dancing all night long.</p>
                <p>This year's festival promises to be bigger and better than ever, with multiple stages, food vendors, and interactive experiences for music lovers of all ages.</p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="details-box">
                <h3 className="h3-title">Event Details</h3>
                <ul>
                  <li><strong>Date:</strong> July 15, 2024</li>
                  <li><strong>Time:</strong> 6:00 PM - 2:00 AM</li>
                  <li><strong>Venue:</strong> Central Park Arena</li>
                  <li><strong>Address:</strong> 123 Music Street, City</li>
                  <li><strong>Tickets:</strong> $75 - $150</li>
                  <li><strong>Age Limit:</strong> 18+</li>
                </ul>
              </div>
              
              <div className="details-box">
                <h3 className="h3-title">Featured Artists</h3>
                <ul>
                  <li>Jewel Lee</li>
                  <li>Frankie Stein</li>
                  <li>Vishnu R Nair</li>
                  <li>Vidar Nordli</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;