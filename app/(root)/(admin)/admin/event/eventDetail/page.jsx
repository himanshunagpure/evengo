import React from "react";
import EventCard from "./EventCard";
import TermsConditionsCard from "./TermConditionCard";
import Merchandise from "./Merchandise";
import SeatPlan from "./SeatPlan";
import Pakages from "./Pakages";
import Patners from "./Patners";

const EventDetails = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 ">
    
      {/* LEFT SECTION */}
      <div className="xl:col-span-6 space-y-6">
      <EventCard/>
      <TermsConditionsCard/>
      <Merchandise/>
      <Patners/>
      </div>

      {/* RIGHT SECTION */}
      <div className="xl:col-span-6 space-y-6">
        <SeatPlan/>
        <Pakages/>
      </div>
    </div>
  )
};

export default EventDetails;
