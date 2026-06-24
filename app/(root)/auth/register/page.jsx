"use client";

import { LOGIN_API } from "@/routes/authRoutes";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import banner from "@/public/Images/resister-banner.png";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import api from "@/lib/api"; // ✅ axios instance

const RegisterPage = () => {
  const router = useRouter();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔐 Frontend validation
    if (
      !form.firstName ||
      !form.lastName ||
      !form.username ||
      !form.email ||
      !form.password ||
      !form.confirmPassword
    ) {
      toast.error("All fields are required");
      return;
    }

    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const res = await api.post("/auth/register", {
        firstname: form.firstName,
        lastname: form.lastName,
        username: form.username,
        email: form.email,
        password: form.password,
      });

      toast.success(res.data.message || "OTP sent to your email");

      // ✅ Correct Next.js routing
      router.push(`/auth/verify-otp?email=${encodeURIComponent(form.email)}`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-pink-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden animate-fadeInUp">
        
        {/* Banner */}
        <div className="relative h-36">
          <Image src={banner.src}  alt="Register banner" fill className="object-cover" />
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white p-2 rounded-full shadow-lg">
            <div className="w-12 h-12 bg-[#F06AF6] text-white rounded-full flex items-center justify-center text-xl">
              👤
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="px-6 pt-10 pb-8">
          <h2 className="text-center text-2xl font-semibold text-gray-700 mb-6">
            Create an Account
          </h2>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="flex gap-4">
              <Input
                name="firstName"
                placeholder="First Name"
                value={form.firstName}
                onChange={handleChange}
              />
              <Input
                name="lastName"
                placeholder="Last Name"
                value={form.lastName}
                onChange={handleChange}
              />
            </div>

            <Input
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
            />
            <Input
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
            />
            <Input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
            />
            <Input
              name="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
            />

            <button  className="w-full py-3 rounded-lg font-semibold bg-[#F06AF6] shadow-lg hover:shadow-xl transition">
              Create account
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-5">
            Already have an account?{" "}
            <Link href={LOGIN_API} className="text-blue-600 font-medium hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

/* Reusable Input */
function Input({ name, placeholder, type = "text", value, onChange }) {
  return (
    <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full outline-none bg-transparent text-sm"
      />
    </div>
  );
}

export default RegisterPage;
