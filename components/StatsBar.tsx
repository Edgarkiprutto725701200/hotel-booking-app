export default function StatsBar() {
  const stats = [
    { icon: "🏨", value: "500K+", label: "Hotels Worldwide" },
    { icon: "✈️", value: "190+", label: "Countries" },
    { icon: "👤", value: "2M+", label: "Happy Guests" },
    { icon: "⭐", value: "4.9", label: "App Store Rating" },
  ];

  return (
    <section style={{ backgroundColor: "#1A6EFC", padding: "50px 0", width: "100%" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
          {stats.map((stat, i) => (
            <div key={i} style={{ textAlign: "center", color: "white", padding: "20px" }}>
              <div style={{ fontSize: "40px", marginBottom: "10px" }}>{stat.icon}</div>
              <div style={{ fontSize: "36px", fontWeight: 800, marginBottom: "5px" }}>
                {stat.value}
              </div>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}