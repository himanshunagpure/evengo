"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ChevronDown, Calendar, ArrowUpRight, SlidersHorizontal, ChevronLeft, ChevronRight } from "lucide-react";
import img01 from "@/public/Images/05.png"
import img02 from "@/public/Images/dj-club.webp"
import img03 from "@/public/Images/01.png"
import img04 from "@/public/Images/02.png"
import img05 from "@/public/Images/03.png"
import img06 from "@/public/Images/07.png"

import user1 from "@/public/Images/thumb3-1.jpg";
import user2 from "@/public/Images/thumb3-2.jpg";
import user3 from "@/public/Images/thumb3-3.jpg";
import user4 from "@/public/Images/thumb3-4.jpg";
import user5 from "@/public/Images/user-icon.jpg";
import user6 from "@/public/Images/thumb3-1.jpg";


const reviewsData = [
  {
    userImg: user1,
    id: 1,
    name: "Jackson Moore",
    date: "April 22, 2029",
    rating: 5,
    review:
      "An absolutely amazing festival! The lineup of artists was incredible, and the sound quality was impeccable.",
    event: "Echo Beats Festival",
    category: "Music",
    image: img02,
  },
  {
    userImg: user2,
    id: 2,
    name: "Alicia Smithson",
    date: "May 2, 2029",
    rating: 4,
    review:
      "Beautiful designs and a well-organized event overall. The models and lighting were captivating.",
    event: "Runway Revolution 2029",
    category: "Fashion",
    image: img01,
  },
  {
    userImg: user3,
    id: 3,
    name: "Patrick Cooper",
    date: "April 20, 2029",
    rating: 5,
    review:
      "The music under open sky was breathtaking. Everything was organized beautifully.",
    event: "Symphony Under the Stars",
    category: "Music",
    image: img03,
  },
  {
    userImg: user4,
    id: 4,
    name: "Clara Simmons",
    date: "May 25, 2029",
    rating: 4.5,
    review:
      "The variety of cuisines and food stalls was fantastic! Some stalls ran out early.",
    event: "Culinary Delights Festival",
    category: "Food & Culinary",
    image: img04,
  },
  {
    userImg: user5,
    id: 5,
    name: "Natalie Johnson",
    date: "May 15, 2029",
    rating: 5,
    review:
      "The expo was a treat for art lovers! Installations were awe-inspiring.",
    event: "Artistry Unveiled Expo",
    category: "Art & Design",
    image: img05,
  },
  {
    userImg: user6,
    id: 6,
    name: "Henry Carter",
    date: "June 1, 2029",
    rating: 4.2,
    review:
      "A fantastic platform for tech enthusiasts. More workshops would improve it.",
    event: "Tech Future Expo",
    category: "Technology",
    image: img06,
  },
];

export default function Reviews() {
  
  const [activeTab, setActiveTab] = useState("All Category");
  const [selectedCategory, setSelectedCategory] = useState("All Category");
  const [openCategory, setOpenCategory] = useState(false);
        
        
      
      // Auto categories 
          const categories = useMemo(() => {
            return ["All Category", ...new Set(reviewsData.map(e => e.category))];
          }, []);
        
          // Combined filter (Status + Category)
          const filteredReviews = useMemo(() => {
           if (selectedCategory === "All Category") {
           return reviewsData;
        }
  
         return reviewsData.filter(
         (event) => event.category === selectedCategory
         );
         }, [selectedCategory]);

  return (
    <div className="p-4 md:p-6 space-y-6 bg-white rounded-2xl shadow-sm">
      {/* Filters */}
      <div className="flex flex-wrap gap-3 justify-between items-center">
        <div className=" hidden md:flex flex-wrap gap-2">
            <button 
             className="bg-blue-50 text-[#37437ce4] py-1.5 px-3 rounded-3xl flex items-center gap-2">
             <span className="text-sm font-medium">
              All Rating
             </span>
             <ChevronDown size={15}/>
            </button>

          <div className="relative">
            <button
              onClick={() => setOpenCategory(!openCategory)}
              className="hidden xl:flex items-center gap-1 px-4 py-2 text-sm rounded-full bg-blue-50 text-[#37427C]"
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
          <button 
             className="bg-blue-50 text-[#37437ce4] py-1.5 px-3 rounded-3xl flex items-center gap-2">
             <span className="text-sm font-medium">
              All Event
             </span>
             <ChevronDown size={15}/>
            </button>
        </div>
        <button className=" block md:hidden p-2 rounded-full bg-[#37427C] text-white">
          <SlidersHorizontal size={18} />
        </button>

        <button className="bg-blue-50 text-[#37437ce4] text-sm py-1.5 px-3 rounded-3xl flex items-center gap-2">
          <Calendar size={16} />
          1 April 2029 - 30 May 2029
          <ChevronDown size={15}/>
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredReviews.map((item) => (
          <div
           key={item.id}
           className="rounded-2xl border border-gray-200 p-5 flex flex-col min-h-[260px]">
            
            {/* Header */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden">
               <Image
                src={item.userImg}
                alt={item.name}
                width={40}
                height={40}
                className="rounded-full object-cover"
               />
              </div>

              <div className="flex-1">
                <h4 className="font-semibold text-sm">{item.name}</h4>
                <p className="text-xs text-gray-400">{item.date}</p>
                <div className="flex gap-1 text-yellow-400 text-sm">
                 {"★".repeat(Math.floor(item.rating))}
                 <span className="text-gray-400 ml-1">{item.rating}</span>
                </div>
              </div>
            </div>

            {/* Review (Fixed height / clamp) */}
            <p className="text-xs text-gray-600 leading-relaxed mt-3 line-clamp-3">
             {item.review}
            </p>

            {/* Event Section → Always at Bottom */}
            <div className="mt-auto pt-4">
             <div className="flex items-center gap-3 bg-indigo-50 pr-4 rounded-lg">
              <Image
               src={item.image}
               alt={item.event}
               width={64}
               height={64}
               className="rounded-l-lg w-16 h-16 object-cover"
              />
              <div className="flex-1">
               <p className="text-sm font-medium">{item.event}</p>
               <span className="text-xs text-[#F06AF6]">
                {item.category}
               </span>
              </div>
              <div className="w-8 h-8 rounded-full bg-[#F06AF6] flex items-center justify-center text-white">
               <ArrowUpRight size={16} />
              </div>
             </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-8 text-sm text-gray-500">
        <p>Showing <select className="font-medium">
          <option>6</option>
          <option>10</option>
          <option>14</option>
        </select> out of 568</p>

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


    </div>
  );
}
