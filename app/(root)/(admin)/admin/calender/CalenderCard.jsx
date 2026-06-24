"use client";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, Funnel, Calendar, Plus, SlidersHorizontal } from 'lucide-react';
import MainCalender from './MainCalender';

const months = [
  "Month", "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const CalenderCard = () => {

const [open, setOpen] = useState(false);
const ref = useRef(null);
 const [monthOpen, setMonthOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState("Month");
  const dropdownRef = useRef(null);

  // close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Outside click close
  useEffect(() => {
    const handleClickOut = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMonthOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOut);
    return () => document.removeEventListener("mousedown", handleClickOut);
  }, []);

  return (
    <div className="border-2 border-gray-200 p-4 rounded-2xl">
          <div className="flex justify-between items-center">
            <div className="relative inline-block" ref={ref}>
              <div className="flex items-center gap-1 cursor-pointer">
                <h2 className="text-base text-gray-700 font-semibold">May 2029</h2>
                <button
                  onClick={() => setOpen(!open)}
                  className="text-gray-500 transition-transform duration-300">
                  <ChevronDown
                    size={18}
                    className={`${open ? "rotate-180" : "rotate-0"} transition-transform`}
                  />
                </button>
              </div>

              {/* Calendar Popover */}
              {open && (
                <div className="absolute top-full mt-2 w-64 rounded-lg  bg-white shadow-lg p-4 z-50">
                  <p className="text-sm text-gray-600">Calendar  here</p>
                </div>
              )}
            </div>
            <div className='hidden md:flex items-center gap-3'>
                <button className='flex items-center gap-1.5 bg-[#EEF0FF] text-[#37456C] py-2 px-3 rounded-3xl'>
                    <Funnel size={16}/>
                    <span className='text-xs font-medium'>Filter</span>
                    <ChevronDown size={16}/>
                </button>

                <div className="relative inline-block" ref={dropdownRef}>
                  {/* Button */}
                  <button
                    onClick={() => setMonthOpen(!monthOpen)}
                    className="flex items-center gap-1.5 bg-[#EEF0FF] text-[#37456C] py-2 px-3 rounded-3xl"
                    >
                    <Calendar size={16} />
                    <span className="text-xs font-medium">{selectedMonth}</span>
                    <ChevronDown
                     size={16}
                     className={`transition-transform duration-200 ${
                     monthOpen ? "rotate-180" : ""
                     }`}
                    />
                  </button>

                  {/* Dropdown */}
                  {monthOpen && (
                  <div className="absolute mt-2 w-36 bg-white rounded-xl shadow-lg border-b-2 border-t-2 border-[#F06AF6] z-50">
                    {months.map((month) => (
                    <button
                      key={month}
                      onClick={() => {
                      setSelectedMonth(month);
                      setMonthOpen(false);
                     }}
                      className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-pink-50"
                      >
                      {month}
                    </button>
                    ))}
                  </div>
                  )}
                </div>

                <button className='flex items-center gap-2 bg-[#F06AF6] text-white py-2 px-4 rounded-3xl'>
                    <Plus size={16}/>
                    <span className='text-xs font-medium'>New Agenda</span>
                </button>
            </div>

            {/* Mobile view buttons  */}
            <div className=' md:hidden flex items-center gap-3'>
              <button className=" h-8 w-8 p-2 rounded-full bg-[#37427C] text-white">
                <SlidersHorizontal size={16} />
              </button>

              <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F06AF6] text-white">
                 <Plus size={16} />
              </button>
            </div>
          </div>

        <div className='flex flex-wrap items-center gap-x-5 gap-y-2 mt-3'>
            <div className='flex items-center gap-1'>
                <span className='h-2 w-2 rounded-full bg-gray-400 shrink-0'></span>
                <span className='text-xs text-gray-600 font-medium'>Setup and Rehearsal</span>
            </div>

            <div className='flex items-center gap-1'>
                <span className='h-2 w-2 rounded-full bg-gray-200 shrink-0'></span>
                <span className='text-xs text-gray-600 font-medium'>Meeting</span>
            </div>

            <div className='flex items-center gap-1'>
                <span className='h-2 w-2 rounded-full bg-[#FCE8FD] shrink-0'></span>
                <span className='text-xs text-gray-600 font-medium'>Event</span>
            </div>

            <div className='flex items-center gap-1'>
                <span className='h-2 w-2 rounded-full bg-[#FACDFC] shrink-0'></span>
                <span className='text-xs text-gray-600 font-medium'>Task Deadlines</span>
            </div>
        </div>
        <div className='mt-6'>
            <MainCalender/>
        </div>
    </div>
  )
};

export default CalenderCard;
