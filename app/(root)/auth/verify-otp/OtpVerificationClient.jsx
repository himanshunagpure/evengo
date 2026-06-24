"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import banner from "@/public/Images/checkotp.png";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import api from "@/lib/api";

const OtpVerificationClient = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");

  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(60);
  const [loading, setLoading] = useState(false);

  // ⏳ Resend OTP timer
  useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  // ❌ Email missing → redirect
  useEffect(() => {
    if (!email) {
      router.push("/auth/login");
    }
  }, [email, router]);

  // ✅ Verify OTP
  const handleVerify = async (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      toast.error("Please enter a 6-digit OTP");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/auth/verify-otp", {
        email,
        otp,
      });

      toast.success(res.data.message || "OTP verified successfully");
      router.push("/auth/login");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Invalid or expired OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  // 🔁 Resend OTP
  const handleResend = async () => {
    try {
      setTimer(60);
      await api.post("/auth/resend-otp", { email });
      toast.success("OTP resent successfully");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to resend OTP"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl animate-fadeInUp">

        {/* Banner */}
        <div className="relative w-full flex items-center justify-center">
          <Image
            src={banner}
            alt="OTP banner"
            className="object-cover"
            priority
          />
        </div>

        {/* Content */}
        <div className="px-6 pt-10 pb-8">
          <h2 className="text-center text-2xl font-semibold text-gray-700 mb-2">
            Verify OTP
          </h2>

          <p className="text-center text-sm text-gray-500 mb-6">
            Enter the 6-digit code sent to <b>{email}</b>
          </p>

          <div className="flex justify-center mb-6">
            <input
              type="text"
              maxLength={6}
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, ""))
              }
              placeholder="Enter OTP"
              className="w-44 h-12 text-center text-lg font-semibold border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={handleVerify}
            disabled={loading}
            className="w-full py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg transition hover:shadow-xl disabled:opacity-60"
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>

          <p className="text-center text-sm text-gray-600 mt-4">
            Didn’t receive the code?{" "}
            <button
              onClick={handleResend}
              disabled={timer !== 0}
              className="text-blue-600 font-medium hover:underline disabled:opacity-50"
            >
              {timer === 0 ? "Resend OTP" : `Resend in ${timer}s`}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OtpVerificationClient;
