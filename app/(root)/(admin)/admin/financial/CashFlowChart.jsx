"use client";

import { useEffect, useRef, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChevronDown } from "lucide-react";

const data = [
  { month: "Jan", income: 7200, expense: -5200 },
  { month: "Feb", income: 6500, expense: -4800 },
  { month: "Mar", income: 5800, expense: -4600 },
  { month: "Apr", income: 6400, expense: -5000 },
  { month: "May", income: 6815, expense: -5120 },
  { month: "Jun", income: 7000, expense: -6200 },
  { month: "Jul", income: 6900, expense: -5600 },
  { month: "Aug", income: 6700, expense: -5400 },
  { month: "Sep", income: 7400, expense: -5900 },
  { month: "Oct", income: 7800, expense: -6500 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-white shadow-lg rounded-xl px-4 py-3 text-sm">
        <p className="text-gray-500 mb-1">{label} 2029</p>
        <p className="font-semibold">
          Income <span className="ml-2">${payload[0].value.toLocaleString()}</span>
        </p>
        <p className="text-gray-600">
          Expense{" "}
          <span className="ml-2">
            -${Math.abs(payload[1].value).toLocaleString()}
          </span>
        </p>
      </div>
    );
  }
  return null;
};

export default function CashFlowChart() {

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
    <div className="bg-white rounded-2xl p-5 w-full ">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-700">Cashflow</h2>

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
                  "Last 10 Months",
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

      {/* Legend */}
      <div className="flex items-center gap-6 text-sm mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#F06AF6]"></span>
          Income
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-gray-200"></span>
          Expense
        </div>
      </div>

      {/* Chart */}
      <div className="h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={6}>
            <CartesianGrid
              vertical={false}
              strokeDasharray="3 3"
              stroke="#E5E7EB"
            />
            <XAxis
              dataKey="month"
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              domain={[-8000, 8000]}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "transparent" }} />

            <Bar
              dataKey="income"
              fill="#F06AF6"
              radius={[10, 10, 10, 10]}
              barSize={16}
            />
            <Bar
              dataKey="expense"
              fill="#E5E7EB"
              radius={[10, 10, 10, 10]}
              barSize={16}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
