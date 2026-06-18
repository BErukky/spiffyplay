import React from 'react';

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="musical-loader">
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>
      <p>Loading...</p>
    </div>
  );
};

export default Loader;
