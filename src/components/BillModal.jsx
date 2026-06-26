import { useState } from 'react';

export default function BillModal({ booking, onClose }) {
  const extraCosts = (booking.extraBed ? 20 : 0) + (booking.buffet ? 15 : 0) + (booking.others ? 10 : 0);
  const gst = extraCosts * 0.12;
  const total = extraCosts + gst;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow-lg w-96">
        <h2 className="text-xl font-bold mb-4">Extra Services Bill</h2>
        <p>Extras: ${extraCosts}</p>
        <p>GST (12%): ${gst.toFixed(2)}</p>
        <hr className="my-2" />
        <p className="font-bold text-lg">Total to Pay: ${total.toFixed(2)}</p>
        
        <div className="mt-4 flex gap-2">
          <button onClick={() => alert("Payment Received (Cash)")} className="bg-green-600 text-white px-4 py-2 rounded">Pay Cash</button>
          <button onClick={onClose} className="bg-gray-400 text-white px-4 py-2 rounded">Close</button>
        </div>
      </div>
    </div>
  );
}