import React from "react";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#020202", borderTop: "1px solid var(--surface-border)", padding: "6rem 0 2rem 0" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "4rem", marginBottom: "4rem" }}>
          
          <div>
            <h3 style={{ fontSize: "1.5rem", fontFamily: "var(--font-serif)", marginBottom: "1.5rem", letterSpacing: "0.1em" }}>feetlist</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.8 }}>
              专注于高端运动防护。通过奢华美学与尖端科技的结合，帮助每一位追求卓越的人打破极限。
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: "1rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1.5rem", color: "var(--text-primary)" }}>探索</h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "1rem" }}>
              <li><a href="#collection" style={{ color: "var(--text-secondary)", fontSize: "0.9rem", transition: "color 0.3s" }}>高端护膝系列</a></li>
              <li><a href="#tech" style={{ color: "var(--text-secondary)", fontSize: "0.9rem", transition: "color 0.3s" }}>独家科技</a></li>
              <li><a href="#about" style={{ color: "var(--text-secondary)", fontSize: "0.9rem", transition: "color 0.3s" }}>品牌故事</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: "1rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1.5rem", color: "var(--text-primary)" }}>客户服务</h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "1rem" }}>
              <li><a href="#" style={{ color: "var(--text-secondary)", fontSize: "0.9rem", transition: "color 0.3s" }}>全球联保计划</a></li>
              <li><a href="#" style={{ color: "var(--text-secondary)", fontSize: "0.9rem", transition: "color 0.3s" }}>尺码测量指南</a></li>
              <li><a href="#" style={{ color: "var(--text-secondary)", fontSize: "0.9rem", transition: "color 0.3s" }}>联系管家</a></li>
            </ul>
          </div>
          
        </div>
        
        <div style={{ borderTop: "1px solid var(--surface-border)", paddingTop: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center", color: "var(--text-secondary)", fontSize: "0.8rem", flexWrap: "wrap", gap: "1rem" }}>
          <div>&copy; {new Date().getFullYear()} feetlist. All rights reserved.</div>
          <div style={{ display: "flex", gap: "2rem" }}>
            <a href="#">隐私政策</a>
            <a href="#">服务条款</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
