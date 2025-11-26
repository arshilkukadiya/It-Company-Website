/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Header.css";
import image from "../assets/Hero_Main/IMG-20250618-WA0016.jpg";
import image1 from "../assets/Hero_Main/IMG-20250618-WA0018.jpg";
import image2 from "../assets/Hero_Main/IMG-20250618-WA0019.jpg";
import image3 from "../assets/Hero_Main/IMG-20250618-WA0017.jpg";
import logo from "../assets/logo/techicom logo new white.png"

const slides = [
  { title: "Zero Downtime ", background: image },
  { title: "Energy Intelligence ", background: image1 },
  { title: "Sustainable Operations", background: image2 },
  { title: "Predictive Maintenance", background: image3 },
];

const captions = [
  {
    title: "Zero Downtime",
    lines: [
      "We keep your machines running — always.",
      "We turn downtime into uptime.",
      "We make unplanned stops a thing of the past.",
    ],
  },
  {
    title: "Energy Intelligence",
    lines: [
      "We power decisions with energy insights.",
      "We help you save more by using less.",
      "We bring intelligence to every unit of energy.",
    ],
  },
  {
    title: "Sustainable Operations",
    lines: [
      "We build operations that scale sustainably.",
      "We align performance with the planet.",
      "We turn ESG goals into everyday action.",
    ],
  },
  {
    title: "Predictive Maintenance",
    lines: [
      "We fix problems before they break you.",
      "We predict failures — so you don’t face them.",
      "We keep your assets healthy and reliable.",
    ],
  },
];

