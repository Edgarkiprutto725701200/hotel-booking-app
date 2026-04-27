"use client";
import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section style={{ padding: "80px 0", backgroundColor: "#111827", width: "100%" }}>
      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "0 40px", 
        textAlign: "center" }}>
        <span style={{ color: "#FF5C5C", fontWeight: 600, fontSize: "14px", 
          textTransform: "uppercase", letterSpacing: "2px" }}>
          Newsletter
        </span>
        <h2 style={{ fontSize: "36px", fontWeight: 800, color: "white", 
          marginTop: "10px", marginBottom: "15px" }}>
          Get Exclusive Deals 🎁
        </h2>
        <p style={{ color: "#9CA3AF", marginBottom: "35px", lineHeight: "1.7" }}>
          Subscribe and be the first to get exclusive hotel deals 
          straight to your inbox. No spam, ever.
        </p>

        {submitted ? (
          <div style={{ backgroundColor: "rgba(34,197,94,0.1)", 
            border: "1px solid #22c55e", color: "#22c55e", 
            padding: "20px", borderRadius: "15px" }}>
            🎉 You're subscribed! Check your inbox for a welcome gift.
          </div>
        ) : (
          <form onSubmit={handleSubmit} 
            style={{ display: "flex", gap: "10px", maxWidth: "450px", margin: "0 auto" }}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ flex: 1, padding: "15px 20px", borderRadius: "12px", 
                backgroundColor: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", 
                color: "white", outline: "none", fontSize: "15px" }}
            />
            <button type="submit"
              style={{ backgroundColor: "#1A6EFC", color: "white", padding: "15px 25px", 
                borderRadius: "12px", border: "none", fontWeight: 700, 
                cursor: "pointer", whiteSpace: "nowrap", fontSize: "15px" }}>
              Get Deals →
            </button>
          </form>
        )}

        <p style={{ color: "#6B7280", fontSize: "13px", marginTop: "15px" }}>
          🔒 No spam. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}