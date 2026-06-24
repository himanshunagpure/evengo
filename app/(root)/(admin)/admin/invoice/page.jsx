"use client";

import React from "react";
import { BadgeCheck, SquareX, OctagonAlert } from 'lucide-react';
import StatsCard3 from "../invoice/Stats3";
import InvoiceList from "../invoice/InvoiceList";
import InvoiceDetails from "../invoice/InvoiceDetails";

const Invoices = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 ">
      
      {/* LEFT SECTION */}
      <div className="xl:col-span-5 space-y-6">

        {/* Top Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
           <StatsCard3
          title="Paid"
          value="1,805"
          lastMonth="1,600"
          icon={<BadgeCheck className="text-[#F06AF6] w-4 h-4" />}
        />

        <StatsCard3
          title="Unpaid"
          value="535"
          lastMonth="615"
          icon={<SquareX className="text-[#F06AF6] w-4 h-4" />}
        />

        <StatsCard3
          title="Overdue"
          value="80"
          lastMonth="70"
          icon={<OctagonAlert className="text-[#F06AF6] w-4 h-4" />}
        />
        </div>

        {/* Invoice List */}
         <InvoiceList/>
      </div>

      {/* Invoice Details */}
      <div className="xl:col-span-7">
        <InvoiceDetails/>
      </div>
    </div>
  );
};

export default Invoices;
