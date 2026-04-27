"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function SignUpPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
    newsletter: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
    setErrors({ ...errors, [name]: "" });
  };

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Enter a valid email";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 8) newErrors.password = "Min 8 characters";
    if (!formData.confirmPassword) newErrors.confirmPassword = "Please confirm password";
    else if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    if (!formData.agreeTerms) newErrors.agreeTerms = "You must agree to the terms";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep1()) setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep2()) return;
    setIsLoading(true);

    const { error } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
      options: {
        data: {
          first_name: formData.firstName,
          last_name: formData.lastName,
          phone: formData.phone,
        },
      },
    });

    if (error) {
      setErrors({ confirmPassword: error.message });
      setIsLoading(false);
      return;
    }

    router.push("/");
    setIsLoading(false);
  };

  const getPasswordStrength = (password: string) => {
    if (!password) return { strength: 0, label: "", color: "#e5e7eb" };
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    if (strength <= 1) return { strength, label: "Weak", color: "#ef4444" };
    if (strength === 2) return { strength, label: "Fair", color: "#f59e0b" };
    if (strength === 3) return { strength, label: "Good", color: "#3b82f6" };
    return { strength, label: "Strong", color: "#22c55e" };
  };

  const passwordStrength = getPasswordStrength(formData.password);

  const inputStyle = {
    width: "100%",
    paddingLeft: "42px",
    paddingRight: "16px",
    paddingTop: "12px",
    paddingBottom: "12px",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    fontSize: "14px",
    background: "#f9fafb",
    outline: "none",
    boxSizing: "border-box" as const,
  };

  const labelStyle = {
    display: "block",
    fontSize: "14px",
    fontWeight: 500,
    color: "#374151",
    marginBottom: "6px",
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
            Join millions of happy travelers 🌍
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
          <div style={{ marginBottom: "20px" }}>
            <h1 style={{ fontSize: "24px", fontWeight: 700, color: "#1a1a1a", margin: 0 }}>
              Create Account
            </h1>
            <p style={{ color: "#6b7280", fontSize: "14px", marginTop: "6px" }}>
              Already have an account?{" "}
              <Link href="/signin" style={{ color: "#1565c0", fontWeight: 600, textDecoration: "none" }}>
                Sign In
              </Link>
            </p>
          </div>

          {/* Step Indicator */}
          <div style={{ display: "flex", alignItems: "center", marginBottom: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{
                width: "32px", height: "32px", borderRadius: "50%",
                background: step >= 1 ? "#1565c0" : "#f3f4f6",
                color: step >= 1 ? "white" : "#9ca3af",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "13px", fontWeight: 700,
              }}>
                {step > 1 ? "✓" : "1"}
              </div>
              <span style={{ fontSize: "12px", fontWeight: 500, color: step >= 1 ? "#1565c0" : "#9ca3af" }}>
                Personal Info
              </span>
            </div>
            <div style={{
              flex: 1, height: "2px", margin: "0 12px",
              background: step >= 2 ? "#1565c0" : "#e5e7eb",
            }} />
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "12px", fontWeight: 500, color: step >= 2 ? "#1565c0" : "#9ca3af" }}>
                Security
              </span>
              <div style={{
                width: "32px", height: "32px", borderRadius: "50%",
                background: step >= 2 ? "#1565c0" : "#f3f4f6",
                color: step >= 2 ? "white" : "#9ca3af",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "13px", fontWeight: 700,
              }}>
                2
              </div>
            </div>
          </div>

          {/* STEP 1 */}
          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

              {/* Social Buttons */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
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
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ flex: 1, height: "1px", background: "#e5e7eb" }} />
                <span style={{ color: "#9ca3af", fontSize: "11px", fontWeight: 500 }}>OR SIGN UP WITH EMAIL</span>
                <div style={{ flex: 1, height: "1px", background: "#e5e7eb" }} />
              </div>

              {/* First & Last Name */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={labelStyle}>First Name</label>
                  <input
                    type="text" name="firstName" value={formData.firstName}
                    onChange={handleChange} placeholder="John"
                    style={{ ...inputStyle, paddingLeft: "12px", border: errors.firstName ? "1px solid #ef4444" : "1px solid #e5e7eb" }}
                  />
                  {errors.firstName && <p style={{ color: "#ef4444", fontSize: "11px", marginTop: "4px" }}>{errors.firstName}</p>}
                </div>
                <div>
                  <label style={labelStyle}>Last Name</label>
                  <input
                    type="text" name="lastName" value={formData.lastName}
                    onChange={handleChange} placeholder="Doe"
                    style={{ ...inputStyle, paddingLeft: "12px", border: errors.lastName ? "1px solid #ef4444" : "1px solid #e5e7eb" }}
                  />
                  {errors.lastName && <p style={{ color: "#ef4444", fontSize: "11px", marginTop: "4px" }}>{errors.lastName}</p>}
                </div>
              </div>

              {/* Email */}
              <div>
                <label style={labelStyle}>Email Address</label>
                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" }}>✉️</span>
                  <input
                    type="email" name="email" value={formData.email}
                    onChange={handleChange} placeholder="you@example.com"
                    style={{ ...inputStyle, border: errors.email ? "1px solid #ef4444" : "1px solid #e5e7eb" }}
                  />
                </div>
                {errors.email && <p style={{ color: "#ef4444", fontSize: "11px", marginTop: "4px" }}>{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label style={labelStyle}>
                  Phone Number <span style={{ color: "#9ca3af", fontWeight: 400 }}>(Optional)</span>
                </label>
                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" }}>📱</span>
                  <input
                    type="tel" name="phone" value={formData.phone}
                    onChange={handleChange} placeholder="+1 (555) 000-0000"
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Continue Button */}
              <button type="button" onClick={handleNextStep} style={{
                width: "100%", background: "#1565c0", color: "white",
                fontWeight: 600, fontSize: "16px", padding: "14px",
                borderRadius: "12px", border: "none", cursor: "pointer",
                boxShadow: "0 4px 15px rgba(21,101,192,0.4)", marginTop: "4px",
              }}>
                Continue →
              </button>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

              {/* Password */}
              <div>
                <label style={labelStyle}>Password</label>
                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" }}>🔒</span>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password" value={formData.password}
                    onChange={handleChange} placeholder="Create a strong password"
                    style={{ ...inputStyle, paddingRight: "46px", border: errors.password ? "1px solid #ef4444" : "1px solid #e5e7eb" }}
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} style={{
                    position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)",
                    background: "none", border: "none", cursor: "pointer", fontSize: "18px", color: "#9ca3af",
                  }}>
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>
                {formData.password && (
                  <div style={{ marginTop: "8px" }}>
                    <div style={{ display: "flex", gap: "4px", marginBottom: "4px" }}>
                      {[1, 2, 3, 4].map((level) => (
                        <div key={level} style={{
                          height: "4px", flex: 1, borderRadius: "4px",
                          background: level <= passwordStrength.strength ? passwordStrength.color : "#e5e7eb",
                          transition: "background 0.3s",
                        }} />
                      ))}
                    </div>
                    <p style={{ fontSize: "12px", fontWeight: 500, color: passwordStrength.color }}>
                      {passwordStrength.label} password
                    </p>
                  </div>
                )}
                {errors.password && <p style={{ color: "#ef4444", fontSize: "11px", marginTop: "4px" }}>{errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div>
                <label style={labelStyle}>Confirm Password</label>
                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" }}>🔒</span>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword" value={formData.confirmPassword}
                    onChange={handleChange} placeholder="Repeat your password"
                    style={{
                      ...inputStyle, paddingRight: "46px",
                      border: errors.confirmPassword
                        ? "1px solid #ef4444"
                        : formData.confirmPassword && formData.password === formData.confirmPassword
                        ? "1px solid #22c55e"
                        : "1px solid #e5e7eb",
                    }}
                  />
                  <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} style={{
                    position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)",
                    background: "none", border: "none", cursor: "pointer", fontSize: "18px", color: "#9ca3af",
                  }}>
                    {showConfirmPassword ? "🙈" : "👁️"}
                  </button>
                </div>
                {formData.confirmPassword && formData.password === formData.confirmPassword && (
                  <p style={{ color: "#22c55e", fontSize: "12px", marginTop: "4px" }}>✓ Passwords match</p>
                )}
                {errors.confirmPassword && <p style={{ color: "#ef4444", fontSize: "11px", marginTop: "4px" }}>{errors.confirmPassword}</p>}
              </div>

              {/* Checkboxes */}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <label style={{ display: "flex", alignItems: "flex-start", gap: "8px", cursor: "pointer" }}>
                  <input
                    type="checkbox" name="agreeTerms" checked={formData.agreeTerms}
                    onChange={handleChange}
                    style={{ width: "16px", height: "16px", marginTop: "2px", cursor: "pointer" }}
                  />
                  <span style={{ fontSize: "13px", color: "#6b7280" }}>
                    I agree to the{" "}
                    <Link href="/terms" style={{ color: "#1565c0", fontWeight: 500, textDecoration: "none" }}>Terms of Service</Link>
                    {" "}and{" "}
                    <Link href="/privacy" style={{ color: "#1565c0", fontWeight: 500, textDecoration: "none" }}>Privacy Policy</Link>
                  </span>
                </label>
                {errors.agreeTerms && <p style={{ color: "#ef4444", fontSize: "11px", marginTop: "-8px" }}>{errors.agreeTerms}</p>}

                <label style={{ display: "flex", alignItems: "flex-start", gap: "8px", cursor: "pointer" }}>
                  <input
                    type="checkbox" name="newsletter" checked={formData.newsletter}
                    onChange={handleChange}
                    style={{ width: "16px", height: "16px", marginTop: "2px", cursor: "pointer" }}
                  />
                  <span style={{ fontSize: "13px", color: "#6b7280" }}>
                    Send me exclusive deals and travel tips 🎉
                  </span>
                </label>
              </div>

              {/* Buttons */}
              <div style={{ display: "flex", gap: "12px", marginTop: "4px" }}>
                <button type="button" onClick={() => setStep(1)} style={{
                  flex: 1, border: "1px solid #e5e7eb", background: "white",
                  color: "#374151", fontWeight: 600, fontSize: "15px",
                  padding: "14px", borderRadius: "12px", cursor: "pointer",
                }}>
                  ← Back
                </button>
                <button type="submit" disabled={isLoading} style={{
                  flex: 1,
                  background: isLoading ? "#93c5fd" : "#1565c0",
                  color: "white", fontWeight: 600, fontSize: "15px",
                  padding: "14px", borderRadius: "12px", border: "none",
                  cursor: isLoading ? "not-allowed" : "pointer",
                  boxShadow: "0 4px 15px rgba(21,101,192,0.4)",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                }}>
                  {isLoading ? "Creating..." : "Create Account 🎉"}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Trust Badges */}
        <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: "20px" }}>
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