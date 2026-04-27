"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient"; // ← adjust path if different

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Get current session on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen for login/logout changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
      transition: "all 0.3s",
      backgroundColor: scrolled ? "white" : "transparent",
      boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.1)" : "none",
      padding: scrolled ? "12px 0" : "20px 0",
    }}>
      <div style={{
        width: "100%", padding: "0 24px", display: "flex",
        alignItems: "center", justifyContent: "space-between",
        boxSizing: "border-box", maxWidth: "1400px", margin: "0 auto",
      }}>

        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none", flexShrink: 0 }}>
          <span style={{ fontSize: "24px", fontWeight: 800 }}>
            <span style={{ color: "#1A6EFC" }}>Stay</span>
            <span style={{ color: "#FF5C5C" }}>Easy</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="desktop-menu" style={{ display: "flex", alignItems: "center", gap: "40px" }}>
          {["#deals", "#destinations", "#how-it-works"].map((href, i) => (
            <Link key={href} href={href} style={{
              fontWeight: 500, textDecoration: "none",
              color: scrolled ? "#374151" : "white", fontSize: "15px",
            }}>
              {["Deals", "Destinations", "How It Works"][i]}
            </Link>
          ))}
        </div>

        {/* Desktop CTA — changes based on auth */}
        <div className="desktop-menu" style={{ display: "flex", alignItems: "center", gap: "20px", flexShrink: 0 }}>
          {user ? (
            <>
              <span style={{
                fontWeight: 500, fontSize: "15px",
                color: scrolled ? "#374151" : "white",
              }}>
                👋 {user.email}
              </span>
              <button onClick={handleSignOut} style={{
                whiteSpace: "nowrap", fontWeight: 600, padding: "10px 24px",
                borderRadius: "50px", border: "none", cursor: "pointer",
                backgroundColor: scrolled ? "#FF5C5C" : "white",
                color: scrolled ? "white" : "#FF5C5C",
                fontSize: "15px",
              }}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link href="/signin" style={{
                fontWeight: 500, textDecoration: "none",
                color: scrolled ? "#374151" : "white", fontSize: "15px",
              }}>
                Sign In
              </Link>
              <Link href="/signup" style={{
                whiteSpace: "nowrap", fontWeight: 600, padding: "10px 24px",
                borderRadius: "50px", backgroundColor: scrolled ? "#1A6EFC" : "white",
                color: scrolled ? "white" : "#1A6EFC", textDecoration: "none",
                display: "inline-flex", alignItems: "center", gap: "6px",
                boxShadow: "0 4px 15px rgba(26,110,252,0.3)", fontSize: "15px",
              }}>
                Book Now →
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="mobile-menu-btn" style={{
          background: "none", border: "none", cursor: "pointer", fontSize: "24px",
          color: scrolled ? "#374151" : "white", padding: "4px", display: "none",
        }}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div style={{
          backgroundColor: "white", boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
          padding: "16px 24px 24px", display: "flex", flexDirection: "column",
          gap: "16px", borderTop: "1px solid #f3f4f6",
        }}>
          {[
            { href: "#deals", label: "Deals" },
            { href: "#destinations", label: "Destinations" },
            { href: "#how-it-works", label: "How It Works" },
          ].map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} style={{
              color: "#374151", fontWeight: 500, textDecoration: "none",
              fontSize: "16px", padding: "8px 0", borderBottom: "1px solid #f9fafb",
            }}>
              {item.label}
            </Link>
          ))}
          <div style={{ height: "1px", background: "#f3f4f6" }} />
          {user ? (
            <>
              <span style={{ color: "#374151", fontSize: "15px", fontWeight: 500 }}>
                👋 {user.email}
              </span>
              <button onClick={() => { handleSignOut(); setMenuOpen(false); }} style={{
                backgroundColor: "#FF5C5C", color: "white", fontWeight: 600,
                fontSize: "16px", padding: "14px 24px", borderRadius: "50px",
                border: "none", cursor: "pointer", textAlign: "center",
              }}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link href="/signin" onClick={() => setMenuOpen(false)} style={{
                color: "#374151", fontWeight: 500, textDecoration: "none",
                fontSize: "16px", padding: "8px 0",
              }}>
                Sign In
              </Link>
              <Link href="/signup" onClick={() => setMenuOpen(false)} style={{
                backgroundColor: "#1A6EFC", color: "white", fontWeight: 600,
                textDecoration: "none", fontSize: "16px", padding: "14px 24px",
                borderRadius: "50px", textAlign: "center",
                boxShadow: "0 4px 15px rgba(26,110,252,0.3)",
              }}>
                Book Now →
              </Link>
            </>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}