'use client'

import { MoreHorizontal } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";


const data = [
  { name: "Marketing", value: 13846.15, percent: "30.77%" },
  { name: "Venue", value: 12115.38, percent: "26.92%" },
  { name: "Equipment", value: 8653.85, percent: "19.23%" },
  { name: "Staffing", value: 5192.31, percent: "11.54%" },
  { name: "Utilities", value: 3461.54, percent: "7.69%" },
  { name: "Miscellaneous", value: 1730.77, percent: "3.85%" },
];

const COLORS = [
  "#F06AF6", // Marketing
  "#37427C", // Venue
  "#6B7FD7", // Staffing
  "#DDE3FF", // Equipment
  "#EEF0FF", // Miscellaneous
  "#F8C9FF", // Utilities
  
];

const ExpenseBreak = () => {
  return (
    <div className="bg-white rounded-2xl p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-700">Expense Breakdown</h2>
        <MoreHorizontal className="text-gray-400" />
      </div>
      <div className="flex flex-col xl:flex-row items-center gap-6">
        {/* Donut Chart */}
        <div className="relative w-[225px] h-[225px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                innerRadius={55}
                outerRadius={70}
                paddingAngle={1}
                startAngle={90}
                endAngle={-270}
                cornerRadius={5} 
              >
                {data.map((_, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <p className="text-xs text-gray-400">Total All Expenses</p>
            <p className="text-xl font-bold text-[#37427C]">$45,000</p>
          </div>
        </div>

        {/* Right Breakdown */}
        <div className="space-y-3 w-full text-sm grid grid-cols-2 xl:grid-cols-0 xl:grid-cols-none gap-5 xl:gap-0 ">
          {data.map((item, index) => (
    <div key={index} className="flex items-start gap-3">
      
      {/* COLOR DOT */}
      <span
        className="w-2 h-2 rounded-full mt-1 shrink-0"
        style={{ backgroundColor: COLORS[index] }}
      />

      {/* TEXT + PRICE */}
      <div className="flex-1 flex flex-col xl:flex-row xl:items-center xl:justify-between">
        <p className="text-gray-700 text-sm">
          {item.name}{" "}
          <span className="text-gray-400">
            ({item.percent})
          </span>
        </p>

        <p className="font-medium text-gray-800 text-sm">
          ${item.value.toLocaleString()}
        </p>
      </div>

    </div>
  ))}
        </div>
      </div>
    </div>
  )
};

export default ExpenseBreak;
