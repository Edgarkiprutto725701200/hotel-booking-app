"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const bookings = [
  {
    id: "SE-A1B2C3D4",
    hotel: "Grand Royal Hotel",
    location: "Paris, France",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&h=200&fit=crop",
    room: "Deluxe Room",
    checkIn: "2025-02-01",
    checkOut: "2025-02-03",
    guests: 2,
    total: 670,
    status: "confirmed",
    rating: 4.9,
  },
  {
    id: "SE-E5F6G7H8",
    hotel: "Ocean View Resort",
    location: "Bali, Indonesia",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=300&h=200&fit=crop",
    room: "Ocean Suite",
    checkIn: "2025-03-15",
    checkOut: "2025-03-20",
    guests: 2,
    total: 1920,
    status: "upcoming",
    rating: 4.8,
  },
  {
    id: "SE-I9J0K1L2",
    hotel: "Manhattan Luxury Suites",
    location: "New York, USA",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=300&h=200&fit=crop",
    room: "Superior Suite",
    checkIn: "2024-12-10",
    checkOut: "2024-12-12",
    guests: 1,
    total: 798,
    status: "completed",
    rating: 4.7,
  },
  {
    id: "SE-M3N4O5P6",
    hotel: "Sakura Garden Hotel",
    location: "Tokyo, Japan",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=300&h=200&fit=crop",
    room: "Garden Room",
    checkIn: "2024-11-05",
    checkOut: "2024-11-08",
    guests: 2,
    total: 657,
    status: "completed",
    rating: 4.8,
  },
];

const savedHotels = [
  {
    id: 1,
    name: "Grand Royal Hotel",
    location: "Paris, France",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&h=200&fit=crop",
    price: 299,
    rating: 4.9,
  },
  {
    id: 3,
    name: "Manhattan Luxury Suites",
    location: "New York, USA",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=300&h=200&fit=crop",
    price: 349,
    rating: 4.7,
  },
  {
    id: 5,
    name: "Sakura Garden Hotel",
    location: "Tokyo, Japan",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=300&h=200&fit=crop",
    price: 199,
    rating: 4.8,
  },
];

const statusConfig: Record<string, { color: string; bg: string; label: string; icon: string }> = {
  confirmed: { color: "#1565c0", bg: "#e8f0fe", label: "Confirmed", icon: "✅" },
  upcoming: { color: "#7c3aed", bg: "#f5f3ff", label: "Upcoming", icon: "🔜" },
  completed: { color: "#059669", bg: "#f0fdf4", label: "Completed", icon: "🏁" },
  cancelled: { color: "#ef4444", bg: "#fef2f2", label: "Cancelled", icon: "❌" },
};

