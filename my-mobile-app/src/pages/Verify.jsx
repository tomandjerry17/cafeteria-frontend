import React, { useRef, useState, useEffect } from "react";
import backIcon from "../assets/back.png";
import { useLocation, useNavigate } from "react-router-dom";
import { sendCode, verifyCode } from "../api/auth";

export default function Verify() {
  const navigate = useNavigate();
  const location = useLocation();

  // Email passed from Signup page
  const emailFromSignup = location.state?.email || "";

  // Input refs for 4-digit code
  const input1 = useRef(null);
  const input2 = useRef(null);
  const input3 = useRef(null);
  const input4 = useRef(null);

  // Timer in seconds (3 minutes)
  const [timer, setTimer] = useState(180);
  const [showPopup, setShowPopup] = useState(false);
  const [email, setEmail] = useState(emailFromSignup);

  // Auto-send verification code on page load
  useEffect(() => {
    if (email) {
      handleSendCode();
    }
  }, [email]);

  // Countdown timer
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    } else {
      setShowPopup(true);
    }
  }, [timer]);

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

  // Handle input auto-focus
  const handleChange = (e, nextInput) => {
    if (e.target.value.length === 1 && nextInput) nextInput.current.focus();
  };

  const handleKeyDown = (e, prevInput) => {
    if ((e.key === "Backspace" || e.key === "Delete") && prevInput && e.target.value === "") {
      prevInput.current.focus();
    }
  };

  // Send code
  const handleSendCode = async () => {
    try {
      await sendCode(email);
      setTimer(180);
      setShowPopup(false);
      alert("Verification code sent to your email!");
    } catch (err) {
      console.error(err);
      alert("Failed to send code. Try again.");
    }
  };

  // Confirm code
  const handleConfirm = async () => {
    const code = `${input1.current.value}${input2.current.value}${input3.current.value}${input4.current.value}`;
    if (code.length !== 4) {
      alert("Please enter the 4-digit code");
      return;
    }

    try {
      await verifyCode(email, code);
      alert("Email verified successfully!");
      navigate("/login"); // redirect after verification
    } catch (err) {
      console.error(err);
      alert("Invalid or expired code");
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

      {/* Header */}
      <h1 className="absolute font-bold text-black" style={{ left: "22px", top: "216px", width: "286px", height: "48px", fontSize: "32px" }}>
        Verification Code
      </h1>

      <p className="absolute text-black" style={{ left: "25px", top: "271px", width: "281px", height: "18px", fontSize: "12px" }}>
        We have sent the code verification to
      </p>

      {/* Display email */}
      <input
        type="text"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="absolute text-black font-semibold"
        style={{
          left: "25px",
          top: "294px",
          width: "176px",
          height: "18px",
          fontSize: "12px",
          backgroundColor: "transparent",
          border: "none",
          outline: "none",
        }}
      />

      {/* Change email */}
      <p
        className="absolute text-[#36570A] font-semibold underline cursor-pointer"
        style={{ left: "208px", top: "294px", width: "164px", height: "18px", fontSize: "12px" }}
        onClick={() => alert("Change email clicked")}
      >
        Change email address?
      </p>

      {/* 4-digit inputs */}
      {[input1, input2, input3, input4].map((ref, idx) => {
        const leftPositions = ["47px", "133px", "219px", "305px"];
        const prevInput = idx > 0 ? [input1, input2, input3][idx - 1] : null;
        const nextInput = idx < 3 ? [input2, input3, input4][idx] : null;

        return (
          <input
            key={idx}
            type="text"
            maxLength={1}
            ref={ref}
            className="absolute text-center rounded-lg"
            style={{
              left: leftPositions[idx],
              top: "368px",
              width: "65px",
              height: "65px",
              backgroundColor: "rgba(54, 87, 10, 0.3)",
              fontSize: "32px",
              fontWeight: "bold",
            }}
            onChange={(e) => handleChange(e, nextInput)}
            onKeyDown={(e) => handleKeyDown(e, prevInput)}
          />
        );
      })}

      {/* Timer */}
      <div className="absolute flex justify-center items-center" style={{ left: 0, right: 0, top: "502px" }}>
        <span className="text-black" style={{ fontSize: "12px", marginRight: "4px" }}>
          Resend code after:
        </span>
        <span className="text-black" style={{ fontSize: "12px", fontWeight: "bold" }}>
          {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
        </span>
      </div>

      {/* Confirm button */}
      <button
        className="absolute rounded-lg text-white font-bold"
        style={{ left: "63px", top: "572px", width: "286px", height: "53px", backgroundColor: "black", fontSize: "16px" }}
        onClick={handleConfirm}
      >
        Confirm
      </button>

      {/* Resend button */}
      <button
        className="absolute rounded-lg font-bold"
        style={{ left: "63px", top: "643px", width: "286px", height: "53px", backgroundColor: "rgba(54, 87, 10, 0.2)", fontSize: "16px" }}
        onClick={handleSendCode}
        disabled={timer > 0}
      >
        Resend
      </button>

      {/* Popup for timer expired */}
      {showPopup && (
        <div className="absolute w-screen h-screen flex justify-center items-center bg-black bg-opacity-50" style={{ top: 0, left: 0 }}>
          <div className="bg-white rounded-lg p-3 flex flex-col items-center">
            <p className="text-black mb-4" style={{ fontSize: "10px" }}>
              Do you want to resend a new code?
            </p>
            <div className="flex space-x-3">
              <button
                className="rounded-lg text-white font-bold"
                style={{ width: "120px", height: "40px", backgroundColor: "black" }}
                onClick={handleSendCode}
              >
                Yes
              </button>
              <button
                className="rounded-lg"
                style={{ width: "120px", height: "40px", backgroundColor: "rgba(54, 87, 10, 0.2)" }}
                onClick={() => setShowPopup(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
