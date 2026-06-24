'use client'
import { useState } from 'react';
import OrganizerDetails from '../createEvent/OrganizerDetails';
import EventDetails from '../createEvent/EventDetails';
import Ticketing from '../createEvent/Ticketing';
import EventMedia from '../createEvent/EventMedia';

export default function CreateEvent() {
  const [eventType, setEventType] = useState('offline');
  const [ticketType, setTicketType] = useState('free');
  const [tickets, setTickets] = useState([{ name:'General', price:0, seats:100 }]);

  const handleTicketChange = (index, field, value) => {
    const newTickets = [...tickets];
    newTickets[index][field] = value;
    setTickets(newTickets);
  };

  const addTicket = () => setTickets([...tickets, { name:'', price:0, seats:100 }]);
  const removeTicket = (index) => setTickets(tickets.filter((_, i)=>i!==index));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
    <form className="max-w-5xl mx-auto p-6 space-y-6 ">
      <h1 className="text-3xl font-bold">Create Event</h1>
      <OrganizerDetails />
      <EventDetails eventType={eventType} setEventType={setEventType} />
      <Ticketing ticketType={ticketType} setTicketType={setTicketType} tickets={tickets} handleTicketChange={handleTicketChange} addTicket={addTicket} removeTicket={removeTicket} />
      <EventMedia />
      <div className="flex justify-end gap-4">
        <button className="border border-[#F06AF6] px-4 py-2 rounded" type="button">Save as Draft</button>
        <button className="bg-[#F06AF6] text-white px-4 py-2 rounded" type="submit">Create Event</button>
      </div>
    </form>
    </div>
  );
}
