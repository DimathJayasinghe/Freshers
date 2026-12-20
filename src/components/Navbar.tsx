"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`} id="navbar">
      <div className="container">
        <a href="#" className="nav-logo">
          <Image
            src="/logo-icon.png"
            alt="Pahasara Logo"
            width={40}
            height={40}
            className="nav-logo-img"
          />
          <span>PAHASARA</span>
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#services">What We Do</a>
          <a href="#events">Events</a>
          <a href="#contact">Contact</a>
        </div>
        <a
          href="https://www.facebook.com/PahasaraUCSC/"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-cta"
        >
          Follow Us
        </a>
      </div>
    </nav>
  );
}
