"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Hero() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1");

  const handleSearch = () => {
    router.push("/search?destination=" + destination + "&checkIn=" + checkIn + "&checkOut=" + checkOut + "&guests=" + guests);
  };

  return (
    <section style={{
      position: "relative",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #0f1f5c 0%, #1a3a8f 50%, #1e4bd8 100%)",
      overflowX: "hidden",
    }}>
      {/* Blur circles */}
      <div style={{
        position: "absolute", top: "10%", left: "5%",
        width: "400px", height: "400px",
        background: "rgba(99,102,241,0.2)",
        borderRadius: "50%", filter: "blur(80px)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "10%", right: "5%",
        width: "500px", height: "500px",
        background: "rgba(59,130,246,0.2)",
        borderRadius: "50%", filter: "blur(80px)",
        pointerEvents: "none",
      }} />

      <div style={{
        position: "relative",
        zIndex: 10,
        width: "100%",
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "80px 20px 40px",
        textAlign: "center",
      }}>

        {/* Badge */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          backgroundColor: "rgba(255,255,255,0.1)",
          color: "white",
          padding: "10px 24px",
          borderRadius: "50px",
          fontSize: "14px",
          fontWeight: 500,
          marginBottom: "24px",
          border: "1px solid rgba(255,255,255,0.2)",
          backdropFilter: "blur(10px)",
        }}>
          🔥 Over 2 Million Happy Travelers
        </div>

        {/* Headline */}
        <h1 style={{
          fontSize: "clamp(32px, 6vw, 62px)",
          fontWeight: 800,
          color: "white",
          marginBottom: "20px",
          lineHeight: 1.2,
          padding: "0 10px",
        }}>
          Your Perfect Stay,{" "}
          <span style={{ color: "#FF5C5C" }}>Just a Click</span> Away
        </h1>

        <p style={{
          fontSize: "clamp(14px, 2vw, 18px)",
          color: "rgba(255,255,255,0.75)",
          marginBottom: "40px",
          maxWidth: "600px",
          margin: "0 auto 40px",
          lineHeight: 1.7,
          padding: "0 10px",
        }}>
          Search 500,000+ hotels worldwide. Best price guaranteed. Instant confirmation.
        </p>

        {/* Search Box */}
        <div style={{
          background: "rgba(255,255,255,0.07)",
          backdropFilter: "blur(20px)",
          borderRadius: "24px",
          padding: "10px",
          border: "1px solid rgba(255,255,255,0.15)",
          boxShadow: "0 30px 80px rgba(0,0,0,0.4)",
          maxWidth: "980px",
          margin: "0 auto",
        }}>
          <div style={{
            backgroundColor: "white",
            borderRadius: "16px",
            padding: "20px",
          }}>

            {/* Tabs */}
            <div style={{
              display: "flex",
              gap: "8px",
              marginBottom: "20px",
              overflowX: "auto",
            }}>
              {["🏨 Hotels", "✈️ Flights", "🚗 Car Rental"].map((tab, i) => (
                <button key={i} style={{
                  padding: "8px 16px",
                  borderRadius: "50px",
                  border: "none",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                  backgroundColor: i === 0 ? "#1A6EFC" : "transparent",
                  color: i === 0 ? "white" : "#6B7280",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}>
                  {tab}
                </button>
              ))}
            </div>

            {/* Search Inputs - Stack on mobile */}
            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}>
              {/* Desktop: all in one row, Mobile: stacked */}
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                gap: "0",
                border: "2px solid #E5E7EB",
                borderRadius: "12px",
                overflow: "hidden",
              }}>
                {/* Destination */}
                <div style={{ padding: "12px 16px", borderRight: "1px solid #E5E7EB" }}>
                  <div style={{ fontSize: "10px", fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", marginBottom: "4px" }}>
                    📍 Destination
                  </div>
                  <input
                    type="text"
                    placeholder="Where are you going?"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    style={{
                      width: "100%",
                      border: "none",
                      outline: "none",
                      fontSize: "14px",
                      fontWeight: 500,
                      color: "#1A1A2E",
                      background: "transparent",
                      padding: 0,
                    }}
                  />
                </div>

                {/* Check-in */}
                <div style={{ padding: "12px 16px", borderRight: "1px solid #E5E7EB" }}>
                  <div style={{ fontSize: "10px", fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", marginBottom: "4px" }}>
                    📅 Check-in
                  </div>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    style={{
                      width: "100%",
                      border: "none",
                      outline: "none",
                      fontSize: "13px",
                      color: "#1A1A2E",
                      background: "transparent",
                      padding: 0,
                    }}
                  />
                </div>

                {/* Check-out */}
                <div style={{ padding: "12px 16px", borderRight: "1px solid #E5E7EB" }}>
                  <div style={{ fontSize: "10px", fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", marginBottom: "4px" }}>
                    📅 Check-out
                  </div>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    style={{
                      width: "100%",
                      border: "none",
                      outline: "none",
                      fontSize: "13px",
                      color: "#1A1A2E",
                      background: "transparent",
                      padding: 0,
                    }}
                  />
                </div>

                {/* Guests */}
                <div style={{ padding: "12px 16px" }}>
                  <div style={{ fontSize: "10px", fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", marginBottom: "4px" }}>
                    👥 Guests
                  </div>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    style={{
                      width: "100%",
                      border: "none",
                      outline: "none",
                      fontSize: "13px",
                      color: "#1A1A2E",
                      background: "transparent",
                      padding: 0,
                      cursor: "pointer",
                    }}
                  >
                    {[1,2,3,4,5,6].map(n => (
                      <option key={n} value={n}>{n} Guest{n > 1 ? "s" : ""}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Search Button - Full width on mobile */}
              <button
                onClick={handleSearch}
                style={{
                  width: "100%",
                  padding: "14px",
                  backgroundColor: "#1A6EFC",
                  color: "white",
                  border: "none",
                  fontSize: "16px",
                  fontWeight: 700,
                  cursor: "pointer",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#0d47a1";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#1A6EFC";
                }}
              >
                🔍 Search Hotels
              </button>
            </div>

            {/* Popular */}
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginTop: "14px",
              flexWrap: "wrap",
            }}>
              <span style={{ fontSize: "12px", color: "#9CA3AF", fontWeight: 500 }}>Popular:</span>
              {["🗼 Paris", "🗽 New York", "🌴 Bali", "🏙️ Dubai"].map((city, i) => (
                <button
                  key={i}
                  onClick={() => {
                    const cityName = city.split(" ").slice(1).join(" ");
                    router.push("/search?destination=" + cityName);
                  }}
                  style={{
                    fontSize: "12px",
                    fontWeight: 500,
                    color: "#1A6EFC",
                    backgroundColor: "#EFF6FF",
                    border: "none",
                    padding: "4px 12px",
                    borderRadius: "50px",
                    cursor: "pointer",
                  }}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          marginTop: "32px",
          flexWrap: "wrap",
          padding: "0 10px",
        }}>
          {[
            "⭐ 4.9/5 Rating",
            "🔒 Secure Booking",
            "💰 Best Price Guarantee",
            "🔄 Free Cancellation",
          ].map((badge, i) => (
            <span key={i} style={{
              color: "rgba(255,255,255,0.9)",
              fontSize: "13px",
              fontWeight: 500,
              backgroundColor: "rgba(255,255,255,0.1)",
              padding: "8px 16px",
              borderRadius: "50px",
              border: "1px solid rgba(255,255,255,0.2)",
              whiteSpace: "nowrap",
            }}>
              {badge}
            </span>
          ))}
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 640px) {
          .search-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}