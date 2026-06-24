import React from 'react';

export default function EventDetails({ eventType, setEventType }) {
  return (
    <section className="bg-white rounded-2xl shadow p-5 space-y-4">
      <h2 className="text-lg font-semibold text-[#37456C]">Event Details</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {['Event Name','Category','Event Date'].map((label, idx) => (
          <div key={idx} className="flex flex-col">
            <label className="text-sm font-medium mb-1 text-gray-500">{label}</label>
            <input className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#FBDDFD] outline-none focus:border-none" type={label==='Event Date'?'date':'text'} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
        {['Start Time','End Time'].map((label, idx) => (
          <div key={idx} className="flex flex-col">
            <label className="text-sm font-medium mb-1 text-gray-500">{label}</label>
            <input className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#FBDDFD] outline-none focus:border-none" type="time" />
          </div>
        ))}
      </div>

      <div className="flex flex-col">
        <label className="text-sm font-medium mb-1 text-gray-500">Description</label>
        <textarea className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#FBDDFD] outline-none focus:border-none" rows={4}></textarea>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1 text-gray-500">Event Type</label>
          <select className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#FBDDFD] outline-none focus:border-none" value={eventType} onChange={(e)=>setEventType(e.target.value)}>
            <option value="offline">Offline</option>
            <option value="online">Online</option>
          </select>
        </div>

        {eventType==='offline' ? (
          <div className="grid grid-cols-1 gap-2">
            {['Venue Name','Full Address'].map((p, idx) => (
              <input key={idx} className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#FBDDFD] outline-none focus:border-none" placeholder={p} />
            ))}
            <div className="grid grid-cols-2 gap-2">
              {['City','State'].map((p, idx) => (
                <input key={idx} className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#FBDDFD] outline-none focus:border-none" placeholder={p} />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {['Country','Pincode'].map((p, idx) => (
                <input key={idx} className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#FBDDFD] outline-none focus:border-none" placeholder={p} />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col">
            <input className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#FBDDFD] outline-none focus:border-none" placeholder="Online Meeting Link" />
          </div>
        )}
      </div>
    </section>
  );
}

