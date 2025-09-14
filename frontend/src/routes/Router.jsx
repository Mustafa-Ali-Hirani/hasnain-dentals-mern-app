import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";
import Home from "../pages/Home";
import About from "../pages/About"; // New
import Services from "../pages/Services"; // New
import Gallery from "../pages/Gallery"; // New
import Blog from "../pages/Blog"; // New
import BlogPost from "../pages/BlogPost"; // New
import Contact from "../pages/Contact"; // New
import NotFound from "../pages/NotFound"; // New

const Router = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} /> {/* New */}
          <Route path="/services" element={<Services />} /> {/* New */}
          <Route path="/gallery" element={<Gallery />} /> {/* New */}
          <Route path="/blog" element={<Blog />} /> {/* New */}
          <Route path="/blog/:slug" element={<BlogPost />} />{" "}
          {/* New - This is for single posts */}
          <Route path="/contact" element={<Contact />} /> {/* New */}
          <Route path="*" element={<NotFound />} />{" "}
          {/* New - This matches any other URL */}
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
};

export default Router;
