'use client'

import StatsCard from "../dashboard/StatsCard";
import React from "react";
import { Calendar1, SquareCheck, Ticket } from "lucide-react";
import TicketSales from "../dashboard/TicketSales";
import UpcomingEventCard from "../dashboard/UpcomingEvent";
import EventCalendar from "../dashboard/CalenderCard";
import AllEvents from "../dashboard/AllEvents";
import RecentBooking from "../dashboard/RecentBooking";
import RecentActivity from "../dashboard/RecentActivity";
import dynamic from "next/dynamic";

const RevenueChart = dynamic(
  () => import("@/app/(root)/(admin)/admin/dashboard/RevenueChart"),
  { ssr: false }
);

const Dashboard = () => {
  return (
    <div className="grid grid-cols-12 gap-6 xl:gap-8 mx-auto">

      {/* LEFT SECTION */}
      <div className="col-span-12 xl:col-span-8 space-y-6">

        {/* TOP STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <StatsCard icon={<Calendar1 />} title="Upcoming Events" value="345" />
          <StatsCard icon={<SquareCheck />} title="Total Bookings" value="1798" />
          <StatsCard icon={<Ticket />} title="Tickets Sold" value="1250" />
        </div>

        {/* CHARTS */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5">
            <TicketSales />
          </div>

          <div className="md:col-span-7 min-w-0">
            <RevenueChart />
          </div>
        </div>

        {/* ALL EVENTS */}
        <AllEvents />

        {/* RECENT BOOKINGS */}
        <RecentBooking />

      </div>

      {/* RIGHT SIDEBAR */}
      <div className="col-span-12 xl:col-span-4 flex flex-col gap-6">
        <UpcomingEventCard />
        <EventCalendar />
        <RecentActivity />
      </div>

    </div>
  );
};

export default Dashboard;
