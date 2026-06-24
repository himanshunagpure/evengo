"use client";

import { LOGIN_API } from "@/routes/authRoutes";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import banner from "@/public/Images/resister-banner.png";

const ResetPasswordPage = () => {
  return (
    <div
      className="min-h-screen flex items-center justify-center
      bg-gradient-to-br from-blue-100 to-pink-100 px-4"
    >
      {/* Card */}
      <div
        className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden
        animate-fadeInUp"
      >
        {/* Top Image */}
        <div className="relative h-36  group">
          <Image
            src={banner}
            alt="Reset password banner"
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Avatar */}
          <div
            className="absolute -bottom-6 left-1/2 -translate-x-1/2
            bg-white p-2 rounded-full shadow-lg "
          >
            <div
              className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500
              text-white rounded-full flex items-center justify-center text-xl"
            >
              🔑
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="px-6 pt-10 pb-8">
          <h2 className="text-center text-2xl font-semibold text-gray-700 mb-2">
            Reset Password
          </h2>

          <p className="text-center text-sm text-gray-500 mb-6">
            Enter your email address and we’ll send you a password reset link.
          </p>

          <form className="space-y-4">
            <Input placeholder="Email Address" />

            <button
              className="w-full py-3 rounded-lg text-white font-semibold
              bg-gradient-to-r from-blue-600 to-purple-600
              shadow-lg transition-all duration-300
              hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
            >
              Send OTP
            </button>
          </form>

          {/* Back to Login */}
          <p className="text-center text-sm text-gray-600 mt-5">
            Remember your password?{" "}
            <Link
              href={LOGIN_API}
              className="text-blue-600 font-medium hover:underline"
            >
              Back to Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

/* Reusable Input Component */
function Input({ placeholder, type = "email" }) {
  return (
    <div
      className="flex items-center border rounded-lg px-3 py-2
      transition-all duration-300
      focus-within:ring-2 focus-within:ring-blue-500
      focus-within:border-blue-500"
    >
      <input
        type={type}
        placeholder={placeholder}
        className="w-full outline-none text-sm text-gray-800 bg-transparent"
      />
    </div>
  );
}

export default ResetPasswordPage;
