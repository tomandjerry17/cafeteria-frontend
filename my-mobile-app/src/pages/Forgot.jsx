import React, { useState } from "react";
import backIcon from "../assets/back.png";
import { forgotPassword } from "../api/auth"; // <-- import backend API
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleForgot = async () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }

    // simple email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address");
      return;
    }

    try {
      setLoading(true);
      const res = await forgotPassword(email.trim());
      alert(res.data?.message || "Password reset link sent to your email!");
      // ✅ keep them here so they can check inbox
      // navigate("/login"); // optional
    } catch (err) {
      console.error(err);
      const msg =
        err.response?.data?.error || "Failed to send reset link. Please try again.";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-screen h-screen relative bg-white font-poppins">
      {/* Back button */}
      <img
        src={backIcon}
        alt="Back"
        className="absolute cursor-pointer"
        style={{ left: "11px", top: "56px", width: "24px", height: "24px" }}
        onClick={() => navigate(-1)}
      />

      {/* "Forgot Password?" text */}
      <h1
        className="absolute font-bold text-black"
        style={{ left: "29px", top: "220px", fontSize: "32px" }}
      >
        Forgot Password?
      </h1>

      {/* Instruction text */}
      <p
        className="absolute text-[#36570A]"
        style={{
          left: "29px",
          top: "268px",
          width: "330px",
          fontSize: "14px",
          lineHeight: "21px",
        }}
      >
        Enter the email address associated with your account and we’ll send you a reset link.
      </p>

      {/* Email Address input */}
      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="absolute left-[27px] top-[387px] w-[355px] h-[51px] rounded-lg px-4 text-black placeholder-black"
        style={{ backgroundColor: "rgba(54, 87, 10, 0.2)", fontSize: "15px" }}
      />

      {/* Send Reset Link button */}
      <button
        className="absolute left-[27px] top-[459px] w-[355px] h-[51px] rounded-lg text-white font-bold"
        style={{ backgroundColor: "black", fontSize: "15px" }}
        onClick={handleForgot}
        disabled={loading}
      >
        {loading ? "Sending..." : "Send Reset Link"}
      </button>
    </div>
  );
}
