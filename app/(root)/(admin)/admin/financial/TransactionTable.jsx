
import {
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const transactions = [
  {
    date: "2029/05/01",
    time: "10:00 AM",
    title: "Sunset Park Booking",
    category: "Vendor",
    amount: -7000,
    note: "Echo Beats Festival venue payment",
    status: "Completed",
  },
  {
    date: "2029/05/02",
    time: "2:00 PM",
    title: "Ticket Sales",
    category: "Event",
    amount: 15000,
    note: "Echo Beats Festival ticket sales",
    status: "Completed",
  },
  {
    date: "2029/05/03",
    time: "9:30 AM",
    title: "Echo Beats Festival Promotion",
    category: "Marketing",
    amount: -8000,
    note: "Social media promotions",
    status: "Pending",
  },
  {
    date: "2029/05/04",
    time: "3:00 PM",
    title: "Harmony Audio Deposit",
    category: "Sponsorship",
    amount: 10000,
    note: "-",
    status: "Completed",
  },
  {
    date: "2029/05/05",
    time: "11:00 AM",
    title: "Sound & Lighting Rental",
    category: "Equipment",
    amount: -3000,
    note: "-",
    status: "Pending",
  },
  {
    date: "2029/05/06",
    time: "12:00 PM",
    title: "Merchandise Sales",
    category: "Event",
    amount: 2500,
    note: "Echo Beats Festival merch",
    status: "Completed",
  },
  {
    date: "2029/05/07",
    time: "9:00 AM",
    title: "Catering Services Payment",
    category: "Vendor",
    amount: -5500,
    note: "-",
    status: "Completed",
  },
  {
    date: "2029/05/08",
    time: "4:30 PM",
    title: "Volunteer Stipends",
    category: "Staffing",
    amount: -2000,
    note: "-",
    status: "Pending",
  },
];

export default function TransactionsTable() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("This Month");
  const dropdownRef = useRef(null);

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
    <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-sm p-4 md:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-base sm:text-lg font-semibold text-gray-700">
          Recent Transactions
        </h2>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative w-full sm:w-auto hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              placeholder="Search event, category, etc"
              className="w-full sm:w-56 pl-9 pr-4 py-2 rounded-full bg-gray-100 text-sm outline-none"
            />
          </div>

          {/* Filter */}
           <button className="flex md:hidden w-9 h-9 rounded-full bg-[#37427C] items-center justify-center">
            <Search className="w-4 h-4 text-white" />
          </button>
          <button className="w-9 h-9 rounded-full bg-[#37427C] flex items-center justify-center">
            <SlidersHorizontal className="w-4 h-4 text-white" />
          </button>

          {/* Month Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-[#37427C] text-sm font-medium"
            >
              {selected}
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-40 bg-white border-y-2 border-[#F06AF6] rounded-xl shadow-lg z-20">
                {[
                  "This Month",
                  "Last Month",
                  "Last 3 Months",
                  "This Year",
                ].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setSelected(item);
                      setOpen(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-indigo-50"
                  >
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
  <table className="min-w-full text-sm table-auto">
    <thead>
      <tr className="text-gray-400 border-b border-gray-200">
        <th className="text-left py-3 px-3">Date</th>
        <th className="text-left py-3 px-3">Event</th>
        <th className="text-left py-3 px-3">Amount</th>
        <th className="text-left py-3 px-3 wrap-break-word">Note</th>
        <th className="text-left py-3 px-3">Status</th>
      </tr>
    </thead>
    <tbody>
      {transactions.map((item, index) => (
        <tr key={index} className="border-b border-gray-200 whitespace-normal">
          <td className="py-3 px-3 text-gray-500">
            <div>{item.date}</div>
            <div className="text-xs">{item.time}</div>
          </td>
          <td className="py-3 px-3">
            <div className="font-medium">{item.title}</div>
            <div className="text-xs text-gray-400">{item.category}</div>
          </td>
          <td className={`py-3 px-3 font-medium ${item.amount > 0 ? "text-[#F06AF6]" : "text-gray-400"}`}>
            {item.amount > 0 ? "+" : "-"}${Math.abs(item.amount).toLocaleString()}
          </td>
          <td className="py-3 px-3 break-words">
            <div className="bg-gray-100 rounded-lg px-3 py-2">{item.note}</div>
          </td>
          <td className="py-3 px-3">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${item.status === "Completed" ? "bg-pink-100 text-[#F06AF6]" : "bg-indigo-100 text-[#37427C]"}`}>
              {item.status}
            </span>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

      {/* Pagination */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-6 text-sm text-gray-400">
        <div className="flex items-center gap-2">
          Showing
          <select className="border rounded-full px-3 py-1 outline-none">
            <option>8</option>
          </select>
          out of 312
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button className="w-8 h-8 rounded-full border flex items-center justify-center">
            <ChevronLeft size={16} />
          </button>

          <button className="w-8 h-8 rounded-full bg-[#F06AF6] text-white">
            1
          </button>
          <button className="w-8 h-8 rounded-full bg-gray-100">2</button>
          <button className="w-8 h-8 rounded-full bg-gray-100">3</button>
          <span>...</span>
          <button className="w-8 h-8 rounded-full bg-gray-100">16</button>

          <button className="w-8 h-8 rounded-full bg-[#37427C] text-white flex items-center justify-center">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
