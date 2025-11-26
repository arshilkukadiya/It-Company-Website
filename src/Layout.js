import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ScrollToTop from './components/ScrollToTop';
import axios from 'axios';

const Layout = ({ children }) => {
  const location = useLocation();
  const [blogPaths, setBlogPaths] = useState([]);
  // useEffect(() => {
  //       const fetchBlogs = async () => {
  //           try {
  //               const res = await axios.get('http://localhost:5000/api/blogs');
  //               const match = res.data.find(section => section.url === location.pathname);
  //               setBlogs(match ? match.Blog : []);
  //               setBanner(match ? match.image_url : []);
  //           } catch (error) {
  //               console.error('Error fetching blog data:', error);
  //           }
  //       };

  //       fetchBlogs();
  //   });

  const internalStaticPaths = [
    "/chemicals",
    "/pharmaceutical",
    "/industrial-machinery",
    "/oil-and-gas",
    "/manufacturing",
    "/fmcg",
    "/supply-chain",
    "/logistics",
    '/industries',
    '/services',
    '/Insights',
    '/career/applicationform',
    "/disclaimer",
    "/privacy-policy",
    "/terms-of-service",
    "/cancellation-policy",
    "/accessibility",
    "/cookie-policy",
    "/sustainable-operations",
    "/energy-intelligence",
    "/zero-downtime",
    "/predictive-maintenance",
    "/career/opening",
    "/description"
  ];
  useEffect(() => {
    const fetchBlogPaths = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_BACKEND}/api/blogs`);
        const paths = res.data.map(blog => blog.url);
        console.log(paths);
        setBlogPaths(paths);
      } catch (error) {
        console.error('Error fetching blog paths:', error);
      }
    };

    fetchBlogPaths();
  }, []);

  // useEffect(() => {
  //   fetch('/blogData.json')
  //     .then(res => res.json())
  //     .then(data => {
  //       const paths = data.blogs.map(blog => blog.url);
  //       setBlogPaths(paths);
  //     });
  // }, []);

  const allPaths = [...internalStaticPaths, ...blogPaths];
  console.log(allPaths);
  // ✅ Normalize both current path and all match paths (remove trailing slash)
  const normalizedPath = location.pathname.replace(/\/$/, '');
  const normalizedPaths = allPaths.map(path => path.replace(/\/$/, ''));
  const hideHeaderAndHero = normalizedPaths.includes(normalizedPath);

  return (
    <>
      {!hideHeaderAndHero && (
        <>
          <Header />
          <HeroSection />
          <ScrollToTop />
        </>
      )}
      {children}
    </>
  );
};

export default Layout;
