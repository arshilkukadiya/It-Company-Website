import React, { useEffect, useRef, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "bootstrap/dist/css/bootstrap.min.css";

// Shared components
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ScrollToTop from "./components/ScrollToTop";
import BlueSection from "./components/BlueSection";
import Footer from "./components/Footer";
import Blog from "./components/blog.jsx";
import Industry from "./components/Industries.jsx";
// import Solution from "./components/Solutions.jsx";
import InsightsWrapper from "./components/InsightsWrapper.jsx";
import Services from "./components/Services.jsx";
import Insights from "./components/MainInsights.jsx";
import Career from "./components/Career.jsx";

// Internal layout for industry pages
import InternalLayout from "./components/InternalLayout";

// Industry Pages
import Chemical from "./pages/Chemical.jsx";
import EnterpriseSolutions from "./pages/Pharmaceutical.jsx";
import Industrialmachinery from "./pages/Industrial-machinery.jsx";
import Oilandgas from "./pages/Oil-and-gas.jsx";
import Manufacturing from "./pages/Manufacturing.jsx";
import Fmcg from "./pages/Fmcg.jsx";
import Supplychain from "./pages/Supply-chain.jsx";
import Logistics from "./pages/logistics";

// Header-Level Pages
import IndustriesPage from "./pages/Industry";
import Layout from "./Layout.js";

//footer pages
import Disclaimer from "./components/Disclaimer.jsx";
import PrivacyPolicy from "./components/PrivacyPolicy";
import TermsOfService from "./components/TermsOfService.jsx";
import CancellationPolicy from "./components/CancellationPolicy";
import Accessibility from "./components/Accessibility";
import CookiePolicy from "./components/CookiePolicy";
import axios from "axios";
import JobList from "./pages/JobList.jsx";
import JobDescription from "./pages/JobDescription";

function AppContent() {
  const location = useLocation();
  const [hideBar, setHideBar] = useState(false);
  const [blogPaths, setBlogPaths] = useState([]);
  const blogRef = useRef(null);

  const internalPaths = [
    "/chemicals",
    "/pharmaceutical",
    "/industrial-machinery",
    "/oil-and-gas",
    "/manufacturing",
    "/fmcg",
    "/supply-chain",
    "/logistics",
    "/industries",
    "/services",
    "/Insights",
    "/career/applicationform",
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

  // Blog Paths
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
  const allPaths = [...internalPaths, ...blogPaths];
  const isInternalPage = allPaths.includes(location.pathname);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setHideBar(entry.isIntersecting),
      { threshold: 0.1 }
    );

    if (blogRef.current) observer.observe(blogRef.current);
    return () => {
      if (blogRef.current) observer.unobserve(blogRef.current);
    };
  }, []);

  // ✅ ADDING YOUR DYNAMIC BLOG ROUTES FETCH HERE
  const [urls, setUrls] = useState([]);
  useEffect(() => {
    const fetchBlogPaths = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_BACKEND}/api/blogs`);
        const paths = res.data.map(blog => blog.url);
        console.log(paths);
        setUrls(paths);
      } catch (error) {
        console.error('Error fetching blog paths:', error);
      }
    };

    fetchBlogPaths();
  }, []);
  // useEffect(() => {
  //   fetch("/blogData.json")
  //     .then((res) => res.json())
  //     .then((data) => {
  //       const dynamicUrls = data.blogs.map((section) => section.url);
  //       setUrls(dynamicUrls);
  //     })
  //     .catch((err) => console.error("Error loading blogData.json:", err));
  // }, []);

  return (
    <>
      {!isInternalPage && !hideBar && <div className="left-fixed-bar"></div>}
      {!isInternalPage && <Header hideBar={hideBar} />}

      <Routes>
        {/* ✅ Main Home Page */}
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <ScrollToTop />
              <Industry />
              {/* <Solution /> */}
              {/* <Insights /> */}
              <Blog blogRef={blogRef} />
              <BlueSection />
              <Footer />
            </>
          }
        />

        {/* ✅ Industry/Internal Pages wrapped in InternalLayout */}
        <Route
          path="/chemicals"
          element={
            <InternalLayout>
              <Chemical />
            </InternalLayout>
          }
        />
        <Route
          path="/pharmaceutical"
          element={
            <InternalLayout>
              <EnterpriseSolutions />
            </InternalLayout>
          }
        />
        <Route
          path="/industrial-machinery"
          element={
            <InternalLayout>
              <Industrialmachinery />
            </InternalLayout>
          }
        />
        <Route
          path="/oil-and-gas"
          element={
            <InternalLayout>
              <Oilandgas />
            </InternalLayout>
          }
        />
        <Route
          path="/manufacturing"
          element={
            <InternalLayout>
              <Manufacturing />
            </InternalLayout>
          }
        />
        <Route
          path="/fmcg"
          element={
            <InternalLayout>
              <Fmcg />
            </InternalLayout>
          }
        />
        <Route
          path="/supply-chain"
          element={
            <InternalLayout>
              <Supplychain />
            </InternalLayout>
          }
        />
        <Route
          path="/logistics"
          element={
            <InternalLayout>
              <Logistics />
            </InternalLayout>
          }
        />

        {/* ✅ Header Page - Industries */}
        <Route
          path="/industries"
          element={
            <InternalLayout>
              <IndustriesPage />
            </InternalLayout>
          }
        />

        <Route
          path="/Services"
          element={
            <Layout>
              <InternalLayout>
                <Services />
              </InternalLayout>
            </Layout>
          }
        />

        <Route
          path="/insights"
          element={
            <Layout>
              <InternalLayout>
                <Insights />
              </InternalLayout>
            </Layout>
          }
        />

        <Route
          path="/career/applicationform"
          element={
            <Layout>
              <InternalLayout>
                <Career />
              </InternalLayout>
            </Layout>
          }
        />
        <Route
          path="/career/opening"
          element={
            <Layout>
              <InternalLayout>
                <JobList />
              </InternalLayout>
            </Layout>
          }
        />
        <Route
          path="/description"
          element={
            <Layout>
              <InternalLayout>
                <JobDescription />
              </InternalLayout>
            </Layout>
          }
        />
        <Route
          path="/disclaimer"
          element={
            <Layout>
              <InternalLayout>
                <Disclaimer />
              </InternalLayout>
            </Layout>
          }
        />

        <Route
          path="/privacy-policy"
          element={
            <Layout>
              <InternalLayout>
                <PrivacyPolicy />
              </InternalLayout>
            </Layout>
          }
        />

        <Route
          path="/terms-of-service"
          element={
            <Layout>
              <InternalLayout>
                <TermsOfService />
              </InternalLayout>
            </Layout>
          }
        />
        <Route path="/cancellation-policy" element={
          <Layout>
            <InternalLayout>
              <CancellationPolicy />
            </InternalLayout>
          </Layout>
        } />

        <Route path="/accessibility" element={
          <Layout>
            <InternalLayout>
              <Accessibility />
            </InternalLayout>
          </Layout>
        } />

        <Route path="/cookie-policy" element={
          <Layout>
            <InternalLayout>
              <CookiePolicy />
            </InternalLayout>
          </Layout>
        } />
        {/* ✅ DYNAMIC BLOG ROUTES FROM blogData.json */}
        {urls.map((path, idx) => (
          <Route
            key={idx}
            path={path}
            element={
              <Layout>
                <InternalLayout>
                  <InsightsWrapper />
                </InternalLayout>
              </Layout>
            }
          />
        ))}
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
