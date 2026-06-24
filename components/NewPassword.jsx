"use client";
import Image from "next/image";
import React from "react";
import banner from "@/public/Images/resister-banner.png";

const NewPassword = () => {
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
    
            {/* Content */}
            <div className="px-6 pt-10 pb-8">
              <h2 className="text-center text-2xl font-semibold text-gray-700 mb-2">
                Reset Your Password
              </h2>
    
              <p className="text-center text-sm text-gray-500 mb-6">
                Enter a new password for your account.
              </p>
    
              <form className="space-y-4">
                <Input placeholder="New Password" type="password" />
                <Input placeholder="Confirm New Password" type="password" />
    
                <button
                  className="w-full py-3 rounded-lg text-white font-semibold
                  bg-gradient-to-r from-blue-600 to-purple-600
                  shadow-lg transition-all duration-300
                  hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
                >
                  Update Password
                </button>
              </form>
            </div>
          </div>
        </div>
  )
};

/* Reusable Input Component */
function Input({ placeholder, type = "text" }) {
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

export default NewPassword;
