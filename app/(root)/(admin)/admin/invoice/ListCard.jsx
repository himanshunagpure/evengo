"use client";

import { Calendar } from "lucide-react";

const statusStyles = {
  Paid: "bg-pink-200 text-[#37427C]",
  Unpaid: "bg-[#37427C] text-white",
};

export default function ListCard({
  invoice,
  date,
  time,
  amount,
  status,
}) {
  return (
    <div
      className="
        rounded-2xl p-4
        bg-gray-100 hover:bg-white
        transition
        hover:outline-2 hover:outline-[#F06AF6]
      "
    >
      {/* Mobile & Desktop View */}
      <div className="flex justify-between items-center md:hidden lg:flex">
        <div>
          <h3 className="font-semibold text-gray-900 text-lg">
            {invoice}
          </h3>

          <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
            <Calendar size={16} />
            <span>{date}</span>
            <span>{time}</span>
          </div>
        </div>

        <div className="text-right">
          <p className="text-[#37427C] font-semibold text-lg">
            ${amount}
          </p>

          <span
            className={`inline-flex px-3 py-0.5 mt-2 rounded-md text-sm ${statusStyles[status]}`}
          >
            {status}
          </span>
        </div>
      </div>

      {/* Tablet Only View (md) */}
      <div className="hidden md:grid lg:hidden grid-cols-5 items-center gap-4">
        {/* Invoice ID */}
        <div>
          <p className="text-xs text-gray-400">Invoice ID</p>
          <p className="font-semibold text-gray-900">
            {invoice}
          </p>
        </div>

        {/* Date */}
        <div>
          <p className="text-xs text-gray-400">Date</p>
          <p className="text-gray-700 text-xs">
            {date}
          </p>
        </div>

        {/* Time */}
        <div>
          <p className="text-xs text-gray-400">Time</p>
          <p className=" text-gray-700 text-xs">
            {time}
          </p>
        </div>

        {/* Amount */}
        <div className="text-right">
          <p className="text-[#37427C] font-semibold text-lg">
            ${amount}
          </p>
        </div>

        {/* Status */}
        <div className="text-right">
          <span
            className={`inline-flex px-4 py-1 rounded-md text-sm ${statusStyles[status]}`}
          >
            {status}
          </span>
        </div>
      </div>
    </div>
  );
}
