"use client";

import { useRouter } from "next/navigation";

export default function FeaturedDeals() {
  const router = useRouter();

  const deals = [
    {
      id: "1",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400",
      name: "Luxury Bali Resort",
      location: "Bali, Indonesia",
      rating: 4.8,
      reviews: 2300,
      price: 89,
      originalPrice: 120,
      discount: 25,
    },
    {
      id: "2",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400",
      name: "NYC Manhattan Hotel",
      location: "New York, USA",
      rating: 4.6,
      reviews: 1100,
      price: 149,
      originalPrice: 200,
      discount: 30,
    },
    {
      id: "3",
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400",
      name: "Paris Boutique Hotel",
      location: "Paris, France",
      rating: 4.9,
      reviews: 876,
      price: 210,
      originalPrice: 280,
      discount: 25,
    },
    {
      id: "4",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400",
      name: "Tokyo City Hotel",
      location: "Tokyo, Japan",
      rating: 4.7,
      reviews: 1450,
      price: 130,
      originalPrice: 175,
      discount: 26,
    },
  ];

  return (
    <section id="deals" style={{
      padding: "60px 0",
      backgroundColor: "#F8F9FA",
      width: "100%",
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 16px",
      }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <span style={{
            color: "#1A6EFC",
            fontWeight: 600,
            fontSize: "14px",
            textTransform: "uppercase",
            letterSpacing: "2px",
          }}>
            Limited Time
          </span>
          <h2 style={{
            fontSize: "clamp(24px, 5vw, 38px)",
            fontWeight: 800,
            color: "#1A1A2E",
            marginTop: "10px",
            marginBottom: "10px",
          }}>
            🔥 Hot Deals This Week
          </h2>
          <p style={{ color: "#666", fontSize: "16px", margin: 0 }}>
            Book now before prices go up!
          </p>
        </div>

        {/* Cards Grid */}
        <div className="deals-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
        }}>
          {deals.map((deal) => (
            <div
              key={deal.id}
              onClick={() => router.push(`/booking/${deal.id}`)}
              style={{
                backgroundColor: "white",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
                cursor: "pointer",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 25px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 15px rgba(0,0,0,0.08)";
              }}
            >
              {/* Image */}
              <div style={{ position: "relative" }}>
                <img
                  src={deal.image}
                  alt={deal.name}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <span style={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  backgroundColor: "#FF5C5C",
                  color: "white",
                  fontSize: "11px",
                  fontWeight: 700,
                  padding: "4px 8px",
                  borderRadius: "50px",
                }}>
                  -{deal.discount}% OFF
                </span>
              </div>

              {/* Content */}
              <div style={{ padding: "16px" }}>
                <h3 style={{
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "#1A1A2E",
                  marginBottom: "6px",
                  marginTop: 0,
                }}>
                  {deal.name}
                </h3>
                <p style={{
                  color: "#888",
                  fontSize: "12px",
                  marginBottom: "8px",
                  marginTop: 0,
                }}>
                  📍 {deal.location}
                </p>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  marginBottom: "12px",
                }}>
                  <span style={{ fontSize: "13px" }}>⭐</span>
                  <span style={{ fontWeight: 600, fontSize: "13px" }}>{deal.rating}</span>
                  <span style={{ color: "#999", fontSize: "12px" }}>({deal.reviews.toLocaleString()})</span>
                </div>

                {/* Price + Button */}
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "8px",
                  flexWrap: "wrap",
                }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: "2px" }}>
                      <span style={{ fontSize: "20px", fontWeight: 800, color: "#1A6EFC" }}>
                        ${deal.price}
                      </span>
                      <span style={{ color: "#999", fontSize: "12px" }}>/night</span>
                    </div>
                    <div style={{ color: "#999", fontSize: "12px", textDecoration: "line-through" }}>
                      ${deal.originalPrice}
                    </div>
                  </div>
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      router.push(`/booking/${deal.id}`);
                    }}
                    style={{
                      backgroundColor: "#1A6EFC",
                      color: "white",
                      padding: "8px 14px",
                      borderRadius: "10px",
                      border: "none",
                      fontSize: "13px",
                      fontWeight: 600,
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .deals-grid {
            grid-template-columns: 1fr !important;
            max-width: 400px;
            margin: 0 auto;
          }
        }
        @media (min-width: 641px) and (max-width: 900px) {
          .deals-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (min-width: 901px) {
          .deals-grid {
            grid-template-columns: repeat(4, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}