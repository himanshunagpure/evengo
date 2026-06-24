"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const TicketSales = () => {

const [timeFilter, setTimeFilter] = useState("This Week");
const [openTime, setOpenTime] = useState(false);
const dropdownRef = useRef(null);

  // 🔹 Outside click close
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenTime(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  return (
    <div className="bg-white rounded-2xl py-3 px-3 shadow-sm w-full">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <span className="text-md font-semibold">Ticket Sales</span>

        <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setOpenTime(!openTime)}
              className="bg-blue-50 py-1.5 px-3 rounded-3xl flex items-center gap-2"
            >
              <span className="text-[#37437ce4] text-[12px] font-medium">
                {timeFilter}
              </span>

              {/* 🔹 Rotating Chevron */}
              <ChevronDown
                size={15}
                className={`text-[#37437ce4] transition-transform duration-200 ${
                  openTime ? "rotate-180" : ""
                }`}
              />
            </button>

            {openTime && (
              <div className="absolute right-0 mt-2 w-32 bg-white border-b-2 border-t-2 border-[#F06AF6] rounded-xl shadow-lg z-20">
                {["This Week", "This Month", "This Year"].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setTimeFilter(item);
                      setOpenTime(false);
                    }}
                    className="w-full text-left px-4 py-2 text-xs hover:bg-blue-50  font-semibold text-gray-600">
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>
      </div>

      {/* 🔥 MOBILE = SIDE BY SIDE | TAB+DESKTOP = STACKED */}
      <div className="flex flex-row md:flex-col gap-6 items-center">

        {/* Circle */}
        <div className="relative flex justify-center w-1/2 md:w-full">
          <svg width="220" height="220" viewBox="0 0 220 220">
            <circle
              cx="110"
              cy="110"
              r="80"
              stroke="#E6E9F2"
              strokeWidth="18"
              fill="none"
            />

            <circle
              cx="110"
              cy="110"
              r="80"
              stroke="#F26CF9"
              strokeWidth="18"
              fill="none"
              strokeDasharray="226 502"
              strokeLinecap="round"
              transform="rotate(-90 110 110)"
            />

            <circle
              cx="110"
              cy="110"
              r="80"
              stroke="#2F3A73"
              strokeWidth="18"
              fill="none"
              strokeDasharray="150 502"
              strokeLinecap="round"
              transform="rotate(70 110 110)"
            />
          </svg>

          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-sm text-gray-400">Total Ticket</p>
            <h2 className="text-2xl font-bold text-[#2F3A73]">2,780</h2>
          </div>
        </div>

        {/* Stats */}
        <div className="space-y-4 text-sm w-1/2 md:w-full">

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <span className="w-2 h-10 rounded bg-[#F26CF9]" />
              <div>
                <p className="text-gray-400">Sold Out</p>
                <p className="font-semibold">1,251</p>
              </div>
            </div>
            <span className="bg-gray-100 px-3 py-1 rounded-lg font-semibold">
              45%
            </span>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <span className="w-2 h-10 rounded bg-[#2F3A73]" />
              <div>
                <p className="text-gray-400">Fully Booked</p>
                <p className="font-semibold">834</p>
              </div>
            </div>
            <span className="bg-gray-100 px-3 py-1 rounded-lg font-semibold">
              30%
            </span>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <span className="w-2 h-10 rounded bg-[#E6E9F2]" />
              <div>
                <p className="text-gray-400">Available</p>
                <p className="font-semibold">695</p>
              </div>
            </div>
            <span className="bg-gray-100 px-3 py-1 rounded-lg font-semibold">
              25%
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TicketSales;
