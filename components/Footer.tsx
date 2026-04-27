export default function Footer() {
  const links = {
    Company: ["About Us", "Careers", "Press", "Blog"],
    Support: ["Help Center", "Contact Us", "FAQ", "Cancellation Policy"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  };

  return (
    <footer style={{ backgroundColor: "#030712", color: "#6B7280", 
      padding: "60px 0 30px", width: "100%" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px" }}>
        
        {/* Top Row */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", 
          gap: "40px", marginBottom: "50px" }}>
          
          {/* Brand */}
          <div>
            <div style={{ fontSize: "24px", fontWeight: 800, marginBottom: "15px" }}>
              <span style={{ color: "#1A6EFC" }}>Stay</span>
              <span style={{ color: "#FF5C5C" }}>Easy</span>
            </div>
            <p style={{ fontSize: "14px", lineHeight: "1.7", marginBottom: "20px" }}>
              Find and book the perfect hotel worldwide. Best price guaranteed.
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              {["📘", "📸", "🐦", "🎵"].map((icon, i) => (
                <button key={i} style={{ width: "38px", height: "38px", 
                  backgroundColor: "#1F2937", border: "none", borderRadius: "50%", 
                  cursor: "pointer", fontSize: "16px" }}>
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 style={{ color: "white", fontWeight: 600, marginBottom: "20px" }}>
                {title}
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {items.map((item, i) => (
                  <a key={i} href="#" 
                    style={{ color: "#6B7280", textDecoration: "none", fontSize: "14px" }}>
                    {item}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Row */}
        <div style={{ borderTop: "1px solid #1F2937", paddingTop: "25px", 
          display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ fontSize: "14px" }}>
            © 2024 StayEasy. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "20px", fontSize: "14px" }}>
            <span>🌐 English</span>
            <span>$ USD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}