import { useState } from 'react';
// Add this at the very top of AdminPanel.jsx
import BillModal from './BillModal';
import AdminLogin from './AdminLogin';
export default function AdminPanel({ rooms, bookings, setBookings}) {
  const [pass, setPass] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const toggleStatus = (index, status) => {
    const updated = [...bookings];
    updated[index].status = status;
    setBookings(updated);
  };
  const toggleExtra = (index, field) => {
  const updated = [...bookings];
  updated[index][field] = !updated[index][field]; // Toggle the true/false value
  setBookings(updated);
};
  const updateStatus = (index, newStatus) => {
    const updated = [...bookings];
    updated[index].status = newStatus;
    setBookings(updated);
  };
  const [extra, setExtra] = useState({ bed: false, buffet: false, others: false });
  

  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold mb-8">Management Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {Object.entries(rooms).map(([key, data]) => (
          <div key={key} className="bg-white p-6 rounded-lg border-l-8 border-blue-600 shadow">
            <h3 className="font-bold text-lg">{data.name}</h3>
            <p>Total Capacity: {data.total}</p>
            <p>Booked Rooms: {data.booked}</p>
            <p className="text-blue-600 font-bold">Available: {data.total - data.booked}</p>
          </div>
        ))}
      </div>
      <table className="w-full bg-white shadow rounded">
        <thead className="bg-slate-800 text-white">
          <tr><th className="p-3">Booking ID</th><th className="p-3">Customer</th><th className="p-3">Mobile</th><th className="p-3">Room Type</th></tr>
        </thead>
        <tbody>
          {bookings.map((b, i) => (
            <tr key={i} className="border-b text-center"><td className="p-3">{b.bookingId || "N/A"}</td><td className="p-3">{b.name}</td><td className="p-3">{b.mobile}</td><td className="p-3">{b.type}</td></tr>
          ))}
        </tbody>
      </table>
      <div className="p-6">
      <table className="w-full border-collapse">
        <thead className="bg-gray-800 text-white">
          <tr>
            <th className="p-3">Booking ID</th>
            <th className="p-3">Guest</th>
            <th className="p-3">Dates</th>
            <th className="p-3">Extras</th>
            <th className="p-3">Status</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        
        <tbody>
          {bookings.map((b, i) => (
            <tr key={i} className="border-b text-center">
              <td className="p-3">{b.bookingId || "N/A"}</td>
              <td className="p-3">{b.name}</td>
              <td className="p-3 text-sm">{b.checkIn} <br/> {b.checkOut}</td>
              <td className="p-3">
              <label><input type="checkbox" checked={!!b.extraBed} onChange={() => toggleExtra(i, 'extraBed')} /> Bed</label>
              <label><input type="checkbox" checked={!!b.buffet} onChange={() => toggleExtra(i, 'buffet')} /> Buffet</label>
              <label><input type="checkbox" checked={!!b.others} onChange={() => toggleExtra(i, 'others')} /> Buffet</label>

            </td>
              <td className="p-3">
                <select value={b.status} onChange={(e) => updateStatus(i, e.target.value)}>
                  <option value="Booked">Booked</option>
                  <option value="Checked-In">Checked-In</option>
                  <option value="Checked-Out">Checked-Out</option>
                </select>
              </td>
              <td className="p-3">
                <button className="bg-blue-600 text-white px-4 py-1 rounded" 
                        onClick={() => setSelectedBooking(b)} className="bg-blue-600 text-white px-3 py-1 rounded">
                  Bill
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {selectedBooking && (
  <BillModal booking={selectedBooking} onClose={() => setSelectedBooking(null)} />
)}
    </div>

    </div>
  );
}