import React from 'react';

export default function Ticketing({ ticketType, setTicketType, tickets, handleTicketChange, addTicket, removeTicket }) {
  return (
    <section className="bg-white rounded-2xl shadow p-5 space-y-4">
      <h2 className="text-lg font-semibold text-[#37456C]">Ticketing</h2>

      <div className="flex flex-col md:flex-row md:gap-4">
        <div className="flex flex-col w-full md:w-1/2">
          <label className="text-sm font-medium mb-1 text-gray-500">Ticket Type</label>
          <select className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#FBDDFD] outline-none focus:border-none" value={ticketType} onChange={(e)=>setTicketType(e.target.value)}>
            <option value="free">Free</option>
            <option value="paid">Paid</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {['Ticket Sale Start Date','Ticket Sale End Date'].map((label, idx) => (
          <div key={idx} className="flex flex-col">
            <label className="text-sm font-medium mb-1 text-gray-500">{label}</label>
            <input type="date" className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#FBDDFD] outline-none focus:border-none" />
          </div>
        ))}
      </div>

      {ticketType==='paid' && (
        <div className="space-y-4">
          {tickets.map((ticket, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              {['Ticket Name','Ticket Price','Total Seats'].map((label,i) => (
                <div key={i} className="flex flex-col">
                  <label className="text-sm font-medium mb-1 text-gray-500">{label}</label>
                  <input
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-[#FBDDFD] outline-none focus:border-none"
                    type={label==='Ticket Price'||label==='Total Seats'?'number':'text'}
                    value={label==='Ticket Name'?ticket.name:label==='Ticket Price'?ticket.price:ticket.seats}
                    onChange={(e)=>handleTicketChange(index,label==='Ticket Name'?'name':label==='Ticket Price'?'price':'seats',label==='Ticket Name'?e.target.value:Number(e.target.value))}
                  />
                </div>
              ))}
              <div>
                <button type="button" className="bg-red-500 text-white px-2 py-1 rounded mt-2 text-sm" onClick={()=>removeTicket(index)}>Remove</button>
              </div>
            </div>
          ))}
          <button type="button" className="bg-green-500 text-white px-2 py-1 rounded text-sm" onClick={addTicket}>Add Ticket</button>
        </div>
      )}
    </section>
  );
}
