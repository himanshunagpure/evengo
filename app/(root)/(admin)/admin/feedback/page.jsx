import React from "react";
import Rating from "./Rating";
import dynamic from "next/dynamic";
import Reviews from "./Reviews";


const Statistics = dynamic(
  () => import("./Statistics"));

const Feedback = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 ">
      
      {/* LEFT SECTION */}
      <div className="xl:col-span-6 space-y-6">
        <Rating/>
      </div>
       {/* RIGHT SECTION */}
      <div className="xl:col-span-6 ">
        <Statistics/>
      </div>
       {/* REVIEW SECTION */}
      <div className="xl:col-span-12">
        <Reviews/>
      </div>
    </div>
  )
};

export default Feedback;
