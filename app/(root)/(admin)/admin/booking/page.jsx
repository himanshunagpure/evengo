"use client";

import StatCard2 from "../booking/StatCard2";
import React from "react";
import { Ticket, CircleCheck, CircleDollarSign } from "lucide-react";
import dynamic from "next/dynamic";
import CategoryCard from "../booking/CategoryCard";
import BookingsTable from "../booking/BookingsTable";

const BookingChart = dynamic(
  () => import("../booking/BookingChart"),
  { ssr: false }
);

const Bookings = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 ">
      
      {/* LEFT SECTION */}
      <div className="xl:col-span-6 space-y-6">

        {/* Top Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard2 icon={<Ticket />} title="Total Bookings" value="55,000" />
          <StatCard2 icon={<CircleCheck />} title="Total Tickets Sold" value="45,000" />
          <StatCard2 icon={<CircleDollarSign />} title="Total Earnings" value="$275,450" />
        </div>

        {/* Chart */}
        <BookingChart />
      </div>

      {/* RIGHT SECTION */}
      <div className="xl:col-span-6">
        <CategoryCard />
      </div>

      {/* TABLE SECTION */}
      <div className="xl:col-span-12">
        <BookingsTable />
      </div>

    </div>
  );
};

export default Bookings;
