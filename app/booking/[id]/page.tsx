"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const hotelData: Record<string, {
  name: string;
  location: string;
  image: string;
  rating: number;
  stars: number;
  rooms: Record<string, {
    name: string;
    price: number;
    beds: string;
    size: string;
  }>;
}> = {
  "1": {
    name: "Grand Royal Hotel",
    location: "Paris, France",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=250&fit=crop",
    rating: 4.9,
    stars: 5,
    rooms: {
      "1": { name: "Deluxe Room", price: 299, beds: "1 King Bed", size: "35m²" },
      "2": { name: "Superior Suite", price: 499, beds: "1 King Bed + Sofa", size: "55m²" },
      "3": { name: "Presidential Suite", price: 899, beds: "2 King Beds", size: "120m²" },
    },
  },
  "2": {
    name: "Ocean View Resort",
    location: "Bali, Indonesia",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=250&fit=crop",
    rating: 4.8,
    stars: 5,
    rooms: {
      "1": { name: "Garden Villa", price: 189, beds: "1 King Bed", size: "45m²" },
      "2": { name: "Ocean Suite", price: 349, beds: "1 King Bed", size: "70m²" },
      "3": { name: "Beach House", price: 599, beds: "2 King Beds", size: "150m²" },
    },
  },
};

const defaultHotel = hotelData["1"];

