import React, { useEffect, useRef } from "react";
import "./BlueSection.css";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const BlueSection = () => {
  const contentRefs = useRef([]);
  const sectionRef = useRef(null);

  const splitTextToChars = (element) => {
    if (!element) return;
    const text = element.innerText;
    element.innerHTML = "";

    text.split("").forEach((char) => {
      const span = document.createElement("span");
      span.className = "char";
      span.textContent = char === " " ? "\u00A0" : char;
      element.appendChild(span);
    });
  };

  useEffect(() => {
    if (window.innerWidth <= 768) return;

    contentRefs.current.forEach((el) => {
      splitTextToChars(el);
      const chars = el.querySelectorAll(".char");

      gsap.fromTo(
        chars,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.03,
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    const buttons =
      sectionRef.current?.querySelectorAll(".responsive-button") || [];
    buttons.forEach((cta) => {
      gsap.fromTo(
        cta,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          delay: 0.3,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: cta,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    const updateProgressBar = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      const bar = document.getElementById("scroll-progress-bar");
      if (bar) bar.style.width = `${progress}%`;
    };

    window.addEventListener("scroll", updateProgressBar);

    return () => {
      window.removeEventListener("scroll", updateProgressBar);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      style={{ backgroundColor: "rgb(1, 111, 207)" }}
      className="text-white py-5"
      ref={sectionRef}
    >
      <div className="container-fluid">
        <div className="row text-center flex-nowrap overflow-auto">
          {/* Left */}
          <div className="col-6 d-flex flex-column align-items-center justify-content-center border-end border-dark py-4 min-vw-50">
            <h2
              className="responsive-heading mb-3"
              ref={(el) => (contentRefs.current[0] = el)}
            >
              What can we help you achieve?
            </h2>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=sales@techicom.com&su=Business Inquiry from Techicom Website&body=Hello Team,%0D%0AI'm interested in your services. Please contact me back."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4"
            >
              <button type="button" className="btn px-4 py-2 responsive-button">
                LET'S GET TO WORK
              </button>
            </a>
          </div>

          {/* Right */}
          <div className="col-6 d-flex flex-column align-items-center justify-content-center py-4 min-vw-50">
            <h2
              className="responsive-heading mb-3"
              ref={(el) => (contentRefs.current[1] = el)}
            >
              Where will your career take you?
            </h2>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSco2rUBscyxwfoWDogB61SrGHLoHDtsAE39QuboIn2qtvovsQ/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4"
            >
              <button className="btn px-4 py-2 responsive-button">
                COME FIND OUT
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlueSection;
