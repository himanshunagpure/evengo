"use client";

import { usePathname } from "next/navigation";
import { Search, Bell, Settings, LogOut, UserCog } from "lucide-react";
import Image from "next/image";
import { routeTitles } from "@/lib/topbar-route";
import user from "@/public/Images/user-icon.jpg";
import Link from "next/link";
import MobileTopbar from "./MobileTop";
import { useEffect, useRef, useState } from "react";

const Topbar = ({ collapsed, setCollapsed }) => {
  const pathname = usePathname();
  const page = routeTitles[pathname] || {
    title: "Dashboard",
    subtitle: "",
  };

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* DESKTOP / TABLET TOPBAR */}
      <div className="hidden md:flex bg-gray-100 rounded-2xl px-6 py-4 items-center justify-between mb-4">
        
        {/* Left */}
        <div>
          <h1 className="text-2xl font-semibold text-[#37427C]">
            {page.title}
          </h1>
          <p className="text-sm text-gray-500">{page.subtitle}</p>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4 relative" ref={dropdownRef}>
          
          {/* Search */}
          <div className="relative hidden xl:block">
            <Search className="absolute right-4 top-2.5 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search anything"
              className="pl-4 pr-10 py-2 rounded-full bg-white outline-none"
            />
          </div>

          <button className="xl:hidden w-10 h-10 rounded-full bg-[#3B3F8C] flex items-center justify-center text-white">
            <Search size={18} />
          </button>

          <button className="w-10 h-10 rounded-full bg-[#3B3F8C] flex items-center justify-center text-white">
            <Bell size={18} />
          </button>

          <button className="w-10 h-10 rounded-full bg-[#3B3F8C] flex items-center justify-center text-white">
            <Settings size={18} />
          </button>

          {/* User Section */}
          <div
            className="flex items-center gap-3 cursor-pointer select-none"
            onClick={() => setOpen(!open)}
          >
            <Image
              src={user}
              width={40}
              height={40}
              alt="user"
              className="rounded-full"
            />
            <div className="hidden lg:block leading-tight">
              <p className="text-sm font-semibold text-[#1E1E4F]">
                Orlando Laurentius
              </p>
              <span className="text-xs text-gray-500">Admin</span>
            </div>
          </div>

          {/* Dropdown */}
          {open && (
            <div className="absolute right-0 top-14 w-52 bg-white rounded-xl shadow-lg z-50 overflow-hidden">
              
              <Link
                href="/profile"
                className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-100"
              >
                <UserCog size={16} />
                Edit Profile
              </Link>
               <hr />
              <Link
                href="/settings"
                className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-100"
              >
                <Settings size={16} />
                Settings
              </Link>
                <hr />
              <button
                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50"
                onClick={() => console.log("Logout")}
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* MOBILE TOPBAR */}
      <div className="md:hidden bg-[#EEF0FF] rounded-2xl px-4 py-3 flex items-center justify-between mb-4">
        <MobileTopbar setOpen={setCollapsed} />
      </div>
    </>
  );
};

export default Topbar;
