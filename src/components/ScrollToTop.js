/* eslint-disable react/style-prop-object */
import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRocket } from '@fortawesome/free-solid-svg-icons'; // ✅ import the actual icon
import { faAnglesUp } from '@fortawesome/free-solid-svg-icons'; // ✅ import the actual icon
import './ScrollToTop.css';

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);
  const [launch, setLaunch] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 200);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    setLaunch(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setLaunch(false), 1200);
  };

  return (
    <div
      className={`rocket-button ${visible ? 'visible' : ''} ${launch ? 'launch' : ''}`}
      onClick={handleClick}
      title="Back to Top"
    >
      {/* <FontAwesomeIcon className='rocket-icon'
        icon={faRocket}
        style={{ color: '#016FCF', fontSize: '2.2rem', }}
      /> */}
      

      <FontAwesomeIcon icon={faAnglesUp}  style={{ color: '#016FCF', fontSize: '2.2rem', }}/>
    </div>
  );
};

export default ScrollToTop;
