export default function AppDownload() {
  return (
    <section style={{ padding: "80px 0", backgroundColor: "#1A6EFC", width: "100%" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px" }}>
        <div style={{ display: "flex", alignItems: "center", 
          justifyContent: "space-between", gap: "60px", flexWrap: "wrap" }}>
          
          {/* Left Content */}
          <div style={{ flex: 1, minWidth: "300px" }}>
            <span style={{ backgroundColor: "rgba(255,255,255,0.2)", color: "white", 
              padding: "8px 20px", borderRadius: "50px", fontSize: "14px" }}>
              Mobile App
            </span>
            <h2 style={{ fontSize: "36px", fontWeight: 800, color: "white", 
              marginTop: "20px", marginBottom: "15px", lineHeight: "1.3" }}>
              Take StayEasy Everywhere You Go 📱
            </h2>
            <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "16px", 
              marginBottom: "30px", lineHeight: "1.7" }}>
              Book on the go and get app-exclusive deals. 
              App users save an extra 15% on every booking!
            </p>
            <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
              <button style={{ backgroundColor: "black", color: "white", 
                padding: "15px 25px", borderRadius: "12px", border: "none", 
                cursor: "pointer", display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "24px" }}></span>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontSize: "11px", color: "#999" }}>Download on the</div>
                  <div style={{ fontWeight: 700, fontSize: "15px" }}>App Store</div>
                </div>
              </button>
              <button style={{ backgroundColor: "black", color: "white", 
                padding: "15px 25px", borderRadius: "12px", border: "none", 
                cursor: "pointer", display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "24px" }}>▶</span>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontSize: "11px", color: "#999" }}>Get it on</div>
                  <div style={{ fontWeight: 700, fontSize: "15px" }}>Google Play</div>
                </div>
              </button>
            </div>
          </div>

          {/* Right Content */}
          <div style={{ backgroundColor: "rgba(255,255,255,0.1)", borderRadius: "30px", 
            padding: "50px", textAlign: "center", color: "white" }}>
            <div style={{ fontSize: "80px", marginBottom: "15px" }}>📱</div>
            <div style={{ fontSize: "18px", fontWeight: 700 }}>StayEasy App</div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", 
              marginTop: "5px" }}>
              Available on iOS & Android
            </div>
            <div style={{ display: "flex", justifyContent: "center", 
              gap: "5px", marginTop: "15px" }}>
              {[...Array(5)].map((_, i) => (
                <span key={i} style={{ fontSize: "18px" }}>⭐</span>
              ))}
            </div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", 
              marginTop: "5px" }}>
              4.9 • 50K+ Reviews
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}