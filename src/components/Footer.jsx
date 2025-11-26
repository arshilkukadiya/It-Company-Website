import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import React, { useEffect, useRef } from 'react';
import { Link } from "react-router-dom";
import Logo from '../assets/logo/techicom logo new white.png'

import './Footer.css'

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
    function validateCheckbox() {
        const checkbox = document.getElementById('privacyCheck');
        const warning = document.getElementById('warning');

        if (!checkbox.checked) {
            warning.style.display = 'block';
        } else {
            warning.style.display = 'none';
        }
    }

    const sectionRef = useRef(null);

    useEffect(() => {
        const buttons = sectionRef.current.querySelectorAll('.subcribe');

        buttons.forEach((cta) => {
            gsap.fromTo(
                cta,
                { opacity: 0, scale: 0.95 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.8,
                    delay: 0.3,
                    ease: 'back.out(1.7)',
                    scrollTrigger: {
                        trigger: cta,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );
        });

        return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    }, []);


    return (
        <footer className='bg-black' ref={sectionRef} id="site-footer">
            <div className="container text-start ">
                <div className="row mb-4 pt-4">
                    {/* Left Column */}
                    <div className="col-md-7  description">
                        <p >
                            Stay ahead in a rapidly changing world. Subscribe to Techicom Insights,
                            our monthly look at the critical issues facing global businesses.
                        </p>

                    </div>
                    <div className="col-md-5">
                        <div className="d-flex flex-row  gap-2 mb-2 subcribe-form">
                            <input
                                type="email"
                                className="form-control  border-0 "
                                placeholder="Your email address"
                            />
                            <div>
                                <button className="btn d-none d-md-block subcribe px-3 py-2 ">SUBSCRIBE</button>
                            </div>

                        </div>
                        <div className="form-check d-flex flex-row mt-3">
                            <input type="checkbox" className="form-check-input" id="privacyCheck" onChange={() => validateCheckbox()} />
                            <label className="form-check-label" htmlFor="privacyCheck">
                                *I have read the <a href="/privacy-policy" id='privacy'>Privacy Policy</a> and agree to its terms.
                            </label>
                        </div>
                        <p id='warning' style={{ display: 'none' }} className=' text-secondary'>Please read and agree to the Privacy Policy.</p>
                        <button className="btn subcribe d-md-none d-block px-3 py-2">SUBSCRIBE</button>
                    </div>
                </div>
                <div className="row mt-5 name">
                    <div className="col-md-6 col-12"> <img src={Logo} className='img-fluid' /></div>
                    <div className="col-md-6 col-12 text-md-end mb-3 ">
                        <a href="https://www.linkedin.com/company/techicom/" className="me-4"><i className="fab fa-linkedin-in" /></a>
                        {/* <a href="#" className="me-4"><i className="fas fa-x" /></a> */}
                        <a href="https://www.facebook.com/techicom" className="me-4"><i className="fab fa-facebook-f" /></a >
                        <a href="https://www.youtube.com/@techicom" className="me-4"><i className="fab fa-youtube" /></a>
                        <a href="https://www.instagram.com/techicomcom/#" ><i className="fab fa-instagram" /></a>
                    </div>
                </div>
                {/* Bottom Row */}
                <div className="row  pt-3">
                    <div className="mb-3 d-flex flex-wrap flex-md-row flex-column  gap-3 ">
                        <Link to="/disclaimer" className="">Website Disclaimer</Link>
                       <Link to="/accessibility">Accessibility</Link>
                       <Link to="/terms-of-service">Term of Service</Link>
                        <Link to="/privacy-policy" className="">Privacy Policy</Link>
                        {/* <a href="#" className='me-4'>
                            Modern Slavery Act Statement
                        </a> */}
                        <Link to="/cancellation-policy">Cancellation & Refund</Link>

                       <Link to="cookie-policy">Cookie Policy</Link>
                        <a href="#" >
                            Sitemap
                        </a>


                    </div>

                </div>
                <div className="text-start text-secondary mt-3 pt-2 mb-4 align-center">
                    © 2025 Techicom, Inc.
                </div>
                &nbsp;
            </div>
        </footer>
    );
};

export default Footer;