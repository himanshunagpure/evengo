import React from 'react';

export default function OrganizerDetails() {
  return (
    <section className="bg-white rounded-2xl shadow p-5 space-y-4">
      <h2 className="text-lg font-semibold text-[#37456C]">Organizer Details</h2>
      <p className="text-sm text-gray-500">Usually auto-filled from organizer profile</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {['Organizer Name','Organizer Email','Organizer Phone','Organizer ID'].map((label, idx) => (
          <div key={idx} className="flex flex-col">
            <label className="text-sm font-medium mb-1 text-gray-500">{label}</label>
            <input className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#FBDDFD] outline-none focus:border-none" type={label.includes('Email')?'email':'text'} />
          </div>
        ))}
        <div className="md:col-span-2 flex flex-col">
          <label className="text-sm font-medium mb-1 text-gray-500">Organization Name (optional)</label>
          <input className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#FBDDFD] outline-none focus:border-none" />
        </div>
      </div>
    </section>
  );
}
