import React from "react";
import { BiDotsVerticalRounded } from "react-icons/bi";


const Stat4 = ({ icon, title, value, change, positive = true }) => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex items-start flex-col gap-3">
          <div className="w-10 h-10 rounded-full bg-[#EEF0FF] text-[#F06AF6] text-xl flex items-center justify-center">
            {icon}
          </div>
          <div>
            <p className="text-xl font-semibold text-[#37427C]">{value}</p>
          </div>
        </div>
        <BiDotsVerticalRounded size={20} className="text-gray-600"/>
      </div>
      <div className="flex justify-between items-center">
        <p className="text-gray-600 text-xs">{title}</p>
        <div
          className={`text-xs px-2 py-1 rounded-full font-medium ${
            positive ? "bg-pink-100 text-[#37427C]" : "bg-gray-100 text-gray-600"
          }`}>
          {change}
        </div>
      </div>
    </div>
  );
};


export default Stat4;
