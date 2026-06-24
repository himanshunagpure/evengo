"use client";

import { useState, useRef, useEffect } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChevronDown } from "lucide-react";

/* DATA SETS */
const chartData = {
  week: [
    { day: "Sun", bookings: 950 },
    { day: "Mon", bookings: 820 },
    { day: "Tue", bookings: 1396 },
    { day: "Wed", bookings: 780 },
    { day: "Thu", bookings: 1520 },
    { day: "Fri", bookings: 1280 },
    { day: "Sat", bookings: 1680 },
  ],
  month: [
    { day: "Week 1", bookings: 4200 },
    { day: "Week 2", bookings: 3800 },
    { day: "Week 3", bookings: 5200 },
    { day: "Week 4", bookings: 6100 },
  ],
  year: [
    { day: "Jan", bookings: 18000 },
    { day: "Feb", bookings: 16000 },
    { day: "Mar", bookings: 21000 },
    { day: "Apr", bookings: 19500 },
    { day: "May", bookings: 24000 },
    { day: "Jun", bookings: 22000 },
  ],
};

export default function BookingChart() {
  const [range, setRange] = useState("week");
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="w-full min-w-0 bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 sm:mb-6">
        <h2 className="text-base sm:text-lg font-semibold text-gray-800">
          Bookings Overview
        </h2>

        {/* Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setOpen(!open)}
            className="bg-blue-50 py-1.5 px-3 rounded-3xl flex items-center gap-1.5"
          >
            <span className="text-[#37437ce4] text-[12px] font-medium capitalize">
              This {range}
            </span>
            <ChevronDown size={14} className="text-[#37437ce4]" />
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-32 bg-white border-b-2 border-t-2 border-[#F06AF6] rounded-xl shadow-lg z-20">
              {["week", "month", "year"].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setRange(item);
                    setOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs hover:bg-blue-50  font-semibold text-gray-600 ${
                    range === item ? "bg-gray-100 font-medium" : ""
                  }`}
                >
                  This {item}
                </button>
                
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-55 sm:h-66.25">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData[range]}>
            <defs>
              <linearGradient id="bookingGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F06AF6" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#F06AF6" stopOpacity={0.05} />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6b7280", fontSize: 11 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6b7280", fontSize: 11 }}
              tickFormatter={(v) =>
                v >= 1000 ? `${v / 1000}K` : v
              }
            />

            <Tooltip
              cursor={{ strokeDasharray: "4 4" }}
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                padding: "8px 12px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
                fontSize: "12px",
              }}
              labelStyle={{ fontWeight: 600 }}
              formatter={(value) => [`${value}`, "Bookings"]}
            />

            <Area
              type="monotone"
              dataKey="bookings"
              stroke="#e879f9"
              strokeWidth={3}
              fill="url(#bookingGradient)"
              dot={{ r: 4, fill: "#F06AF6" }}
              activeDot={{ r: 6 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
