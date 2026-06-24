import React from "react";
import { Ellipsis, Search, SlidersHorizontal, Plus  } from 'lucide-react';
import ListCard from "./ListCard";


const InvoiceList = () => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
        <div className="flex justify-between items-center">
            <span className="textr-gray-800 text-lg font-semibold">Invoice List</span>
            <button>
                <Ellipsis className="text-xl text-gray-400"/>
            </button>
        </div>

        <div className="flex items-center gap-3 my-5">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search invoice"
            className="w-full rounded-full bg-gray-100 py-3 pl-4 pr-10 text-sm outline-none"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        </div>

        <button className="w-10 h-10 rounded-full bg-[#37427C] flex items-center justify-center text-white">
          <SlidersHorizontal size={18} />
        </button>

        <button className="px-5 h-10 rounded-full bg-[#F06AF6] text-white font-medium flex items-center gap-2">
        <Plus size={18} />
          <span className="hidden sm:block">Add</span>
        </button>
      </div>
      <div className="space-y-4">
      <ListCard 
        invoice="INV10011"
        date="Feb 15, 2029"
        time="10:30 AM"
        amount="100"
        status="Paid"
      />
      <ListCard
          invoice="INV10012"
          date="Feb 16, 2029"
          time="03:45 PM"
          amount="220"
          status="Unpaid"
        />

        <ListCard
          invoice="INV10013"
          date="Feb 17, 2029"
          time="01:15 PM"
          amount="240"
          status="Paid"
        />
        <ListCard
          invoice="INV10014"
          date="Feb 18, 2029"
          time="01:15 PM"
          amount="50"
          status="Paid"
        />
        <ListCard
          invoice="INV10015"
          date="Feb 19, 2029"
          time="01:15 PM"
          amount="150"
          status="Paid"
        />
        <ListCard
          invoice="INV10016"
          date="Feb 20, 2029"
          time="01:15 PM"
          amount="60"
          status="Unpaid"
        />
        <ListCard
          invoice="INV10017"
          date="Feb 21, 2029"
          time="01:15 PM"
          amount="210"
          status="Paid"
        />

        </div>
    </div>
  )
};

export default InvoiceList;
