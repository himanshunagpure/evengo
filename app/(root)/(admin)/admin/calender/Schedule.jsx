import { X, CalendarPlus2, MapPin } from 'lucide-react';
import img from "@/public/Images/dj-club.webp"
import user1 from "@/public/Images/thumb3-1.jpg"
import Image from 'next/image';


const Schedule = () => {
  return (
    <div>
        <div className="flex justify-between items-center">
          <h2 className="text-base text-gray-500 font-medium">Schedule Details</h2>
          <button className="p-1.5 border border-gray-300 rounded-full">
            <X size={14}/>
          </button>
        </div>

        <div className="max-w-sm rounded-2xl bg-white shadow-md overflow-hidden mt-6">
      {/* Event Image */}
      <div className="relative h-48 w-full">
        <Image
          src={img.src}
          alt="Event"
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-900 leading-snug">
          Echo Beats Festival Main Performance
        </h2>

        {/* Tag */}
        <span className="inline-block rounded-full bg-pink-100 px-3 py-1 text-xs font-medium text-gray-700">
          Event
        </span>

        {/* Date */}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span><CalendarPlus2 size={14}/></span>
          <span>May 24, 2029 · 7:00 PM</span>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span><MapPin size={14}/></span>
          <span>Sunset Park, Los Angeles, CA</span>
        </div>

        {/* PIC */}
        <div>
          <p className="text-xs text-gray-500 mb-2">PIC</p>

            <div className="gap-3 rounded-xl bg-gray-100 p-3">
              <div className='flex items-center gap-4'>
                <Image
                 src={user1.src}
                 alt="Michael Taylor"
                 width={40}
                 height={40}
                 className="rounded-full"
                />
                <div className="text-sm">
                  <p className="font-medium text-gray-900">Michael Taylor</p>
                  <p className="text-xs text-gray-500">Event Coordinator</p>
                </div>
              </div>
              {/* Divider */}
              <div className="mt-4 mb-3 border-t border-gray-300"/>

              <div className='text-xs text-gray-700'>
                <p className='mb-1'>+1-800-555-78902</p>
                <p>Michael.Taylor@example.com</p>
              </div>
            </div>
        </div>

        {/* Team */}
        <div>
          <p className="text-xs text-gray-500">Team</p>

          <div className="flex items-center gap-0.5 h-10 w-10">
            {[1, 2, 3, 4].map((i) => (
              <Image
                key={i}
                src={`/Images/thumb3-${i}.jpg`}
                alt="Team member"
                width={24}
                height={24}
                className="rounded-full border-2 border-white"
              />
            ))}
          </div>
        </div>

        {/* Note  */}
        <div>
            <p className="text-xs text-gray-500 mb-1">Note</p>
            <div className='p-4 bg-gray-100 rounded-2xl'>
                <ul className='text-gray-600 text-xs font-medium list-disc pl-3'>
                    <li>This is the headline performance of the Echo Beats Festival, featuring top artists from EDM, pop, and hip-hop genres.</li>
                    <li className='mt-3'>Ensure the technical team is ready for sound and lighting checks by 5:00 PM. VIP seating arrangements must be finalized by 6:30 PM.</li>
                    <li className='mt-3'>VIP seating arrangements must be finalized by 6:30 PM.</li>
                </ul>
            </div>
        </div>
      </div>
    </div>
    </div>
  )
};

export default Schedule;
