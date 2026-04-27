"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const hotelData: Record<string, {
  id: number;
  name: string;
  location: string;
  rating: number;
  reviews: number;
  price: number;
  originalPrice: number;
  stars: number;
  badge: string;
  badgeColor: string;
  description: string;
  images: string[];
  amenities: string[];
  highlights: string[];
  rooms: {
    id: number;
    name: string;
    price: number;
    originalPrice: number;
    size: string;
    beds: string;
    guests: number;
    image: string;
    features: string[];
  }[];
  reviews_list: {
    id: number;
    name: string;
    avatar: string;
    rating: number;
    date: string;
    comment: string;
    country: string;
  }[];
}> = {
  "1": {
    id: 1,
    name: "Grand Royal Hotel",
    location: "Paris, France",
    rating: 4.9,
    reviews: 2847,
    price: 299,
    originalPrice: 399,
    stars: 5,
    badge: "Best Seller",
    badgeColor: "#ff5722",
    description: "Experience luxury at its finest at the Grand Royal Hotel, nestled in the heart of Paris. With breathtaking views of the Eiffel Tower and world-class amenities, this iconic property offers an unforgettable stay. Our dedicated staff ensures every moment of your visit exceeds expectations.",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=500&fit=crop",
    ],
    amenities: ["WiFi", "Pool", "Spa", "Restaurant", "Gym", "Bar", "Parking", "Room Service", "Concierge", "Laundry"],
    highlights: [
      "🗼 Eiffel Tower view from rooms",
      "🍳 Free breakfast included",
      "🚗 Free airport transfer",
      "🔄 Free cancellation",
      "💆 Complimentary spa access",
    ],
    rooms: [
      {
        id: 1,
        name: "Deluxe Room",
        price: 299,
        originalPrice: 399,
        size: "35m²",
        beds: "1 King Bed",
        guests: 2,
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=250&fit=crop",
        features: ["City View", "Free WiFi", "Air Conditioning", "Mini Bar"],
      },
      {
        id: 2,
        name: "Superior Suite",
        price: 499,
        originalPrice: 649,
        size: "55m²",
        beds: "1 King Bed + Sofa",
        guests: 3,
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&h=250&fit=crop",
        features: ["Eiffel View", "Free WiFi", "Jacuzzi", "Living Room", "Mini Bar"],
      },
      {
        id: 3,
        name: "Presidential Suite",
        price: 899,
        originalPrice: 1199,
        size: "120m²",
        beds: "2 King Beds",
        guests: 4,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&h=250&fit=crop",
        features: ["Panoramic View", "Private Pool", "Butler Service", "Kitchen", "Dining Room"],
      },
    ],
    reviews_list: [
      {
        id: 1,
        name: "Sarah Johnson",
        avatar: "👩",
        rating: 5,
        date: "December 2024",
        comment: "Absolutely stunning hotel! The views of the Eiffel Tower were breathtaking. Staff was incredibly helpful and the breakfast was amazing. Will definitely come back!",
        country: "🇺🇸 United States",
      },
      {
        id: 2,
        name: "Marco Rossi",
        avatar: "👨",
        rating: 5,
        date: "November 2024",
        comment: "Perfect location, perfect service, perfect stay. The spa was incredible and the restaurant serves the best French cuisine I've ever had.",
        country: "🇮🇹 Italy",
      },
      {
        id: 3,
        name: "Emma Wilson",
        avatar: "👩",
        rating: 4,
        date: "October 2024",
        comment: "Beautiful hotel with amazing amenities. The room was spacious and clean. Only minor issue was the checkout process took a bit long.",
        country: "🇬🇧 United Kingdom",
      },
    ],
  },
  "2": {
    id: 2,
    name: "Ocean View Resort",
    location: "Bali, Indonesia",
    rating: 4.8,
    reviews: 1923,
    price: 189,
    originalPrice: 259,
    stars: 5,
    badge: "Top Rated",
    badgeColor: "#1565c0",
    description: "Discover paradise at Ocean View Resort in Bali. Surrounded by lush tropical gardens and stunning ocean views, this resort offers a perfect blend of luxury and nature. Enjoy world-class dining, a pristine private beach, and rejuvenating spa treatments.",
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1540541338537-71a7d80e1e6f?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop",
    ],
    amenities: ["WiFi", "Pool", "Beach", "Spa", "Restaurant", "Bar", "Yoga", "Diving", "Parking", "Room Service"],
    highlights: [
      "🏖️ Private beach access",
      "🌅 Stunning sunset views",
      "🍳 Free breakfast included",
      "🔄 Free cancellation",
      "🤿 Complimentary diving lesson",
    ],
    rooms: [
      {
        id: 1,
        name: "Garden Villa",
        price: 189,
        originalPrice: 259,
        size: "45m²",
        beds: "1 King Bed",
        guests: 2,
        image: "https://images.unsplash.com/photo-1540541338537-71a7d80e1e6f?w=400&h=250&fit=crop",
        features: ["Garden View", "Private Terrace", "Free WiFi", "Outdoor Shower"],
      },
      {
        id: 2,
        name: "Ocean Suite",
        price: 349,
        originalPrice: 459,
        size: "70m²",
        beds: "1 King Bed",
        guests: 2,
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=250&fit=crop",
        features: ["Ocean View", "Infinity Pool", "Free WiFi", "Living Area", "Mini Bar"],
      },
      {
        id: 3,
        name: "Beach House",
        price: 599,
        originalPrice: 799,
        size: "150m²",
        beds: "2 King Beds",
        guests: 4,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=250&fit=crop",
        features: ["Beachfront", "Private Pool", "Full Kitchen", "Butler Service", "Dining Area"],
      },
    ],
    reviews_list: [
      {
        id: 1,
        name: "Yuki Tanaka",
        avatar: "👩",
        rating: 5,
        date: "December 2024",
        comment: "This resort is pure paradise! The beach is pristine, the staff incredibly welcoming, and the food is outstanding. My best vacation ever!",
        country: "🇯🇵 Japan",
      },
      {
        id: 2,
        name: "David Chen",
        avatar: "👨",
        rating: 5,
        date: "November 2024",
        comment: "Absolutely magical place. Woke up every morning to the sound of waves. The infinity pool is stunning and the spa treatments are heavenly.",
        country: "🇸🇬 Singapore",
      },
      {
        id: 3,
        name: "Lisa Mueller",
        avatar: "👩",
        rating: 4,
        date: "October 2024",
        comment: "Beautiful resort with amazing views. The diving lesson was a highlight. Food could be a bit more varied but overall an incredible stay.",
        country: "🇩🇪 Germany",
      },
    ],
  },
};

