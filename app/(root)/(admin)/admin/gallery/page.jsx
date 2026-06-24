"use client";

import { Search, ChevronDown, SlidersHorizontal, Plus } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import Card from "./Card";
import { events } from "./Card";

const Gallery = () => {

    const [activeTab, setActiveTab] = useState("All Category");
      const [selectedCategory, setSelectedCategory] = useState("All Category");
      const [openCategory, setOpenCategory] = useState(false);
      const [timeFilter, setTimeFilter] = useState("This Week");
      const [openTime, setOpenTime] = useState(false);
      const dropdownRef = useRef(null);
      
    
    //   🔹 Auto categories 
        const categories = useMemo(() => {
          return ["All Category", ...new Set(events.map(e => e.category))];
        }, []);
      
        // 🔹 Combined filter (Status + Category)
        const filteredEvents = useMemo(() => {
         if (selectedCategory === "All Category") {
         return events;
      }

       return events.filter(
       (event) => event.category === selectedCategory
       );
       }, [selectedCategory]);

    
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
    <div>
        <div className="flex md:justify-between items-center">
          <div className="flex items-center gap-2">
             <div className="relative ">
               <Search className="absolute right-3 top-3 text-gray-400" size={18} />
               <input placeholder="Search event, location, etc" className="pl-4 pr-10 py-2 rounded-full bg-white outline-none placeholder:text-sm"/>
             </div>

             <button className=" p-2 rounded-full bg-[#37427C] text-white">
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
                        console.log(cat);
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
         </div>
         
         <div className="flex items-center gap-2">
             {/* This Month – XL only */}
          <div className="relative" ref={dropdownRef}>
            <button onClick={() => setOpenTime(!openTime)} className="hidden md:flex items-center gap-2 px-4 py-2 text-sm rounded-full bg-indigo-100 text-[#37427C]">
             <span className="text-[#37437ce4] text-sm font-medium">
              {timeFilter}
             </span>
             <ChevronDown size={15} className={`text-[#37437ce4] transition-transform duration-200 ${openTime ? "rotate-180" : ""}`}/>
            </button>
             {openTime && (
                <div className="absolute right-0 mt-2 w-32 bg-white border-b-2 border-t-2 border-[#F06AF6] rounded-xl shadow-lg z-20">
                {["This Week", "This Month", "This Year"].map((item) => (
                <button key={item} onClick={() => {setTimeFilter(item); setOpenTime(false)}}
                className="w-full text-left px-4 py-2 text-xs hover:bg-blue-50  font-semibold text-gray-600">{item}</button>
            ))}</div>
        )}
          </div>
            
            <button className="flex items-center gap-1 bg-[#F06AF6] p-2.5 xl:px-4 xl:py-2  rounded-full text-white text-xs">
              <Plus size={16}/>
              <span className="hidden md:block">Create New Folder</span>
            </button>
         </div>
        

        </div>
        <div className="mt-5">
            <Card events={filteredEvents}/>
        </div>
        
    </div>
  )
};

export default Gallery;
