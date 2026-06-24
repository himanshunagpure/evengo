"use client";

import { Search, SlidersHorizontal, Calendar, ChevronDown } from "lucide-react";
import img01 from "@/public/Images/04.png"
import img02 from "@/public/Images/01.png"
import img03 from "@/public/Images/05.png"
import img04 from "@/public/Images/06.png"
import img05 from "@/public/Images/03.png"
import img06 from "@/public/Images/02.png"
import img07 from "@/public/Images/dj-club.webp"
import img08 from "@/public/Images/07.png"
import Image from "next/image";
import Pagination from "./Pagination";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

const events = [
  {
    id: 1,
    category: "Outdoor & Adventure",
    status: "Active",
    title: "Adventure Gear Show",
    date: "June 5, 2029 — 3:00 PM",
    location: "Rocky Ridge Exhibition Hall, Denver, CO",
    progress: 65,
    price: "$40",
    image: img01,
  },
  {
    id: 2,
    category: "Music",
    status: "Active",
    title: "Symphony Under the Stars",
    date: "Apr 20, 2029 — 7:00 PM",
    location: "Sunset Park, Los Angeles, CA",
    progress: 75,
    price: "$50",
    image: img02,
  },
  {
    id: 3,
    category: "Fashion",
    status: "Active",
    title: "Runway Revolution 2029",
    date: "May 1, 2029 — 6:00 PM",
    location: "Vogue Hall, New York, NY",
    progress: 50,
    price: "$100",
    image: img03,
  },
  {
    id: 4,
    category: "Health & Wellness",
    status: "Active",
    title: "Global Wellness Summit",
    date: "May 5, 2029 — 9:00 AM",
    location: "Wellness Arena, Miami, FL",
    progress: 40,
    price: "$75",
    image: img04,
  },
  {
    id: 5,
    category: "Art & Design",
    status: "Active",
    title: "Artistry Unvelled Expo",
    date: "May 15, 2029 — 10:00 AM",
    location: "Modern Art Gallery, Chicago, IL",
    progress: 85,
    price: "$20",
    image: img05,
  },
  {
    id: 6,
    category: "Food & Culinary",
    status: "Active",
    title: "Culinary Delights Festival",
    date: "May 25, 2029 — 11:00 AM",
    location: "Gourmet Plaza, San Francisco, CA",
    progress: 60,
    price: "$45",
    image: img06,
  },
  {
    id: 7,
    category: "Music",
    status: "Active",
    title: "Echo Beats Festival",
    date: "May 20, 2029 — 6:00 PM",
    location: "Sunset, Los Angeles, CA",
    progress: 70,
    price: "$60",
    href:"/admin/event/eventDetail",
    image: img07,
  },
  {
    id: 8,
    category: "Technology",
    status: "Active",
    title: "Tech Future Expo",
    date: "June 1, 2029 — 10:00 AM",
    location: "Silicon Valley, San Jose, CA",
    progress: 55,
    price: "$80",
    image: img08,
  },
];


