import React from "react";
import StatCard from "./StatCard";
import CalenderCard from "./CalenderCard";
import Schedule from "./Schedule";

const Calender = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 ">
      
      {/* LEFT SECTION */}
      <div className="xl:col-span-9 space-y-6 bg-white rounded-2xl shadow-sm p-3 whitespace-pre-wrap">

        {/* Top Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard name="All Schedules" value="15"/>
          <StatCard name="Event" value="4"/>
          <StatCard name="Meeting" value="5"/>
          <StatCard name="Setup and Rehearsal" value="3"/>
        </div>

        {/* Calender */}
        <CalenderCard/>
      </div>

      {/* RIGHT SECTION */}
      <div className="xl:col-span-3">
        <Schedule/>
      </div>
    </div> 
  )
};

export default Calender;
