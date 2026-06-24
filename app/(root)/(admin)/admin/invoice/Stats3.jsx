"use client";

import React from "react";

const StatsCard3 = ({ title, value, lastMonth, icon }) => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">

      <div className=" flex items-center justify-between ">
        <p className="text-gray-500 text-sm font-medium">{title}</p>
        <div className="w-8 h-8 rounded-full bg-pink-50 flex items-center justify-center">
          {icon}
        </div>
      </div>

        <h2 className="text-xl font-semibold text-[#37427C] mt-2">
          {value}
        </h2>
        <p className="text-gray-400 text-xs mt-1">
          Last Month: {lastMonth}
        </p>

    </div>
  );
};

export default StatsCard3;
