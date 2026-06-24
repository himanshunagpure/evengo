'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { month: 'Jan', revenue: 45000, profit: 18000 },
  { month: 'Feb', revenue: 38000, profit: 12000 },
  { month: 'Mar', revenue: 46000, profit: 16000 },
  { month: 'Apr', revenue: 56000, profit: 28000 },
  { month: 'May', revenue: 47000, profit: 19000 },
  { month: 'Jun', revenue: 41000, profit: 15000 },
  { month: 'Jul', revenue: 48000, profit: 11000 },
  { month: 'Aug', revenue: 52000, profit: 20000 },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-white shadow-lg rounded-xl px-4 py-2 text-sm">
        <p className="font-semibold">Revenue</p>
        <p className="text-lg font-bold">
          ${payload[0].value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

const RevenueChart = () => {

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
    <>
      {/* Revenue Chart */}
      <div className="bg-white rounded-2xl p-3 shadow-sm w-full min-w-0">
        <div className="flex justify-between items-center">
          <span className="text-md font-semibold">Sales Revenue</span>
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

        <div className="flex justify-between items-center my-3">
          <div>
            <p className="text-sm text-gray-500">Total Revenue</p>
            <p className="text-xl font-semibold text-gray-900">$348,805</p>
          </div>

          <div className="flex gap-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#EEF0FF]" />
              Revenue
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#F06AF6]" />
              Profit
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="w-full h-[160px] min-h-[160px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barGap={12}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} fontSize={12} />
              <YAxis
                axisLine={false}
                tickLine={false}
                fontSize={12}
                tickFormatter={(v) => `${v / 1000}K`}
                domain={[0, 60000]}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: '#ef6af62d' }} />

              <Bar dataKey="revenue" fill="#EEF0FF" radius={[8, 8, 8, 8]} barSize={22} />
              <Bar dataKey="profit" fill="#F06AF6" radius={[8, 8, 8, 8]} barSize={22} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Popular Events */}
      <div className="bg-white rounded-2xl p-3 shadow-sm w-full min-w-0 mt-4">
        <div className="flex justify-between items-center">
          <span className="text-md font-semibold">Popular Events</span>
          <div className="bg-blue-50 py-1.5 px-2 rounded-3xl flex items-center gap-2">
            <span className="text-[#37437ce4] text-[12px] font-medium">Popular</span>
            <ChevronDown size={15} className="text-[#37437ce4]" />
          </div>
        </div>

        <div className="mt-3 space-y-3">
          {[
            { label: 'Music', value: '40%', width: 'w-44', color: 'bg-[#EEF0FF]', text: 'text-[#37427C]' },
            { label: 'Sports', value: '35%', width: 'w-38', color: 'bg-[#F06AF6]', text: 'text-white' },
            { label: 'Fashion', value: '15%', width: 'w-24', color: 'bg-[#37427C]', text: 'text-white' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-6">
              <span className="text-gray-500 w-20">{item.label}</span>
              <div className="h-6 w-full bg-gray-100 rounded-sm">
                <div className={`h-6 ${item.width} ${item.color} rounded-sm pl-2`}>
                  <span className={`text-sm font-medium ${item.text}`}>
                    {item.value}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default RevenueChart;
