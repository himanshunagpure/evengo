"use client";

import { useState, useRef, useEffect } from "react";
import { Search, ChevronDown } from "lucide-react";

const bookings = [
  { id: "INV10011", date: "2029/02/15", time: "10:30 AM", name: "Jackson Moore", event: "Symphony Under the Stars", category: "Music", qty: 2, amount: "$100", status: "Confirmed" },
  { id: "INV10012", date: "2029/02/16", time: "03:45 PM", name: "Alicia Smithson", event: "Runway Revolution 2024", category: "Fashion", qty: 1, amount: "$120", status: "Pending" },
  { id: "INV10013", date: "2029/02/17", time: "01:15 PM", name: "Marcus Rawless", event: "Global Wellness Summit", category: "Beauty & Wellness", qty: 3, amount: "$240", status: "Confirmed" },
  { id: "INV10014", date: "2029/02/18", time: "09:00 AM", name: "Patrick Cooper", event: "Champions League Screening Night", category: "Sport", qty: 4, amount: "$120", status: "Cancelled" },
  { id: "INV10015", date: "2029/02/18", time: "05:30 PM", name: "Gilda Ramos", event: "Artistry Unveiled: Modern Art Expo", category: "Art & Design", qty: 2, amount: "$50", status: "Confirmed" },
];

const statusStyles = {
  Confirmed: "bg-pink-100 text-[#F06AF6]",
  Pending: "bg-indigo-100 text-[#37427C]",
  Cancelled: "bg-gray-200 text-gray-600",
};

export default function RecentBooking() {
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
    <div className="bg-white rounded-2xl p-4 shadow-sm w-full overflow-x-auto">

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-3">
        <h2 className="text-lg font-semibold text-gray-900">Recent Bookings</h2>

        <div className="flex flex-col md:flex-row items-start md:items-center gap-3 w-full md:w-auto">

          {/* Search */}
          <div className="relative flex-1 md:flex-none w-full md:w-auto">
            <input
              type="text"
              placeholder="Search name, event, etc"
              className="pl-10 pr-4 py-2 text-xs md:text-sm rounded-full bg-gray-100 outline-none w-full"
            />
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>

          {/* Time Filter Dropdown */}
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
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm border-separate border-spacing-0">
          <thead className="text-gray-300 border-b whitespace-nowrap">
            <tr>
              <th className="text-center py-3">Invoice ID</th>
              <th className="text-center py-3">Date</th>
              <th className="text-center py-3">Name</th>
              <th className="text-center py-3">Event</th>
              <th className="text-center py-3">Qty</th>
              <th className="text-center py-3">Amount</th>
              <th className="text-center py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((item) => (
              <tr key={item.id} className="border-b last:border-0 whitespace-nowrap">
                <td className="py-3 px-2 text-center font-medium">{item.id}</td>
                <td className="py-3 px-2 text-center">
                  <div>{item.date}</div>
                  <div className="text-xs text-gray-400">{item.time}</div>
                </td>
                <td className="py-3 px-2 text-center">{item.name}</td>
                <td className="py-3 px-2 text-center">
                  <div>{item.event}</div>
                  <div className="text-xs text-gray-400">{item.category}</div>
                </td>
                <td className="py-3 px-2 text-center">{item.qty}</td>
                <td className="py-3 px-2 text-center">{item.amount}</td>
                <td className="py-3 px-2 text-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[item.status]}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
