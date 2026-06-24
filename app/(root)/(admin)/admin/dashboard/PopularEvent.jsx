'use client';

import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const data = [
  {
    label: 'Music',
    percent: 40,
    value: '20,000',
    bar: '#EEF0FF',
    text: '#4C51BF',
  },
  {
    label: 'Sports',
    percent: 35,
    value: '17,500',
    bar: '#F472F9',
    text: '#ffffff',
  },
  {
    label: 'Fashion',
    percent: 15,
    value: '12,500',
    bar: '#2F3A75',
    text: '#ffffff',
  },
];

export default function PopularEvent() {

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
    <div className="bg-white rounded-2xl px-6 py-5 shadow-sm w-full max-w-[520px]">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-[18px] font-semibold text-gray-900">
          Popular Events
        </h2>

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

      {/* Rows */}
      <div className="space-y-5">
        {data.map((item) => (
          <div key={item.label} className="flex items-center gap-4">
            {/* Label */}
            <div className="w-[70px] text-[14px] text-gray-700">
              {item.label}
            </div>

            {/* Progress Bar */}
            <div className="flex-1">
              <div className="w-full h-6 bg-[#F3F4F6] rounded-md overflow-hidden">
                <div
                  className="h-full rounded-md flex items-center pl-3"
                  style={{
                    width: `${item.percent}%`,
                    backgroundColor: item.bar,
                  }}
                >
                  <span
                    className="text-[13px] font-semibold"
                    style={{ color: item.text }}
                  >
                    {item.percent}%
                  </span>
                </div>
              </div>
            </div>

            {/* Value */}
            <div className="text-[14px] text-gray-700 whitespace-nowrap">
              <span className="font-semibold">{item.value}</span>{' '}
              <span className="text-gray-400">Events</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
