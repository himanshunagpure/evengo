"use client";

import { ChevronLeft, ChevronRight, Clock, Grid3X3 } from "lucide-react";

const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export default function EventCalendar() {
  return (
    <div className="w-full xl:w-[340px] rounded-2xl bg-white p-5 shadow-sm font-sans mx-auto">

      {/* 🔹 Responsive wrapper */}
      <div className="flex flex-col md:flex-row xl:flex-col gap-5">

        {/* Calendar */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-lg font-semibold text-gray-900">
              March <span className="text-gray-500 font-medium">2029</span>
            </div>

            <div className="flex gap-2">
              <button className="w-9 h-9 rounded-full border flex items-center justify-center text-gray-600">
                <ChevronLeft size={18} />
              </button>
              <button className="w-9 h-9 rounded-full border flex items-center justify-center text-gray-600">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Days */}
          <div className="grid grid-cols-7 text-sm text-gray-500 mb-2">
            {days.map((d) => (
              <div key={d} className="text-center">{d}</div>
            ))}
          </div>

          {/* Dates */}
          <div className="grid grid-cols-7 gap-y-2 text-sm">
            {[25,26,27,28,null,null,null,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31].map((day, index) => (
              <div
                key={index}
                className={`relative flex items-center justify-center h-9 rounded-full
                  ${day === 14 ? "bg-[#F06AF6] text-white font-semibold" : "text-gray-700"}
                `}
              >
                {day && (
                  <>
                    {day}
                    {(day === 5 || day === 23 || day === 3) && (
                      <span className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-[#F06AF6]"></span>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Events */}
        <div className="flex-1 space-y-3">
          <EventItem
            day="3"
            week="Sat"
            title="Panel Discussion"
            subtitle="Tech Beyond 2024"
            category="Technology"
            time="10:00 AM - 12:00 PM"
            bg="bg-gray-100"
            dateBg="bg-indigo-900"
          />

          <EventItem
            day="5"
            week="Mon"
            title="Live Concert"
            subtitle="Echo Beats Festival"
            category="Music"
            time="6:00 PM - 11:00 PM"
            bg="bg-indigo-50"
            dateBg="bg-[#F06AF6]"
          />

          <EventItem
            day="23"
            week="Fri"
            title="Fashion Showcase"
            subtitle="Spring Trends Runway Show"
            category="Fashion"
            time="3:00 PM - 5:00 PM"
            bg="bg-gray-100"
            dateBg="bg-indigo-900"
          />
        </div>

      </div>
    </div>
  );
}

function EventItem({ day, week, title, subtitle, category, time, bg, dateBg }) {
  return (
    <div className={`flex gap-4 p-2 rounded-xl ${bg}`}>
      {/* Date */}
      <div className={`w-10 h-14 rounded-lg text-white flex flex-col items-center justify-center ${dateBg}`}>
        <span className="text-lg font-semibold">{day}</span>
        <span className="text-xs">{week}</span>
      </div>

      {/* Info */}
      <div className="flex-1">
        <h4 className="font-semibold text-gray-900">{title}</h4>
        <p className="text-sm text-gray-500">{subtitle}</p>

        <div className="flex gap-4 mt-2 text-[10px] text-gray-600">
          <div className="flex items-center gap-1">
            <Grid3X3 size={12} />
            {category}
          </div>
          <div className="flex items-center gap-1">
            <Clock size={12} />
            {time}
          </div>
        </div>
      </div>
    </div>
  );
}
