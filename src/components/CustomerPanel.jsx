import { useState } from 'react';
import BookingModal from './BookingModal';

export default function CustomerPanel({ rooms, addBooking, bookings }) {
  const [selected, setSelected] = useState(null);
  return (
    <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-8">
      {Object.entries(rooms).map(([key, data]) => (
        <div key={key} className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all">
          <img src={data.img} alt={data.name} className="w-full h-56 object-cover" />
          <div className="p-6">
            <h2 className="text-2xl font-bold">{data.name}</h2>
            <p className="text-gray-500">Total Rooms: {data.total}</p>
            <p className="text-xl font-bold text-blue-600 mt-2">${data.price}/night</p>
            <button onClick={() => setSelected({ key, data })} className="w-full bg-blue-600 text-white py-3 mt-4 rounded-lg font-bold">Book Now</button>
          </div>
        </div>
      ))}
{selected && (
  <BookingModal 
  rooms={rooms}           // Pass this
  bookings={bookings}
    roomKey={selected.key} 
    roomData={selected.data} // Ensure 'selected.data' is the object containing the 'price' field
    onClose={() => setSelected(null)} 
    onConfirm={addBooking} 
  />
)}    </div>
  );
}