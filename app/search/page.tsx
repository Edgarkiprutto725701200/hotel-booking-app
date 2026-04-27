"use client";

import { useState } from "react";
import Link from "next/link";

const hotels = [
  {
    id: 1,
    name: "Grand Royal Hotel",
    location: "Paris, France",
    rating: 4.9,
    reviews: 2847,
    price: 299,
    originalPrice: 399,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=250&fit=crop",
    amenities: ["WiFi", "Pool", "Spa", "Restaurant", "Gym"],
    badge: "Best Seller",
    badgeColor: "#ff5722",
    stars: 5,
  },
  {
    id: 2,
    name: "Ocean View Resort",
    location: "Bali, Indonesia",
    rating: 4.8,
    reviews: 1923,
    price: 189,
    originalPrice: 259,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=250&fit=crop",
    amenities: ["WiFi", "Pool", "Beach", "Restaurant"],
    badge: "Top Rated",
    badgeColor: "#1565c0",
    stars: 5,
  },
  {
    id: 3,
    name: "Manhattan Luxury Suites",
    location: "New York, USA",
    rating: 4.7,
    reviews: 3102,
    price: 349,
    originalPrice: 449,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=250&fit=crop",
    amenities: ["WiFi", "Gym", "Restaurant", "Bar", "Spa"],
    badge: "Popular",
    badgeColor: "#7c3aed",
    stars: 5,
  },
  {
    id: 4,
    name: "Desert Rose Inn",
    location: "Dubai, UAE",
    rating: 4.6,
    reviews: 1456,
    price: 229,
    originalPrice: 299,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&h=250&fit=crop",
    amenities: ["WiFi", "Pool", "Spa", "Restaurant"],
    badge: "",
    badgeColor: "",
    stars: 4,
  },
  {
    id: 5,
    name: "Sakura Garden Hotel",
    location: "Tokyo, Japan",
    rating: 4.8,
    reviews: 2211,
    price: 199,
    originalPrice: 269,
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&h=250&fit=crop",
    amenities: ["WiFi", "Spa", "Restaurant", "Gym"],
    badge: "New",
    badgeColor: "#059669",
    stars: 4,
  },
  {
    id: 6,
    name: "Alpine Retreat Lodge",
    location: "Zurich, Switzerland",
    rating: 4.5,
    reviews: 987,
    price: 159,
    originalPrice: 219,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&h=250&fit=crop",
    amenities: ["WiFi", "Restaurant", "Bar"],
    badge: "",
    badgeColor: "",
    stars: 4,
  },
  {
    id: 7,
    name: "Santorini Cliffside Hotel",
    location: "Santorini, Greece",
    rating: 4.9,
    reviews: 1876,
    price: 389,
    originalPrice: 499,
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400&h=250&fit=crop",
    amenities: ["WiFi", "Pool", "Spa", "Restaurant"],
    badge: "Luxury",
    badgeColor: "#ff5722",
    stars: 5,
  },
  {
    id: 8,
    name: "Maldives Water Villa",
    location: "Maldives",
    rating: 4.9,
    reviews: 1234,
    price: 599,
    originalPrice: 799,
    image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=400&h=250&fit=crop",
    amenities: ["WiFi", "Pool", "Beach", "Spa", "Restaurant"],
    badge: "Exclusive",
    badgeColor: "#059669",
    stars: 5,
  },
  {
    id: 9,
    name: "Sydney Harbour Hotel",
    location: "Sydney, Australia",
    rating: 4.6,
    reviews: 2100,
    price: 249,
    originalPrice: 329,
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400&h=250&fit=crop",
    amenities: ["WiFi", "Pool", "Restaurant", "Bar", "Gym"],
    badge: "Popular",
    badgeColor: "#7c3aed",
    stars: 4,
  },
  {
    id: 10,
    name: "Barcelona Beach Resort",
    location: "Barcelona, Spain",
    rating: 4.7,
    reviews: 1654,
    price: 219,
    originalPrice: 289,
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=400&h=250&fit=crop",
    amenities: ["WiFi", "Pool", "Beach", "Restaurant", "Bar"],
    badge: "Top Rated",
    badgeColor: "#1565c0",
    stars: 4,
  },
  {
    id: 11,
    name: "Singapore Marina Bay",
    location: "Singapore",
    rating: 4.8,
    reviews: 3421,
    price: 449,
    originalPrice: 589,
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=400&h=250&fit=crop",
    amenities: ["WiFi", "Pool", "Spa", "Restaurant", "Gym", "Bar"],
    badge: "Best Seller",
    badgeColor: "#ff5722",
    stars: 5,
  },
  {
    id: 12,
    name: "Cape Town Luxury Lodge",
    location: "Cape Town, South Africa",
    rating: 4.6,
    reviews: 987,
    price: 179,
    originalPrice: 239,
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=400&h=250&fit=crop",
    amenities: ["WiFi", "Pool", "Restaurant", "Spa"],
    badge: "New",
    badgeColor: "#059669",
    stars: 4,
  },
  {
    id: 13,
    name: "Rome Imperial Hotel",
    location: "Rome, Italy",
    rating: 4.7,
    reviews: 2876,
    price: 279,
    originalPrice: 369,
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400&h=250&fit=crop",
    amenities: ["WiFi", "Restaurant", "Bar", "Spa", "Gym"],
    badge: "Popular",
    badgeColor: "#7c3aed",
    stars: 5,
  },
  {
    id: 14,
    name: "Kyoto Zen Retreat",
    location: "Kyoto, Japan",
    rating: 4.9,
    reviews: 1432,
    price: 329,
    originalPrice: 429,
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&h=250&fit=crop",
    amenities: ["WiFi", "Spa", "Restaurant"],
    badge: "Luxury",
    badgeColor: "#ff5722",
    stars: 5,
  },
  {
    id: 15,
    name: "Dubai Palm Resort",
    location: "Dubai, UAE",
    rating: 4.8,
    reviews: 2654,
    price: 519,
    originalPrice: 699,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=250&fit=crop",
    amenities: ["WiFi", "Pool", "Beach", "Spa", "Restaurant", "Gym"],
    badge: "Exclusive",
    badgeColor: "#059669",
    stars: 5,
  },
];

