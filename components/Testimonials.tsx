export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah M.",
      location: "Business Trip, Tokyo",
      avatar: "👩",
      text: "Booked a last-minute hotel in Tokyo — got an amazing deal and checked in smoothly! Best booking app ever.",
      rating: 5,
    },
    {
      name: "James K.",
      location: "Family Vacation, Bali",
      avatar: "👨",
      text: "The best hotel app I've ever used. Period. Found a 5-star resort for the price of a 3-star. Incredible!",
      rating: 5,
    },
    {
      name: "Maria L.",
      location: "Honeymoon, Maldives",
      avatar: "👩‍🦰",
      text: "StayEasy made our honeymoon perfect. The customer service was outstanding and the hotel was breathtaking.",
      rating: 5,
    },
  ];

  return (
    <section style={{ padding: "80px 0", backgroundColor: "#ffffff", width: "100%" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px" }}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <span style={{ color: "#1A6EFC", fontWeight: 600, fontSize: "14px", 
            textTransform: "uppercase", letterSpacing: "2px" }}>
            Reviews
          </span>
          <h2 style={{ fontSize: "36px", fontWeight: 800, color: "#1A1A2E", 
            marginTop: "10px" }}>
            💬 What Our Guests Say
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", 
          gap: "30px" }}>
          {testimonials.map((t, i) => (
            <div key={i} style={{ backgroundColor: "#F8F9FA", borderRadius: "20px", 
              padding: "35px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
              <div style={{ display: "flex", gap: "4px", marginBottom: "20px" }}>
                {[...Array(t.rating)].map((_, j) => (
                  <span key={j} style={{ fontSize: "18px" }}>⭐</span>
                ))}
              </div>
              <p style={{ color: "#555", marginBottom: "25px", fontStyle: "italic", 
                lineHeight: "1.7", fontSize: "15px" }}>
                "{t.text}"
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                <span style={{ fontSize: "40px" }}>{t.avatar}</span>
                <div>
                  <div style={{ fontWeight: 700, color: "#1A1A2E" }}>{t.name}</div>
                  <div style={{ color: "#888", fontSize: "13px", marginTop: "3px" }}>
                    {t.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}