'use client';
import React, { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";


const ratings = [
  { label: "Venue", value: 4.7 },
  { label: "Entertainment Quality", value: 4.9 },
  { label: "Event Organization", value: 4.8 },
  { label: "Food & Beverages", value: 4.3 },
  { label: "Staff Support", value: 4.6 },
  { label: "Value for Money", value: 4.5 },
];

const Rating = () => {

const overall = 4.8;
const percentage = (overall / 5) * 100;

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
    <div className="bg-white rounded-2xl p-5 shadow-sm w-full">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-700">Ratings</h2>
        <div className="relative" ref={dropdownRef}>
            <button onClick={() => setOpenTime(!openTime)} className="bg-blue-50 py-1.5 px-3 rounded-3xl flex items-center gap-2">
                <span className="text-[#37437ce4] text-[12px] font-medium">
                    {timeFilter}
                </span>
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Circular Rating */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative w-40 h-40">
            <svg className="w-full h-full rotate-[-90deg]">
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="#EEF2FF"
                strokeWidth="10"
                fill="none"
              />
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="#F06AF6"
                strokeWidth="10"
                fill="none"
                strokeLinecap="round"
                strokeDasharray="439.6"
                strokeDashoffset={439.6 - (439.6 * percentage) / 100}
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-xs text-gray-500">Overall Rating</p>
              <p className="text-2xl font-bold text-[#37437c]">
                {overall}
                <span className="text-base text-gray-400 font-semibold">/5</span>
              </p>
              <p className="text-xs text-gray-500 mt-1">
                15,545 Reviews
              </p>
            </div>
          </div>
        </div>

        {/* Rating Bars */}
        <div className="md:col-span-2 grid grid-cols-2 gap-x-10 gap-y-8.5">
          {ratings.map((item, i) => (
            <div key={i}>
              <div className="h-2 w-full bg-indigo-50 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#FAD2FC] rounded-full"
                  style={{ width: `${(item.value / 5) * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-xs mt-2">
                <span className="text-gray-700 font-medium">{item.label}</span>
                <span className="text-[#F06AF6] font-medium">
                  {item.value}
                  <span className="text-gray-400">/5</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
};

export default Rating;
