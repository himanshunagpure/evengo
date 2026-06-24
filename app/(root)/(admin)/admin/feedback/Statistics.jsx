'use client';
import React, { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";


const data = [
  { month: "Jan", bg: 850, fg: 650 },
  { month: "Feb", bg: 1000, fg: 820 },
  { month: "Mar", bg: 950, fg: 780 },
  { month: "Apr", bg: 880, fg: 700 },
  { month: "May", bg: 920, fg: 760 },
  { month: "Jun", bg: 1100, fg: 880},
  { month: "Jul", bg: 900, fg: 720 },
  { month: "Aug", bg: 870, fg: 690 },
  { month: "Sep", bg: 900, fg: 720 },
  { month: "Oct", bg: 1000, fg: 820 },
  { month: "Nov", bg: 1100, fg: 880 },
  { month: "Dec", bg: 1050, fg: 850 },
];

const MAX = 1200;


const Statistics = () => {

const [timeFilter, setTimeFilter] = useState("This Year");
const [openTime, setOpenTime] = useState(false);
const dropdownRef = useRef(null);
const [hover, setHover] = useState(null);

        
    // Outside click close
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
        <h2 className="text-lg font-semibold text-gray-700">Feedback Statistics</h2>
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
                {["This Year", "This Month", "This Week"].map((item) => (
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

      <div className="flex gap-6 text-sm text-gray-500 mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-200" />
          Rating 1-3
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#F06AF6]" />
          Rating 4-5
        </div>
      </div>

        {/* Chart */}
      <div className="relative h-32 overflow-x-auto scrollbar-hide">
        {/* Y Axis */}
        <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-400">
          <span>1.2K</span>
          <span>900</span>
          <span>600</span>
          <span>300</span>
          <span>0</span>
        </div>

        {/* Bars */}
        <div className="ml-10 h-full min-w-[700px] grid grid-cols-12 gap-3 sm:gap-4 items-end">

          {data.map((item, i) => {
            const bgHeight = (item.bg / MAX) * 100;
            const fgHeight = (item.fg / MAX) * 100;

            return (
              <div
                key={i}
                className={`relative flex flex-col items-center h-full ${
                  item.active ? "bg-indigo-50 rounded-xl px-2" : ""
                }`}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              >
                {/* Tooltip */}
                {hover === i && (
                  <div className="absolute -top-16 bg-white shadow-lg rounded-xl px-3 py-2 text-xs z-10">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-indigo-200 rounded-full" />
                      {item.bg - item.fg} Rating 1-3
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="w-2 h-2 bg-[#F06AF6] rounded-full" />
                      {item.fg} Rating 4-5
                    </div>
                  </div>
                )}

                {/* BAR */}
                <div className="relative w-5 md:w-6 h-full">

                  {/* Background bar */}
                  <div
                    className="absolute bottom-0 w-full bg-[#EEF0FF] rounded-xl"
                    style={{ height: `${bgHeight}%` }}
                  />

                  {/* Foreground pink bar */}
                  <div
                    className="absolute bottom-0 w-full bg-[#F06AF6] rounded-b rounded-xl"
                    style={{ height: `${fgHeight}%` }}
                  />
                </div>

                {/* Month */}
                <span className="text-xs text-gray-500 mt-2">
                  {item.month}
                </span>
              </div>
            );
          })}
        </div>
      </div>

    </div>
)
};

export default Statistics;
