import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../api/auth"; // backend API
import backIcon from "../assets/back.png";
import hideIcon from "../assets/hide.png";

export default function Signup() {
  const [fullName, setFullName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState(""); 
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async () => {
    if (!fullName || !studentId || !contact || !email || !password || !confirm) {
      alert("Please fill all fields");
      return;
    }
    if (password !== confirm) {
      alert("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        fullName: fullName.trim(),
        studentId: studentId.trim(),
        contact: contact.trim(),
        email: email.trim(),
        password: password.trim(),
        role: "student",
      };

      // Optionally store token (if needed for auth before verification)
      if (response.data?.token) {
        localStorage.setItem("token", response.data.token);
      }

      const { data } = await register(payload);
      console.log("Signup success:", data);

      // Navigate to Verify page and pass the email in state
      navigate("/verify", { state: { email: payload.email } });

    } catch (err) {
      console.error(err);
      alert("Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-screen h-screen relative bg-white font-poppins">
      <img
        src={backIcon}
        alt="Back"
        className="absolute cursor-pointer"
        style={{ left: "11px", top: "56px", width: "24px", height: "24px" }}
        onClick={() => navigate("/")}
      />

      <h1 className="absolute text-[32px] font-bold text-black" style={{ left: "21px", top: "202px" }}>
        Create an account
      </h1>

      <p className="absolute text-[15px] text-[#36570A]" style={{ left: "26px", top: "246px" }}>
        Please enter your details
      </p>

      {/* Full Name */}
      <input type="text" placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)}
        className="absolute left-[21px] top-[301px] w-[355px] h-[51px] rounded-lg px-4 text-black placeholder-black"
        style={{ backgroundColor: "rgba(54, 87, 10, 0.2)", fontSize: "15px" }}
      />

      {/* Student ID */}
      <input type="text" placeholder="Student ID" value={studentId} onChange={(e) => setStudentId(e.target.value)}
        className="absolute left-[21px] top-[369px] w-[355px] h-[51px] rounded-lg px-4 text-black placeholder-black"
        style={{ backgroundColor: "rgba(54, 87, 10, 0.2)", fontSize: "15px" }}
      />

      {/* Contact */}
      <input type="text" placeholder="Contact Number" value={contact} onChange={(e) => setContact(e.target.value)}
        className="absolute left-[21px] top-[437px] w-[355px] h-[51px] rounded-lg px-4 text-black placeholder-black"
        style={{ backgroundColor: "rgba(54, 87, 10, 0.2)", fontSize: "15px" }}
      />

      {/* Email */}
      <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)}
        className="absolute left-[21px] top-[505px] w-[355px] h-[51px] rounded-lg px-4 text-black placeholder-black"
        style={{ backgroundColor: "rgba(54, 87, 10, 0.2)", fontSize: "15px" }}
      />

      {/* Password */}
      <input type={showPassword ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
        className="absolute left-[21px] top-[573px] w-[355px] h-[51px] rounded-lg px-4 text-black placeholder-black"
        style={{ backgroundColor: "rgba(54, 87, 10, 0.2)", fontSize: "15px" }}
      />
      <img src={hideIcon} alt="Toggle Password" className="absolute cursor-pointer"
        style={{ left: "328px", top: "585px", width: "32px", height: "28px" }}
        onClick={() => setShowPassword(!showPassword)}
      />

      <p className="absolute left-[30px] top-[620px] text-[12px] text-black" style={{ width: "209px", height: "19px" }}>
        Password must be 8-16 characters
      </p>

      {/* Confirm Password */}
      <input type={showConfirm ? "text" : "password"} placeholder="Confirm Password" value={confirm} onChange={(e) => setConfirm(e.target.value)}
        className="absolute left-[21px] top-[647px] w-[355px] h-[51px] rounded-lg px-4 text-black placeholder-black"
        style={{ backgroundColor: "rgba(54, 87, 10, 0.2)", fontSize: "15px" }}
      />
      <img src={hideIcon} alt="Toggle Confirm Password" className="absolute cursor-pointer"
        style={{ left: "328px", top: "656px", width: "32px", height: "28px" }}
        onClick={() => setShowConfirm(!showConfirm)}
      />

      {/* Sign Up button */}
      <button className="absolute left-[21px] top-[715px] w-[355px] h-[51px] rounded-lg text-white font-bold"
        style={{ backgroundColor: "black", fontSize: "15px" }}
        onClick={handleSignup} disabled={loading}
      >
        {loading ? "Signing up..." : "Sign Up"}
      </button>

      {/* Already have an account */}
      <p className="absolute left-[74px] top-[787px] text-[13px] text-black" style={{ width: "263px", height: "19px" }}>
        Already have an account?{" "}
        <span className="underline cursor-pointer font-semibold" onClick={() => navigate("/login")}>
          Log in here.
        </span>
      </p>
    </div>
  );
}
