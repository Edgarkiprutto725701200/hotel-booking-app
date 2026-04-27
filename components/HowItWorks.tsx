export default function HowItWorks() {
  const steps = [
    {
      icon: "🔍",
      title: "Search",
      description: "Enter your destination, dates and number of guests",
    },
    {
      icon: "⭐",
      title: "Compare",
      description: "Read reviews, compare prices and pick your perfect room",
    },
    {
      icon: "✅",
      title: "Book & Go",
      description: "Instant confirmation and e-receipt sent to your email",
    },
  ];

  return (
    <section id="how-it-works" style={{ padding: "60px 0", backgroundColor: "#F8F9FA", width: "100%" }}>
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
            Simple Process
          </span>
          <h2 style={{
            fontSize: "clamp(24px, 5vw, 36px)",
            fontWeight: 800,
            color: "#1A1A2E",
            marginTop: "10px",
            marginBottom: 0,
          }}>
            Book in 3 Easy Steps
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="how-it-works-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
        }}>
          {steps.map((step, i) => (
            <div key={i} style={{
              textAlign: "center",
              backgroundColor: "white",
              borderRadius: "20px",
              padding: "32px 20px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            }}>
              {/* Icon circle */}
              <div style={{
                width: "72px",
                height: "72px",
                backgroundColor: "rgba(26,110,252,0.1)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
                fontSize: "32px",
              }}>
                {step.icon}
              </div>

              {/* Step number */}
              <div style={{
                width: "32px",
                height: "32px",
                backgroundColor: "#1A6EFC",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 12px",
                color: "white",
                fontWeight: 700,
                fontSize: "14px",
              }}>
                {i + 1}
              </div>

              <h3 style={{
                fontSize: "18px",
                fontWeight: 700,
                color: "#1A1A2E",
                marginBottom: "8px",
                marginTop: 0,
              }}>
                {step.title}
              </h3>
              <p style={{
                color: "#666",
                lineHeight: "1.6",
                fontSize: "14px",
                margin: 0,
              }}>
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .how-it-works-grid {
            grid-template-columns: 1fr !important;
            max-width: 360px;
            margin: 0 auto;
          }
        }
        @media (min-width: 641px) and (max-width: 900px) {
          .how-it-works-grid {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 12px !important;
          }
        }
      `}</style>
    </section>
  );
}