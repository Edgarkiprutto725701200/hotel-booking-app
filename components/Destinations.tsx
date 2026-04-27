export default function Destinations() {
  const destinations = [
    { name: "Bali", hotels: "1,200+", emoji: "🌴",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600" },
    { name: "Paris", hotels: "3,400+", emoji: "🗼",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600" },
    { name: "New York", hotels: "5,600+", emoji: "🌆",
      image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=600" },
    { name: "Tokyo", hotels: "2,800+", emoji: "🏯",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600" },
    { name: "Maldives", hotels: "800+", emoji: "🌊",
      image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600" },
    { name: "Dubai", hotels: "2,100+", emoji: "🏙️",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600" },
  ];

  return (
    <section id="destinations" style={{
      padding: "60px 0",
      backgroundColor: "#ffffff",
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
            Explore
          </span>
          <h2 style={{
            fontSize: "clamp(24px, 5vw, 38px)",
            fontWeight: 800,
            color: "#1A1A2E",
            marginTop: "10px",
            marginBottom: "10px",
          }}>
            🌍 Top Destinations
          </h2>
          <p style={{ color: "#666", fontSize: "16px", margin: 0 }}>
            Find your perfect getaway from our most popular locations
          </p>
        </div>

        {/* Grid */}
        <div className="destinations-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "16px",
        }}>
          {destinations.map((dest, i) => (
            <div key={i} style={{
              position: "relative",
              borderRadius: "20px",
              overflow: "hidden",
              cursor: "pointer",
              boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
            }}
              className="dest-card"
            >
              <img
                src={dest.image}
                alt={dest.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              {/* Overlay */}
              <div style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%)",
              }} />
              {/* Text */}
              <div style={{
                position: "absolute",
                bottom: "16px",
                left: "16px",
                color: "white",
              }}>
                <div style={{ fontSize: "22px", marginBottom: "4px" }}>
                  {dest.emoji}
                </div>
                <h3 style={{
                  fontSize: "18px",
                  fontWeight: 800,
                  margin: "0 0 4px 0",
                }}>
                  {dest.name}
                </h3>
                <p style={{
                  color: "rgba(255,255,255,0.85)",
                  fontSize: "12px",
                  margin: 0,
                }}>
                  {dest.hotels} Hotels
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Explore More Button */}
        <div style={{ textAlign: "center", marginTop: "36px" }}>
          <button style={{
            backgroundColor: "transparent",
            color: "#1A6EFC",
            border: "2px solid #1A6EFC",
            padding: "14px 40px",
            borderRadius: "50px",
            fontSize: "16px",
            fontWeight: 600,
            cursor: "pointer",
          }}>
            Explore All Destinations →
          </button>
        </div>
      </div>

      <style>{`
        /* Card height */
        .dest-card {
          height: 280px;
        }

        /* ===== MOBILE: ≤ 640px — 2 columns ===== */
        @media (max-width: 640px) {
          .destinations-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 12px !important;
          }
          .dest-card {
            height: 200px !important;
          }
        }

        /* ===== VERY SMALL: ≤ 360px — 2 columns shorter ===== */
        @media (max-width: 360px) {
          .destinations-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 10px !important;
          }
          .dest-card {
            height: 160px !important;
          }
        }

        /* ===== TABLET: 641px–900px — 3 columns ===== */
        @media (min-width: 641px) and (max-width: 900px) {
          .destinations-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
          .dest-card {
            height: 220px !important;
          }
        }
      `}</style>
    </section>
  );
}