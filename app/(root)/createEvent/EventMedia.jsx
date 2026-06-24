import React from 'react';

export default function EventMedia() {
  return (
    <section className="bg-white rounded-2xl shadow  p-5 space-y-3">
      <h2 className="text-lg font-semibold text-[#37456C]">Event Media</h2>
      <label className="text-sm font-medium mb-1 text-gray-500">Event Banner</label>
      <input type="file" className="w-full" />
    </section>
  );
}
