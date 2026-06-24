"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { Search, ChevronDown } from "lucide-react";

const bookings = [
  {
    id: "INV10011",
    date: "2029/02/15",
    time: "10:30 AM",
    name: "Jackson Moore",
    event: "Symphony Under the Stars",
    category: "Music",
    ticket: "Diamond",
    price: "$50",
    qty: 2,
    amount: "$100",
    status: "Confirmed",
    voucher: "123456-MUSIC",
  },
  {
    id: "INV10012",
    date: "2029/02/16",
    time: "03:45 PM",
    name: "Alicia Smithson",
    event: "Runway Revolution 2024",
    category: "Fashion",
    ticket: "Platinum",
    price: "$120",
    qty: 1,
    amount: "$120",
    status: "Pending",
    voucher: "-",
  },
  {
    id: "INV10013",
    date: "2029/02/17",
    time: "01:15 PM",
    name: "Natalie Johnson",
    event: "Global Wellness Summit",
    category: "Beauty & Wellness",
    ticket: "CAT 1",
    price: "$80",
    qty: 3,
    amount: "$240",
    status: "Confirmed",
    voucher: "789101-WELLNESS",
  },
  {
    id: "INV10014",
    date: "2029/02/18",
    time: "09:00 AM",
    name: "Patrick Cooper",
    event: "Champions League Screening Night",
    category: "Sport",
    ticket: "CAT 3",
    price: 30,
    qty: 4,
    amount: 120,
    status: "Cancelled",
    voucher: "-",
  },
];

const statusStyle = {
  Confirmed: "bg-pink-50 text-[#F06AF6]",
  Pending: "bg-[#EEF0FF] text-[#37427C]",
  Cancelled: "bg-[#EEF0FF] text-gray-500",
};

export default function BookingsTable() {
  const [activeTab, setActiveTab] = useState("All Category");
  const [selectedCategory, setSelectedCategory] = useState("All Category");
  const [openCategory, setOpenCategory] = useState(false);
  const [timeFilter, setTimeFilter] = useState("This Week");
  const [openTime, setOpenTime] = useState(false);
  const dropdownRef = useRef(null);

  //Auto categories
  const categories = useMemo(() => {
    return ["All Category", ...new Set(bookings.map((b) => b.category))];
  }, []);

  //Combined filter (Status + Category)
  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      const statusMatch =
        activeTab === "All Category" || b.status === activeTab;

      const categoryMatch =
        selectedCategory === "All Category" || b.category === selectedCategory;

      return statusMatch && categoryMatch;
    });
  }, [activeTab, selectedCategory]);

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
    <div className="bg-white rounded-2xl p-6 shadow-sm w-full overflow-hidden">

      {/* Top Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        {/* Status Tabs */}
        <div className="flex bg-[#EEF0FF] rounded-full p-1 w-fit">
          {["All", "Confirmed", "Pending", "Cancelled"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full transition
                ${
                  activeTab === tab
                    ? "bg-[#F06AF6] text-white"
                    : "text-gray-500"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Right Filters */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search (UI only) */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            <input
              placeholder="Search name, event, etc"
              className="pl-9 pr-4 py-2 rounded-full bg-gray-100 text-sm outline-none"
            />
          </div>

          {/* Category Dropdown */}
          <div className="relative">
            <button
              onClick={() => setOpenCategory(!openCategory)}
              className="bg-indigo-50 px-4 py-2 text-[#37427C] rounded-full text-xs flex items-center gap-1"
            > 
              {selectedCategory} <ChevronDown size={14} className={`transition-transform duration-200 ${!openCategory ? "" : "rotate-180" }`} />
            </button>

            {openCategory && (
              <div className="absolute right-0 mt-2 w-28 bg-white rounded-xl shadow-lg border-t-2 border-b-2 border-[#F06AF6] z-20">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setOpenCategory(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs hover:bg-indigo-50
                      ${
                        selectedCategory === cat
                          ? "text-[#37427C] font-semibold"
                          : "text-gray-600"
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Month filter (static) */}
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
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-250 border-collapse">
          <thead>
            <tr className="text-left text-gray-400 text-sm border-b">
              <th className="pb-3">Invoice ID</th>
              <th className="pb-3">Date</th>
              <th className="pb-3 hidden xl:table-cell">Name</th>
              <th className="pb-3">Event</th>
              <th className="pb-3">Ticket Category</th>
              <th className="pb-3">Price</th>
              <th className="pb-3">Qty</th>
              <th className="pb-3">Amount</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">E-Voucher</th>
            </tr>
          </thead>

          <tbody>
            {filteredBookings.length === 0 ? (
              <tr>
                <td
                  colSpan="10"
                  className="text-center py-6 text-gray-400"
                >
                  No records found
                </td>
              </tr>
            ) : (
              filteredBookings.map((b) => (
                <tr
                  key={b.id}
                  className="border-b text-sm text-gray-700"
                >
                  <td className="py-4">
                    <div className="font-medium">{b.id}</div>
                    <div className="text-gray-400 text-xs xl:hidden">
                      {b.name}
                    </div>
                  </td>

                  <td>
                    <div>{b.date}</div>
                    <div className="text-gray-400 text-xs">{b.time}</div>
                  </td>

                  <td className="hidden xl:table-cell">{b.name}</td>

                  <td>
                    <div>{b.event}</div>
                    <div className="text-gray-400 text-xs">{b.category}</div>
                  </td>

                  <td>
                    <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                      {b.ticket}
                    </span>
                  </td>

                  <td>{b.price}</td>
                  <td>{b.qty}</td>
                  <td>{b.amount}</td>

                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${statusStyle[b.status]}`}
                    >
                      {b.status}
                    </span>
                  </td>

                  <td className="text-gray-500">{b.voucher}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
