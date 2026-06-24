"use client";

import { Search, SlidersHorizontal, Plus, Star, Menu } from "lucide-react";
import Image from "next/image";
import avatar1 from  "@/public/Images/thumb3-1.jpg"
import avatar2 from  "@/public/Images/thumb3-2.jpg"
import avatar3 from  "@/public/Images/thumb3-3.jpg"
import avatar4 from  "@/public/Images/thumb3-4.jpg"


const messages = [
  {
    id: 1,
    name: "Harmony Audio",
    tag: "Sponsor",
    tagColor: "bg-pink-100 text-[#F06AF6]",
    title: "Sound System Confirmation",
    message:
      "We’d like to confirm the delivery schedule for the sound system setup.",
    time: "02:30 PM",
    active: true,
    initials: "HA",
  },
  {
    id: 2,
    name: "Patrick Cooper",
    tag: "Customer",
    tagColor: "bg-[#EEF0FF] text-[#37427C]",
    title: "Feedback on Champions League Event",
    message:
      "The event was great, but the seating arrangements could be improved.",
    time: "01:45 PM",
    avatar: avatar1,
  },
  {
    id: 3,
    name: "Marcus Rawless",
    tag: "Customer",
    tagColor: "bg-[#EEF0FF] text-[#37427C]",
    title: "Request for Invoice Update",
    message:
      "Could you please update the billing address on my invoice?",
    time: "11:30 AM",
    avatar: avatar2,
  },
  {
    id: 4,
    name: "Alicia Smithson",
    tag: "Customer",
    tagColor: "bg-[#EEF0FF] text-[#37427C]",
    title: "Query Regarding Ticket Availability",
    message:
      "Hi, I’d like to confirm if additional Platinum tickets are available.",
    time: "10:15 AM",
    avatar: avatar3,
  },
  {
    id: 5,
    name: "Alicia Smithson",
    tag: "Customer",
    tagColor: "bg-[#EEF0FF] text-[#37427C]",
    title: "Query Regarding Ticket Availability",
    message:
      "Hi, I’d like to confirm if additional Platinum tickets are available.",
    time: "10:15 AM",
    avatar: avatar4,
  },
];

export default function DetailMessage({ onMenuClick }) {
  return (
    <div className="">
      {/* Search Bar */}
      <div className="flex items-center gap-3 mb-4 bg-gray-100 p-4 rounded-2xl">
       <div  onClick={onMenuClick} className="block xl:hidden bg-white h-10 w-10 p-2.5 rounded-full">
           <Menu size={20} />
          </div>
        <div className="flex flex-1 items-center gap-2 rounded-full bg-white px-4 py-2">
          <Search size={16} className="text-gray-400" />
          <input
            placeholder="Search for messages"
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <button className="hidden md:block h-10 w-10 p-2.5 rounded-full bg-[#37427C] text-white">
          <SlidersHorizontal size={18} />
        </button>

        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F06AF6] text-white">
          <Plus size={18} />
        </button>
      </div>

      {/* Messages */}
      <div className="space-y-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`rounded-2xl p-4 transition ${
              msg.active
                ? "bg-[#EEF0FF]"
                : "hover:bg-gray-50"
            }`}
          >
            <div className="flex gap-3">
              {/* Avatar */}
              {msg.avatar ? (
                <Image
                  src={msg.avatar}
                  alt={msg.name}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white font-semibold">
                  {msg.initials}
                </div>
              )}

              {/* Content */}
              <div className="flex-1">
                <div className="flex justify-between">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-semibold text-gray-800">
                      {msg.name}
                    </h4>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${msg.tagColor}`}
                    >
                      {msg.tag}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400">{msg.time}</span>
                </div>

                <h3 className="mt-1 text-sm font-semibold text-gray-900">
                  {msg.title}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-1">
                  {msg.message}
                </p>
              </div>

              {/* Star */}
              <Star size={16} className="text-gray-300 mt-1" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