export default function BookingPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ room?: string; checkIn?: string; checkOut?: string; guests?: string }>;
}) {
  const router = useRouter();
  const { id } = React.use(params);
  const query = React.use(searchParams);

  const hotel = hotelData[id] || defaultHotel;
  const roomId = query.room || "1";
  const room = hotel.rooms[roomId] || hotel.rooms["1"];
  const checkIn = query.checkIn || "";
  const checkOut = query.checkOut || "";
  const guestsCount = query.guests || "2";

  const nights = checkIn && checkOut
    ? Math.max(1, Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)))
    : 1;

  const subtotal = room.price * nights;
  const taxes = Math.round(subtotal * 0.12);
  const total = subtotal + taxes;

  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    specialRequests: "",
    cardNumber: "",
    cardName: "",
    cardExpiry: "",
    cardCVV: "",
    paymentMethod: "card",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (name === "cardNumber") {
      const formatted = value.replace(/\D/g, "").replace(/(\d{4})/g, "\$1 ").trim().slice(0, 19);
      setFormData({ ...formData, [name]: formatted });
      return;
    }

    if (name === "cardExpiry") {
      const formatted = value.replace(/\D/g, "").replace(/(\d{2})(\d)/, "\$1/\$2").slice(0, 5);
      setFormData({ ...formData, [name]: formatted });
      return;
    }

    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = "Required";
    if (!formData.lastName.trim()) newErrors.lastName = "Required";
    if (!formData.email.trim()) newErrors.email = "Required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email";
    if (!formData.phone.trim()) newErrors.phone = "Required";
    if (!formData.country.trim()) newErrors.country = "Required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    if (formData.paymentMethod !== "card") return true;
    const newErrors: Record<string, string> = {};
    if (!formData.cardNumber.trim()) newErrors.cardNumber = "Required";
    else if (formData.cardNumber.replace(/\s/g, "").length < 16) newErrors.cardNumber = "Invalid card number";
    if (!formData.cardName.trim()) newErrors.cardName = "Required";
    if (!formData.cardExpiry.trim()) newErrors.cardExpiry = "Required";
    if (!formData.cardCVV.trim()) newErrors.cardCVV = "Required";
    else if (formData.cardCVV.length < 3) newErrors.cardCVV = "Invalid CVV";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
  };

  const handleConfirmBooking = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2500));
    router.push(`/confirmation/${id}?room=${roomId}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guestsCount}&total=${total}`);
    setIsLoading(false);
  };

  const inputStyle = (hasError?: boolean) => ({
    width: "100%",
    padding: "12px 14px",
    border: `1px solid ${hasError ? "#ef4444" : "#e5e7eb"}`,
    borderRadius: "10px",
    fontSize: "14px",
    outline: "none",
    background: "#f9fafb",
    boxSizing: "border-box" as const,
    color: "#374151",
  });

  const labelStyle = {
    display: "block",
    fontSize: "13px",
    fontWeight: 600,
    color: "#374151",
    marginBottom: "6px",
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", fontFamily: "sans-serif" }}>

      {/* ===== TOP NAV ===== */}
      <div style={{
        background: "linear-gradient(135deg, #1a237e 0%, #1565c0 100%)",
        padding: "16px 0",
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
        }}>
          <Link href="/" style={{ textDecoration: "none", flexShrink: 0 }}>
            <span style={{ fontSize: "22px", fontWeight: 800 }}>
              <span style={{ color: "white" }}>Stay</span>
              <span style={{ color: "#ff5722" }}>Easy</span>
            </span>
          </Link>

          {/* Step indicators */}
          <div style={{ display: "flex", alignItems: "center", gap: "4px", overflowX: "auto" }}>
            {["Guest Info", "Payment", "Review"].map((label, i) => (
              <React.Fragment key={label}>
                <div style={{ display: "flex", alignItems: "center", gap: "4px", flexShrink: 0 }}>
                  <div style={{
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    background: step > i + 1 ? "#22c55e" : step === i + 1 ? "white" : "rgba(255,255,255,0.3)",
                    color: step === i + 1 ? "#1565c0" : "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "11px",
                    fontWeight: 700,
                    flexShrink: 0,
                  }}>
                    {step > i + 1 ? "✓" : i + 1}
                  </div>
                  <span style={{
                    fontSize: "12px",
                    fontWeight: 500,
                    color: step === i + 1 ? "white" : "rgba(255,255,255,0.6)",
                    display: "none",
                  }}
                    className="step-label"
                  >
                    {label}
                  </span>
                </div>
                {i < 2 && (
                  <div style={{
                    width: "20px",
                    height: "2px",
                    background: step > i + 1 ? "#22c55e" : "rgba(255,255,255,0.3)",
                    flexShrink: 0,
                  }} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "16px" }}>

        {/* Breadcrumb */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          marginBottom: "16px",
          fontSize: "13px",
          color: "#6b7280",
          flexWrap: "wrap",
        }}>
          <Link href="/" style={{ color: "#1565c0", textDecoration: "none" }}>Home</Link>
          <span>›</span>
          <Link href="/search" style={{ color: "#1565c0", textDecoration: "none" }}>Search</Link>
          <span>›</span>
          <Link href={`/hotel/${id}`} style={{ color: "#1565c0", textDecoration: "none" }}>{hotel.name}</Link>
          <span>›</span>
          <span style={{ color: "#374151", fontWeight: 500 }}>Booking</span>
        </div>

        {/* Mobile Summary Toggle */}
        <div className="mobile-summary-toggle" style={{
          display: "none",
          background: "white",
          borderRadius: "12px",
          padding: "14px 16px",
          marginBottom: "16px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          cursor: "pointer",
        }} onClick={() => setShowSummary(!showSummary)}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <img
                src={hotel.image}
                alt={hotel.name}
                style={{ width: "44px", height: "44px", borderRadius: "8px", objectFit: "cover" }}
              />
              <div>
                <p style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#1a1a1a" }}>{hotel.name}</p>
                <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>{room.name} · {nights} night{nights > 1 ? "s" : ""}</p>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ margin: 0, fontSize: "16px", fontWeight: 800, color: "#1565c0" }}>${total}</p>
              <p style={{ margin: 0, fontSize: "11px", color: "#6b7280" }}>{showSummary ? "▲ Hide" : "▼ Show"} details</p>
            </div>
          </div>
        </div>

        <div className="booking-layout" style={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>

          {/* ===== LEFT - FORM ===== */}
          <div style={{ flex: 1, minWidth: 0 }}>

            {/* ======================== STEP 1: GUEST INFO ======================== */}
            {step === 1 && (
              <div style={{
                background: "white",
                borderRadius: "16px",
                padding: "24px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              }}>
                <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#1a1a1a", margin: "0 0 6px 0" }}>
                  👤 Guest Information
                </h2>
                <p style={{ color: "#6b7280", fontSize: "14px", margin: "0 0 20px 0" }}>
                  Please enter the details of the primary guest
                </p>

                {/* Name Row */}
                <div className="two-col-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
                  <div>
                    <label style={labelStyle}>First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="John"
                      style={inputStyle(!!errors.firstName)}
                    />
                    {errors.firstName && (
                      <p style={{ color: "#ef4444", fontSize: "11px", margin: "4px 0 0 0" }}>{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <label style={labelStyle}>Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Doe"
                      style={inputStyle(!!errors.lastName)}
                    />
                    {errors.lastName && (
                      <p style={{ color: "#ef4444", fontSize: "11px", margin: "4px 0 0 0" }}>{errors.lastName}</p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div style={{ marginBottom: "14px" }}>
                  <label style={labelStyle}>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    style={inputStyle(!!errors.email)}
                  />
                  {errors.email && (
                    <p style={{ color: "#ef4444", fontSize: "11px", margin: "4px 0 0 0" }}>{errors.email}</p>
                  )}
                  <p style={{ color: "#6b7280", fontSize: "12px", margin: "4px 0 0 0" }}>
                    📧 Booking confirmation will be sent here
                  </p>
                </div>

                {/* Phone & Country */}
                <div className="two-col-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
                  <div>
                    <label style={labelStyle}>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      style={inputStyle(!!errors.phone)}
                    />
                    {errors.phone && (
                      <p style={{ color: "#ef4444", fontSize: "11px", margin: "4px 0 0 0" }}>{errors.phone}</p>
                    )}
                  </div>
                  <div>
                    <label style={labelStyle}>Country *</label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      style={inputStyle(!!errors.country)}
                    >
                      <option value="">Select country</option>
                      <option value="US">🇺🇸 United States</option>
                      <option value="UK">🇬🇧 United Kingdom</option>
                      <option value="CA">🇨🇦 Canada</option>
                      <option value="AU">🇦🇺 Australia</option>
                      <option value="FR">🇫🇷 France</option>
                      <option value="DE">🇩🇪 Germany</option>
                      <option value="JP">🇯🇵 Japan</option>
                      <option value="SG">🇸🇬 Singapore</option>
                      <option value="AE">🇦🇪 UAE</option>
                      <option value="OTHER">🌍 Other</option>
                    </select>
                    {errors.country && (
                      <p style={{ color: "#ef4444", fontSize: "11px", margin: "4px 0 0 0" }}>{errors.country}</p>
                    )}
                  </div>
                </div>

                {/* Special Requests */}
                <div style={{ marginBottom: "20px" }}>
                  <label style={labelStyle}>
                    Special Requests{" "}
                    <span style={{ color: "#9ca3af", fontWeight: 400 }}>(Optional)</span>
                  </label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleChange}
                    placeholder="Any special requests? (e.g. early check-in, high floor, dietary requirements...)"
                    rows={3}
                    style={{
                      ...inputStyle(),
                      resize: "vertical",
                      fontFamily: "sans-serif",
                    }}
                  />
                </div>

                {/* Policies */}
                <div style={{
                  padding: "14px",
                  background: "#f0f7ff",
                  borderRadius: "12px",
                  marginBottom: "20px",
                  border: "1px solid #bfdbfe",
                }}>
                  <h4 style={{ margin: "0 0 10px 0", fontSize: "14px", fontWeight: 700, color: "#1565c0" }}>
                    📋 Booking Policies
                  </h4>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    {[
                      "✅ Free cancellation up to 24 hours before check-in",
                      "🕐 Check-in: 3:00 PM | Check-out: 12:00 PM",
                      "🚭 Non-smoking rooms available",
                      "🐾 Pet-friendly rooms available on request",
                    ].map((policy, i) => (
                      <p key={i} style={{ margin: 0, fontSize: "13px", color: "#374151" }}>
                        {policy}
                      </p>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleNextStep}
                  style={{
                    width: "100%",
                    background: "#1565c0",
                    color: "white",
                    fontWeight: 700,
                    fontSize: "16px",
                    padding: "16px",
                    borderRadius: "12px",
                    border: "none",
                    cursor: "pointer",
                    boxShadow: "0 4px 15px rgba(21,101,192,0.4)",
                  }}
                >
                  Continue to Payment →
                </button>
              </div>
            )}

            {/* ======================== STEP 2: PAYMENT ======================== */}
            {step === 2 && (
              <div style={{
                background: "white",
                borderRadius: "16px",
                padding: "24px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              }}>
                <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#1a1a1a", margin: "0 0 6px 0" }}>
                  💳 Payment Details
                </h2>
                <p style={{ color: "#6b7280", fontSize: "14px", margin: "0 0 20px 0" }}>
                  Your payment information is encrypted and secure
                </p>

                {/* Payment Method Selector */}
                <div className="payment-methods" style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
                  {[
                    { id: "card", label: "💳 Card" },
                    { id: "paypal", label: "🅿️ PayPal" },
                    { id: "applepay", label: "🍎 Apple Pay" },
                  ].map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setFormData({ ...formData, paymentMethod: method.id })}
                      style={{
                        flex: 1,
                        padding: "10px 8px",
                        border: formData.paymentMethod === method.id
                          ? "2px solid #1565c0"
                          : "2px solid #e5e7eb",
                        borderRadius: "12px",
                        background: formData.paymentMethod === method.id ? "#f0f7ff" : "white",
                        cursor: "pointer",
                        fontSize: "12px",
                        fontWeight: 600,
                        color: formData.paymentMethod === method.id ? "#1565c0" : "#6b7280",
                        transition: "all 0.2s",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {method.label}
                    </button>
                  ))}
                </div>

                {/* Card Form */}
                {formData.paymentMethod === "card" && (
                  <div>
                    <div style={{ marginBottom: "14px" }}>
                      <label style={labelStyle}>Card Number *</label>
                      <div style={{ position: "relative" }}>
                        <input
                          type="text"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleChange}
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                          style={{ ...inputStyle(!!errors.cardNumber), paddingRight: "80px" }}
                        />
                        <div style={{
                          position: "absolute",
                          right: "14px",
                          top: "50%",
                          transform: "translateY(-50%)",
                          display: "flex",
                          gap: "4px",
                        }}>
                          {["💳", "🔵", "🟡"].map((icon, i) => (
                            <span key={i} style={{ fontSize: "14px" }}>{icon}</span>
                          ))}
                        </div>
                      </div>
                      {errors.cardNumber && (
                        <p style={{ color: "#ef4444", fontSize: "11px", margin: "4px 0 0 0" }}>{errors.cardNumber}</p>
                      )}
                    </div>

                    <div style={{ marginBottom: "14px" }}>
                      <label style={labelStyle}>Cardholder Name *</label>
                      <input
                        type="text"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleChange}
                        placeholder="John Doe"
                        style={inputStyle(!!errors.cardName)}
                      />
                      {errors.cardName && (
                        <p style={{ color: "#ef4444", fontSize: "11px", margin: "4px 0 0 0" }}>{errors.cardName}</p>
                      )}
                    </div>

                    <div className="two-col-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "20px" }}>
                      <div>
                        <label style={labelStyle}>Expiry Date *</label>
                        <input
                          type="text"
                          name="cardExpiry"
                          value={formData.cardExpiry}
                          onChange={handleChange}
                          placeholder="MM/YY"
                          maxLength={5}
                          style={inputStyle(!!errors.cardExpiry)}
                        />
                        {errors.cardExpiry && (
                          <p style={{ color: "#ef4444", fontSize: "11px", margin: "4px 0 0 0" }}>{errors.cardExpiry}</p>
                        )}
                      </div>
                      <div>
                        <label style={labelStyle}>CVV *</label>
                        <input
                          type="password"
                          name="cardCVV"
                          value={formData.cardCVV}
                          onChange={handleChange}
                          placeholder="•••"
                          maxLength={4}
                          style={inputStyle(!!errors.cardCVV)}
                        />
                        {errors.cardCVV && (
                          <p style={{ color: "#ef4444", fontSize: "11px", margin: "4px 0 0 0" }}>{errors.cardCVV}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {formData.paymentMethod === "paypal" && (
                  <div style={{
                    padding: "32px 20px",
                    textAlign: "center",
                    background: "#f8faff",
                    borderRadius: "12px",
                    marginBottom: "20px",
                    border: "1px solid #e5e7eb",
                  }}>
                    <p style={{ fontSize: "36px", margin: "0 0 12px 0" }}>🅿️</p>
                    <p style={{ fontSize: "16px", fontWeight: 600, color: "#374151", margin: "0 0 8px 0" }}>
                      Pay with PayPal
                    </p>
                    <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
                      You will be redirected to PayPal to complete your payment
                    </p>
                  </div>
                )}

                {formData.paymentMethod === "applepay" && (
                  <div style={{
                    padding: "32px 20px",
                    textAlign: "center",
                    background: "#f8faff",
                    borderRadius: "12px",
                    marginBottom: "20px",
                    border: "1px solid #e5e7eb",
                  }}>
                    <p style={{ fontSize: "36px", margin: "0 0 12px 0" }}>🍎</p>
                    <p style={{ fontSize: "16px", fontWeight: 600, color: "#374151", margin: "0 0 8px 0" }}>
                      Pay with Apple Pay
                    </p>
                    <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
                      Use Touch ID or Face ID to complete your payment
                    </p>
                  </div>
                )}

                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "12px 14px",
                  background: "#f0fdf4",
                  borderRadius: "10px",
                  marginBottom: "20px",
                  border: "1px solid #bbf7d0",
                }}>
                  <span style={{ fontSize: "18px" }}>🔒</span>
                  <div>
                    <p style={{ margin: 0, fontSize: "13px", fontWeight: 600, color: "#166534" }}>
                      256-bit SSL Encryption
                    </p>
                    <p style={{ margin: 0, fontSize: "12px", color: "#16a34a" }}>
                      Your payment data is fully encrypted and secure
                    </p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "12px" }}>
                  <button
                    onClick={() => setStep(1)}
                    style={{
                      flex: "0 0 100px",
                      border: "1px solid #e5e7eb",
                      background: "white",
                      color: "#374151",
                      fontWeight: 600,
                      fontSize: "15px",
                      padding: "14px",
                      borderRadius: "12px",
                      cursor: "pointer",
                    }}
                  >
                    ← Back
                  </button>
                  <button
                    onClick={handleNextStep}
                    style={{
                      flex: 1,
                      background: "#1565c0",
                      color: "white",
                      fontWeight: 700,
                      fontSize: "15px",
                      padding: "14px",
                      borderRadius: "12px",
                      border: "none",
                      cursor: "pointer",
                      boxShadow: "0 4px 15px rgba(21,101,192,0.4)",
                    }}
                  >
                    Review Booking →
                  </button>
                </div>
              </div>
            )}

            {/* ======================== STEP 3: REVIEW ======================== */}
            {step === 3 && (
              <div style={{
                background: "white",
                borderRadius: "16px",
                padding: "24px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              }}>
                <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#1a1a1a", margin: "0 0 6px 0" }}>
                  📋 Review Your Booking
                </h2>
                <p style={{ color: "#6b7280", fontSize: "14px", margin: "0 0 20px 0" }}>
                  Please review all details before confirming
                </p>

                {/* Guest Summary */}
                <div style={{
                  padding: "14px",
                  background: "#f8faff",
                  borderRadius: "12px",
                  marginBottom: "14px",
                  border: "1px solid #e8f0fe",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                    <h4 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#1a1a1a" }}>
                      👤 Guest Details
                    </h4>
                    <button
                      onClick={() => setStep(1)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#1565c0",
                        fontSize: "13px",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      ✏️ Edit
                    </button>
                  </div>
                  <div className="two-col-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                    {[
                      { label: "Name", value: `${formData.firstName} ${formData.lastName}` },
                      { label: "Email", value: formData.email },
                      { label: "Phone", value: formData.phone },
                      { label: "Country", value: formData.country },
                    ].map((item) => (
                      <div key={item.label}>
                        <p style={{ margin: 0, fontSize: "12px", color: "#9ca3af" }}>{item.label}</p>
                        <p style={{ margin: 0, fontSize: "13px", fontWeight: 500, color: "#374151", wordBreak: "break-word" }}>{item.value}</p>
                      </div>
                    ))}
                  </div>
                  {formData.specialRequests && (
                    <div style={{ marginTop: "10px", paddingTop: "10px", borderTop: "1px solid #e5e7eb" }}>
                      <p style={{ margin: 0, fontSize: "12px", color: "#9ca3af" }}>Special Requests</p>
                      <p style={{ margin: 0, fontSize: "13px", color: "#374151" }}>{formData.specialRequests}</p>
                    </div>
                  )}
                </div>

                {/* Payment Summary */}
                <div style={{
                  padding: "14px",
                  background: "#f8faff",
                  borderRadius: "12px",
                  marginBottom: "20px",
                  border: "1px solid #e8f0fe",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                    <h4 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#1a1a1a" }}>
                      💳 Payment Method
                    </h4>
                    <button
                      onClick={() => setStep(2)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#1565c0",
                        fontSize: "13px",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      ✏️ Edit
                    </button>
                  </div>
                  {formData.paymentMethod === "card" ? (
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{ fontSize: "22px" }}>💳</span>
                      <div>
                        <p style={{ margin: 0, fontSize: "14px", fontWeight: 600, color: "#374151" }}>
                          {formData.cardName || "Card Holder"}
                        </p>
                        <p style={{ margin: 0, fontSize: "13px", color: "#6b7280" }}>
                          •••• •••• •••• {formData.cardNumber.slice(-4) || "****"}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p style={{ margin: 0, fontSize: "14px", fontWeight: 600, color: "#374151" }}>
                      {formData.paymentMethod === "paypal" ? "🅿️ PayPal" : "🍎 Apple Pay"}
                    </p>
                  )}
                </div>

                {/* Terms */}
                <div style={{
                  padding: "14px",
                  background: "#fff8f0",
                  borderRadius: "12px",
                  marginBottom: "20px",
                  border: "1px solid #fed7aa",
                }}>
                  <p style={{ margin: 0, fontSize: "13px", color: "#92400e", lineHeight: 1.6 }}>
                    By confirming this booking, you agree to our{" "}
                    <Link href="/terms" style={{ color: "#1565c0", fontWeight: 600 }}>Terms & Conditions</Link>
                    {" "}and{" "}
                    <Link href="/privacy" style={{ color: "#1565c0", fontWeight: 600 }}>Privacy Policy</Link>.
                    Your card will be charged ${total} upon confirmation.
                  </p>
                </div>

                {/* Buttons */}
                <div style={{ display: "flex", gap: "12px" }}>
                  <button
                    onClick={() => setStep(2)}
                    style={{
                      flex: "0 0 100px",
                      border: "1px solid #e5e7eb",
                      background: "white",
                      color: "#374151",
                      fontWeight: 600,
                      fontSize: "15px",
                      padding: "14px",
                      borderRadius: "12px",
                      cursor: "pointer",
                    }}
                  >
                    ← Back
                  </button>
                  <button
                    onClick={handleConfirmBooking}
                    disabled={isLoading}
                    style={{
                      flex: 1,
                      background: isLoading ? "#93c5fd" : "#1565c0",
                      color: "white",
                      fontWeight: 700,
                      fontSize: "15px",
                      padding: "14px",
                      borderRadius: "12px",
                      border: "none",
                      cursor: isLoading ? "not-allowed" : "pointer",
                      boxShadow: "0 4px 15px rgba(21,101,192,0.4)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                    }}
                  >
                    {isLoading ? (
                      <>
                        <svg
                          style={{ animation: "spin 1s linear infinite", width: "18px", height: "18px" }}
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="white" strokeWidth="4" />
                          <path style={{ opacity: 0.75 }} fill="white" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Confirming...
                      </>
                    ) : (
                      `✅ Confirm & Pay $${total}`
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* ===== RIGHT - BOOKING SUMMARY ===== */}
          <div className="booking-summary" style={{ width: "320px", flexShrink: 0, position: "sticky", top: "90px" }}>
            <div style={{
              background: "white",
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            }}>
              <div style={{ position: "relative" }}>
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  style={{ width: "100%", height: "160px", objectFit: "cover", display: "block" }}
                />
                <div style={{
                  position: "absolute",
                  top: "12px",
                  left: "12px",
                  background: "rgba(0,0,0,0.6)",
                  color: "white",
                  fontSize: "12px",
                  fontWeight: 600,
                  padding: "4px 10px",
                  borderRadius: "20px",
                }}>
                  ⭐ {hotel.rating}
                </div>
              </div>

              <div style={{ padding: "18px" }}>
                <h3 style={{ margin: "0 0 4px 0", fontSize: "16px", fontWeight: 700, color: "#1a1a1a" }}>
                  {hotel.name}
                </h3>
                <p style={{ margin: "0 0 14px 0", fontSize: "13px", color: "#6b7280" }}>
                  📍 {hotel.location}
                </p>

                <div style={{ height: "1px", background: "#f3f4f6", marginBottom: "14px" }} />

                <div style={{ display: "flex", flexDirection: "column", gap: "9px", marginBottom: "14px" }}>
                  {[
                    { icon: "🛏️", label: "Room", value: room.name },
                    { icon: "📐", label: "Size", value: `${room.size} · ${room.beds}` },
                    {
                      icon: "📅",
                      label: "Check-in",
                      value: checkIn ? new Date(checkIn).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) : "Not set",
                    },
                    {
                      icon: "📅",
                      label: "Check-out",
                      value: checkOut ? new Date(checkOut).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) : "Not set",
                    },
                    { icon: "🌙", label: "Duration", value: `${nights} night${nights > 1 ? "s" : ""}` },
                    { icon: "👥", label: "Guests", value: `${guestsCount} Guest${Number(guestsCount) > 1 ? "s" : ""}` },
                  ].map((item) => (
                    <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "13px", color: "#6b7280" }}>
                        {item.icon} {item.label}
                      </span>
                      <span style={{ fontSize: "13px", fontWeight: 600, color: "#374151" }}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ height: "1px", background: "#f3f4f6", marginBottom: "14px" }} />

                <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "14px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "13px", color: "#6b7280" }}>
                      ${room.price} × {nights} night{nights > 1 ? "s" : ""}
                    </span>
                    <span style={{ fontSize: "13px", fontWeight: 600, color: "#374151" }}>${subtotal}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "13px", color: "#6b7280" }}>Taxes & fees (12%)</span>
                    <span style={{ fontSize: "13px", fontWeight: 600, color: "#374151" }}>${taxes}</span>
                  </div>
                  <div style={{ height: "1px", background: "#f3f4f6", margin: "2px 0" }} />
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "15px", fontWeight: 700, color: "#1a1a1a" }}>Total</span>
                    <span style={{ fontSize: "17px", fontWeight: 800, color: "#1565c0" }}>${total}</span>
                  </div>
                </div>

                <div style={{
                  padding: "12px",
                  background: "#f0fdf4",
                  borderRadius: "10px",
                  border: "1px solid #bbf7d0",
                }}>
                  {[
                    "🔄 Free cancellation",
                    "💳 No charge until check-in",
                    "🔒 Secure payment",
                  ].map((perk, i) => (
                    <p key={i} style={{ margin: i === 0 ? 0 : "6px 0 0 0", fontSize: "12px", color: "#166534", fontWeight: 500 }}>
                      {perk}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Need Help */}
            <div style={{
              background: "linear-gradient(135deg, #1a237e 0%, #1565c0 100%)",
              borderRadius: "16px",
              padding: "18px",
              marginTop: "14px",
              textAlign: "center",
            }}>
              <p style={{ fontSize: "20px", margin: "0 0 8px 0" }}>💬</p>
              <p style={{ margin: "0 0 4px 0", fontWeight: 700, fontSize: "15px", color: "white" }}>Need Help?</p>
              <p style={{ margin: "0 0 12px 0", fontSize: "13px", color: "rgba(255,255,255,0.8)" }}>
                Available 24/7 for support
              </p>
              <button style={{
                background: "white",
                color: "#1565c0",
                fontWeight: 700,
                fontSize: "14px",
                padding: "10px 20px",
                borderRadius: "10px",
                border: "none",
                cursor: "pointer",
                width: "100%",
              }}>
                Chat with Us 💬
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* ===== TABLET: ≤ 900px ===== */
        @media (max-width: 900px) {
          .booking-layout {
            flex-direction: column !important;
          }
          .booking-summary {
            width: 100% !important;
            position: static !important;
            top: auto !important;
          }
          .step-label {
            display: inline !important;
            font-size: 11px !important;
          }
        }

        /* ===== MOBILE: ≤ 640px ===== */
        @media (max-width: 640px) {
          .booking-layout {
            flex-direction: column !important;
            gap: 16px !important;
          }

          .booking-summary {
            width: 100% !important;
            position: static !important;
          }

          /* Hide summary on mobile — show only via toggle */
          .booking-summary {
            display: none !important;
          }
          .booking-summary.mobile-visible {
            display: block !important;
          }

          /* Show the mobile toggle bar */
          .mobile-summary-toggle {
            display: block !important;
          }

          /* Stack 2-col grids to single column */
          .two-col-grid {
            grid-template-columns: 1fr !important;
          }

          /* Payment method buttons: wrap */
          .payment-methods {
            flex-wrap: wrap !important;
          }
          .payment-methods button {
            flex: 1 1 calc(33% - 8px) !important;
            min-width: 90px !important;
          }

          /* Step labels hidden on very small screens */
          .step-label {
            display: none !important;
          }
        }

        /* ===== VERY SMALL: ≤ 380px ===== */
        @media (max-width: 380px) {
          .payment-methods button {
            flex: 1 1 100% !important;
          }
        }
      `}</style>

      {/* Mobile summary overlay — rendered after toggle */}
      {showSummary && (
        <div
          className="mobile-summary-overlay"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 999,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
          onClick={() => setShowSummary(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "white",
              borderRadius: "20px 20px 0 0",
              maxHeight: "85vh",
              overflowY: "auto",
              padding: "0 0 24px 0",
            }}
          >
            {/* Handle bar */}
            <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 4px" }}>
              <div style={{ width: "40px", height: "4px", borderRadius: "2px", background: "#d1d5db" }} />
            </div>

            <div style={{ padding: "0 20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <h3 style={{ margin: 0, fontSize: "17px", fontWeight: 700, color: "#1a1a1a" }}>Booking Summary</h3>
                <button
                  onClick={() => setShowSummary(false)}
                  style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "#6b7280" }}
                >
                  ✕
                </button>
              </div>

              {/* Hotel */}
              <div style={{ display: "flex", gap: "12px", marginBottom: "16px", alignItems: "center" }}>
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  style={{ width: "64px", height: "64px", borderRadius: "10px", objectFit: "cover" }}
                />
                <div>
                  <p style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#1a1a1a" }}>{hotel.name}</p>
                  <p style={{ margin: "2px 0 0", fontSize: "13px", color: "#6b7280" }}>📍 {hotel.location}</p>
                  <p style={{ margin: "2px 0 0", fontSize: "12px", color: "#6b7280" }}>⭐ {hotel.rating}</p>
                </div>
              </div>

              <div style={{ height: "1px", background: "#f3f4f6", marginBottom: "14px" }} />

              {/* Details */}
              <div style={{ display: "flex", flexDirection: "column", gap: "9px", marginBottom: "14px" }}>
                {[
                  { icon: "🛏️", label: "Room", value: room.name },
                  { icon: "📐", label: "Size", value: `${room.size} · ${room.beds}` },
                  {
                    icon: "📅",
                    label: "Check-in",
                    value: checkIn ? new Date(checkIn).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) : "Not set",
                  },
                  {
                    icon: "📅",
                    label: "Check-out",
                    value: checkOut ? new Date(checkOut).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) : "Not set",
                  },
                  { icon: "🌙", label: "Duration", value: `${nights} night${nights > 1 ? "s" : ""}` },
                  { icon: "👥", label: "Guests", value: `${guestsCount} Guest${Number(guestsCount) > 1 ? "s" : ""}` },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "13px", color: "#6b7280" }}>{item.icon} {item.label}</span>
                    <span style={{ fontSize: "13px", fontWeight: 600, color: "#374151" }}>{item.value}</span>
                  </div>
                ))}
              </div>

              <div style={{ height: "1px", background: "#f3f4f6", marginBottom: "14px" }} />

              {/* Price */}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "13px", color: "#6b7280" }}>${room.price} × {nights} night{nights > 1 ? "s" : ""}</span>
                  <span style={{ fontSize: "13px", fontWeight: 600, color: "#374151" }}>${subtotal}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "13px", color: "#6b7280" }}>Taxes & fees (12%)</span>
                  <span style={{ fontSize: "13px", fontWeight: 600, color: "#374151" }}>${taxes}</span>
                </div>
                <div style={{ height: "1px", background: "#f3f4f6", margin: "2px 0" }} />
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "16px", fontWeight: 700, color: "#1a1a1a" }}>Total</span>
                  <span style={{ fontSize: "18px", fontWeight: 800, color: "#1565c0" }}>${total}</span>
                </div>
              </div>

              {/* Perks */}
              <div style={{
                padding: "12px",
                background: "#f0fdf4",
                borderRadius: "10px",
                border: "1px solid #bbf7d0",
              }}>
                {["🔄 Free cancellation", "💳 No charge until check-in", "🔒 Secure payment"].map((perk, i) => (
                  <p key={i} style={{ margin: i === 0 ? 0 : "6px 0 0 0", fontSize: "12px", color: "#166534", fontWeight: 500 }}>
                    {perk}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}