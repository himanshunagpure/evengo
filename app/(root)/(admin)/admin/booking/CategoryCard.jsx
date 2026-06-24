"use client";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const categories = [
  {
    name: "Music",
    percent: 25.77,
    value: "14,172",
    color: "bg-[#F06AF6]",
    bar: "bg-[#F06AF6]",
  },
  {
    name: "Sport",
    percent: 22.68,
    value: "12,476",
    color: "bg-[#37427C]",
    bar: "bg-[#37427C]",
  },
  {
    name: "Fashion",
    percent: 17.83,
    value: "9,806",
    color: "bg-[#E4E4E4]",
    bar: "bg-[#E4E4E4]",
  },
  {
    name: "Art & Design",
    percent: 13.93,
    value: "7,661",
    color: "bg-[#EEF0FF]",
    bar: "bg-[#EEF0FF]",
  },
];

export default function CategoryCard() {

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
    <div className="bg-white rounded-2xl p-6 shadow-sm w-full">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">Bookings Category</h2>
        <div className="relative" ref={dropdownRef}>
                    <button onClick={() => setOpenTime(!openTime)} className="bg-blue-50 py-1.5 px-3 rounded-3xl flex items-center gap-2">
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

      {/* Top Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Donut Chart */}
        <div className="flex items-center justify-center">
          <div className="relative w-52 h-52">
            <div
              className="w-full h-full rounded-full"
              style={{
                background:
                  "conic-gradient(#F06AF6 0% 45%, #37427C 45% 75%, #E4E4E4 75% 90%, #EEF0FF 90% 100%)",
              }}
            ></div>

            <div className="absolute inset-6 bg-white rounded-full flex flex-col items-center justify-center">
              <span className="text-sm text-gray-500">Total Bookings</span>
              <span className="text-3xl font-bold text-[#37427C]">
                44,115
              </span>
            </div>
          </div>
        </div>

        {/* Category Bars */}
        <div className="space-y-8">
          {categories.map((item, i) => (
            <div key={i}>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">
                  {item.name}{" "}
                  <span className="text-gray-400">
                    ({item.percent}%)
                  </span>
                </span>
                <span className="text-sm font-semibold text-gray-600">
                  {item.value}
                </span>
              </div>

              <div className="w-full h-3 bg-gray-100 rounded-full">
                <div
                  className={`${item.bar} h-3 rounded-full`}
                  style={{ width: `${item.percent}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-8 bg-gray-100 rounded-xl p-5">
        <h3 className="font-semibold mb-4">
          Art & Design <span className="text-gray-400">(7,661 Bookings)</span>
        </h3>

        <div className="space-y-4">
          {[
            { title: "Landscape Architecture and Design", value: 3415, max: 4000 },
            { title: "Futuristic Art and Design", value: 2246, max: 2500 },
            { title: "Mixed Media Masterclass", value: 2000, max: 3200 },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="w-60 text-sm text-gray-600">
                {item.title}
              </span>

              <div className="flex-1 h-2 bg-gray-200 rounded-full">
                <div
                  className="h-2 bg-[#37427C] rounded-full"
                  style={{ width: `${(item.value / item.max) * 100}%` }}
                ></div>
              </div>

              <span className="text-sm font-medium text-gray-600">
                {item.value}/{item.max}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
