"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

const hotelData: Record<string, {
  name: string;
  location: string;
  image: string;
  rating: number;
  rooms: Record<string, { name: string; price: number; beds: string; size: string }>;
}> = {
  "1": {
    name: "Grand Royal Hotel",
    location: "Paris, France",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=300&fit=crop",
    rating: 4.9,
    rooms: {
      "1": { name: "Deluxe Room", price: 299, beds: "1 King Bed", size: "35m²" },
      "2": { name: "Superior Suite", price: 499, beds: "1 King Bed + Sofa", size: "55m²" },
      "3": { name: "Presidential Suite", price: 899, beds: "2 King Beds", size: "120m²" },
    },
  },
  "2": {
    name: "Ocean View Resort",
    location: "Bali, Indonesia",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&h=300&fit=crop",
    rating: 4.8,
    rooms: {
      "1": { name: "Garden Villa", price: 189, beds: "1 King Bed", size: "45m²" },
      "2": { name: "Ocean Suite", price: 349, beds: "1 King Bed", size: "70m²" },
      "3": { name: "Beach House", price: 599, beds: "2 King Beds", size: "150m²" },
    },
  },
};

const defaultHotel = hotelData["1"];

const generateRef = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "SE-";
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export default function ConfirmationPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{
    room?: string;
    checkIn?: string;
    checkOut?: string;
    guests?: string;
    total?: string;
  }>;
}) {
  const { id } = React.use(params);
  const query = React.use(searchParams);

  const hotel = hotelData[id] || defaultHotel;
  const roomId = query.room || "1";
  const room = hotel.rooms[roomId] || hotel.rooms["1"];
  const checkIn = query.checkIn || "";
  const checkOut = query.checkOut || "";
  const guestsCount = query.guests || "2";
  const total = query.total || "0";

  const nights =
    checkIn && checkOut
      ? Math.max(1, Math.ceil(
          (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)
        ))
      : 1;

  const [bookingRef, setBookingRef] = useState("");
  const [showAnimation, setShowAnimation] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setBookingRef(generateRef());
    setTimeout(() => setShowAnimation(true), 100);
  }, []);

  const handleCopyRef = () => {
    navigator.clipboard.writeText(bookingRef);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const SidebarContent = () => (
    <>
      {/* Payment Summary */}
      <div style={{
        background: "white",
        borderRadius: "16px",
        padding: "18px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      }}>
        <h3 style={{ margin: "0 0 14px 0", fontSize: "16px", fontWeight: 700, color: "#1a1a1a" }}>
          💰 Payment Summary
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "12px" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: "13px", color: "#6b7280" }}>
              ${room.price} × {nights} night{nights > 1 ? "s" : ""}
            </span>
            <span style={{ fontSize: "13px", fontWeight: 600, color: "#374151" }}>
              ${room.price * nights}
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: "13px", color: "#6b7280" }}>Taxes & fees</span>
            <span style={{ fontSize: "13px", fontWeight: 600, color: "#374151" }}>
              ${Math.round(room.price * nights * 0.12)}
            </span>
          </div>
          <div style={{ height: "1px", background: "#f3f4f6" }} />
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: "15px", fontWeight: 700, color: "#1a1a1a" }}>Total Paid</span>
            <span style={{ fontSize: "18px", fontWeight: 800, color: "#059669" }}>${total}</span>
          </div>
        </div>
        <div style={{
          padding: "10px 12px",
          background: "#f0fdf4",
          borderRadius: "8px",
          border: "1px solid #bbf7d0",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}>
          <span style={{ fontSize: "16px" }}>✅</span>
          <p style={{ margin: 0, fontSize: "12px", fontWeight: 600, color: "#166534" }}>
            Payment Successful
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{
        background: "white",
        borderRadius: "16px",
        padding: "18px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      }}>
        <h3 style={{ margin: "0 0 12px 0", fontSize: "16px", fontWeight: 700, color: "#1a1a1a" }}>
          ⚡ Quick Actions
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <button
            onClick={() => window.print()}
            style={{
              width: "100%",
              padding: "11px",
              border: "1px solid #e5e7eb",
              borderRadius: "10px",
              background: "white",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: 600,
              color: "#374151",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
            }}
          >🖨️ Print Confirmation</button>
          <button
            onClick={handleCopyRef}
            style={{
              width: "100%",
              padding: "11px",
              border: "1px solid #e5e7eb",
              borderRadius: "10px",
              background: "white",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: 600,
              color: "#374151",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
            }}
          >{copied ? "✓ Copied!" : "📋 Copy Booking Ref"}</button>
          <button style={{
            width: "100%",
            padding: "11px",
            border: "1px solid #e5e7eb",
            borderRadius: "10px",
            background: "white",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: 600,
            color: "#374151",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
          }}>📧 Resend Email</button>
        </div>
      </div>

      {/* Cancellation Policy */}
      <div style={{
        background: "white",
        borderRadius: "16px",
        padding: "18px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      }}>
        <h3 style={{ margin: "0 0 12px 0", fontSize: "16px", fontWeight: 700, color: "#1a1a1a" }}>
          📜 Cancellation Policy
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <div style={{
            padding: "10px 12px",
            background: "#f0fdf4",
            borderRadius: "8px",
            border: "1px solid #bbf7d0",
          }}>
            <p style={{ margin: 0, fontSize: "13px", fontWeight: 600, color: "#166534" }}>
              ✅ Free Cancellation
            </p>
            <p style={{ margin: "2px 0 0 0", fontSize: "12px", color: "#16a34a" }}>
              Cancel for free up to 24hrs before check-in
            </p>
          </div>
          <button style={{
            width: "100%",
            padding: "10px",
            border: "1px solid #fecaca",
            borderRadius: "10px",
            background: "#fff5f5",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: 600,
            color: "#ef4444",
          }}>Cancel Booking</button>
        </div>
      </div>

      {/* Need Help */}
      <div style={{
        background: "linear-gradient(135deg, #1a237e 0%, #1565c0 100%)",
        borderRadius: "16px",
        padding: "18px",
        textAlign: "center",
        boxShadow: "0 4px 15px rgba(21,101,192,0.3)",
      }}>
        <p style={{ fontSize: "22px", margin: "0 0 8px 0" }}>💬</p>
        <p style={{ margin: "0 0 4px 0", fontWeight: 700, fontSize: "15px", color: "white" }}>
          Need Help?
        </p>
        <p style={{ margin: "0 0 12px 0", fontSize: "13px", color: "rgba(255,255,255,0.8)" }}>
          Our team is available 24/7
        </p>
        <button style={{
          background: "white",
          color: "#1565c0",
          fontWeight: 700,
          fontSize: "14px",
          padding: "10px 20px",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer",
          width: "100%",
        }}>Chat with Us 💬</button>
      </div>
    </>
  );

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f0f7ff 0%, #e8f4fd 50%, #f0fdf4 100%)",
      fontFamily: "sans-serif",
    }}>

      {/* ===== TOP NAV ===== */}
      <div style={{
        background: "linear-gradient(135deg, #1a237e 0%, #1565c0 100%)",
        padding: "14px 0",
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
      }}>
        <div style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
        }}>
          <Link href="/" style={{ textDecoration: "none", flexShrink: 0 }}>
            <span style={{ fontSize: "22px", fontWeight: 800 }}>
              <span style={{ color: "white" }}>Stay</span>
              <span style={{ color: "#ff5722" }}>Easy</span>
            </span>
          </Link>

          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            {["Guest Info", "Payment", "Review"].map((label, i) => (
              <React.Fragment key={label}>
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <div style={{
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    background: "#22c55e",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "11px",
                    fontWeight: 700,
                    flexShrink: 0,
                  }}>✓</div>
                  <span className="step-label" style={{
                    fontSize: "12px",
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.8)",
                    whiteSpace: "nowrap",
                  }}>{label}</span>
                </div>
                {i < 2 && (
                  <div style={{
                    width: "18px",
                    height: "2px",
                    background: "#22c55e",
                    flexShrink: 0,
                  }} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* ===== PAGE CONTENT ===== */}
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "20px 16px 40px" }}>

        {/* ===== SUCCESS BANNER ===== */}
        <div style={{
          background: "linear-gradient(135deg, #065f46 0%, #059669 100%)",
          borderRadius: "18px",
          padding: "32px 20px",
          textAlign: "center",
          marginBottom: "20px",
          boxShadow: "0 10px 40px rgba(5,150,105,0.3)",
          transform: showAnimation ? "translateY(0)" : "translateY(-20px)",
          opacity: showAnimation ? 1 : 0,
          transition: "all 0.5s ease",
        }}>
          <div style={{
            width: "72px",
            height: "72px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 16px",
            fontSize: "36px",
            border: "3px solid rgba(255,255,255,0.4)",
          }}>✅</div>

          <h1 style={{
            fontSize: "26px",
            fontWeight: 800,
            color: "white",
            margin: "0 0 10px 0",
          }}>Booking Confirmed! 🎉</h1>

          <p style={{
            color: "rgba(255,255,255,0.9)",
            fontSize: "14px",
            margin: "0 0 20px 0",
            lineHeight: 1.6,
          }}>
            Your reservation has been successfully confirmed.
            A confirmation email has been sent to your inbox.
          </p>

          {/* Booking Reference */}
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            background: "rgba(255,255,255,0.15)",
            border: "1px solid rgba(255,255,255,0.3)",
            borderRadius: "12px",
            padding: "14px 20px",
            flexWrap: "wrap",
            justifyContent: "center",
            maxWidth: "100%",
            boxSizing: "border-box",
          }}>
            <div>
              <p style={{
                margin: 0,
                fontSize: "11px",
                color: "rgba(255,255,255,0.7)",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}>Booking Reference</p>
              <p style={{
                margin: 0,
                fontSize: "20px",
                fontWeight: 800,
                color: "white",
                letterSpacing: "2px",
                minHeight: "30px",
              }}>{bookingRef || "Generating..."}</p>
            </div>
            <button
              onClick={handleCopyRef}
              style={{
                background: "rgba(255,255,255,0.2)",
                border: "1px solid rgba(255,255,255,0.3)",
                color: "white",
                padding: "8px 14px",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: 600,
                whiteSpace: "nowrap",
              }}
            >
              {copied ? "✓ Copied!" : "📋 Copy"}
            </button>
          </div>
        </div>

        {/* ===== MAIN LAYOUT ===== */}
        <div className="confirmation-layout" style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>

          {/* ===== LEFT COLUMN ===== */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "16px", minWidth: 0 }}>

            {/* Hotel Card */}
            <div style={{
              background: "white",
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}>
              <img
                src={hotel.image}
                alt={hotel.name}
                style={{ width: "100%", height: "180px", objectFit: "cover", display: "block" }}
              />
              <div style={{ padding: "18px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px", flexWrap: "wrap" }}>
                  <div style={{
                    background: "#1565c0",
                    color: "white",
                    fontSize: "12px",
                    fontWeight: 700,
                    padding: "3px 10px",
                    borderRadius: "6px",
                  }}>⭐ {hotel.rating}</div>
                  <span style={{
                    background: "#f0fdf4",
                    color: "#166534",
                    fontSize: "12px",
                    fontWeight: 700,
                    padding: "3px 10px",
                    borderRadius: "6px",
                    border: "1px solid #bbf7d0",
                  }}>✅ Confirmed</span>
                </div>
                <h2 style={{ margin: "0 0 4px 0", fontSize: "18px", fontWeight: 700, color: "#1a1a1a" }}>
                  {hotel.name}
                </h2>
                <p style={{ margin: 0, fontSize: "13px", color: "#6b7280" }}>📍 {hotel.location}</p>
              </div>
            </div>

            {/* Booking Details */}
            <div style={{
              background: "white",
              borderRadius: "16px",
              padding: "20px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}>
              <h3 style={{ margin: "0 0 16px 0", fontSize: "16px", fontWeight: 700, color: "#1a1a1a" }}>
                📋 Booking Details
              </h3>
              {[
                { icon: "🏷️", label: "Booking Reference", value: bookingRef || "Generating...", highlight: true },
                { icon: "🛏️", label: "Room Type", value: room.name, highlight: false },
                { icon: "📐", label: "Room Size", value: `${room.size} · ${room.beds}`, highlight: false },
                { icon: "👥", label: "Guests", value: `${guestsCount} Guest${Number(guestsCount) > 1 ? "s" : ""}`, highlight: false },
                { icon: "🌙", label: "Duration", value: `${nights} Night${nights > 1 ? "s" : ""}`, highlight: false },
              ].map((item, i) => (
                <div key={item.label} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px 0",
                  borderBottom: i < 4 ? "1px solid #f3f4f6" : "none",
                  gap: "8px",
                }}>
                  <span style={{ fontSize: "13px", color: "#6b7280", flexShrink: 0 }}>
                    {item.icon} {item.label}
                  </span>
                  <span style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    color: item.highlight ? "#1565c0" : "#374151",
                    letterSpacing: item.highlight ? "1px" : "normal",
                    textAlign: "right",
                    wordBreak: "break-all",
                  }}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Check-in / Check-out */}
            <div style={{
              background: "white",
              borderRadius: "16px",
              padding: "20px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}>
              <h3 style={{ margin: "0 0 16px 0", fontSize: "16px", fontWeight: 700, color: "#1a1a1a" }}>
                📅 Check-in & Check-out
              </h3>
              <div className="checkin-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div style={{
                  padding: "16px",
                  background: "#f0f7ff",
                  borderRadius: "12px",
                  border: "2px solid #bfdbfe",
                  textAlign: "center",
                }}>
                  <p style={{ margin: "0 0 6px 0", fontSize: "11px", fontWeight: 700, color: "#1565c0", textTransform: "uppercase", letterSpacing: "1px" }}>
                    Check-in
                  </p>
                  <p style={{ margin: "0 0 4px 0", fontSize: "24px" }}>📅</p>
                  <p style={{ margin: "0 0 4px 0", fontSize: "14px", fontWeight: 700, color: "#1a1a1a" }}>
                    {checkIn
                      ? new Date(checkIn).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                      : "Not set"}
                  </p>
                  <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>From 3:00 PM</p>
                </div>

                <div style={{
                  padding: "16px",
                  background: "#fff8f0",
                  borderRadius: "12px",
                  border: "2px solid #fed7aa",
                  textAlign: "center",
                }}>
                  <p style={{ margin: "0 0 6px 0", fontSize: "11px", fontWeight: 700, color: "#ea580c", textTransform: "uppercase", letterSpacing: "1px" }}>
                    Check-out
                  </p>
                  <p style={{ margin: "0 0 4px 0", fontSize: "24px" }}>🗓️</p>
                  <p style={{ margin: "0 0 4px 0", fontSize: "14px", fontWeight: 700, color: "#1a1a1a" }}>
                    {checkOut
                      ? new Date(checkOut).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                      : "Not set"}
                  </p>
                  <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>Before 12:00 PM</p>
                </div>
              </div>

              <div style={{
                marginTop: "12px",
                padding: "11px 14px",
                background: "#f8faff",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                border: "1px solid #e8f0fe",
              }}>
                <span style={{ fontSize: "16px" }}>🌙</span>
                <span style={{ fontSize: "14px", fontWeight: 600, color: "#374151" }}>
                  {nights} Night{nights > 1 ? "s" : ""} Stay
                </span>
              </div>
            </div>

            {/* What Happens Next */}
            <div style={{
              background: "white",
              borderRadius: "16px",
              padding: "20px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}>
              <h3 style={{ margin: "0 0 14px 0", fontSize: "16px", fontWeight: 700, color: "#1a1a1a" }}>
                🎯 What Happens Next?
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  {
                    step: "1", icon: "📧", title: "Check Your Email",
                    desc: "A confirmation email with all details has been sent to your inbox",
                    color: "#1565c0", bg: "#f0f7ff",
                  },
                  {
                    step: "2", icon: "🏨", title: "Prepare for Arrival",
                    desc: `Check-in starts at 3:00 PM on ${checkIn
                      ? new Date(checkIn).toLocaleDateString("en-US", { month: "long", day: "numeric" })
                      : "your arrival date"}`,
                    color: "#7c3aed", bg: "#faf5ff",
                  },
                  {
                    step: "3", icon: "🆔", title: "Bring Your ID",
                    desc: "Please bring a valid photo ID and the credit card used for booking",
                    color: "#059669", bg: "#f0fdf4",
                  },
                  {
                    step: "4", icon: "💆", title: "Enjoy Your Stay",
                    desc: `Sit back, relax and enjoy a wonderful experience at ${hotel.name}`,
                    color: "#ff5722", bg: "#fff8f5",
                  },
                ].map((item) => (
                  <div key={item.step} style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "flex-start",
                    padding: "12px",
                    background: item.bg,
                    borderRadius: "12px",
                    border: `1px solid ${item.color}22`,
                  }}>
                    <div style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      background: item.color,
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "13px",
                      fontWeight: 800,
                      flexShrink: 0,
                    }}>{item.step}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ margin: "0 0 3px 0", fontSize: "14px", fontWeight: 700, color: "#1a1a1a" }}>
                        {item.icon} {item.title}
                      </p>
                      <p style={{ margin: 0, fontSize: "12px", color: "#6b7280", lineHeight: 1.5 }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile sidebar (shown below content on small screens) */}
            <div className="mobile-sidebar" style={{ display: "none", flexDirection: "column", gap: "16px" }}>
              <SidebarContent />
            </div>
          </div>

          {/* ===== RIGHT COLUMN — Desktop Only ===== */}
          <div className="desktop-sidebar" style={{
            width: "290px",
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            position: "sticky",
            top: "24px",
          }}>
            <SidebarContent />
          </div>
        </div>

        {/* ===== BOTTOM ACTIONS ===== */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "14px",
          marginTop: "28px",
          flexWrap: "wrap",
          padding: "0 4px",
        }}>
          <Link href="/search" style={{
            padding: "13px 24px",
            border: "2px solid #1565c0",
            borderRadius: "12px",
            color: "#1565c0",
            fontWeight: 700,
            fontSize: "14px",
            textDecoration: "none",
            background: "white",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          }}>
            🔍 Search More Hotels
          </Link>
          <Link href="/" style={{
            padding: "13px 24px",
            background: "#1565c0",
            borderRadius: "12px",
            color: "white",
            fontWeight: 700,
            fontSize: "14px",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 4px 15px rgba(21,101,192,0.4)",
            border: "2px solid #1565c0",
          }}>
            🏠 Back to Home
          </Link>
        </div>

        {/* Footer */}
        <p style={{
          textAlign: "center",
          color: "#9ca3af",
          fontSize: "13px",
          marginTop: "20px",
          paddingBottom: "32px",
          lineHeight: 1.6,
        }}>
          Questions? Contact us at{" "}
          <a href="mailto:support@stayeasy.com" style={{ color: "#1565c0", fontWeight: 600 }}>
            support@stayeasy.com
          </a>
          {" "}or call{" "}
          <a href="tel:+18001234567" style={{ color: "#1565c0", fontWeight: 600 }}>
            +1 800 123 4567
          </a>
        </p>
      </div>

      <style>{`
        /* ===== TABLET: ≤ 768px ===== */
        @media (max-width: 768px) {
          .confirmation-layout {
            flex-direction: column !important;
          }
          .desktop-sidebar {
            display: none !important;
          }
          .mobile-sidebar {
            display: flex !important;
          }
        }

        /* ===== MOBILE: ≤ 640px ===== */
        @media (max-width: 640px) {
          .step-label {
            display: none !important;
          }
          .checkin-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}