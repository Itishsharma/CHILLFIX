import { useState } from "react";
import './index.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyUs from './components/WhyUs';
import Services from './components/Services';
import Reviews from './components/Reviews';
import BookService from './components/BookService';
import Footer from './components/Footer';

export default function App() {
  const [activeNav, setActiveNav] = useState("home");

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveNav(id);
  };

  return (
    <div style={{ fontFamily: "'Nunito', sans-serif", background: "#f5f8ff", minHeight: "100vh", color: "#1a2a4a" }}>
      <Navbar activeNav={activeNav} setActiveNav={setActiveNav} scrollTo={scrollTo} />
      <Hero scrollTo={scrollTo} />
      <WhyUs />
      <Services scrollTo={scrollTo} />
      <Reviews />
      <BookService />
      <Footer scrollTo={scrollTo} />
    </div>
  );
}