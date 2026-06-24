"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { MoreHorizontal } from "lucide-react";

const data = [
  { name: "Music", value: 45000, percent: "30%" },
  { name: "Art & Design", value: 21000, percent: "14%" },
  { name: "Fashion", value: 30000, percent: "20%" },
  { name: "Health & Wellness", value: 15000, percent: "10%" },
  { name: "Sports", value: 24000, percent: "16%" },
  { name: "Technology", value: 15000, percent: "10%" },
];

const COLORS = [
  "#EEF0FF", // Music
  "#37427C", // Art & Design
  "#DDE3FF", // Fashion
  "#F06AF6", // Health
  "#6B7FD7", // Sports
  "#F8C9FF", // Tech
];

export default function SalesRevenue() {
  return (
    <div className="bg-white rounded-2xl p-5 ">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-700">Sales Revenue</h2>
        <MoreHorizontal className="text-gray-400" />
      </div>

      <div className="flex flex-col xl:flex-row items-center gap-6">
        {/* Donut Chart */}
        <div className="flex xl:flex-col items-center gap-3">
            <div className="relative w-[220px] h-[220px] xl:w-[140px] xl:h-[140px]">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
               <Pie
                data={data}
                innerRadius={30}
                outerRadius={70}
                dataKey="value"
                startAngle={90}
                endAngle={-270}
                >
                {data.map((_, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
               </Pie>
              </PieChart>
             </ResponsiveContainer>
            </div>
            <div className="text-center gap-1">
                <p className="text-gray-400 text-sm font-medium">Total All Revenue</p>
                <p className="font-semibold text-xl text-[#37427C]">$150,000</p>
            </div>
        </div>
        

        {/* Right Info */}
        <div className="grid grid-cols-2 gap-x-10 gap-y-6 text-xs w-full">
          {data.map((item, index) => (
            <div key={index} className="flex items-center xl:items-start gap-3">
              <span
                className="w-2 h-10 rounded-full"
                style={{ backgroundColor: COLORS[index] }}
              />
              <div>
                <p className="font-medium text-gray-800">{item.name}</p>
                <p className="text-gray-400">
                  {item.percent} • ${item.value.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
