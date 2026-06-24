"use client";

import Image from "next/image";
import { CalendarDays, Ellipsis  } from "lucide-react";
import upcomingBg from "@/public/Images/dj-club.webp";

export default function UpcomingEventCard() {
  return (
    <div className="w-full xl:w-[340px] font-sans mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-gray-900">
          Upcoming Event
        </h2>
        <button className="text-gray-400 text-xl leading-none"><Ellipsis/></button>
      </div>

      {/* Card */}
      <div className="rounded-2xl border-2 border-purple-300 overflow-hidden shadow-sm bg-[#EEF0FF]">

        {/* 🔹 Responsive wrapper */}
        <div className="flex flex-col md:flex-row xl:flex-col">

          {/* Image Section */}
          <div className="relative h-[170px] md:h-auto md:w-[45%] xl:w-full xl:h-[170px]">
            <Image
              src={upcomingBg}
              alt="Music Event"
              fill
              className="object-cover"
            />

            {/* Badge */}
            <span className="absolute top-4 left-4 bg-white text-sm font-medium text-gray-800 px-3 py-1 rounded-full shadow">
              Music
            </span>
          </div>

          {/* Content */}
          <div className="p-3 md:w-[55%] xl:w-full">
            <h3 className="text-xl font-semibold text-gray-900">
              Rhythm & Beats Music Festival
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Sunset Park, Los Angeles, CA
            </p>

            <p className="text-sm text-gray-600 mt-3 leading-relaxed">
              Immerse yourself in electrifying performances by top
              pop, rock, EDM, and hip-hop artists, indulge in delic...
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between mt-5">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-9 h-9 rounded-lg bg-purple-100 flex items-center justify-center">
                  <CalendarDays size={18} className="text-purple-600" />
                </div>

                <div>
                  <p className="font-medium text-gray-800">
                    Apr 20, 2029
                  </p>
                  <p className="text-xs text-gray-500">
                    12:00 PM - 11:00 PM
                  </p>
                </div>
              </div>

              <button className="px-5 py-2 text-sm font-medium text-white rounded-full bg-[#F06AF6]">
                View Details
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
