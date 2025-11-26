import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './InternalLayout.css';

const InternalLayout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="internal-layout">
      <div className="internal-topbar">
        <Link to="/"><div className="Internal_logo">techicom</div></Link>

        <div className="internal-right-controls">
          <Link to="/" className="back-home-btn">← Back to Home</Link>

          <div
            className={`internal-hamburger ${isMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="internal-mobile-drawer">
          <div className="nav-item-with-dropdown">
            <Link to="/industries">Industries</Link>
            <div className="industry-dropdown">
              <a href="/chemicals">Chemicals</a>
              <a href="/pharmaceutical">Pharmaceutical</a>
              <a href="/industrial-machinery">Industrial Machinery</a>
              <a href="/oil-and-gas">Oil & Gas</a>
              <a href="/manufacturing">Manufacturing</a>
              <a href="/fmcg">FMCG</a>
              <a href="/supply-chain">Supply Chain</a>
              <a href="/logistics">Logistics</a>
            </div>
          </div>
          <Link to="/Insights">Insights</Link>
          <Link to="/services">Services</Link>
          <Link to="/career/opening">Career</Link>
          {/* <div className="nav-item-with-dropdown">
            <span className="dropdown-toggle1">Career</span>
            <div className="career-dropdown">
              <a href="https://docs.google.com/forms/d/e/1FAIpQLScSEv_Q-JmfDif8GqEDwTccNPXGO0ubbc5qUkxAximpjS8SRg/viewform" target="_blank" rel="noopener noreferrer">Apply for Internship</a>
              <a href="https://docs.google.com/forms/d/e/1FAIpQLSco2rUBscyxwfoWDogB61SrGHLoHDtsAE39QuboIn2qtvovsQ/viewform" target="_blank" rel="noopener noreferrer">Apply for Job</a>
            </div>
          </div> */}
        </nav>
      )}

      <div className="internal-content">
        {children}
      </div>
    </div>
  );
};

export default InternalLayout;