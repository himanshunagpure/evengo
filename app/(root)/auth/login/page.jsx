"use client";

import { REGISTER_API, RESET_PASSWORD_API } from "@/routes/authRoutes";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import banner from "@/public/Images/login-banner.jpg";

const LoginPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center 
    bg-gradient-to-br from-blue-100 to-pink-100 px-4">
      
      {/* Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden
      animate-fadeInUp">
        
        {/* Top Image */}
        <div className="relative h-36  group">
          <Image
            src={banner}
            alt="Login banner"
            fill
            className="object-cover"
          />

          {/* Avatar */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 
          bg-white p-2 rounded-full shadow-lg ">
            <div className="w-12 h-12 bg-gradient-to-r from-[#ef6af6c0] via-[#ef6af682] to-[#ef6af6c0] 
            text-white rounded-full flex items-center justify-center text-xl">
              🔐
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="px-6 pt-10 pb-8">
          <h2 className="text-center text-2xl font-semibold text-gray-700 mb-6">
            Welcome Back
          </h2>

          <form className="space-y-4">
            <Input placeholder="Email Address" />
            <Input placeholder="Password" type="password" />

            {/* Forgot password */}
            <div className="text-right text-sm">
              <Link
                href={RESET_PASSWORD_API}
                className="text-blue-600 hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <button
              className="w-full py-3 rounded-lg text-black font-semibold
              bg-gradient-to-r from-[#ef6af6c0] via-[#ef6af682] to-[#ef6af6c0]
              shadow-lg transition-all duration-300
              hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
            >
              Login
            </button>
          </form>

          {/* Register Link */}
          <p className="text-center text-sm text-gray-600 mt-5">
            Don’t have an account?{" "}
            <Link
              href={REGISTER_API}
              className="text-blue-600 font-medium hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

/* Reusable Input Component */
function Input({ placeholder, type = "text" }) {
  return (
    <div
      className="flex items-center border border-gray-300 rounded-lg px-3 py-2
      transition-all duration-300
      focus-within:ring-2 focus-within:ring-[#37427C]
      focus-within:border-[#37427C]"
    >
      <input
        type={type}
        placeholder={placeholder}
        className="w-full outline-none text-sm text-gray-800 bg-transparent"
        required
      />
    </div>
  );
}

export default LoginPage;
