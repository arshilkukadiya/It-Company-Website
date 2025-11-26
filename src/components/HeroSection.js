// /* eslint-disable jsx-a11y/anchor-is-valid */

// HeroSection.jsx
import React, { useEffect, useRef } from "react";
import "./HeroSection.css";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const contentRef = useRef(null);

  useEffect(() => {
    const isMobile = window.innerWidth <= 768;
    const chars = contentRef.current.querySelectorAll(".char");

    if (!isMobile) {
      gsap.fromTo(
        chars,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.04,
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    } else {
      chars.forEach((char) => {
        char.style.opacity = "1";
        char.style.transform = "translateY(0)";
      });
    }

    // Second layer scroll animation
    gsap.fromTo(
      "#second-layer",
      { opacity: 0, y: 100, visibility: "hidden" },
      {
        opacity: 1,
        y: 0,
        visibility: "visible",
        duration: 1,
        scrollTrigger: {
          trigger: "#second-layer",
          start: "top 95%",
          toggleActions: "play none none reverse",
        },
      }
    );
    gsap.fromTo(
      "#second-text",
      { opacity: 0, x: -50, visibility: "hidden" },
      {
        opacity: 1,
        x: 0,
        visibility: "visible",
        duration: 1,
        scrollTrigger: {
          trigger: "#second-text",
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      "#second-image",
      { opacity: 0, y: 50, visibility: "hidden" },
      {
        opacity: 1,
        y: 0,
        visibility: "visible",
        duration: 1.2,
        delay: 0.3,
        scrollTrigger: {
          trigger: "#second-image",
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      }
    );
    if (
      !document.querySelector("#second-text") ||
      !document.querySelector("#second-image")
    ) {
      return;
    }

    // Scroll progress bar
    const updateProgressBar = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      const bar = document.getElementById("scroll-progress-bar");
      if (bar) bar.style.width = `${progress}%`;
    };

    window.addEventListener("scroll", updateProgressBar);
    updateProgressBar();

    return () => window.removeEventListener("scroll", updateProgressBar);
  }, []);

  return (
    <>
      <div className="hero-section">
        <div className="scroll-progress">
          <div className="scroll-progress-bar" id="scroll-progress-bar"></div>
        </div>

        {/* <div className="hero-text-wrapper" ref={contentRef}>
          <p className="overlay-heading ">
            {"AI, resource pressure and rising downtime are redefining industrial performance"
              .split("")
              .map((char, i) => (
                <span key={i} className="char">
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
          </p>
        </div> */}
        <div className="hero-text-wrapper" ref={contentRef}>
          <p className="overlay-heading">
            <span>AI, resource pressure</span><br />
            <span>and rising downtime</span><br />
            <span>are redefining industrial</span><br />
            <span>performance</span>
          </p>
        </div>
      </div>

      {/* ✅ Hero second layer */}
      {/* <div className="second-hero-layer" id="second-layer">
        <div className="second-layer-content">
          <h2>Industrial Transformation Starts Here</h2>
          <p>
            Discover how AI, automation, and energy insights are reshaping the
            future of industrial performance.
          </p>
        </div>
      </div> */}

      <div className="second-hero-layer" id="second-layer">
        <div className="second-layer-content">
          <div className="text-block" id="second-text">
            <p>
              Techicom brings precision to industrial tech.
              <br />
              Deep domain expertise, grounded in execution.
              <br />
              Focused on what moves the needle — uptime, insight, efficiency.
              <br />
              With you. On site. In sync. End to end.
            </p>
          </div>

          {/* <div className="image-block" id="second-image">
            <div className="icon-arrow-wrapper" id="double-arrow-icon">
              <FontAwesomeIcon icon={faChevronRight} className="arrow-icon" />
              <FontAwesomeIcon
                icon={faChevronRight}
                className="arrow-icon second"
              />
            </div>

            <img
              src={require("../assets/robotwomen/syc-hero-woman-and-robot.png")}
              alt="Techicom Human + AI"
              className="main-img"
            />
          </div> */}
        </div>
      </div>
    </>
  );
};

export default HeroSection;

// // HeroSection.jsx
// import React, { useEffect, useRef } from 'react';
// import './HeroSection.css';
// import gsap from 'gsap';
// import ScrollTrigger from 'gsap/ScrollTrigger';
// import image1 from '../assets/automotive/damil-gettyimages-672149941-670.jpg';

// gsap.registerPlugin(ScrollTrigger);

// const layers = [
//   {
//     title: 'Turn vision into value',
//     subtitle: 'Create value today by anticipating tomorrow.',
//     cta: 'Learn More',
//   },
//   {
//     title: 'Build trust in transformation',
//     subtitle: 'Drive resilience and transparency in change.',
//     cta: 'Explore Solutions',
//   },
//   {
//     title: 'Deliver sustainable outcomes',
//     subtitle: 'Shape a responsible future for your business.',
//     cta: 'Sustainability Insights',
//   },
//   {
//     title: 'Empower your workforce',
//     subtitle: 'Unlock full potential with smart talent strategies.',
//     cta: 'Talent Development',
//   },
// ];

// const HeroSection = () => {
//   const imageRef = useRef(null);
//   const contentRefs = useRef([]);

//   useEffect(() => {
//   const isMobile = window.innerWidth <= 768;
//   if (isMobile) {
//     // Instantly show content without animation
//     contentRefs.current.forEach((el) => {
//       const chars = el.querySelectorAll('.char');
//       chars.forEach((char) => {
//         char.style.opacity = '1';
//         char.style.transform = 'translateY(0)';
//       });
//     });
//   }

//   // Desktop scroll-triggered animation
//   gsap.to(imageRef.current, {
//     scrollTrigger: {
//       trigger: '.hero-smooth-scroll',
//       start: 'top top',
//       end: '+=120%',
//       scrub: true,
//     },
//     opacity: 0,
//     scale: 1.1,
//     ease: 'power2.out',
//   });

//   contentRefs.current.forEach((el) => {
//     const chars = el.querySelectorAll('.char');
//     gsap.fromTo(
//       chars,
//       { opacity: 0, y: 30 },
//       {
//         opacity: 1,
//         y: 0,
//         duration: 0.6,
//         stagger: 0.03,
//         scrollTrigger: {
//           trigger: el,
//           start: 'top 80%',
//           toggleActions: 'play none none reverse',
//         },
//       }
//     );
//   });

// //   const updateProgressBar = () => {
// //     const scrollTop = window.scrollY;
// //     const docHeight = document.body.scrollHeight - window.innerHeight;
// //     const progress = (scrollTop / docHeight) * 100;
// //     const bar = document.getElementById('scroll-progress-bar');
// //     if (bar) bar.style.width = `${progress}%`;
// //   };

// //   window.addEventListener('scroll', updateProgressBar);
// //   return () => window.removeEventListener('scroll', updateProgressBar);
// // }, []);

// const updateProgressBar = () => {
//     const scrollTop = window.scrollY;
//     const docHeight = document.body.scrollHeight - window.innerHeight;
//     const progress = (scrollTop / docHeight) * 100;
//     const bar = document.getElementById('scroll-progress-bar');
//     if (bar) bar.style.width = `${progress}%`;
//   };

//   window.addEventListener('scroll', updateProgressBar);
//   updateProgressBar(); // trigger once on load

//   return () => window.removeEventListener('scroll', updateProgressBar);
// }, []);

//   return (
//     <div className="hero-smooth-scroll">
//       <div className="scroll-progress">
//         <div className="scroll-progress-bar" id="scroll-progress-bar"></div>
//       </div>

//       <div className="hero-image-container">
//         <img src={image1} alt="Hero" className="hero-background" ref={imageRef} />
//       </div>

//       {/* <div className="hero-content-layers">
//         {layers.map((layer, index) => (
//           <section
//             key={index}
//             className="hero-content-section"
//             ref={(el) => (contentRefs.current[index] = el)}
//           >
//             <h1 className="text-h1">
//               {layer.title.split('').map((char, i) => (
//                 <span key={i} className="char">{char === ' ' ? '\u00A0' : char}</span>
//               ))}
//             </h1>
//             <h2 className="text-h2">
//               {layer.subtitle.split('').map((char, i) => (
//                 <span key={i} className="char">{char === ' ' ? '\u00A0' : char}</span>
//               ))}
//             </h2>
//             <a href="#" className="hero-cta">{layer.cta}</a>
//           </section>
//         ))}
//       </div> */}

//       <div className="hero-content-layers">
//   <section className="hero-content-section overlay-text">
//     <h1 className="overlay-heading">
//       AI, resource pressure and rising downtime are redefining industrial performance
//     </h1>
//   </section>
// </div>

//     </div>
//   );
// };

// export default HeroSection;

// // import React, { useEffect, useRef } from 'react';
// // import './HeroSection.css';
// // import gsap from 'gsap';
// // import ScrollTrigger from 'gsap/ScrollTrigger';

// // import image1 from '../assets/automotive/damil-gettyimages-672149941-670.jpg';
// // import image2 from '../assets/chemicals/damil-gettyimages-485206425-670.jpg';
// // import image3 from '../assets/communications/damil-gettyimages-530019067-670.jpg';
// // import image4 from '../assets/energy-utilities/damil-gettyimages-869503738-670.jpg';

// // gsap.registerPlugin(ScrollTrigger);

// // const layers = [
// //   {
// //     title: 'Turn vision into value',
// //     subtitle: 'Create value today by anticipating tomorrow.',
// //     cta: 'Learn More',
// //     image: image1,
// //   },
// //   {
// //     title: 'Build trust in transformation',
// //     subtitle: 'Drive resilience and transparency in change.',
// //     cta: 'Explore Solutions',
// //     image: image2,
// //   },
// //   {
// //     title: 'Deliver sustainable outcomes',
// //     subtitle: 'Shape a responsible future for your business.',
// //     cta: 'Sustainability Insights',
// //     image: image3,
// //   },
// //   {
// //     title: 'Empower your workforce',
// //     subtitle: 'Unlock full potential with smart talent strategies.',
// //     cta: 'Talent Development',
// //     image: image4,
// //   },
// // ];

// // const HeroSection = () => {
// //   const sectionRefs = useRef([]);

// //   useEffect(() => {
// //   const isDesktop = window.innerWidth > 768;

// //   sectionRefs.current.forEach((section) => {
// //     const img = section.querySelector('.hero-img');
// //     const text = section.querySelector('.text-content');

// //     if (isDesktop) {
// //       gsap.timeline({
// //         scrollTrigger: {
// //           trigger: section,
// //           start: 'top center',
// //           end: 'bottom center',
// //           scrub: true,
// //         },
// //       })
// //         .fromTo(
// //           img,
// //           { width: '100%', x: 0 },
// //           { width: '50%', x: '-25%', ease: 'power2.out' },
// //           0
// //         )
// //         .fromTo(
// //           text,
// //           { opacity: 0, x: 100 },
// //           { opacity: 1, x: 0, ease: 'power2.out' },
// //           0.2
// //         );
// //     } else {
// //       // On mobile, just show everything immediately
// //       text.style.opacity = '1';
// //       text.style.transform = 'none';
// //     }
// //   });

// //   // Progress bar still works for all devices
// //   const updateProgressBar = () => {
// //     const scrollTop = window.scrollY;
// //     const docHeight = document.body.scrollHeight - window.innerHeight;
// //     const progress = (scrollTop / docHeight) * 100;
// //     const bar = document.getElementById('scroll-progress-bar');
// //     if (bar) bar.style.width = `${progress}%`;
// //   };

// //   window.addEventListener('scroll', updateProgressBar);
// //   return () => window.removeEventListener('scroll', updateProgressBar);
// // }, []);

// //   return (
// //     <div className="hero-smooth-scroll">
// //       {/* ✅ Progress bar */}
// //       <div className="scroll-progress">
// //         <div className="scroll-progress-bar" id="scroll-progress-bar"></div>
// //       </div>

// //       {layers.map((layer, index) => (
// //         <section
// //           key={index}
// //           className="hero-section_main"
// //           ref={(el) => (sectionRefs.current[index] = el)}
// //         >
// //           <div className="hero-inner">
// //             <img src={layer.image} alt="" className="hero-img" />
// //             <div className="text-content">
// //               <h1 className="text-h1">{layer.title}</h1>
// //               <h2 className="text-h2">{layer.subtitle}</h2>
// //               <a href="#" className="hero-cta">{layer.cta}</a>
// //             </div>
// //           </div>
// //         </section>
// //       ))}
// //     </div>
// //   );
// // };

// // export default HeroSection;

// // import React, { useEffect, useRef } from 'react';
// // import './HeroSection.css';
// // import gsap from 'gsap';
// // import ScrollTrigger from 'gsap/ScrollTrigger';
// // import image1 from '../assets/automotive/damil-gettyimages-672149941-670.jpg'
// // import image2 from '../assets/chemicals/damil-gettyimages-485206425-670.jpg'
// // import image3 from '../assets/communications/damil-gettyimages-530019067-670.jpg'
// // import image4 from '../assets/energy-utilities/damil-gettyimages-869503738-670.jpg'

// // gsap.registerPlugin(ScrollTrigger);

// // const layers = [
// //   {
// //     title: 'Turn vision into value',
// //     subtitle: 'Create value today by anticipating tomorrow.',
// //     cta: 'Learn More',
// //     backgroundColor: '#FB7527',
// //     image: image1,
// //   },
// //   {
// //     title: 'Build trust in transformation',
// //     subtitle: 'Drive resilience and transparency in change.',
// //     cta: 'Explore Solutions',
// //     backgroundColor: '#FB7527',
// //      image: image2,
// //   },
// //   {
// //     title: 'Deliver sustainable outcomes',
// //     subtitle: 'Shape a responsible future for your business.',
// //     cta: 'Sustainability Insights',
// //     backgroundColor: '#FB7527',
// //      image: image3,
// //   },
// //   {
// //     title: 'Empower your workforce',
// //     subtitle: 'Unlock full potential with smart talent strategies.',
// //     cta: 'Talent Development',
// //     backgroundColor: '#FB7527',
// //      image: image4,
// //   },
// // ];

// // const HeroSection = () => {
// //   const sectionRefs = useRef([]);

// //   useEffect(() => {
// //     sectionRefs.current.forEach((section) => {
// //       const chars = section.querySelectorAll('.char');
// //       const cta = section.querySelector('.hero-cta');

// //       gsap.fromTo(chars,
// //         { opacity: 0, y: 30 },
// //         {
// //           opacity: 1,
// //           y: 0,
// //           duration: 0.6,
// //           stagger: 0.03,
// //           scrollTrigger: {
// //             trigger: section,
// //             start: 'top center',
// //             toggleActions: 'play none none reverse',
// //           },
// //         }
// //       );

// //       gsap.fromTo(cta,
// //         { opacity: 0, scale: 0.95 },
// //         {
// //           opacity: 1,
// //           scale: 1,
// //           duration: 0.8,
// //           delay: 0.3,
// //           ease: 'back.out(1.7)',
// //           scrollTrigger: {
// //             trigger: section,
// //             start: 'top center',
// //             toggleActions: 'play none none reverse',
// //           },
// //         }
// //       );

// //       ScrollTrigger.create({
// //         trigger: section,
// //         start: 'top top',
// //         end: '+=100%',
// //         pin: true,
// //         pinSpacing: false,
// //         scrub: true,
// //         onUpdate: self => {
// //           const progress = self.progress;
// //           gsap.to(section, {
// //             opacity: 1 - Math.abs(progress - 0.5) * 2,
// //             ease: 'power1.out',
// //             overwrite: true
// //           });
// //         }
// //       });
// //     });

// //     return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill());
// //   }, []);

// //   return (
// //     <div className="hero-wrapper">
// //       <div className="hero-scroll-wrapper">
// //         {layers.map((layer, index) => (
// //           <section
// //             key={index}
// //             className="layer"
// //             style={{ backgroundColor: layer.backgroundColor }}
// //             ref={(el) => (sectionRefs.current[index] = el)}
// //           >
// //             <div className="hero-content">
// //               <img src={layer.image} alt="" className="hero-image" />
// //               <h1 className="text-h1">
// //                 {layer.title.split('').map((char, i) => (
// //                   <span key={i} className="char">
// //                     {char === ' ' ? '\u00A0' : char}
// //                   </span>
// //                 ))}
// //               </h1>
// //               <h2 className="text-h2">
// //                 {layer.subtitle.split('').map((char, i) => (
// //                   <span key={i} className="char">
// //                     {char === ' ' ? '\u00A0' : char}
// //                   </span>
// //                 ))}
// //               </h2>
// //               <a href="#" className="hero-cta">{layer.cta}</a>
// //             </div>
// //           </section>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default HeroSection;

// // /* eslint-disable jsx-a11y/anchor-is-valid */
// // import React, { useEffect, useRef } from 'react';
// // import './HeroSection.css';
// // import gsap from 'gsap';
// // import ScrollTrigger from 'gsap/ScrollTrigger';

// // gsap.registerPlugin(ScrollTrigger);

// // const layers = [
// //   {
// //     title: 'Turn vision into value',
// //     subtitle: 'Create value today by anticipating tomorrow.',
// //     cta: 'Learn More',
// //     backgroundColor: '#FB7527',
// //   },
// //   {
// //     title: 'Build trust in transformation',
// //     subtitle: 'Drive resilience and transparency in change.',
// //     cta: 'Explore Solutions',
// //     backgroundColor: '#FB7527',
// //   },
// //   {
// //     title: 'Deliver sustainable outcomes',
// //     subtitle: 'Shape a responsible future for your business.',
// //     cta: 'Sustainability Insights',
// //     backgroundColor: '#FB7527',
// //   },
// //   {
// //     title: 'Empower your workforce',
// //     subtitle: 'Unlock full potential with smart talent strategies.',
// //     cta: 'Talent Development',
// //     backgroundColor: '#FB7527',
// //   },
// // ];

// // const HeroSection = () => {
// //   const sectionRefs = useRef([]);

// //   useEffect(() => {
// //     sectionRefs.current.forEach((section) => {
// //       const chars = section.querySelectorAll('.char');
// //       const cta = section.querySelector('.hero-cta');

// //       gsap.fromTo(chars,
// //         { opacity: 0, y: 30 },
// //         {
// //           opacity: 1,
// //           y: 0,
// //           duration: 0.6,
// //           stagger: 0.03,
// //           scrollTrigger: {
// //             trigger: section,
// //             start: 'top center',
// //             toggleActions: 'play none none reverse',
// //           },
// //         }
// //       );

// //       gsap.fromTo(cta,
// //         { opacity: 0, scale: 0.95 },
// //         {

// //           opacity: 1,
// //           scale: 1,
// //           duration: 0.8,
// //           delay: 0.3,
// //           ease: 'back.out(1.7)',
// //           scrollTrigger: {
// //             trigger: section,
// //             start: 'top center',
// //             toggleActions: 'play none none reverse',
// //           },
// //         }
// //       );

// //       ScrollTrigger.create({
// //         trigger: section,
// //         start: 'top top',
// //         end: '+=100%',
// //         pin: true,
// //         pinSpacing: false,
// //         scrub: true,
// //       });
// //     });

// //     return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill());
// //   }, []);

// //   return (
// //     <div className="hero-scroll-wrapper">
// //       {layers.map((layer, index) => (
// //         <section
// //           key={index}
// //           className="layer"
// //           style={{
// //             backgroundColor: layer.backgroundColor,
// //           }}
// //           ref={(el) => (sectionRefs.current[index] = el)}
// //         >
// //           <div className="hero-content">
// //             <h1 className="text-h1">
// //               {layer.title.split('').map((char, i) => (
// //                 <span key={i} className="char">
// //                   {char === ' ' ? '\u00A0' : char}
// //                 </span>
// //               ))}
// //             </h1>
// //             <h2 className="text-h2">
// //               {layer.subtitle.split('').map((char, i) => (
// //                 <span key={i} className="char">
// //                   {char === ' ' ? '\u00A0' : char}
// //                 </span>
// //               ))}
// //             </h2>
// //             <a href="#" className="hero-cta">{layer.cta}</a>
// //           </div>
// //         </section>
// //       ))}
// //     </div>
// //   );
// // };

// // export default HeroSection;
