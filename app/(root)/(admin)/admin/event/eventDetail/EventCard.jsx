'use client'
import Image from "next/image";
import { MapPin, Calendar, Bookmark, Share2 } from "lucide-react";
import cardImg from "@/public/Images/dj-club.webp"
import { useState } from "react";
import MapDrawer from "./MapDrawer";

export default function EventCard() {

const [openMap, setOpenMap] = useState(false);  

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md overflow-hidden">
      {/* Image Section */}
      <div className="relative h-45 sm:h-60 md:h-75">
        <Image
          src={cardImg.src}
          alt="Echo Beats Festival"
          fill
          className="object-center"
          priority
        />

        {/* Top Tags */}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-white/90 text-xs font-medium px-3 py-1 rounded-full">
            Music
          </span>
        </div>

        <div className="absolute top-4 right-4">
          <span className="bg-pink-100 text-[#37427C] text-xs font-medium px-3 py-1 rounded-full">
            <span className="h-1.5 w-1.5 bg-[#F06AF6] rounded-full inline-block mr-1"></span>
            Active
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">
        {/* Title For Desktop and tablet */}
        <div className="flex justify-between items-center">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
            Echo Beats Festival
          </h2>
          <div className="hidden md:flex items-center gap-2">
            <button className="p-2 rounded-full border border-gray-300">
                <Bookmark size={14} />
            </button>
            <button className="p-2 rounded-full border border-gray-300">
                <Share2 size={14} />
            </button>
          </div>
        </div>
        

        {/* Meta */}
        <div className="flex justify-between items-center">
            <div className="mt-2 flex flex-col gap-3 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <Calendar size={16} />
            <span>May 20, 2029 – 6:00 PM</span>
          </div>

          <div className="flex items-center gap-2 mt-1 sm:mt-0">
            <MapPin size={16} />
            <span>Sunset Park, Los Angeles, CA</span>
            <button 
            onClick={() => setOpenMap(true)}
            className="text-[#F06AF6] hover:bg-[#FDEFFD] py-1 px-2 border border-gray-200 rounded-full font-medium ml-1 text-xs">
              Show Map
            </button>
          </div>
        </div>
        {/* MAP DRAWER */}
      <MapDrawer open={openMap} onClose={() => setOpenMap(false)} />


         {/* Right Section  */}
         <div className="hidden md:flex items-center gap-6">
            <div className="mt-2 flex flex-col gap-3 text-sm text-gray-500">
            <span className="text-xs text-right">Ticket Sold</span>

          <div className="flex items-center gap-2 mt-1 sm:mt-0">
            <span className="font-semibold text-gray-900">21,000</span>
            <span className="text-gray-400"> / 30,000</span>
          </div>
        </div>

        <div className="mt-2  gap-2  text-sm text-gray-500">
            <p className="text-xs text-right">Starts from</p>
            <p className="text-right text-xl font-bold text-[#F06AF6] mt-1">$60</p>
         </div>
        </div>
       </div>

       {/* Divider */}
        <div className="block md:hidden my-4  border-t border-gray-200"/>

       {/* Right Section For Mobile  */}
        <div className="md:hidden flex justify-between items-center">
         <div className=" flex flex-col gap-3 text-sm text-gray-500">
            <span className="text-sm">Ticket Sold</span>

          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-900">21,000</span>
            <span className="text-gray-400"> / 30,000</span>
          </div>
         </div>

         <div className=" gap-2  text-sm text-gray-500">
            <p className="text-sm ">Starts from</p>
            <p className=" text-xl font-bold text-[#F06AF6] mt-1">$60</p>
         </div>

         <div className="flex items-center gap-2">
            <button className="p-2 rounded-full border border-gray-300">
                <Bookmark size={14} />
            </button>
            <button className="p-2 rounded-full border border-gray-300">
                <Share2 size={14} />
            </button>
          </div>
        </div>
        

        {/* Divider */}
        <div className=" my-4 md:my-5 border-t border-gray-200" />

        {/* About */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-2">
            About Event
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            The Echo Beats Festival brings together a stellar lineup of artists
            across EDM, pop, and hip-hop genres. Prepare to experience an
            electrifying music, vibrant light shows, and unforgettable
            performances under the stars. Explore food trucks, art
            installations, and VIP lounges for an elevated experience.
          </p>
        </div>
      </div>
    </div>
  );
}
