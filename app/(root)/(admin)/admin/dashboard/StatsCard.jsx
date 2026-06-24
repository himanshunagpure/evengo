'use client'
import React from "react";

const StatsCard = ({ icon, title, value}) => {
  return (
    <div className="bg-white rounded-2xl py-3 md:pl-4 md:pr-14  flex flex-col justify-center  md:justify-start md:flex-row items-center gap-3 shadow-sm">
    <div className="w-12 h-12 bg-[#F06AF6] rounded-full text-white p-3">
        {icon}
    </div>
      <div>
        <p className="text-gray-400 text-sm text-center md:text-start">{title}</p>
        <h2 className="text-2xl text-[#37437ce4] font-semibold mt-1 text-center md:text-start">{value}</h2>
      </div>
      
    </div>
  )
};

export default StatsCard;