const defaultHotel = hotelData["1"];

const amenityIcons: Record<string, string> = {
  WiFi: "📶", Pool: "🏊", Spa: "💆", Restaurant: "🍽️",
  Gym: "💪", Beach: "🏖️", Bar: "🍸", Parking: "🚗",
  "Room Service": "🛎️", Concierge: "🎩", Laundry: "👔",
  Yoga: "🧘", Diving: "🤿", Kitchen: "🍳",
};

export default function HotelDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { id } = React.use(params);
  const hotel = hotelData[id] || defaultHotel;

  const [activeImage, setActiveImage] = useState(0);

  // ✅ FIX: Auto-select first room by default
  const [selectedRoom, setSelectedRoom] = useState<number>(hotel.rooms[0].id);

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [activeTab, setActiveTab] = useState("overview");

  const nights =
    checkIn && checkOut
      ? Math.max(1, Math.ceil(
          (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)
        ))
      : 1;

  const selectedRoomData = hotel.rooms.find((r) => r.id === selectedRoom) || hotel.rooms[0];
  const totalPrice = selectedRoomData.price * nights;

  // ✅ FIX: No alert, always has a room selected
  const handleBookNow = () => {
    router.push(
      "/booking/" + hotel.id +
      "?room=" + selectedRoom +
      "&checkIn=" + checkIn +
      "&checkOut=" + checkOut +
      "&guests=" + guests
    );
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", fontFamily: "sans-serif" }}>

      {/* ===== TOP NAV ===== */}
      <div style={{
        background: "linear-gradient(135deg, #1a237e 0%, #1565c0 100%)",
        padding: "16px 0",
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <span style={{ fontSize: "22px", fontWeight: 800 }}>
              <span style={{ color: "white" }}>Stay</span>
              <span style={{ color: "#ff5722" }}>Easy</span>
            </span>
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button
              onClick={() => router.back()}
              style={{
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.3)",
                color: "white",
                padding: "8px 14px",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: 500,
              }}
            >← Back</button>
            <Link href="/signin" style={{
              color: "white", textDecoration: "none",
              fontSize: "14px", fontWeight: 500,
            }}>Sign In</Link>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px 16px" }}>

        {/* Breadcrumb */}
        <div style={{
          display: "flex", alignItems: "center", gap: "8px",
          marginBottom: "16px", fontSize: "13px", color: "#6b7280", flexWrap: "wrap",
        }}>
          <Link href="/" style={{ color: "#1565c0", textDecoration: "none" }}>Home</Link>
          <span>›</span>
          <Link href="/search" style={{ color: "#1565c0", textDecoration: "none" }}>Search</Link>
          <span>›</span>
          <span style={{ color: "#374151", fontWeight: 500 }}>{hotel.name}</span>
        </div>

        {/* ===== MAIN LAYOUT ===== */}
        <div className="hotel-detail-layout" style={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>

          {/* ===== LEFT COLUMN ===== */}
          <div style={{ flex: 1, minWidth: 0 }}>

            {/* Hotel Header */}
            <div style={{
              background: "white", borderRadius: "16px", padding: "20px",
              marginBottom: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}>
              <div style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "flex-start", flexWrap: "wrap", gap: "12px",
              }}>
                <div>
                  <div style={{ display: "flex", gap: "2px", marginBottom: "8px", flexWrap: "wrap", alignItems: "center" }}>
                    {Array.from({ length: hotel.stars }).map((_, i) => (
                      <span key={i} style={{ color: "#f59e0b", fontSize: "16px" }}>★</span>
                    ))}
                    {hotel.badge && (
                      <span style={{
                        marginLeft: "8px", background: hotel.badgeColor, color: "white",
                        fontSize: "11px", fontWeight: 700, padding: "2px 10px", borderRadius: "20px",
                      }}>{hotel.badge}</span>
                    )}
                  </div>
                  <h1 style={{ fontSize: "clamp(20px, 4vw, 28px)", fontWeight: 800, color: "#1a1a1a", margin: "0 0 8px 0" }}>
                    {hotel.name}
                  </h1>
                  <p style={{ color: "#6b7280", fontSize: "14px", margin: 0 }}>📍 {hotel.location}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", justifyContent: "flex-end" }}>
                    <div style={{
                      background: "#1565c0", color: "white", fontWeight: 700,
                      fontSize: "16px", padding: "6px 12px", borderRadius: "10px",
                    }}>{hotel.rating}</div>
                    <div>
                      <p style={{ margin: 0, fontWeight: 700, fontSize: "14px", color: "#1a1a1a" }}>
                        {hotel.rating >= 4.8 ? "Exceptional" : "Excellent"}
                      </p>
                      <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
                        {hotel.reviews.toLocaleString()} reviews
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Image Gallery */}
            <div style={{
              background: "white", borderRadius: "16px", overflow: "hidden",
              marginBottom: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}>
              <div style={{ position: "relative" }}>
                <img
                  src={hotel.images[activeImage]}
                  alt={hotel.name}
                  style={{
                    width: "100%",
                    height: "clamp(220px, 40vw, 420px)",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <div style={{
                  position: "absolute", bottom: "12px", right: "12px",
                  background: "rgba(0,0,0,0.6)", color: "white",
                  fontSize: "12px", fontWeight: 600, padding: "4px 10px", borderRadius: "20px",
                }}>
                  📷 {activeImage + 1} / {hotel.images.length}
                </div>
                <button
                  onClick={() => setActiveImage(prev => prev === 0 ? hotel.images.length - 1 : prev - 1)}
                  style={{
                    position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)",
                    background: "rgba(255,255,255,0.9)", border: "none", borderRadius: "50%",
                    width: "36px", height: "36px", cursor: "pointer", fontSize: "18px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                  }}
                >‹</button>
                <button
                  onClick={() => setActiveImage(prev => prev === hotel.images.length - 1 ? 0 : prev + 1)}
                  style={{
                    position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)",
                    background: "rgba(255,255,255,0.9)", border: "none", borderRadius: "50%",
                    width: "36px", height: "36px", cursor: "pointer", fontSize: "18px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                  }}
                >›</button>
              </div>

              {/* Thumbnails */}
              <div style={{ display: "flex", gap: "8px", padding: "10px", overflowX: "auto" }}>
                {hotel.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={"View " + (i + 1)}
                    onClick={() => setActiveImage(i)}
                    style={{
                      width: "80px", height: "55px", objectFit: "cover",
                      borderRadius: "8px", cursor: "pointer", flexShrink: 0,
                      border: activeImage === i ? "3px solid #1565c0" : "3px solid transparent",
                      opacity: activeImage === i ? 1 : 0.7,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Tabs */}
            <div style={{
              background: "white", borderRadius: "16px", overflow: "hidden",
              marginBottom: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}>
              <div style={{ display: "flex", borderBottom: "2px solid #f3f4f6", overflowX: "auto" }}>
                {["overview", "rooms", "amenities", "reviews"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                      flex: 1, padding: "14px 8px", border: "none", background: "none",
                      fontSize: "13px", fontWeight: 600, cursor: "pointer",
                      color: activeTab === tab ? "#1565c0" : "#6b7280",
                      borderBottom: activeTab === tab ? "3px solid #1565c0" : "3px solid transparent",
                      marginBottom: "-2px", textTransform: "capitalize", whiteSpace: "nowrap",
                    }}
                  >
                    {tab === "overview" && "📋 "}
                    {tab === "rooms" && "🛏️ "}
                    {tab === "amenities" && "✨ "}
                    {tab === "reviews" && "⭐ "}
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              <div style={{ padding: "20px" }}>

                {/* Overview */}
                {activeTab === "overview" && (
                  <div>
                    <h3 style={{ fontSize: "17px", fontWeight: 700, color: "#1a1a1a", margin: "0 0 10px 0" }}>
                      About This Hotel
                    </h3>
                    <p style={{ color: "#4b5563", lineHeight: 1.8, fontSize: "14px", margin: "0 0 20px 0" }}>
                      {hotel.description}
                    </p>
                    <h3 style={{ fontSize: "17px", fontWeight: 700, color: "#1a1a1a", margin: "0 0 12px 0" }}>
                      Hotel Highlights
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {hotel.highlights.map((highlight, i) => (
                        <div key={i} style={{
                          padding: "12px 16px", background: "#f8faff", borderRadius: "10px",
                          fontSize: "14px", fontWeight: 500, color: "#374151", border: "1px solid #e8f0fe",
                        }}>
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Rooms */}
                {activeTab === "rooms" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    <h3 style={{ fontSize: "17px", fontWeight: 700, color: "#1a1a1a", margin: 0 }}>
                      Available Rooms
                    </h3>
                    {hotel.rooms.map((room) => (
                      <div
                        key={room.id}
                        onClick={() => setSelectedRoom(room.id)}
                        style={{
                          border: selectedRoom === room.id ? "2px solid #1565c0" : "2px solid #e5e7eb",
                          borderRadius: "14px", overflow: "hidden", cursor: "pointer",
                          display: "flex", flexDirection: "column",
                          background: selectedRoom === room.id ? "#f0f7ff" : "white",
                        }}
                      >
                        <img
                          src={room.image}
                          alt={room.name}
                          style={{ width: "100%", height: "160px", objectFit: "cover" }}
                        />
                        <div style={{
                          padding: "14px", display: "flex",
                          justifyContent: "space-between", alignItems: "center",
                          flexWrap: "wrap", gap: "10px",
                        }}>
                          <div>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                              <h4 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#1a1a1a" }}>
                                {room.name}
                              </h4>
                              {selectedRoom === room.id && (
                                <span style={{
                                  background: "#1565c0", color: "white",
                                  fontSize: "11px", fontWeight: 700,
                                  padding: "2px 8px", borderRadius: "10px",
                                }}>✓ Selected</span>
                              )}
                            </div>
                            <div style={{ display: "flex", gap: "10px", marginBottom: "8px", flexWrap: "wrap" }}>
                              <span style={{ fontSize: "12px", color: "#6b7280" }}>📐 {room.size}</span>
                              <span style={{ fontSize: "12px", color: "#6b7280" }}>🛏️ {room.beds}</span>
                              <span style={{ fontSize: "12px", color: "#6b7280" }}>👥 Up to {room.guests}</span>
                            </div>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                              {room.features.map((f) => (
                                <span key={f} style={{
                                  background: "#f1f5f9", color: "#475569",
                                  fontSize: "11px", padding: "3px 8px", borderRadius: "6px",
                                }}>{f}</span>
                              ))}
                            </div>
                          </div>
                          <div style={{ textAlign: "right" }}>
                            <p style={{ margin: "0 0 2px 0", fontSize: "12px", color: "#9ca3af", textDecoration: "line-through" }}>
                              ${room.originalPrice}
                            </p>
                            <p style={{ margin: 0 }}>
                              <span style={{ fontSize: "20px", fontWeight: 800, color: "#1565c0" }}>${room.price}</span>
                              <span style={{ fontSize: "12px", color: "#6b7280" }}>/night</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Amenities */}
                {activeTab === "amenities" && (
                  <div>
                    <h3 style={{ fontSize: "17px", fontWeight: 700, color: "#1a1a1a", margin: "0 0 16px 0" }}>
                      Hotel Amenities
                    </h3>
                    <div style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
                      gap: "10px",
                    }}>
                      {hotel.amenities.map((amenity) => (
                        <div key={amenity} style={{
                          display: "flex", alignItems: "center", gap: "8px",
                          padding: "12px", background: "#f8faff",
                          borderRadius: "10px", border: "1px solid #e8f0fe",
                        }}>
                          <span style={{ fontSize: "18px" }}>{amenityIcons[amenity] || "✅"}</span>
                          <span style={{ fontSize: "13px", fontWeight: 500, color: "#374151" }}>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Reviews */}
                {activeTab === "reviews" && (
                  <div>
                    <div style={{
                      display: "flex", alignItems: "center", gap: "20px",
                      padding: "16px", background: "#f8faff", borderRadius: "14px",
                      marginBottom: "20px", border: "1px solid #e8f0fe", flexWrap: "wrap",
                    }}>
                      <div style={{ textAlign: "center", flexShrink: 0 }}>
                        <p style={{ fontSize: "44px", fontWeight: 800, color: "#1565c0", margin: 0, lineHeight: 1 }}>
                          {hotel.rating}
                        </p>
                        <div style={{ display: "flex", gap: "2px", justifyContent: "center", margin: "6px 0" }}>
                          {[1,2,3,4,5].map((star) => (
                            <span key={star} style={{ color: star <= Math.round(hotel.rating) ? "#f59e0b" : "#e5e7eb", fontSize: "16px" }}>★</span>
                          ))}
                        </div>
                        <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
                          {hotel.reviews.toLocaleString()} reviews
                        </p>
                      </div>
                      <div style={{ flex: 1, minWidth: "160px" }}>
                        {[
                          { label: "Cleanliness", value: 98 },
                          { label: "Service", value: 96 },
                          { label: "Location", value: 99 },
                          { label: "Value", value: 92 },
                        ].map((item) => (
                          <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                            <span style={{ fontSize: "12px", color: "#6b7280", width: "70px" }}>{item.label}</span>
                            <div style={{ flex: 1, height: "6px", background: "#e5e7eb", borderRadius: "10px", overflow: "hidden" }}>
                              <div style={{ width: item.value + "%", height: "100%", background: "#1565c0", borderRadius: "10px" }} />
                            </div>
                            <span style={{ fontSize: "12px", fontWeight: 600, color: "#374151", width: "30px" }}>
                              {(item.value / 20).toFixed(1)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                      {hotel.reviews_list.map((review) => (
                        <div key={review.id} style={{
                          padding: "16px", border: "1px solid #e5e7eb", borderRadius: "14px",
                        }}>
                          <div style={{
                            display: "flex", justifyContent: "space-between",
                            alignItems: "flex-start", marginBottom: "10px",
                            flexWrap: "wrap", gap: "8px",
                          }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                              <div style={{
                                width: "40px", height: "40px", borderRadius: "50%",
                                background: "#e8f0fe", display: "flex",
                                alignItems: "center", justifyContent: "center", fontSize: "20px",
                              }}>{review.avatar}</div>
                              <div>
                                <p style={{ margin: 0, fontWeight: 700, fontSize: "14px", color: "#1a1a1a" }}>{review.name}</p>
                                <p style={{ margin: 0, fontSize: "11px", color: "#6b7280" }}>{review.country} · {review.date}</p>
                              </div>
                            </div>
                            <div style={{ display: "flex", gap: "2px" }}>
                              {[1,2,3,4,5].map((star) => (
                                <span key={star} style={{ color: star <= review.rating ? "#f59e0b" : "#e5e7eb", fontSize: "13px" }}>★</span>
                              ))}
                            </div>
                          </div>
                          <p style={{ margin: 0, color: "#4b5563", fontSize: "13px", lineHeight: 1.7 }}>
                            "{review.comment}"
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ===== RIGHT COLUMN - BOOKING CARD ===== */}
          <div className="booking-card" style={{ width: "320px", flexShrink: 0, position: "sticky", top: "90px" }}>
            <div style={{
              background: "white", borderRadius: "16px", padding: "20px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)", border: "1px solid #e5e7eb",
            }}>

              {/* Price */}
              <div style={{ marginBottom: "16px", paddingBottom: "16px", borderBottom: "1px solid #f3f4f6" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                  <span style={{ fontSize: "13px", color: "#9ca3af", textDecoration: "line-through" }}>
                    ${selectedRoomData.originalPrice}
                  </span>
                  <span style={{
                    background: "#fef3c7", color: "#92400e",
                    fontSize: "10px", fontWeight: 700, padding: "2px 6px", borderRadius: "4px",
                  }}>
                    SAVE {Math.round(((selectedRoomData.originalPrice - selectedRoomData.price) / selectedRoomData.originalPrice) * 100)}%
                  </span>
                </div>
                <p style={{ margin: 0 }}>
                  <span style={{ fontSize: "28px", fontWeight: 800, color: "#1565c0" }}>
                    ${selectedRoomData.price}
                  </span>
                  <span style={{ fontSize: "13px", color: "#6b7280" }}> /night</span>
                </p>
                <p style={{ margin: "4px 0 0 0", fontSize: "12px", color: "#6b7280" }}>Taxes & fees included</p>
              </div>

              {/* Date Inputs */}
              <div style={{ marginBottom: "14px" }}>
                <div style={{ border: "1px solid #e5e7eb", borderRadius: "10px", overflow: "hidden", marginBottom: "10px" }}>
                  <div style={{ display: "flex" }}>
                    <div style={{ flex: 1, padding: "10px 12px", borderRight: "1px solid #e5e7eb" }}>
                      <p style={{ margin: "0 0 3px 0", fontSize: "10px", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase" }}>CHECK-IN</p>
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        style={{
                          border: "none", outline: "none", fontSize: "12px",
                          fontWeight: 500, color: "#374151", background: "transparent",
                          width: "100%", padding: 0,
                        }}
                      />
                    </div>
                    <div style={{ flex: 1, padding: "10px 12px" }}>
                      <p style={{ margin: "0 0 3px 0", fontSize: "10px", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase" }}>CHECK-OUT</p>
                      <input
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        style={{
                          border: "none", outline: "none", fontSize: "12px",
                          fontWeight: 500, color: "#374151", background: "transparent",
                          width: "100%", padding: 0,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div style={{ border: "1px solid #e5e7eb", borderRadius: "10px", padding: "10px 12px" }}>
                  <p style={{ margin: "0 0 3px 0", fontSize: "10px", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase" }}>GUESTS</p>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    style={{
                      border: "none", outline: "none", fontSize: "12px",
                      fontWeight: 500, color: "#374151", background: "transparent",
                      width: "100%", padding: 0, cursor: "pointer",
                    }}
                  >
                    {[1,2,3,4,5,6].map(n => (
                      <option key={n} value={n}>{n} Guest{n > 1 ? "s" : ""}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* ✅ Always shows selected room - no alert */}
              <div style={{
                padding: "10px 12px", background: "#f0f7ff",
                border: "1px solid #bfdbfe", borderRadius: "8px", marginBottom: "14px",
              }}>
                <p style={{ margin: "0 0 2px 0", fontSize: "11px", color: "#6b7280" }}>Selected Room:</p>
                <p style={{ margin: 0, fontSize: "13px", fontWeight: 700, color: "#1565c0" }}>
                  ✓ {selectedRoomData.name}
                </p>
              </div>

              {/* Price Breakdown */}
              <div style={{ padding: "14px", background: "#f8faff", borderRadius: "10px", marginBottom: "14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span style={{ fontSize: "13px", color: "#6b7280" }}>
                    ${selectedRoomData.price} × {nights} night{nights > 1 ? "s" : ""}
                  </span>
                  <span style={{ fontSize: "13px", fontWeight: 600, color: "#374151" }}>${totalPrice}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span style={{ fontSize: "13px", color: "#6b7280" }}>Taxes & fees</span>
                  <span style={{ fontSize: "13px", fontWeight: 600, color: "#374151" }}>${Math.round(totalPrice * 0.12)}</span>
                </div>
                <div style={{ height: "1px", background: "#e5e7eb", margin: "10px 0" }} />
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "14px", fontWeight: 700, color: "#1a1a1a" }}>Total</span>
                  <span style={{ fontSize: "14px", fontWeight: 800, color: "#1565c0" }}>
                    ${totalPrice + Math.round(totalPrice * 0.12)}
                  </span>
                </div>
              </div>

              {/* Reserve Button */}
              <button
                onClick={handleBookNow}
                style={{
                  width: "100%", background: "#1565c0", color: "white",
                  fontWeight: 700, fontSize: "15px", padding: "14px",
                  borderRadius: "12px", border: "none", cursor: "pointer",
                  boxShadow: "0 4px 15px rgba(21,101,192,0.4)", marginBottom: "12px",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#0d47a1"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#1565c0"; }}
              >
                Reserve Now →
              </button>

              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {["🔄 Free cancellation", "💳 No payment needed today", "🔒 Secure booking"].map((item, i) => (
                  <p key={i} style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>{item}</p>
                ))}
              </div>
            </div>

            {/* Help Card */}
            <div style={{
              background: "linear-gradient(135deg, #1a237e 0%, #1565c0 100%)",
              borderRadius: "16px", padding: "20px", marginTop: "16px",
              textAlign: "center", boxShadow: "0 4px 15px rgba(21,101,192,0.3)",
            }}>
              <p style={{ fontSize: "20px", margin: "0 0 8px 0" }}>💬</p>
              <p style={{ margin: "0 0 4px 0", fontWeight: 700, fontSize: "14px", color: "white" }}>Need Help?</p>
              <p style={{ margin: "0 0 12px 0", fontSize: "12px", color: "rgba(255,255,255,0.8)" }}>
                Our travel experts are available 24/7
              </p>
              <button style={{
                background: "white", color: "#1565c0", fontWeight: 700,
                fontSize: "13px", padding: "10px 20px", borderRadius: "10px",
                border: "none", cursor: "pointer", width: "100%",
              }}>Chat with Us 💬</button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .hotel-detail-layout {
            flex-direction: column !important;
          }
          .booking-card {
            width: 100% !important;
            position: relative !important;
            top: 0 !important;
          }
        }
      `}</style>
    </div>
  );
}