export default function DashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("overview");
  const [activeBookingFilter, setActiveBookingFilter] = useState("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    country: "United States",
    bio: "Passionate traveler exploring the world one hotel at a time! 🌍",
  });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [savedList, setSavedList] = useState(savedHotels.map((h) => h.id));

  const filteredBookings =
    activeBookingFilter === "all"
      ? bookings
      : bookings.filter((b) => b.status === activeBookingFilter);

  const totalSpent = bookings
    .filter((b) => b.status === "completed")
    .reduce((sum, b) => sum + b.total, 0);

  const handleProfileSave = () => setIsEditingProfile(false);
  const removeSaved = (id: number) => setSavedList((prev) => prev.filter((h) => h !== id));

  const tabs = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "bookings", label: "My Bookings", icon: "🏨" },
    { id: "saved", label: "Saved Hotels", icon: "❤️" },
    { id: "profile", label: "Profile", icon: "👤" },
    { id: "settings", label: "Settings", icon: "⚙️" },
  ];

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", fontFamily: "sans-serif" }}>

      {/* ===== TOP NAV ===== */}
      <div style={{
        background: "linear-gradient(135deg, #1a237e 0%, #1565c0 100%)",
        padding: "14px 0",
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        position: "sticky",
        top: 0,
        zIndex: 200,
      }}>
        <div style={{
          maxWidth: "1200px",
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

          {/* Desktop nav right */}
          <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{ position: "relative" }}>
              <button style={{
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.3)",
                color: "white",
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                cursor: "pointer",
                fontSize: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>🔔</button>
              <div style={{
                position: "absolute",
                top: "-2px",
                right: "-2px",
                width: "16px",
                height: "16px",
                background: "#ff5722",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "10px",
                fontWeight: 700,
                color: "white",
              }}>2</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.2)",
                border: "2px solid rgba(255,255,255,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
              }}>👤</div>
              <div className="nav-user-info">
                <p style={{ margin: 0, fontSize: "14px", fontWeight: 600, color: "white" }}>
                  {profileData.firstName} {profileData.lastName}
                </p>
                <p style={{ margin: 0, fontSize: "11px", color: "rgba(255,255,255,0.7)" }}>Gold Member ⭐</p>
              </div>
            </div>
            <button
              onClick={() => router.push("/")}
              style={{
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.3)",
                color: "white",
                padding: "8px 16px",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: 500,
                whiteSpace: "nowrap",
              }}
            >Sign Out</button>
          </div>

          {/* Mobile: Bell + Hamburger */}
          <div className="nav-mobile" style={{ display: "none", alignItems: "center", gap: "10px" }}>
            <div style={{ position: "relative" }}>
              <button style={{
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.3)",
                color: "white",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                cursor: "pointer",
                fontSize: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>🔔</button>
              <div style={{
                position: "absolute",
                top: "-2px",
                right: "-2px",
                width: "14px",
                height: "14px",
                background: "#ff5722",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "9px",
                fontWeight: 700,
                color: "white",
              }}>2</div>
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.3)",
                color: "white",
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {mobileMenuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* ===== MOBILE SLIDE-DOWN MENU ===== */}
      {mobileMenuOpen && (
        <div style={{
          background: "linear-gradient(135deg, #1a237e 0%, #1565c0 100%)",
          padding: "12px 16px 16px",
          zIndex: 150,
          boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "14px",
            padding: "12px",
            background: "rgba(255,255,255,0.1)",
            borderRadius: "12px",
          }}>
            <div style={{
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.2)",
              border: "2px solid rgba(255,255,255,0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              flexShrink: 0,
            }}>👤</div>
            <div>
              <p style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "white" }}>
                {profileData.firstName} {profileData.lastName}
              </p>
              <p style={{ margin: 0, fontSize: "12px", color: "rgba(255,255,255,0.7)" }}>Gold Member ⭐</p>
            </div>
          </div>

          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              style={{
                width: "100%",
                padding: "13px 16px",
                border: "none",
                borderRadius: "10px",
                background: activeTab === tab.id ? "rgba(255,255,255,0.2)" : "transparent",
                color: "white",
                fontSize: "15px",
                fontWeight: activeTab === tab.id ? 700 : 500,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "4px",
                textAlign: "left",
              }}
            >
              <span>{tab.icon}</span>
              {tab.label}
              {activeTab === tab.id && (
                <span style={{ marginLeft: "auto", fontSize: "12px" }}>●</span>
              )}
            </button>
          ))}

          <div style={{ height: "1px", background: "rgba(255,255,255,0.2)", margin: "10px 0" }} />

          <button
            onClick={() => router.push("/")}
            style={{
              width: "100%",
              padding: "12px 16px",
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "10px",
              background: "rgba(255,255,255,0.1)",
              color: "white",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
              textAlign: "left",
            }}
          >🚪 Sign Out</button>
        </div>
      )}

      {/* ===== MOBILE BOTTOM TAB BAR ===== */}
      <div className="mobile-tab-bar" style={{
        display: "none",
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: "white",
        borderTop: "1px solid #e5e7eb",
        zIndex: 200,
        padding: "6px 0 4px",
        boxShadow: "0 -4px 20px rgba(0,0,0,0.1)",
      }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            style={{
              flex: 1,
              border: "none",
              background: "transparent",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "3px",
              padding: "4px 2px",
            }}
          >
            <span style={{ fontSize: "20px", lineHeight: 1 }}>{tab.icon}</span>
            <span style={{
              fontSize: "10px",
              fontWeight: activeTab === tab.id ? 700 : 400,
              color: activeTab === tab.id ? "#1565c0" : "#9ca3af",
              lineHeight: 1,
            }}>
              {tab.label.split(" ")[0]}
            </span>
            {activeTab === tab.id && (
              <div style={{
                width: "4px",
                height: "4px",
                borderRadius: "50%",
                background: "#1565c0",
              }} />
            )}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px 16px" }}>
        <div className="dashboard-layout" style={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>

          {/* ===== SIDEBAR (Desktop only) ===== */}
          <div className="sidebar" style={{ width: "240px", flexShrink: 0, position: "sticky", top: "80px" }}>
            <div style={{
              background: "white",
              borderRadius: "16px",
              padding: "20px",
              textAlign: "center",
              marginBottom: "12px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}>
              <div style={{
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #1565c0, #1a237e)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "32px",
                margin: "0 auto 12px",
                border: "3px solid #e8f0fe",
              }}>👤</div>
              <h3 style={{ margin: "0 0 4px 0", fontSize: "16px", fontWeight: 700, color: "#1a1a1a" }}>
                {profileData.firstName} {profileData.lastName}
              </h3>
              <p style={{ margin: "0 0 10px 0", fontSize: "12px", color: "#6b7280" }}>
                {profileData.email}
              </p>
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                background: "#fef3c7",
                color: "#92400e",
                fontSize: "12px",
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: "20px",
              }}>⭐ Gold Member</div>
            </div>

            <div style={{
              background: "white",
              borderRadius: "16px",
              padding: "8px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    border: "none",
                    borderRadius: "10px",
                    background: activeTab === tab.id ? "#1565c0" : "transparent",
                    color: activeTab === tab.id ? "white" : "#374151",
                    fontSize: "14px",
                    fontWeight: 600,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "4px",
                    textAlign: "left",
                    transition: "all 0.2s",
                  }}
                >
                  <span>{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>

            <div style={{
              background: "linear-gradient(135deg, #1a237e 0%, #1565c0 100%)",
              borderRadius: "16px",
              padding: "16px",
              marginTop: "12px",
              boxShadow: "0 4px 15px rgba(21,101,192,0.3)",
            }}>
              <p style={{ margin: "0 0 12px 0", fontSize: "13px", fontWeight: 700, color: "rgba(255,255,255,0.8)" }}>
                YOUR STATS
              </p>
              {[
                { label: "Total Bookings", value: bookings.length },
                { label: "Countries Visited", value: 4 },
                { label: "Total Spent", value: "$" + totalSpent.toLocaleString() },
                { label: "Loyalty Points", value: "2,450 pts" },
              ].map((stat) => (
                <div key={stat.label} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "8px",
                }}>
                  <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)" }}>{stat.label}</span>
                  <span style={{ fontSize: "13px", fontWeight: 700, color: "white" }}>{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ===== MAIN CONTENT ===== */}
          <div style={{ flex: 1, minWidth: 0 }}>

            {/* ======================== OVERVIEW TAB ======================== */}
            {activeTab === "overview" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

                {/* Welcome Banner */}
                <div style={{
                  background: "linear-gradient(135deg, #1a237e 0%, #1565c0 100%)",
                  borderRadius: "16px",
                  padding: "20px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  boxShadow: "0 4px 15px rgba(21,101,192,0.3)",
                  flexWrap: "wrap",
                  gap: "14px",
                }}>
                  <div>
                    <h2 style={{ margin: "0 0 6px 0", fontSize: "20px", fontWeight: 800, color: "white" }}>
                      Welcome back, {profileData.firstName}! 👋
                    </h2>
                    <p style={{ margin: 0, fontSize: "14px", color: "rgba(255,255,255,0.8)" }}>
                      You have {bookings.filter((b) => b.status === "upcoming").length} upcoming trip
                      {bookings.filter((b) => b.status === "upcoming").length !== 1 ? "s" : ""}
                    </p>
                  </div>
                  <Link href="/search" style={{
                    background: "white",
                    color: "#1565c0",
                    fontWeight: 700,
                    fontSize: "14px",
                    padding: "11px 18px",
                    borderRadius: "12px",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}>
                    🔍 Book a Hotel
                  </Link>
                </div>

                {/* Stats Cards */}
                <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
                  {[
                    { icon: "🏨", label: "Total Bookings", value: bookings.length, color: "#1565c0", bg: "#e8f0fe" },
                    { icon: "✅", label: "Confirmed", value: bookings.filter((b) => b.status === "confirmed").length, color: "#059669", bg: "#f0fdf4" },
                    { icon: "🔜", label: "Upcoming", value: bookings.filter((b) => b.status === "upcoming").length, color: "#7c3aed", bg: "#f5f3ff" },
                    { icon: "💰", label: "Total Spent", value: "$" + totalSpent.toLocaleString(), color: "#ff5722", bg: "#fff8f5" },
                  ].map((stat) => (
                    <div key={stat.label} style={{
                      background: "white",
                      borderRadius: "14px",
                      padding: "14px",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                    }}>
                      <div style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "10px",
                        background: stat.bg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "18px",
                        marginBottom: "10px",
                      }}>{stat.icon}</div>
                      <p style={{ margin: "0 0 2px 0", fontSize: "18px", fontWeight: 800, color: stat.color }}>
                        {stat.value}
                      </p>
                      <p style={{ margin: 0, fontSize: "11px", color: "#6b7280" }}>{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Upcoming Trip */}
                {bookings.filter((b) => b.status === "upcoming").map((booking) => (
                  <div key={booking.id} style={{
                    background: "white",
                    borderRadius: "16px",
                    overflow: "hidden",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  }}>
                    <div style={{
                      padding: "14px 18px",
                      borderBottom: "1px solid #f3f4f6",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}>
                      <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#1a1a1a" }}>
                        🔜 Next Upcoming Trip
                      </h3>
                      <span style={{
                        background: "#f5f3ff",
                        color: "#7c3aed",
                        fontSize: "12px",
                        fontWeight: 700,
                        padding: "4px 12px",
                        borderRadius: "20px",
                      }}>Upcoming</span>
                    </div>
                    <div className="upcoming-card" style={{ display: "flex" }}>
                      <img
                        src={booking.image}
                        alt={booking.hotel}
                        className="upcoming-img"
                        style={{ width: "180px", height: "150px", objectFit: "cover", flexShrink: 0 }}
                      />
                      <div style={{ padding: "14px 16px", flex: 1, minWidth: 0 }}>
                        <h4 style={{ margin: "0 0 4px 0", fontSize: "16px", fontWeight: 700, color: "#1a1a1a" }}>
                          {booking.hotel}
                        </h4>
                        <p style={{ margin: "0 0 10px 0", fontSize: "13px", color: "#6b7280" }}>
                          📍 {booking.location}
                        </p>
                        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                          {[
                            { label: "Check-in", value: new Date(booking.checkIn).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) },
                            { label: "Check-out", value: new Date(booking.checkOut).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) },
                            { label: "Room", value: booking.room },
                            { label: "Guests", value: `${booking.guests} Guests` },
                          ].map((item) => (
                            <div key={item.label}>
                              <p style={{ margin: 0, fontSize: "11px", color: "#9ca3af" }}>{item.label}</p>
                              <p style={{ margin: 0, fontSize: "13px", fontWeight: 600, color: "#374151" }}>{item.value}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="upcoming-price" style={{
                        padding: "14px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end",
                        justifyContent: "space-between",
                        flexShrink: 0,
                      }}>
                        <p style={{ margin: 0, fontSize: "20px", fontWeight: 800, color: "#1565c0" }}>
                          ${booking.total}
                        </p>
                        <button style={{
                          background: "#1565c0",
                          color: "white",
                          border: "none",
                          padding: "9px 14px",
                          borderRadius: "10px",
                          fontSize: "13px",
                          fontWeight: 600,
                          cursor: "pointer",
                          whiteSpace: "nowrap",
                        }}>View Details →</button>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Recent Bookings */}
                <div style={{
                  background: "white",
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                }}>
                  <div style={{
                    padding: "14px 18px",
                    borderBottom: "1px solid #f3f4f6",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}>
                    <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#1a1a1a" }}>
                      🕐 Recent Bookings
                    </h3>
                    <button
                      onClick={() => setActiveTab("bookings")}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#1565c0",
                        fontSize: "13px",
                        fontWeight: 600,
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                      }}
                    >View All →</button>
                  </div>
                  {bookings.slice(0, 3).map((booking, i) => {
                    const status = statusConfig[booking.status];
                    return (
                      <div key={booking.id} style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "12px 18px",
                        borderBottom: i < 2 ? "1px solid #f9fafb" : "none",
                      }}>
                        <img
                          src={booking.image}
                          alt={booking.hotel}
                          style={{ width: "46px", height: "46px", borderRadius: "10px", objectFit: "cover", flexShrink: 0 }}
                        />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p style={{ margin: "0 0 2px 0", fontSize: "14px", fontWeight: 700, color: "#1a1a1a", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {booking.hotel}
                          </p>
                          <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
                            {new Date(booking.checkIn).toLocaleDateString("en-US", { month: "short", day: "numeric" })} →{" "}
                            {new Date(booking.checkOut).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                          </p>
                        </div>
                        <span style={{
                          background: status.bg,
                          color: status.color,
                          fontSize: "11px",
                          fontWeight: 700,
                          padding: "4px 8px",
                          borderRadius: "20px",
                          whiteSpace: "nowrap",
                          flexShrink: 0,
                        }}>{status.icon} {status.label}</span>
                        <span style={{ fontSize: "14px", fontWeight: 700, color: "#374151", flexShrink: 0 }}>
                          ${booking.total}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ======================== BOOKINGS TAB ======================== */}
            {activeTab === "bookings" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "18px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                }}>
                  <h2 style={{ margin: "0 0 14px 0", fontSize: "18px", fontWeight: 700, color: "#1a1a1a" }}>
                    🏨 My Bookings
                  </h2>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {["all", "confirmed", "upcoming", "completed", "cancelled"].map((filter) => (
                      <button
                        key={filter}
                        onClick={() => setActiveBookingFilter(filter)}
                        style={{
                          padding: "7px 14px",
                          border: "none",
                          borderRadius: "20px",
                          background: activeBookingFilter === filter ? "#1565c0" : "#f3f4f6",
                          color: activeBookingFilter === filter ? "white" : "#374151",
                          fontSize: "13px",
                          fontWeight: 600,
                          cursor: "pointer",
                          textTransform: "capitalize",
                          transition: "all 0.2s",
                        }}
                      >
                        {filter === "all" ? `All (${bookings.length})` : `${statusConfig[filter]?.icon || ""} ${filter}`}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredBookings.length === 0 ? (
                  <div style={{
                    background: "white",
                    borderRadius: "16px",
                    padding: "50px 20px",
                    textAlign: "center",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  }}>
                    <p style={{ fontSize: "36px", margin: "0 0 12px 0" }}>🏨</p>
                    <p style={{ fontSize: "16px", fontWeight: 600, color: "#374151", margin: "0 0 8px 0" }}>
                      No bookings found
                    </p>
                    <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
                      Try a different filter or book your next adventure!
                    </p>
                  </div>
                ) : (
                  filteredBookings.map((booking) => {
                    const status = statusConfig[booking.status];
                    return (
                      <div key={booking.id} style={{
                        background: "white",
                        borderRadius: "16px",
                        overflow: "hidden",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                      }}>
                        <div className="booking-card" style={{ display: "flex" }}>
                          <img
                            src={booking.image}
                            alt={booking.hotel}
                            className="booking-img"
                            style={{ width: "200px", height: "auto", objectFit: "cover", flexShrink: 0 }}
                          />
                          <div style={{ flex: 1, padding: "16px", minWidth: 0 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px", gap: "8px" }}>
                              <div style={{ minWidth: 0 }}>
                                <h3 style={{ margin: "0 0 4px 0", fontSize: "16px", fontWeight: 700, color: "#1a1a1a", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                  {booking.hotel}
                                </h3>
                                <p style={{ margin: 0, fontSize: "13px", color: "#6b7280" }}>
                                  📍 {booking.location}
                                </p>
                              </div>
                              <span style={{
                                background: status.bg,
                                color: status.color,
                                fontSize: "11px",
                                fontWeight: 700,
                                padding: "5px 10px",
                                borderRadius: "20px",
                                flexShrink: 0,
                                whiteSpace: "nowrap",
                              }}>{status.icon} {status.label}</span>
                            </div>

                            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "12px" }}>
                              {[
                                { label: "Ref", value: booking.id },
                                { label: "Room", value: booking.room },
                                { label: "Check-in", value: new Date(booking.checkIn).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) },
                                { label: "Check-out", value: new Date(booking.checkOut).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) },
                                { label: "Guests", value: `${booking.guests}` },
                              ].map((item) => (
                                <div key={item.label}>
                                  <p style={{ margin: 0, fontSize: "11px", color: "#9ca3af" }}>{item.label}</p>
                                  <p style={{ margin: 0, fontSize: "12px", fontWeight: 600, color: "#374151" }}>{item.value}</p>
                                </div>
                              ))}
                            </div>

                            <div style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              paddingTop: "10px",
                              borderTop: "1px solid #f3f4f6",
                              flexWrap: "wrap",
                              gap: "8px",
                            }}>
                              <span style={{ fontSize: "17px", fontWeight: 800, color: "#1565c0" }}>
                                ${booking.total}
                              </span>
                              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                                {booking.status === "completed" && (
                                  <button style={{
                                    padding: "7px 12px",
                                    border: "1px solid #e5e7eb",
                                    borderRadius: "8px",
                                    background: "white",
                                    fontSize: "12px",
                                    fontWeight: 600,
                                    color: "#374151",
                                    cursor: "pointer",
                                  }}>⭐ Review</button>
                                )}
                                {(booking.status === "confirmed" || booking.status === "upcoming") && (
                                  <button style={{
                                    padding: "7px 12px",
                                    border: "1px solid #fecaca",
                                    borderRadius: "8px",
                                    background: "#fff5f5",
                                    fontSize: "12px",
                                    fontWeight: 600,
                                    color: "#ef4444",
                                    cursor: "pointer",
                                  }}>Cancel</button>
                                )}
                                <button style={{
                                  padding: "7px 12px",
                                  border: "none",
                                  borderRadius: "8px",
                                  background: "#1565c0",
                                  fontSize: "12px",
                                  fontWeight: 600,
                                  color: "white",
                                  cursor: "pointer",
                                }}>Details →</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {/* ======================== SAVED HOTELS TAB ======================== */}
            {activeTab === "saved" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "18px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                }}>
                  <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "#1a1a1a" }}>
                    ❤️ Saved Hotels
                  </h2>
                  <p style={{ margin: "4px 0 0 0", fontSize: "14px", color: "#6b7280" }}>
                    {savedList.length} hotel{savedList.length !== 1 ? "s" : ""} saved
                  </p>
                </div>

                {savedList.length === 0 ? (
                  <div style={{
                    background: "white",
                    borderRadius: "16px",
                    padding: "50px 20px",
                    textAlign: "center",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  }}>
                    <p style={{ fontSize: "36px", margin: "0 0 12px 0" }}>🤍</p>
                    <p style={{ fontSize: "16px", fontWeight: 600, color: "#374151", margin: "0 0 8px 0" }}>
                      No saved hotels yet
                    </p>
                    <Link href="/search" style={{ color: "#1565c0", fontWeight: 600, fontSize: "14px" }}>
                      Browse hotels →
                    </Link>
                  </div>
                ) : (
                  <div className="saved-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px" }}>
                    {savedHotels.filter((h) => savedList.includes(h.id)).map((hotel) => (
                      <div key={hotel.id} style={{
                        background: "white",
                        borderRadius: "16px",
                        overflow: "hidden",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                      }}>
                        <div style={{ position: "relative" }}>
                          <img
                            src={hotel.image}
                            alt={hotel.name}
                            style={{ width: "100%", height: "155px", objectFit: "cover", display: "block" }}
                          />
                          <button
                            onClick={() => removeSaved(hotel.id)}
                            style={{
                              position: "absolute",
                              top: "10px",
                              right: "10px",
                              background: "white",
                              border: "none",
                              borderRadius: "50%",
                              width: "32px",
                              height: "32px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              cursor: "pointer",
                              fontSize: "16px",
                              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                            }}
                          >❤️</button>
                        </div>
                        <div style={{ padding: "14px" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "4px", gap: "8px" }}>
                            <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#1a1a1a" }}>
                              {hotel.name}
                            </h3>
                            <span style={{
                              background: "#1565c0",
                              color: "white",
                              fontSize: "11px",
                              fontWeight: 700,
                              padding: "2px 8px",
                              borderRadius: "6px",
                              flexShrink: 0,
                            }}>⭐ {hotel.rating}</span>
                          </div>
                          <p style={{ margin: "0 0 12px 0", fontSize: "13px", color: "#6b7280" }}>
                            📍 {hotel.location}
                          </p>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <div>
                              <span style={{ fontSize: "17px", fontWeight: 800, color: "#1565c0" }}>${hotel.price}</span>
                              <span style={{ fontSize: "12px", color: "#6b7280" }}>/night</span>
                            </div>
                            <Link href={`/hotel/${hotel.id}`} style={{
                              background: "#1565c0",
                              color: "white",
                              fontWeight: 600,
                              fontSize: "13px",
                              padding: "7px 14px",
                              borderRadius: "8px",
                              textDecoration: "none",
                            }}>View →</Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ======================== PROFILE TAB ======================== */}
            {activeTab === "profile" && (
              <div style={{
                background: "white",
                borderRadius: "16px",
                padding: "22px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              }}>
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                  gap: "12px",
                  flexWrap: "wrap",
                }}>
                  <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "#1a1a1a" }}>
                    👤 My Profile
                  </h2>
                  <button
                    onClick={() => isEditingProfile ? handleProfileSave() : setIsEditingProfile(true)}
                    style={{
                      background: isEditingProfile ? "#059669" : "#1565c0",
                      color: "white",
                      border: "none",
                      padding: "10px 18px",
                      borderRadius: "10px",
                      fontSize: "14px",
                      fontWeight: 600,
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {isEditingProfile ? "✅ Save Changes" : "✏️ Edit Profile"}
                  </button>
                </div>

                <div style={{ textAlign: "center", marginBottom: "24px" }}>
                  <div style={{
                    width: "84px",
                    height: "84px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #1565c0, #1a237e)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "38px",
                    margin: "0 auto 12px",
                    border: "4px solid #e8f0fe",
                  }}>👤</div>
                  {isEditingProfile && (
                    <button style={{
                      background: "none",
                      border: "1px solid #e5e7eb",
                      padding: "6px 16px",
                      borderRadius: "20px",
                      fontSize: "13px",
                      color: "#374151",
                      cursor: "pointer",
                      fontWeight: 500,
                    }}>📷 Change Photo</button>
                  )}
                </div>

                <div className="profile-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                  {[
                    { key: "firstName", label: "First Name", type: "text" },
                    { key: "lastName", label: "Last Name", type: "text" },
                    { key: "email", label: "Email Address", type: "email" },
                    { key: "phone", label: "Phone Number", type: "tel" },
                    { key: "country", label: "Country", type: "text" },
                  ].map((field) => (
                    <div key={field.key}>
                      <label style={{
                        display: "block",
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#374151",
                        marginBottom: "6px",
                      }}>{field.label}</label>
                      <input
                        type={field.type}
                        value={profileData[field.key as keyof typeof profileData] as string}
                        onChange={(e) => setProfileData({ ...profileData, [field.key]: e.target.value })}
                        disabled={!isEditingProfile}
                        style={{
                          width: "100%",
                          padding: "10px 14px",
                          border: "1px solid #e5e7eb",
                          borderRadius: "10px",
                          fontSize: "14px",
                          background: isEditingProfile ? "#f9fafb" : "#f3f4f6",
                          color: "#374151",
                          outline: "none",
                          boxSizing: "border-box",
                          cursor: isEditingProfile ? "text" : "default",
                        }}
                      />
                    </div>
                  ))}

                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={{
                      display: "block",
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#374151",
                      marginBottom: "6px",
                    }}>Bio</label>
                    <textarea
                      value={profileData.bio}
                      onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                      disabled={!isEditingProfile}
                      rows={3}
                      style={{
                        width: "100%",
                        padding: "10px 14px",
                        border: "1px solid #e5e7eb",
                        borderRadius: "10px",
                        fontSize: "14px",
                        background: isEditingProfile ? "#f9fafb" : "#f3f4f6",
                        color: "#374151",
                        outline: "none",
                        boxSizing: "border-box",
                        resize: "vertical",
                        fontFamily: "sans-serif",
                        cursor: isEditingProfile ? "text" : "default",
                      }}
                    />
                  </div>
                </div>

                <div style={{
                  marginTop: "20px",
                  padding: "14px",
                  background: "linear-gradient(135deg, #fef3c7, #fde68a)",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  border: "1px solid #fcd34d",
                  flexWrap: "wrap",
                }}>
                  <span style={{ fontSize: "30px" }}>⭐</span>
                  <div style={{ flex: 1, minWidth: "140px" }}>
                    <p style={{ margin: 0, fontWeight: 700, fontSize: "15px", color: "#92400e" }}>Gold Member</p>
                    <p style={{ margin: 0, fontSize: "12px", color: "#78350f" }}>
                      2,450 loyalty points · Next tier: Platinum at 5,000 pts
                    </p>
                  </div>
                  <div style={{ flexShrink: 0 }}>
                    <div style={{
                      width: "100px",
                      height: "6px",
                      background: "#fde68a",
                      borderRadius: "10px",
                      overflow: "hidden",
                      border: "1px solid #fcd34d",
                    }}>
                      <div style={{ width: "49%", height: "100%", background: "#f59e0b", borderRadius: "10px" }} />
                    </div>
                    <p style={{ margin: "4px 0 0 0", fontSize: "11px", color: "#92400e", textAlign: "right" }}>
                      49% to Platinum
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* ======================== SETTINGS TAB ======================== */}
            {activeTab === "settings" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "20px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                }}>
                  <h3 style={{ margin: "0 0 18px 0", fontSize: "16px", fontWeight: 700, color: "#1a1a1a" }}>
                    🔔 Notification Preferences
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    {[
                      { label: "Booking Confirmations", desc: "Get notified when bookings are confirmed", enabled: true },
                      { label: "Price Alerts", desc: "Alerts when saved hotel prices drop", enabled: true },
                      { label: "Promotional Offers", desc: "Special deals and exclusive discounts", enabled: false },
                      { label: "Travel Reminders", desc: "Reminders before your check-in date", enabled: true },
                      { label: "Newsletter", desc: "Weekly travel inspiration and tips", enabled: false },
                    ].map((item, i) => (
                      <div key={i} style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        paddingBottom: "14px",
                        borderBottom: i < 4 ? "1px solid #f3f4f6" : "none",
                        gap: "12px",
                      }}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p style={{ margin: 0, fontSize: "14px", fontWeight: 600, color: "#374151" }}>
                            {item.label}
                          </p>
                          <p style={{ margin: 0, fontSize: "12px", color: "#9ca3af" }}>{item.desc}</p>
                        </div>
                        <div style={{
                          width: "44px",
                          height: "24px",
                          borderRadius: "12px",
                          background: item.enabled ? "#1565c0" : "#e5e7eb",
                          position: "relative",
                          cursor: "pointer",
                          flexShrink: 0,
                        }}>
                          <div style={{
                            width: "18px",
                            height: "18px",
                            borderRadius: "50%",
                            background: "white",
                            position: "absolute",
                            top: "3px",
                            left: item.enabled ? "23px" : "3px",
                            transition: "left 0.2s",
                            boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
                          }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "20px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                }}>
                  <h3 style={{ margin: "0 0 18px 0", fontSize: "16px", fontWeight: 700, color: "#1a1a1a" }}>
                    🔒 Security
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {[
                      { label: "Change Password", icon: "🔑" },
                      { label: "Two-Factor Authentication", icon: "📱" },
                      { label: "Connected Accounts", icon: "🔗" },
                      { label: "Login History", icon: "📋" },
                    ].map((item) => (
                      <button key={item.label} style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "13px 14px",
                        border: "1px solid #e5e7eb",
                        borderRadius: "12px",
                        background: "white",
                        cursor: "pointer",
                        width: "100%",
                      }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <span style={{ fontSize: "18px" }}>{item.icon}</span>
                          <span style={{ fontSize: "14px", fontWeight: 600, color: "#374151" }}>{item.label}</span>
                        </div>
                        <span style={{ color: "#9ca3af", fontSize: "16px" }}>›</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "20px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  border: "1px solid #fecaca",
                }}>
                  <h3 style={{ margin: "0 0 14px 0", fontSize: "16px", fontWeight: 700, color: "#ef4444" }}>
                    ⚠️ Danger Zone
                  </h3>
                  <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                    <button style={{
                      padding: "10px 18px",
                      border: "1px solid #fecaca",
                      borderRadius: "10px",
                      background: "#fff5f5",
                      color: "#ef4444",
                      fontSize: "14px",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}>Deactivate Account</button>
                    <button style={{
                      padding: "10px 18px",
                      border: "none",
                      borderRadius: "10px",
                      background: "#ef4444",
                      color: "white",
                      fontSize: "14px",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}>Delete Account</button>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom padding for mobile tab bar */}
            <div className="mobile-bottom-space" style={{ display: "none", height: "80px" }} />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 900px) {
          .sidebar { display: none !important; }
          .dashboard-layout { gap: 0 !important; }
          .nav-desktop { display: flex !important; }
          .nav-mobile { display: none !important; }
        }
        @media (max-width: 640px) {
          .nav-desktop { display: none !important; }
          .nav-mobile { display: flex !important; }
          .sidebar { display: none !important; }
          .mobile-tab-bar { display: flex !important; }
          .mobile-bottom-space { display: block !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .saved-grid { grid-template-columns: 1fr !important; }
          .profile-grid { grid-template-columns: 1fr !important; }
          .booking-card { flex-direction: column !important; }
          .booking-img { width: 100% !important; height: 180px !important; }
          .upcoming-card { flex-direction: column !important; }
          .upcoming-img { width: 100% !important; height: 180px !important; }
          .upcoming-price {
            flex-direction: row !important;
            align-items: center !important;
            justify-content: space-between !important;
            padding: 12px 16px !important;
            border-top: 1px solid #f3f4f6 !important;
          }
          .nav-user-info { display: none !important; }
        }
        @media (max-width: 380px) {
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
          .saved-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}