"use client";

import React from "react";

export default function TechSpecs() {
  return (
    <section id="tech" style={{ padding: "8rem 0", backgroundColor: "var(--surface-light)", position: "relative" }}>
      <div className="container" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "5rem" }}>
        
        <div style={{ flex: "1 1 400px" }}>
          <h2 style={{ fontSize: "2rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "2rem", fontFamily: "var(--font-serif)" }}>
            重新定义防护科技
          </h2>
          <p style={{ color: "var(--text-secondary)", marginBottom: "3rem", fontSize: "1.1rem", lineHeight: 1.8 }}>
            突破传统理念，feetlist 采用首创的「AERO-CARBON」航空级碳纤维织物，结合人体工学的动态仿生学支撑片，将重量减少了30%，同时提升了200%的能量回馈保护。
          </p>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {[
              { title: "航空级碳纤维", desc: "极轻材质，提供绝不妥协的抗扭转保护。" },
              { title: "纳米温控内衬", desc: "随体温进行相变散热，持久保持肌群干爽。" },
              { title: "仿生铰链支撑", desc: "参考人体半月板滑动轨迹设计的双轴铰链结构。" }
            ].map((tech, idx) => (
              <div key={idx} style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start" }}>
                <div style={{ color: "var(--accent-gold)", fontSize: "1.5rem", fontWeight: 300 }}>0{idx + 1}</div>
                <div>
                  <h4 style={{ fontSize: "1.2rem", marginBottom: "0.5rem", letterSpacing: "0.05em" }}>{tech.title}</h4>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>{tech.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ flex: "1 1 500px", position: "relative" }}>
          <div className="glass-panel" style={{ padding: "1rem", borderRadius: "12px", border: "1px solid var(--accent-gold)" }}>
            <img 
              src="/images/product_knee_pad.png" 
              alt="Technology showcase"
              style={{ width: "100%", height: "auto", objectFit: "cover", borderRadius: "8px", filter: "contrast(1.2) brightness(0.9)" }} 
            />
          </div>
        </div>

      </div>
    </section>
  );
}
