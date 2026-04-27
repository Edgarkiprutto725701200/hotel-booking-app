"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function SignInPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email: formData.email,
      password: formData.password,
    });

    if (error) {
      setError(error.message);
      setIsLoading(false);
      return;
    }

    router.push("/");
    setIsLoading(false);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1a237e 0%, #1565c0 50%, #1976d2 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "48px 16px",
    }}>

      <div style={{ width: "100%", maxWidth: "440px" }}>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <span style={{ fontSize: "28px", fontWeight: 800 }}>
              <span style={{ color: "white" }}>Stay</span>
              <span style={{ color: "#ff5722" }}>Easy</span>
            </span>
          </Link>
          <p style={{ color: "#90caf9", marginTop: "8px", fontSize: "14px" }}>
            Welcome back! Sign in to your account
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: "white",
          borderRadius: "20px",
          padding: "32px",
          boxShadow: "0 25px 50px rgba(0,0,0,0.25)",
        }}>

          {/* Header */}
          <div style={{ marginBottom: "24px" }}>
            <h1 style={{ fontSize: "24px", fontWeight: 700, color: "#1a1a1a", margin: 0 }}>
              Sign In
            </h1>
            <p style={{ color: "#6b7280", fontSize: "14px", marginTop: "6px" }}>
              Don't have an account?{" "}
              <Link href="/signup" style={{ color: "#1565c0", fontWeight: 600, textDecoration: "none" }}>
                Sign Up
              </Link>
            </p>
          </div>

          {/* Social Buttons */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "20px" }}>

            {/* Google Button */}
            <button style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              gap: "8px", border: "1px solid #e5e7eb", borderRadius: "12px",
              padding: "10px 16px", fontSize: "14px", fontWeight: 500,
              color: "#374151", background: "white", cursor: "pointer",
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </button>

            {/* Facebook Button */}
            <button style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              gap: "8px", border: "1px solid #e5e7eb", borderRadius: "12px",
              padding: "10px 16px", fontSize: "14px", fontWeight: 500,
              color: "#374151", background: "white", cursor: "pointer",
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook
            </button>
          </div>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <div style={{ flex: 1, height: "1px", background: "#e5e7eb" }} />
            <span style={{ color: "#9ca3af", fontSize: "12px", fontWeight: 500 }}>OR CONTINUE WITH EMAIL</span>
            <div style={{ flex: 1, height: "1px", background: "#e5e7eb" }} />
          </div>

          {/* Error */}
          {error && (
            <div style={{
              marginBottom: "16px", padding: "12px",
              background: "#fef2f2", border: "1px solid #fecaca",
              borderRadius: "12px", color: "#ef4444", fontSize: "14px",
            }}>
              ⚠️ {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

            {/* Email */}
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "6px" }}>
                Email Address
              </label>
              <div style={{ position: "relative" }}>
                <span style={{
                  position: "absolute", left: "14px", top: "50%",
                  transform: "translateY(-50%)", fontSize: "16px",
                }}>✉️</span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  style={{
                    width: "100%", paddingLeft: "42px", paddingRight: "16px",
                    paddingTop: "12px", paddingBottom: "12px",
                    border: "1px solid #e5e7eb", borderRadius: "12px",
                    fontSize: "14px", background: "#f9fafb", outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                <label style={{ fontSize: "14px", fontWeight: 500, color: "#374151" }}>
                  Password
                </label>
                <Link href="/forgot-password" style={{ fontSize: "12px", color: "#1565c0", textDecoration: "none", fontWeight: 500 }}>
                  Forgot password?
                </Link>
              </div>
              <div style={{ position: "relative" }}>
                <span style={{
                  position: "absolute", left: "14px", top: "50%",
                  transform: "translateY(-50%)", fontSize: "16px",
                }}>🔒</span>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  style={{
                    width: "100%", paddingLeft: "42px", paddingRight: "46px",
                    paddingTop: "12px", paddingBottom: "12px",
                    border: "1px solid #e5e7eb", borderRadius: "12px",
                    fontSize: "14px", background: "#f9fafb", outline: "none",
                    boxSizing: "border-box",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute", right: "14px", top: "50%",
                    transform: "translateY(-50%)",
                    background: "none", border: "none", cursor: "pointer",
                    fontSize: "18px", color: "#9ca3af",
                  }}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <input
                type="checkbox"
                id="remember"
                style={{ width: "16px", height: "16px", cursor: "pointer" }}
              />
              <label htmlFor="remember" style={{ fontSize: "14px", color: "#6b7280", cursor: "pointer" }}>
                Remember me for 30 days
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: "100%",
                background: isLoading ? "#93c5fd" : "#1565c0",
                color: "white", fontWeight: 600, fontSize: "16px",
                padding: "14px", borderRadius: "12px", border: "none",
                cursor: isLoading ? "not-allowed" : "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                gap: "8px", boxShadow: "0 4px 15px rgba(21,101,192,0.4)",
                marginTop: "4px",
              }}
            >
              {isLoading ? "Signing In..." : "Sign In →"}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p style={{ textAlign: "center", color: "#90caf9", fontSize: "12px", marginTop: "24px" }}>
          By signing in, you agree to our{" "}
          <Link href="/terms" style={{ color: "white", textDecoration: "underline" }}>Terms</Link>
          {" "}&{" "}
          <Link href="/privacy" style={{ color: "white", textDecoration: "underline" }}>Privacy Policy</Link>
        </p>

        {/* Trust Badges */}
        <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: "16px" }}>
          <span style={{ color: "#90caf9", fontSize: "12px" }}>🔒 SSL Secured</span>
          <span style={{ color: "#90caf9", fontSize: "12px" }}>•</span>
          <span style={{ color: "#90caf9", fontSize: "12px" }}>🛡️ GDPR Compliant</span>
          <span style={{ color: "#90caf9", fontSize: "12px" }}>•</span>
          <span style={{ color: "#90caf9", fontSize: "12px" }}>✅ Verified</span>
        </div>

      </div>
    </div>
  );
}