const Event = () => {

  const [activeTab, setActiveTab] = useState("All Category");
  const [selectedCategory, setSelectedCategory] = useState("All Category");
  const [openCategory, setOpenCategory] = useState(false);
  const [timeFilter, setTimeFilter] = useState("This Week");
  const [openTime, setOpenTime] = useState(false);
  const dropdownRef = useRef(null);
  

  // 🔹 Auto categories
    const categories = useMemo(() => {
      return ["All Category", ...new Set(events.map((b) => b.category))];
    }, []);
  
    // 🔹 Combined filter (Status + Category)
    const filteredEvents = useMemo(() => {
      return events.filter((b) => {
        const statusMatch =
          activeTab === "All Category" || b.status === activeTab;
  
        const categoryMatch =
          selectedCategory === "All Category" || b.category === selectedCategory;
  
        return statusMatch && categoryMatch;
      });
    }, [activeTab, selectedCategory]);

    // Outside click close
      useEffect(() => {
      const handleClickOutside = (e) => {
        if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
          setOpenTime(false);
        }
      };
        
      document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
      }, []);

  return (
    <>
      {/* Top Filters */}
<div className="flex flex-col gap-4 mb-6">

  {/* Mobile Search */}
  <div className="flex items-center gap-3 md:hidden">
    <div className="relative flex-1">
      <Search className="absolute right-3 top-3 text-gray-400" size={18} />
      <input
        placeholder="Search event, location, etc"
        className="w-full pl-4 pr-10 py-2 rounded-full bg-white outline-none placeholder:text-sm"
      />
    </div>
    <button className="p-2 rounded-full bg-[#37427C] text-white">
      <SlidersHorizontal size={18} />
    </button>
  </div>

  {/* Desktop / Tablet */}
  <div className="flex flex-wrap gap-4 items-center justify-between">

    {/* Status Buttons */}
    <div className="flex gap-3">
      <button className="px-5 py-2 rounded-full bg-[#F06AF6] text-xs font-semibold text-white">
        Active (48)
      </button>
      <button className="px-5 py-2 rounded-full bg-white text-gray-700 text-xs font-semibold shadow">
        Draft (22)
      </button>
      <button className="px-5 py-2 rounded-full bg-white text-xs font-semibold text-gray-700 shadow">
        Past (32)
      </button>
    </div>

    {/* Right Actions */}
    <div className="flex items-center gap-3">

      {/* Search Input – XL only */}
      <div className="relative hidden md:block">
        <Search className="absolute right-3 top-3 text-gray-400" size={18} />
        <input
          placeholder="Search event, location, etc"
          className="pl-4 pr-10 py-2 rounded-full bg-white outline-none placeholder:text-sm"
        />
      </div>

      {/* Filter Icon */}
      <button className="hidden md:block p-2 rounded-full bg-[#37427C] text-white">
        <SlidersHorizontal size={18} />
      </button>

      
      {/* Category Dropdown */}
          <div className="relative">
            <button
              onClick={() => setOpenCategory(!openCategory)}
              className="hidden xl:flex items-center gap-1 px-4 py-2 text-sm rounded-full bg-indigo-100 text-[#37427C]"
            > 
              {selectedCategory} <ChevronDown size={14} className={`transition-transform duration-200 ${!openCategory ? "" : "rotate-180" }`} />
            </button>

            {openCategory && (
              <div className="absolute right-0 mt-2 w-28 bg-white rounded-xl shadow-lg border-t-2 border-b-2 border-[#F06AF6] z-20">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setOpenCategory(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs hover:bg-indigo-50
                      ${
                        selectedCategory === cat
                          ? "text-[#37427C] font-semibold"
                          : "text-gray-600"
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

      {/* This Month – XL only */}
      <div className="relative" ref={dropdownRef}>
                      <button onClick={() => setOpenTime(!openTime)} className="hidden xl:flex items-center gap-2 px-4 py-2 text-sm rounded-full bg-indigo-100 text-[#37427C]">
                      <Calendar size={16} />
                                  <span className="text-[#37437ce4] text-[12px] font-medium">
                                    {timeFilter}
                                  </span>
                    
                                  {/* 🔹 Rotating Chevron */}
                                  <ChevronDown
                                    size={15}
                                    className={`text-[#37437ce4] transition-transform duration-200 ${
                                      openTime ? "rotate-180" : ""
                                    }`}
                                  />
                                </button>
                    
                                {openTime && (
                                  <div className="absolute right-0 mt-2 w-32 bg-white border-b-2 border-t-2 border-[#F06AF6] rounded-xl shadow-lg z-20">
                                    {["This Week", "This Month", "This Year"].map((item) => (
                                      <button
                                        key={item}
                                        onClick={() => {
                                          setTimeFilter(item);
                                          setOpenTime(false);
                                        }}
                                        className="w-full text-left px-4 py-2 text-xs hover:bg-blue-50  font-semibold text-gray-600">
                                        {item}
                                      </button>
                                    ))}
                                  </div>
                                )}
          </div>
    </div>
  </div>
</div>


      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  {filteredEvents.map((event) => {
    const Card = (
      <div className="bg-white rounded-2xl shadow-sm p-3 overflow-hidden cursor-pointer">
        {/* Image */}
        <div className="h-56 relative rounded-2xl overflow-hidden">
          <Image
            src={event.image}
            alt={event.title}
            fill
            className="object-cover"
          />

          <span className="absolute top-3 left-3 px-3 py-1 text-xs rounded-full bg-white/80 text-[#37427C] font-semibold">
            {event.category}
          </span>

          <span className="absolute top-3 right-3 px-3 py-1 text-xs rounded-full bg-pink-100">
            <span className="text-[#F06AF6]">●</span> {event.status}
          </span>
        </div>

        {/* Content */}
        <div className="pt-3">
          <p className="text-sm text-gray-500">{event.date}</p>
          <h3 className="font-semibold text-lg mt-1">{event.title}</h3>
          <p className="text-xs text-gray-500 mt-1">{event.location}</p>

          <div className="flex justify-between items-center mt-4">
            <div className="flex items-center gap-4">
              <div className="h-2 w-32 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-2 bg-[#F06AF6]"
                  style={{ width: `${event.progress}%` }}
                />
              </div>
              <span className="text-sm font-medium">{event.progress}%</span>
            </div>
            <span className="text-lg font-semibold text-[#F06AF6]">
              {event.price}
            </span>
          </div>
        </div>
      </div>
    );

    return event.href ? (
      <Link href={event.href} key={event.id}>
        {Card}
      </Link>
    ) : (
      <div key={event.id}>{Card}</div>
    );
  })}
</div>

      <Pagination/>
    </>
  )
};

export default Event;