function Header({ hideBar }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const [showSearch, setShowSearch] = useState(false);
  const [showCountries, setShowCountries] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollTop = window.scrollY;
      if (currentScrollTop < lastScrollTop || currentScrollTop === 0) {
        setShowHeader(true);
      } else {
        setShowHeader(false);
        setIsMobileMenuOpen(false);
      }
      setLastScrollTop(currentScrollTop);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollTop]);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  // const toggleTheme = () => {
  //   setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  // };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;

      // Clamp to 100% max
      const height = Math.min(scrollPercent, 100).toFixed(1);
      document.documentElement.style.setProperty(
        "--scroll-height",
        `${height}%`
      );
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial call

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      // Show/hide logic
      if (scrollY < lastScrollTop || scrollY === 0) {
        setShowHeader(true);
      } else {
        setShowHeader(false);
        setIsMobileMenuOpen(false);
      }

      // Toggle black background
      const headerEl = document.querySelector(".main-header");
      if (headerEl) {
        if (scrollY > 50) {
          headerEl.classList.add("scrolled");
        } else {
          headerEl.classList.remove("scrolled");
        }
      }

      setLastScrollTop(scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollTop]);


  return (
    <div>
      {<div className={`left-fixed-bar ${hideBar ? "hidden" : ""}`}></div>}
      <header className={`main-header ${showHeader ? "visible" : ""}`}>
        <div className="container-fluid px-4 py-2">
          <div className="d-flex justify-content-between align-items-center w-100">
            {/* <div className="logo">techicom</div> */}
            <img src={logo} className="logo" alt="Logistics Dashboard" />

            {/* Right Icons on Desktop */}
            <div className="d-none d-lg-flex align-items-center gap-3">
              {/* Search Toggle */}
              {/* <div className="search-toggle">
                <i
                  className="bi bi-search search-icon"
                  onClick={() => {
                    setShowSearch(!showSearch);
                    setShowCountries(false);
                  }}
                ></i>
                {showSearch && (
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Search..."
                    autoFocus
                  />
                )}
              </div> */}

              {/* Globe Dropdown */}
              <div className="globe-toggle position-relative">
                <i
                  className="bi bi-globe globe-icon"
                  onClick={() => {
                    setShowCountries(!showCountries);
                    setShowSearch(false);
                  }}
                ></i>
                {showCountries && (
                  <div className="globe-dropdown">
                    <div className="country-option">🇺🇸 US - United States</div>
                    <div className="country-option">🇮🇳 IN - India</div>
                    <div className="country-option">🇬🇧 GB - United Kingdom</div>
                    <div className="country-option">🇩🇪 DE - Germany</div>
                    <div className="country-option">🇦🇺 AU - Australia</div>
                  </div>
                )}
              </div>
            </div>

            {/* <div className="logo">techicom</div> */}

            {/* Desktop Theme Toggle */}
            {/* <button
              onClick={toggleTheme}
              className="theme-toggle d-none d-lg-block btn btn-outline-light"
            >
              {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
            </button> */}

            {/* Hamburger */}
            <div
              className="hamburger d-lg-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <div className={`bar ${isMobileMenuOpen ? "open" : ""}`}></div>
              <div className={`bar ${isMobileMenuOpen ? "open" : ""}`}></div>
              <div className={`bar ${isMobileMenuOpen ? "open" : ""}`}></div>
            </div>
          </div>

          {/* Mobile Drawer */}
          <nav className={` mobile-drawer ${isMobileMenuOpen ? "open" : ""}`}>
            <div className="nav-item-with-dropdown ">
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
            {/* <Link to="/Insights">Insights</Link> */}
            {/* <a href="#">Innovations</a> */}
            <Link to="/services">Services</Link>
            <Link to="/career/opening">Career</Link>
            {/* <div className="nav-item-with-dropdown">
              <span className="dropdown-toggle1">Career</span>
              <div className="career-dropdown">
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLScSEv_Q-JmfDif8GqEDwTccNPXGO0ubbc5qUkxAximpjS8SRg/viewform?usp=sf_link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply for Internship
                </a>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSco2rUBscyxwfoWDogB61SrGHLoHDtsAE39QuboIn2qtvovsQ/viewform?usp=sf_link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply for Job
                </a>
              </div>
            </div> */}

            {/* <button onClick={toggleTheme} className="theme-toggle mobile-toggle btn btn-outline-light mt-2">
              {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
            </button> */}
          </nav>

          {/* Desktop Nav */}
          <nav className="desktop-nav d-none d-lg-flex gap-4">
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
            {/* <Link to="/Insights">Insights</Link> */}
            {/* <a href="#">Innovations</a> */}
            <Link to="/services">Services</Link>

            {/* <a href="#">Careers</a> */}
            {/* <div className="nav-item-with-dropdown">
              <span className="dropdown">Career</span>
              <div className="career-dropdown">
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLScSEv_Q-JmfDif8GqEDwTccNPXGO0ubbc5qUkxAximpjS8SRg/viewform?usp=sf_link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply for Internship
                </a>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSco2rUBscyxwfoWDogB61SrGHLoHDtsAE39QuboIn2qtvovsQ/viewform?usp=sf_link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply for Job
                </a>
              </div>
            </div> */}
             <Link to="/career/opening">Career</Link>
          </nav>
        </div>
      </header>

      {/* ✅ Mobile-Only AI Section */}

      {/* ✅ Mobile-Only AI Section for Techicom (Styled to Match Theme) */}
      <section
        className="text-dark py-5 d-block d-md-none"
        style={{ backgroundColor: "black" }}
      >
        <div className="container py-4">
          <div className="text-center mb-4">
            <h2 className="fw-bold fs-4 text-white">
              Have questions? <br />
              <span
                style={{
                  background: "linear-gradient(to right, #016fcf, #fb7527)",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                Techicom’s AI Assistant
              </span>{" "}
              can guide you.
            </h2>
          </div>

          <div className="mx-auto mb-4" style={{ maxWidth: "600px" }}>
            <div className="input-group shadow-sm rounded overflow-hidden">
              <span className="input-group-text bg-white border-end-0">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1177/1177568.png"
                  alt="AI"
                  style={{ width: "20px" }}
                />
              </span>
              <input
                type="text"
                className="form-control border-start-0 bg-white text-dark"
                placeholder="Ask Techicom anything..."
              />
              <button
                className="btn text-white"
                style={{
                  background: "linear-gradient(to right, #016fcf, #fb7527)",
                }}
              >
                <i className="bi bi-search"></i>
              </button>
            </div>
          </div>

          <div className="mb-3 text-primary fw-semibold">Try asking</div>
          <div className="row g-4">
            <div className="col-12">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h6 className="text-primary mb-2 d-flex align-items-center">
                    <i className="bi bi-cloud-arrow-up me-2"></i> IoT & Cloud
                    Integration
                  </h6>
                  <p className="text-dark">
                    How does Techicom enable intelligent IoT + Cloud solutions?
                  </p>
                  <a
                    href="/iot-cloud"
                    className="fw-medium"
                    style={{ color: "#fb7527" }}
                  >
                    → Learn More
                  </a>
                </div>
              </div>
            </div>

            <div className="col-12">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h6 className="text-primary mb-2 d-flex align-items-center">
                    <i className="bi bi-robot me-2"></i> Chatbot Automation
                  </h6>
                  <p className="text-dark">
                    Can your bots integrate with CRM and customer support tools?
                  </p>
                  <a
                    href="/chatbot-automation"
                    className="fw-medium"
                    style={{ color: "#fb7527" }}
                  >
                    → Explore
                  </a>
                </div>
              </div>
            </div>

            <div className="col-12">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h6 className="text-primary mb-2 d-flex align-items-center">
                    <i className="bi bi-bar-chart-line me-2"></i> Enterprise
                    Solutions
                  </h6>
                  <p className="text-dark">
                    What types of enterprise platforms does Techicom build?
                  </p>
                  <a
                    href="/enterprise-solutions"
                    className="fw-medium"
                    style={{ color: "#fb7527" }}
                  >
                    → View Solutions
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section
        className="text-white py-5 d-block d-md-none"
        style={{ backgroundColor: "black" }}
      >
        <div className="container py-5">
          <div className="text-center mb-4">
            <h2 className="fw-bold fs-4">
              Have tech questions? <br />
              <span
                style={{
                  background: "linear-gradient(to right, #6b46c1, #3182ce)",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                Our AI answer engine
              </span>{" "}
              can help.
            </h2>
          </div>

          <div className="mx-auto mb-4" style={{ maxWidth: "600px" }}>
            <div className="input-group shadow-sm rounded">
              <span className="input-group-text bg-secondary border-end-0">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1177/1177568.png"
                  alt="AI"
                  style={{ width: "20px" }}
                />
              </span>
              <input
                type="text"
                className="form-control border-start-0 bg-dark text-white"
                placeholder="Please ask a question or initiate a search."
              />
              <button className="btn btn-primary">
                <i className="bi bi-search"></i>
              </button>
            </div>
          </div>

          <div className="mb-3 text-primary fw-semibold">Suggestions</div>
          <div className="row g-4">
            <div className="col-12">
              <div className="card bg-secondary text-white shadow-sm">
                <div className="card-body">
                  <h6 className="text-info d-flex align-items-center mb-2">
                    <i className="bi bi-cloud-arrow-up me-2"></i> Cloud
                    Migration
                  </h6>
                  <p className="card-text">
                    What services does HCLTech offer in Cloud Migration?
                  </p>
                  <a href="#" className="text-info fw-medium">
                    →
                  </a>
                </div>
              </div>
            </div>

            <div className="col-12">
              <div className="card bg-secondary text-white shadow-sm">
                <div className="card-body">
                  <h6 className="text-danger d-flex align-items-center mb-2">
                    <i className="bi bi-shield-lock me-2"></i> Cybersecurity
                  </h6>
                  <p className="card-text">
                    What services does HCLTech offer in Cybersecurity?
                  </p>
                  <a href="#" className="text-danger fw-medium">
                    →
                  </a>
                </div>
              </div>
            </div>

            <div className="col-12">
              <div className="card bg-secondary text-white shadow-sm">
                <div className="card-body">
                  <h6 className="text-warning d-flex align-items-center mb-2">
                    <i className="bi bi-stars me-2"></i> Generative AI
                  </h6>
                  <p className="card-text">Generative AI trends for 2025</p>
                  <a href="#" className="text-warning fw-medium">
                    →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Hero Section */}
      <section
        className="Main_hero-section"
        style={{ backgroundImage: `url(${slides[currentIndex].background})` }}
      >
        <div className="hero-overlay">
          <div className="hero-text container">
            <h2>{captions[currentIndex].title}</h2>
            {/* <p>{captions[currentIndex].lines[0]}</p> */}
            {/* <p>{captions[currentIndex].lines[1]}</p> */}
            {/* <p>{captions[currentIndex].lines[2]}</p> */}
          </div>

          <div className="categories container">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`category ${index === currentIndex ? "active" : ""}`}
                onClick={() => setCurrentIndex(index)}
              >
                <h3>{slide.title}</h3>
                <div className="animated-underline"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Header;
