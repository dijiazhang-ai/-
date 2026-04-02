"use client";

import React from "react";
import { useCart } from "../context/CartContext";

const products = [
  {
    id: "p1",
    name: "FEETLIST PRO X",
    price: 1999,
    description: "碳纤维复合材质，为剧烈运动提供顶级侧向支撑。",
    image: "/images/product_knee_pad.png"
  },
  {
    id: "p2",
    name: "FEETLIST LITE GOLD",
    price: 1299,
    description: "超轻量贴合设计，注入暗金元素，兼顾日常高端通勤。",
    image: "/images/product_knee_pad.png" /* Reusing same image for demo */
  }
];

export default function ProductGrid() {
  const { addToCart } = useCart();

  return (
    <section id="collection" style={{ padding: "8rem 0", backgroundColor: "var(--bg-color)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <h2 style={{ fontSize: "2rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1rem" }}>高端护膝系列</h2>
          <div style={{ width: "40px", height: "2px", backgroundColor: "var(--accent-gold)", margin: "0 auto" }} />
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
          gap: "3rem"
        }}>
          {products.map((product) => (
            <div 
              key={product.id} 
              className="glass-panel"
              style={{ padding: "2rem", borderRadius: "8px", transition: "transform 0.4s ease, box-shadow 0.4s ease", cursor: "pointer" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.5), 0 0 0 1px var(--accent-gold)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{ width: "100%", aspectRatio: "1/1", overflow: "hidden", marginBottom: "2rem", borderRadius: "4px" }}>
                <img 
                  src={product.image} 
                  alt={product.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.7s ease" }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                  onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                />
              </div>
              
              <h3 style={{ fontSize: "1.2rem", fontFamily: "var(--font-serif)", marginBottom: "0.5rem" }}>{product.name}</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "1.5rem", minHeight: "3rem" }}>
                {product.description}
              </p>
              
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="text-gold" style={{ fontSize: "1.2rem", fontWeight: 600 }}>¥{product.price}</span>
                <button 
                  onClick={() => addToCart({ ...product, quantity: 1 })}
                  className="btn-outline" 
                  style={{ padding: "0.5rem 1.5rem", fontSize: "0.8rem" }}
                >
                  加入购物车
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
