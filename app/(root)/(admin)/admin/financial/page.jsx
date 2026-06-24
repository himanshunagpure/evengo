'use client'
import React from "react";
import Stat4 from "./Stat4";
import { PiCreditCard } from "react-icons/pi";
import { RiExchangeDollarLine } from "react-icons/ri";
import { TbLocationDollar } from "react-icons/tb";
import TransactionsTable from "./TransactionTable";
const CashFlowChart = dynamic(
  () => import("./CashFlowChart"),
  { ssr: false }
);
import dynamic from "next/dynamic";
import SalesRevenue from "./SalesRevenue";
import ExpenseBreak from "./ExpenseBreak";



const Financial = () => {
  return (
     <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 ">
      
      {/* LEFT SECTION */}
      <div className="xl:col-span-7 space-y-6">

        {/* Top Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Stat4 icon= <PiCreditCard/> title="Balance" value="$75,000" change="+3.65%" positive={true} />
          <Stat4 icon= <RiExchangeDollarLine/> title="Income" value="$150,000" change="+2.08%" positive={true} />
          <Stat4 icon= <TbLocationDollar/> title="Expenses" value="$45,000" change="-0.84%" positive={false} />
        </div>

        {/* Table */}
        <TransactionsTable/>
      </div>

      {/* RIGHT SECTION */}
      <div className="xl:col-span-5 space-y-6 sm:order-2">
        <CashFlowChart />

       {/* Side by Side Cards */}
       <div className="grid sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-6 mx-auto">
        <SalesRevenue />
        <ExpenseBreak />
      </div>
     </div>
    </div>
  )
};

export default Financial;
