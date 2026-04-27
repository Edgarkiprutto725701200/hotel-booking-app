"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push("/");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [router]);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1a237e 0%, #1565c0 50%, #1976d2 100%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "sans-serif",
      padding: "24px",
      position: "relative",
      overflow: "hidden",
    }}>

      {/* Background blur circles */}
      <div style={{
        position: "absolute",
        top: "-100px",
        right: "-100px",
        width: "400px",
        height: "400px",
        background: "rgba(255,255,255,0.05)",
        borderRadius: "50%",
        filter: "blur(60px)",
      }} />
      <div style={{
        position: "absolute",
        bottom: "-100px",
        left: "-100px",
        width: "400px",
        height: "400px",
        background: "rgba(255,255,255,0.05)",
        borderRadius: "50%",
        filter: "blur(60px)",
      }} />

      {/* Navbar */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        padding: "20px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <span style={{ fontSize: "24px", fontWeight: 800 }}>
            <span style={{ color: "white" }}>Stay</span>
            <span style={{ color: "#ff5722" }}>Easy</span>
          </span>
        </Link>
        <Link href="/" style={{
          background: "rgba(255,255,255,0.15)",
          border: "1px solid rgba(255,255,255,0.3)",
          color: "white",
          padding: "8px 20px",
          borderRadius: "20px",
          textDecoration: "none",
          fontSize: "14px",
          fontWeight: 500,
        }}>
          🏠 Go Home
        </Link>
      </div>

      {/* Main Content */}
      <div style={{
        textAlign: "center",
        position: "relative",
        zIndex: 10,
        maxWidth: "600px",
        width: "100%",
      }}>

        {/* 404 Big Text */}
        <div style={{ position: "relative", marginBottom: "8px" }}>
          <h1 style={{
            fontSize: "160px",
            fontWeight: 900,
            color: "rgba(255,255,255,0.08)",
            margin: 0,
            lineHeight: 1,
            userSelect: "none",
            letterSpacing: "-8px",
          }}>
            404
          </h1>
          <div style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontSize: "80px",
          }}>
            🏨
          </div>
        </div>

        {/* Error Message */}
        <h2 style={{
          fontSize: "32px",
          fontWeight: 800,
          color: "white",
          margin: "0 0 12px 0",
        }}>
          Oops! Room Not Found
        </h2>
        <p style={{
          fontSize: "16px",
          color: "rgba(255,255,255,0.75)",
          margin: "0 0 32px 0",
          lineHeight: 1.7,
        }}>
          Looks like this page checked out! 🧳<br />
          The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Auto redirect countdown */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "10px",
          background: "rgba(255,255,255,0.1)",
          border: "1px solid rgba(255,255,255,0.2)",
          borderRadius: "50px",
          padding: "10px 20px",
          marginBottom: "32px",
        }}>
          <div style={{
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            background: "#ff5722",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "13px",
            fontWeight: 800,
            flexShrink: 0,
          }}>
            {countdown}
          </div>
          <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>
            Redirecting to homepage in {countdown} second{countdown !== 1 ? "s" : ""}...
          </span>
        </div>

        {/* Action Buttons */}
        <div style={{
          display: "flex",
          gap: "12px",
          justifyContent: "center",
          flexWrap: "wrap",
          marginBottom: "40px",
        }}>
          <button
            onClick={() => router.back()}
            style={{
              background: "rgba(255,255,255,0.15)",
              border: "2px solid rgba(255,255,255,0.3)",
              color: "white",
              fontWeight: 700,
              fontSize: "15px",
              padding: "14px 28px",
              borderRadius: "12px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            ← Go Back
          </button>

          <Link href="/" style={{
            background: "white",
            color: "#1565c0",
            fontWeight: 700,
            fontSize: "15px",
            padding: "14px 28px",
            borderRadius: "12px",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
          }}>
            🏠 Back to Home
          </Link>

          <Link href="/search" style={{
            background: "#ff5722",
            color: "white",
            fontWeight: 700,
            fontSize: "15px",
            padding: "14px 28px",
            borderRadius: "12px",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 4px 15px rgba(255,87,34,0.4)",
          }}>
            🔍 Search Hotels
          </Link>
        </div>

        {/* Quick Links */}
        <div style={{
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: "16px",
          padding: "20px 24px",
          backdropFilter: "blur(10px)",
        }}>
          <p style={{
            margin: "0 0 14px 0",
            fontSize: "13px",
            color: "rgba(255,255,255,0.6)",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "1px",
          }}>
            Popular Pages
          </p>
          <div style={{
            display: "flex",
            gap: "10px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}>
            {[
              { href: "/", label: "🏠 Home" },
              { href: "/search", label: "🔍 Search" },
              { href: "/signin", label: "🔐 Sign In" },
              { href: "/signup", label: "📝 Sign Up" },
              { href: "/dashboard", label: "👤 Dashboard" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "white",
                  fontSize: "13px",
                  fontWeight: 500,
                  padding: "8px 16px",
                  borderRadius: "20px",
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Fun Message */}
        <p style={{
          marginTop: "24px",
          fontSize: "13px",
          color: "rgba(255,255,255,0.5)",
        }}>
          Error 404 · Page not found · StayEasy © 2025
        </p>
      </div>
    </div>
  );
}