const HOTELS_PER_PAGE = 3;

const amenityIcons: Record<string, string> = {
  WiFi: "📶",
  Pool: "🏊",
  Spa: "💆",
  Restaurant: "🍽️",
  Gym: "💪",
  Beach: "🏖️",
  Bar: "🍸",
};

export default function SearchResultsPage() {
  const [priceRange, setPriceRange] = useState(500);
  const [selectedRating, setSelectedRating] = useState(0);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("recommended");
  const [searchQuery, setSearchQuery] = useState("Paris");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1 Guest");
  const [showFilters, setShowFilters] = useState(false);
  const [savedHotels, setSavedHotels] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
    setCurrentPage(1);
  };

  const toggleSave = (id: number) => {
    setSavedHotels((prev) =>
      prev.includes(id) ? prev.filter((h) => h !== id) : [...prev, id]
    );
  };

  const filteredHotels = hotels
    .filter((hotel) => hotel.price <= priceRange)
    .filter((hotel) => selectedRating === 0 || hotel.rating >= selectedRating)
    .filter((hotel) =>
      selectedAmenities.length === 0 ||
      selectedAmenities.every((a) => hotel.amenities.includes(a))
    )
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  const totalPages = Math.ceil(filteredHotels.length / HOTELS_PER_PAGE);
  const paginatedHotels = filteredHotels.slice(
    (currentPage - 1) * HOTELS_PER_PAGE,
    currentPage * HOTELS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", fontFamily: "sans-serif" }}>

      {/* ===== TOP SEARCH BAR ===== */}
      <div style={{
        background: "linear-gradient(135deg, #1a237e 0%, #1565c0 100%)",
        padding: "16px 0",
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 16px" }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
          }}>
            <Link href="/" style={{ textDecoration: "none", flexShrink: 0 }}>
              <span style={{ fontSize: "22px", fontWeight: 800 }}>
                <span style={{ color: "white" }}>Stay</span>
                <span style={{ color: "#ff5722" }}>Easy</span>
              </span>
            </Link>

            <div style={{
              flex: 1,
              display: "flex",
              gap: "6px",
              background: "white",
              borderRadius: "14px",
              padding: "6px",
              flexWrap: "wrap",
              boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
              minWidth: 0,
            }}>
              <div style={{ flex: "2 1 120px", position: "relative", minWidth: 0 }}>
                <span style={{ position: "absolute", left: "8px", top: "50%", transform: "translateY(-50%)", fontSize: "14px" }}>📍</span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Where are you going?"
                  style={{
                    width: "100%", paddingLeft: "28px", paddingRight: "8px",
                    paddingTop: "10px", paddingBottom: "10px",
                    border: "none", outline: "none", fontSize: "14px",
                    background: "transparent", boxSizing: "border-box",
                  }}
                />
              </div>
              <div style={{ width: "1px", background: "#e5e7eb", margin: "4px 0" }} />
              <div style={{ flex: "1 1 100px", position: "relative", minWidth: 0 }}>
                <span style={{ position: "absolute", left: "8px", top: "50%", transform: "translateY(-50%)", fontSize: "13px" }}>📅</span>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  style={{
                    width: "100%", paddingLeft: "28px", paddingRight: "6px",
                    paddingTop: "10px", paddingBottom: "10px",
                    border: "none", outline: "none", fontSize: "12px",
                    background: "transparent", boxSizing: "border-box", color: "#374151",
                  }}
                />
              </div>
              <div style={{ width: "1px", background: "#e5e7eb", margin: "4px 0" }} />
              <div style={{ flex: "1 1 100px", position: "relative", minWidth: 0 }}>
                <span style={{ position: "absolute", left: "8px", top: "50%", transform: "translateY(-50%)", fontSize: "13px" }}>📅</span>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  style={{
                    width: "100%", paddingLeft: "28px", paddingRight: "6px",
                    paddingTop: "10px", paddingBottom: "10px",
                    border: "none", outline: "none", fontSize: "12px",
                    background: "transparent", boxSizing: "border-box", color: "#374151",
                  }}
                />
              </div>
              <div style={{ width: "1px", background: "#e5e7eb", margin: "4px 0" }} />
              <div style={{ flex: "1 1 80px", minWidth: 0 }}>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  style={{
                    width: "100%", padding: "10px 6px",
                    border: "none", outline: "none", fontSize: "12px",
                    background: "transparent", color: "#374151", cursor: "pointer",
                  }}
                >
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4+ Guests</option>
                </select>
              </div>
              <button style={{
                background: "#1565c0", color: "white", fontWeight: 600,
                fontSize: "14px", padding: "10px 16px", borderRadius: "10px",
                border: "none", cursor: "pointer", flexShrink: 0,
                display: "flex", alignItems: "center", gap: "6px", whiteSpace: "nowrap",
              }}>
                🔍 Search
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px 16px" }}>

        {/* Results Header */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          marginBottom: "16px", flexWrap: "wrap", gap: "12px",
        }}>
          <div>
            <h1 style={{ fontSize: "20px", fontWeight: 700, color: "#1a1a1a", margin: 0 }}>
              Hotels in {searchQuery || "Paris"}
            </h1>
            <p style={{ color: "#6b7280", fontSize: "14px", marginTop: "4px" }}>
              {filteredHotels.length} properties found
            </p>
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <button
              onClick={() => setShowFilters(!showFilters)}
              style={{
                display: "flex", alignItems: "center", gap: "6px",
                padding: "10px 16px", border: "1px solid #e5e7eb",
                borderRadius: "12px", background: showFilters ? "#1565c0" : "white",
                color: showFilters ? "white" : "#374151",
                fontSize: "14px", fontWeight: 500, cursor: "pointer",
              }}
            >
              🎛️ Filters
            </button>
            <select
              value={sortBy}
              onChange={(e) => { setSortBy(e.target.value); setCurrentPage(1); }}
              style={{
                padding: "10px 12px", border: "1px solid #e5e7eb",
                borderRadius: "12px", background: "white",
                fontSize: "14px", fontWeight: 500, color: "#374151",
                cursor: "pointer", outline: "none",
              }}
            >
              <option value="recommended">⭐ Recommended</option>
              <option value="rating">🏆 Top Rated</option>
              <option value="price-low">💰 Price: Low to High</option>
              <option value="price-high">💎 Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Layout */}
        <div className="search-layout" style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>

          {/* ===== FILTERS SIDEBAR ===== */}
          {showFilters && (
            <div style={{ width: "260px", flexShrink: 0, position: "sticky", top: "90px" }}>
              <div style={{
                background: "white", borderRadius: "16px",
                padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#1a1a1a", margin: 0 }}>Filters</h3>
                  <button
                    onClick={() => { setPriceRange(500); setSelectedRating(0); setSelectedAmenities([]); setCurrentPage(1); }}
                    style={{ fontSize: "12px", color: "#1565c0", background: "none", border: "none", cursor: "pointer", fontWeight: 500 }}
                  >Clear All</button>
                </div>

                {/* Price Range */}
                <div style={{ marginBottom: "20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span style={{ fontSize: "14px", fontWeight: 600, color: "#374151" }}>Price per night</span>
                    <span style={{ fontSize: "14px", fontWeight: 700, color: "#1565c0" }}>Up to ${priceRange}</span>
                  </div>
                  <input
                    type="range" min="50" max="500" value={priceRange}
                    onChange={(e) => { setPriceRange(Number(e.target.value)); setCurrentPage(1); }}
                    style={{ width: "100%", accentColor: "#1565c0", cursor: "pointer" }}
                  />
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: "4px" }}>
                    <span style={{ fontSize: "12px", color: "#9ca3af" }}>\$50</span>
                    <span style={{ fontSize: "12px", color: "#9ca3af" }}>\$500</span>
                  </div>
                </div>

                <div style={{ height: "1px", background: "#f3f4f6", marginBottom: "20px" }} />

                {/* Rating */}
                <div style={{ marginBottom: "20px" }}>
                  <p style={{ fontSize: "14px", fontWeight: 600, color: "#374151", margin: "0 0 10px 0" }}>Minimum Rating</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {[0, 4, 4.5, 4.7, 4.9].map((rating) => (
                      <label key={rating} style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "14px", color: "#374151" }}>
                        <input
                          type="radio" name="rating"
                          checked={selectedRating === rating}
                          onChange={() => { setSelectedRating(rating); setCurrentPage(1); }}
                          style={{ accentColor: "#1565c0", cursor: "pointer" }}
                        />
                        {rating === 0 ? "All Ratings" : rating + "+ ⭐"}
                      </label>
                    ))}
                  </div>
                </div>

                <div style={{ height: "1px", background: "#f3f4f6", marginBottom: "20px" }} />

                {/* Amenities */}
                <div>
                  <p style={{ fontSize: "14px", fontWeight: 600, color: "#374151", margin: "0 0 10px 0" }}>Amenities</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {["WiFi", "Pool", "Spa", "Restaurant", "Gym", "Beach", "Bar"].map((amenity) => (
                      <label key={amenity} style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "14px", color: "#374151" }}>
                        <input
                          type="checkbox"
                          checked={selectedAmenities.includes(amenity)}
                          onChange={() => toggleAmenity(amenity)}
                          style={{ accentColor: "#1565c0", cursor: "pointer" }}
                        />
                        {amenityIcons[amenity]} {amenity}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ===== HOTEL CARDS ===== */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "16px", minWidth: 0 }}>

            {filteredHotels.length === 0 ? (
              <div style={{
                background: "white", borderRadius: "16px", padding: "60px",
                textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              }}>
                <p style={{ fontSize: "48px", margin: "0 0 16px 0" }}>🔍</p>
                <h3 style={{ fontSize: "18px", fontWeight: 600, color: "#1a1a1a", margin: "0 0 8px 0" }}>No hotels found</h3>
                <p style={{ color: "#6b7280", fontSize: "14px", margin: 0 }}>Try adjusting your filters</p>
              </div>
            ) : (
              paginatedHotels.map((hotel) => (
                <div
                  key={hotel.id}
                  className="hotel-card"
                  style={{
                    background: "white", borderRadius: "16px", overflow: "hidden",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)", display: "flex",
                    transition: "box-shadow 0.2s, transform 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 30px rgba(0,0,0,0.12)";
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 8px rgba(0,0,0,0.06)";
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  }}
                >
                  {/* Hotel Image */}
                  <div className="hotel-card-image" style={{ position: "relative", flexShrink: 0, width: "260px" }}>
                    <img
                      src={hotel.image}
                      alt={hotel.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: "200px", display: "block" }}
                    />
                    {hotel.badge && (
                      <div style={{
                        position: "absolute", top: "12px", left: "12px",
                        background: hotel.badgeColor, color: "white",
                        fontSize: "11px", fontWeight: 700, padding: "4px 10px", borderRadius: "20px",
                      }}>
                        {hotel.badge}
                      </div>
                    )}
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleSave(hotel.id); }}
                      style={{
                        position: "absolute", top: "12px", right: "12px",
                        background: "white", border: "none", borderRadius: "50%",
                        width: "36px", height: "36px", display: "flex",
                        alignItems: "center", justifyContent: "center",
                        cursor: "pointer", fontSize: "18px",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                      }}
                    >
                      {savedHotels.includes(hotel.id) ? "❤️" : "🤍"}
                    </button>
                  </div>

                  {/* Hotel Info */}
                  <div style={{
                    flex: 1, padding: "16px", display: "flex",
                    flexDirection: "column", justifyContent: "space-between", minWidth: 0,
                  }}>
                    <div>
                      <div style={{ display: "flex", gap: "2px", marginBottom: "6px" }}>
                        {Array.from({ length: hotel.stars }).map((_, i) => (
                          <span key={i} style={{ color: "#f59e0b", fontSize: "13px" }}>★</span>
                        ))}
                      </div>
                      <h3 style={{ fontSize: "17px", fontWeight: 700, color: "#1a1a1a", margin: "0 0 4px 0" }}>
                        {hotel.name}
                      </h3>
                      <p style={{ color: "#6b7280", fontSize: "13px", margin: "0 0 10px 0" }}>
                        📍 {hotel.location}
                      </p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "10px" }}>
                        {hotel.amenities.map((amenity) => (
                          <span key={amenity} style={{
                            background: "#f1f5f9", color: "#475569",
                            fontSize: "11px", fontWeight: 500, padding: "3px 8px", borderRadius: "20px",
                          }}>
                            {amenityIcons[amenity]} {amenity}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      flexWrap: "wrap", gap: "10px", paddingTop: "10px", borderTop: "1px solid #f3f4f6",
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <div style={{
                          background: "#1565c0", color: "white", fontWeight: 700,
                          fontSize: "13px", padding: "4px 8px", borderRadius: "6px",
                        }}>
                          {hotel.rating}
                        </div>
                        <div>
                          <p style={{ fontSize: "12px", fontWeight: 600, color: "#1a1a1a", margin: 0 }}>
                            {hotel.rating >= 4.8 ? "Exceptional" : hotel.rating >= 4.5 ? "Excellent" : "Very Good"}
                          </p>
                          <p style={{ fontSize: "11px", color: "#6b7280", margin: 0 }}>
                            {hotel.reviews.toLocaleString()} reviews
                          </p>
                        </div>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ fontSize: "12px", color: "#9ca3af", textDecoration: "line-through" }}>
                              ${hotel.originalPrice}
                            </span>
                            <span style={{
                              fontSize: "10px", background: "#fef3c7", color: "#92400e",
                              padding: "2px 6px", borderRadius: "4px", fontWeight: 600,
                            }}>
                              -{Math.round(((hotel.originalPrice - hotel.price) / hotel.originalPrice) * 100)}%
                            </span>
                          </div>
                          <p style={{ margin: 0 }}>
                            <span style={{ fontSize: "20px", fontWeight: 800, color: "#1565c0" }}>
                              ${hotel.price}
                            </span>
                            <span style={{ fontSize: "11px", color: "#6b7280" }}>/night</span>
                          </p>
                        </div>
                        <Link
                          href={"/hotel/" + hotel.id}
                          style={{
                            background: "#1565c0", color: "white", fontWeight: 600,
                            fontSize: "13px", padding: "10px 16px", borderRadius: "10px",
                            textDecoration: "none", display: "inline-block", whiteSpace: "nowrap",
                            boxShadow: "0 4px 12px rgba(21,101,192,0.3)",
                          }}
                        >
                          View Deal →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}

            {/* ===== PAGINATION ===== */}
            {filteredHotels.length > 0 && totalPages > 1 && (
              <div style={{
                display: "flex", justifyContent: "center", alignItems: "center",
                gap: "8px", marginTop: "8px", paddingBottom: "24px", flexWrap: "wrap",
              }}>
                {/* Prev */}
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  style={{
                    padding: "10px 16px", border: "1px solid #e5e7eb", borderRadius: "10px",
                    background: currentPage === 1 ? "#f9fafb" : "white",
                    fontSize: "14px", cursor: currentPage === 1 ? "not-allowed" : "pointer",
                    color: currentPage === 1 ? "#9ca3af" : "#374151",
                    fontWeight: 500,
                  }}
                >
                  ← Prev
                </button>

                {/* Page Numbers */}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    style={{
                      width: "40px", height: "40px",
                      border: page === currentPage ? "none" : "1px solid #e5e7eb",
                      borderRadius: "10px",
                      background: page === currentPage ? "#1565c0" : "white",
                      color: page === currentPage ? "white" : "#374151",
                      fontSize: "14px",
                      fontWeight: page === currentPage ? 700 : 400,
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    {page}
                  </button>
                ))}

                {/* Next */}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  style={{
                    padding: "10px 16px", border: "1px solid #e5e7eb", borderRadius: "10px",
                    background: currentPage === totalPages ? "#f9fafb" : "white",
                    fontSize: "14px", cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                    color: currentPage === totalPages ? "#9ca3af" : "#374151",
                    fontWeight: 500,
                  }}
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .search-layout { flex-direction: column !important; }
          .hotel-card { flex-direction: column !important; }
          .hotel-card-image { width: 100% !important; height: 200px !important; }
          .hotel-card-image img { height: 200px !important; min-height: 200px !important; }
        }
      `}</style>
    </div>
  );
}