export default function WhyChooseUs() {
  const features = [
    { icon: "🔒", title: "Secure Payments",
      desc: "256-bit SSL encryption on all transactions" },
    { icon: "💰", title: "Best Price Guarantee",
      desc: "We match any lower price you find" },
    { icon: "🕐", title: "24/7 Support",
      desc: "Real humans available around the clock" },
    { icon: "🔄", title: "Free Cancellation",
      desc: "Cancel for free on most bookings" },
    { icon: "🎁", title: "Loyalty Rewards",
      desc: "Earn points on every stay you book" },
    { icon: "⚡", title: "Instant Confirmation",
      desc: "Get your booking confirmed immediately" },
  ];

  return (
    <section style={{
      padding: "60px 0",
      background: "linear-gradient(135deg, #EEF4FF 0%, #E8EEFF 100%)",
      width: "100%",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 16px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <span style={{
            color: "#1A6EFC",
            fontWeight: 600,
            fontSize: "14px",
            textTransform: "uppercase",
            letterSpacing: "2px",
          }}>
            Our Benefits
          </span>
          <h2 style={{
            fontSize: "clamp(24px, 5vw, 36px)",
            fontWeight: 800,
            color: "#1A1A2E",
            marginTop: "10px",
            marginBottom: 0,
          }}>
            Why Choose StayEasy?
          </h2>
        </div>

        {/* Grid */}
        <div className="why-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
        }}>
          {features.map((f, i) => (
            <div key={i} style={{
              backgroundColor: "#ffffff",
              borderRadius: "20px",
              padding: "28px 24px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            }}>
              <div style={{ fontSize: "40px", marginBottom: "16px" }}>
                {f.icon}
              </div>
              <h3 style={{
                fontSize: "17px",
                fontWeight: 700,
                color: "#1A1A2E",
                marginBottom: "8px",
                marginTop: 0,
              }}>
                {f.title}
              </h3>
              <p style={{
                color: "#666",
                lineHeight: "1.6",
                fontSize: "14px",
                margin: 0,
              }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        /* ===== MOBILE: ≤ 640px — 2 columns ===== */
        @media (max-width: 640px) {
          .why-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 12px !important;
          }
        }

        /* ===== VERY SMALL: ≤ 380px — 1 column ===== */
        @media (max-width: 380px) {
          .why-grid {
            grid-template-columns: 1fr !important;
          }
        }

        /* ===== TABLET: 641px–900px — 2 columns ===== */
        @media (min-width: 641px) and (max-width: 900px) {
          .why-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}