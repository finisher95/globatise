// src/App.jsx
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Home from "./pages/Home";
import Destinations from "./pages/destinations/Destinations";
import DestinationDetail from "./pages/destinations/DestinationDetail";

import Resources from "./pages/Resources";
import ResourcePost from "./pages/Post";      
import About from "./pages/About";

import Blog from "./pages/Blog";                
import BlogPost from "./pages/Post"; 
import Contact from "./pages/Contact";

import Header from "./components/Header";
import Footer from "./components/Footer";
import StudyPromptModal from "./components/StudyPromptModal";
import GermanyModal from "./components/GermanyModal";

import "./App.css";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    // 'instant' is not a standard value; use 'auto' or 'smooth'
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();

  const showGermanyModal = location.pathname === "/";

  return (
    <>
      <ScrollToTop />
      <Header />

      <main className="min-h-[70vh]">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Destinations */}
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/:slug" element={<DestinationDetail />} />

          {/* Resources (legacy blog) */}
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:slug" element={<ResourcePost />} />

          {/* Blog (new) */}
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />

          <Route path="/about" element={<About />} />

          {/* Contact */}
          <Route path="/contact" element={<Contact />} />

          {/* 404 */}
          <Route
            path="*"
            element={
              <div className="max-w-6xl mx-auto px-4 py-14">
                <h1 className="text-2xl font-bold mb-2">Page not found</h1>
                <p className="text-slate-600">The page you’re looking for doesn’t exist.</p>
                <div className="mt-6">
                  <Link to="/" className="text-sky-600 font-medium hover:underline">
                    ← Back to Home
                  </Link>
                </div>
              </div>
            }
          />
        </Routes>
      </main>

      {/* global modal + footer */}
      <StudyPromptModal />
      {showGermanyModal && <GermanyModal autoOpen={true} delay={800} />}
      <Footer />
    </>
  );
}
