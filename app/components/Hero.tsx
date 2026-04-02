"use client";

import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Wrapper */}
      <div 
        className="absolute inset-0 z-0 bg-black"
        style={{
          backgroundImage: "url('/images/hero_knee_pad.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: 0.6
        }}
      />
      
      {/* Overlay Gradient for better text readability */}
      <div 
        className="absolute inset-0 z-1" 
        style={{ background: "linear-gradient(to top, var(--bg-color) 0%, transparent 60%, rgba(5,5,5,0.7) 100%)" }}
      />

      <div className="container relative z-10 animate-fade-in" style={{ textAlign: "center", marginTop: "10vh" }}>
        <h1 
          className="text-gold"
          style={{ 
            fontSize: "clamp(2rem, 5vw, 4rem)", 
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            marginBottom: "1rem",
            textShadow: "0 4px 12px rgba(0,0,0,0.5)"
          }}
        >
          巅峰防护 奢华重置
        </h1>
        <p 
          style={{ 
            fontSize: "clamp(1rem, 2vw, 1.25rem)", 
            maxWidth: "600px", 
            margin: "0 auto 3rem auto",
            color: "var(--text-secondary)",
            letterSpacing: "0.05em",
            lineHeight: 1.8
          }}
        >
          融合航空级碳纤维与高定缝绗工艺的护膝。为您突破运动极限提供绝对的稳定与自信。
        </p>
        
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <a href="#collection" className="btn-primary">
            立即选购
          </a>
          <a href="#tech" className="btn-outline">
            探索科技
          </a>
        </div>
      </div>
    </section>
  );
}
