"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart, toggleCart } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "glass-panel" : "bg-transparent"
        }`}
        style={{ padding: scrolled ? "1rem 0" : "2rem 0", color: "var(--text-primary)" }}
      >
        <div className="container flex justify-between items-center" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "3rem" }}>
            <a href="#" style={{ fontSize: "1.8rem", fontWeight: 500, fontFamily: "var(--font-serif)", letterSpacing: "0.02em" }}>
              feetlist
            </a>
            <nav style={{ display: "none", gap: "2.5rem" }} className="nav-links">
              <a href="#collection" style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.15em", opacity: 0.8 }}>系列</a>
              <a href="#tech" style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.15em", opacity: 0.8 }}>科技</a>
              <a href="#about" style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.15em", opacity: 0.8 }}>品牌</a>
            </nav>
          </div>

          <button 
            onClick={toggleCart}
            style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: "0.75rem",
              color: "var(--text-primary)"
            }}
          >
            <span style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.15em", opacity: 0.8 }}>购物车</span>
            {totalItems >= 0 && (
              <span style={{
                background: "var(--accent-gold)",
                color: "var(--bg-color)",
                width: "22px",
                height: "22px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.75rem",
                fontWeight: 600
              }}>
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </header>
      <style dangerouslySetInnerHTML={{__html: `
        @media (min-width: 768px) {
          .nav-links { display: flex !important; }
        }
      `}} />
    </>
  );
}
