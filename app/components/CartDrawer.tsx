"use client";

import React from "react";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const { isCartOpen, toggleCart, cart, removeFromCart, cartTotal } = useCart();

  if (!isCartOpen && cart.length === 0) return null; // Can render unconditionally, just hidden by css. But let's use translate.

  return (
    <>
      {/* Overlay */}
      <div 
        onClick={toggleCart}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(5px)",
          zIndex: 99,
          opacity: isCartOpen ? 1 : 0,
          visibility: isCartOpen ? "visible" : "hidden",
          transition: "all 0.4s ease"
        }}
      />
      
      {/* Drawer */}
      <div 
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          width: "100%",
          maxWidth: "450px",
          height: "100vh",
          backgroundColor: "var(--bg-color)",
          borderLeft: "1px solid var(--surface-border)",
          zIndex: 100,
          transform: isCartOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
          display: "flex",
          flexDirection: "column"
        }}
      >
        <div style={{ padding: "2rem", borderBottom: "1px solid var(--surface-border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ fontSize: "1.2rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>您的购物车</h2>
          <button onClick={toggleCart} style={{ color: "var(--text-secondary)", fontSize: "1.5rem" }}>×</button>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "2rem" }}>
          {cart.length === 0 ? (
            <p style={{ color: "var(--text-secondary)", textAlign: "center", marginTop: "2rem" }}>购物车是空的</p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {cart.map((item) => (
                <div key={item.id} style={{ display: "flex", gap: "1rem" }}>
                  <img src={item.image} alt={item.name} style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "4px" }} />
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                    <h3 style={{ fontSize: "1rem", fontFamily: "var(--font-serif)" }}>{item.name}</h3>
                    <p style={{ color: "var(--accent-gold)", fontSize: "0.9rem", marginTop: "0.2rem" }}>¥{item.price}</p>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.8rem" }}>数量: {item.quantity}</p>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} style={{ color: "var(--text-secondary)", fontSize: "0.8rem", alignSelf: "flex-start", marginTop: "0.5rem" }}>
                    移除
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ padding: "2rem", borderTop: "1px solid var(--surface-border)", backgroundColor: "var(--surface-light)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1.5rem", fontSize: "1.2rem", fontWeight: 600 }}>
            <span>总计</span>
            <span style={{ color: "var(--accent-gold)" }}>¥{cartTotal}</span>
          </div>
          <button className="btn-primary" style={{ width: "100%", padding: "1.5rem" }}>
            去结算安全支付
          </button>
        </div>
      </div>
    </>
  );
}
