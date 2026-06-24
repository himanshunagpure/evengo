"use client";

import Image from "next/image";
import { MoreVertical, ChevronLeft, ChevronRight } from "lucide-react";
import img01 from "@/public/Images/04.png"
import img02 from "@/public/Images/01.png"
import img03 from "@/public/Images/05.png"
import img04 from "@/public/Images/06.png"
import img05 from "@/public/Images/03.png"
import img06 from "@/public/Images/02.png"
import img07 from "@/public/Images/dj-club.webp"
import img08 from "@/public/Images/07.png"
import img09 from "@/public/Images/08.png"
import img10 from "@/public/Images/09.png"
import img11 from "@/public/Images/10.png"
import img12 from "@/public/Images/11.png"


export const events = [
  {
    title: "Echo Beats Festival",
    category: "Music",
    date: "May 20, 2029",
    img: img07,
 },
  {
    title: "Culinary Delights Festival",
    category: "Food & Culinary",
    date: "May 25, 2029",
    img: img06,  
  },
  {
    title: "Artistry Unveiled Expo",
    category: "Art & Design",
    date: "May 15, 2029",
    img: img05, 
  },
  {
    title: "Tech Future Expo",
    category: "Technology",
    date: "June 1, 2029",
    img: img08, 
  },
  {
    title: "Runway Revolution 2029",
    category: "Fashion",
    date: "May 1, 2029",
    img: img03,
},
  {
    title: "Global Wellness Summit",
    category: "Health & Wellness",
    date: "May 5, 2029",
    img: img04,
},
  {
    title: "Adventure Gear Show",
    category: "Outdoor & Adventure",
    date: "June 5, 2029",
    img: img01, 
  },
  {
    title: "Symphony Under the Stars",
    category: "Music",
    date: "April 20, 2029",
    img: img02,
  },
  {
    title: "Harmony Health Fair",
    category: "Health & Wellness",
    date: "June 15, 2029",
    img: img09,
  },
  {
    title: "Live Paint Battle",
    category: "Art & Design",
    date: "June 20, 2029",
    img: img10, 
  },
  {
    title: "Spring Trends Runway",
    category: "Fashion",
    date: "June 10, 2029",
    img: img12,
  },
  {
    title: "Champions League Final Viewing Party",
    category: "Sports",
    date: "May 10, 2029",
    img: img11,
    
  },
];

export default function Card({events}) {
  return (
    <>
      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {events.length === 0 ? (
        <p className="text-gray-400 text-sm">No events found</p>
      ) : (
        events.map((event, index) => (
          <div key={index} className="space-y-3">
            {/* IMAGE */}
            <div className="relative h-48 rounded-2xl overflow-hidden">
              <Image
                src={event.img}
                alt={event.title}
                fill
                className="object-cover"
              />
            </div>

            {/* TITLE + MENU */}
            <div className="flex items-start justify-between">
              <h3 className="font-semibold text-sm leading-snug">
                {event.title}
              </h3>
              <MoreVertical className="text-gray-400 w-4 h-4" />
            </div>

            {/* META */}
            <p className={`text-xs text-[#F06AE6]`}>
              {event.category}
              <span className="text-gray-400"> · {event.date}</span>
            </p>
          </div>
        )))}
      </div>

      {/* FOOTER */}
      <div className="flex items-center justify-between mt-8 text-sm text-gray-500">
        <p>Showing <select className="font-medium">
          <option>12</option>
          <option>16</option>
          <option>20</option>
        </select> out of 48</p>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
            <ChevronLeft size={16} />
          </button>

          <button className="w-8 h-8 rounded-full bg-[#F06AE6] text-white">
            1
          </button>
          <button className="w-8 h-8 rounded-full text-[#37427C] bg-[#EEF0FF]">2</button>
          <button className="w-8 h-8 rounded-full text-[#37427C] bg-[#EEF0FF]">3</button>
          <span>…</span>
          <button className="w-8 h-8 rounded-full text-[#37427C] bg-[#EEF0FF]">8</button>

          <button className="w-8 h-8 rounded-full bg-[#37427C] text-white flex items-center justify-center">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

    </>
  );
}
