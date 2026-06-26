import { useState } from 'react';

export default function BookingModal({ roomKey, roomData, onClose, onConfirm,rooms, bookings }) {
  if (!roomData) return null;
  const [payMethod, setPayMethod] = useState(null);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', mobile: '', email: '', checkIn: '', checkOut: '' });
const [payDetails, setPayDetails] = useState({ accNumber: '', upiId: '' });
const getDays = () => {
    if (!formData.checkIn || !formData.checkOut) return 0;
    const start = new Date(formData.checkIn);
    const end = new Date(formData.checkOut);
    return Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
  };

  const bill = {
    subtotal: roomData.price * getDays(),
    gst: (roomData.price * getDays()) * 0.12,
    total: (roomData.price * getDays()) * 1.12
  };
  const [extra, setExtra] = useState({ bed: false, buffet: false, others: false });
const calculatedTotal=0;
  const validatePayment = () => {
  // 1. Force payment method selection
  const calculatedTotal = (basePrice + extraCost) * 1.12; // 1.12 includes 12% GST

  if (!payMethod) {
    alert("Please select a payment method (Card or UPI) to proceed.");
    return; // Stops the function from proceeding
  }

  // 2. Validate based on selected method
  if (payMethod === 'card' && payDetails.accNumber.length < 10) {
    alert("Please enter a valid 10-digit Account Number.");
    return;
  }
  
  if (payMethod === 'upi' && !payDetails.upiId.includes('@')) {
    alert("Please enter a valid UPI ID (e.g., name@bank).");
    return;
  }
  // Now define the variable that was missing

// Now pass it to onConfirm

};
const handleConfirm = () => {
  // 1. Check if room is available for the selected dates
  const bookingNumber = "BKG-" + Math.floor(10000 + Math.random() * 90000);
  const available = isRoomAvailable(roomKey, formData.checkIn, formData.checkOut);

  // 2. CRITICAL: If not available, alert and RETURN immediately
  if (!available) {
    alert("Room not available for the selected dates!");
    return; // This line stops the function from proceeding
  }

  // 3. Only if the code reaches here, proceed to confirm
  onConfirm({
    ...formData,
    type: roomKey,
    bookingId: bookingNumber,
    extraBed: selectedBed,
    buffet: selectedBuffet,
    totalAmount: calculatedTotal + (selectedBed ? 20 : 0) + (selectedBuffet ? 15 : 0)
  });
  alert(`Booking Confirmed! Please note your Booking ID: ${bookingNumber}`);
  setStep(3);
};
  const validateAndNext = () => {
    // Basic validation: Check if all fields are filled
    if (!formData.name || !formData.mobile || !formData.email || !formData.checkIn || !formData.checkOut) {
      alert("Please fill in all details before proceeding.");
      return;
    }
    setStep(2);

  
  };
  // Add this line with your other useState hooks:
const [selectedBed, setSelectedBed] = useState(false);
const [selectedBuffet, setSelectedBuffet] = useState(false);
// Add this to your bookingData object before calling onConfirm
// Inside your validatePayment function or just before onConfirm:

// Calculate the base price based on days
const days = getDays();
const basePrice = roomData.price * days;

// Calculate extras based on your 'extra' state
const extraCost = (extra.bed ? 20 : 0) + (extra.buffet ? 15 : 0) + (extra.others ? 10 : 0);

const isRoomAvailable = (roomType, checkIn, checkOut) => {
  const room = rooms[roomType];
  
  // Count how many rooms are already booked for these dates
  const overlappingBookings = bookings.filter(b => 
    b.type === roomType && 
    (new Date(checkIn) < new Date(b.checkOut) && new Date(checkOut) > new Date(b.checkIn))
  );

  return overlappingBookings.length < room.total;
};

const finalBooking = {
  ...formData,
  extraBed: selectedBed, // boolean
  buffet: selectedBuffet, // boolean
  totalAmount: calculatedTotal + (selectedBed ? 20 : 0) + (selectedBuffet ? 15 : 0)
};
  
  // Inside your Pay button click:

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl w-full max-w-lg relative">
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 text-xl font-bold">X</button>
        
        {step === 1 && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Enter Customer Details</h2>
            <input placeholder="Name" className="w-full border p-2 mb-2" onChange={(e) => setFormData({...formData, name: e.target.value})} />
            <input placeholder="Mobile" className="w-full border p-2 mb-2" onChange={(e) => setFormData({...formData, mobile: e.target.value})} />
            <input placeholder="Email" className="w-full border p-2 mb-2" onChange={(e) => setFormData({...formData, email: e.target.value})} />
            <div className="flex gap-2 mb-4">
              {/* Check-in Input */}
  <input 
    type="date" 
    min={new Date().toISOString().split('T')[0]} 
    className="border p-2 w-full rounded"
    onChange={(e) => setFormData({...formData, checkIn: e.target.value})} 
  />
  
  {/* Check-out Input: Uses formData.checkIn as the minimum date */}
  <input 
    type="date" 
    min={formData.checkIn || new Date().toISOString().split('T')[0]} 
    className="border p-2 w-full rounded"
    onChange={(e) => setFormData({...formData, checkOut: e.target.value})} 
  />
            </div>
            <button onClick={validateAndNext} className="w-full bg-blue-600 text-white p-2">Pay Now</button>
          </div>
        )}
          {step === 2 && (
          <div>
            <h2 className="text-xl font-bold mb-4">Payment Method</h2>
            <div className="flex gap-4 mb-4">
              <button onClick={() => setPayMethod('card')} className={`p-4 border ${payMethod==='card' && 'bg-blue-100'}`}>Credit Card</button>
              <button onClick={() => setPayMethod('upi')} className={`p-4 border ${payMethod==='upi' && 'bg-blue-100'}`}>UPI</button>
            </div>
            
            {payMethod === 'card' && <input placeholder="16-Digit Card Number" className="w-full border p-2 mb-2" onChange={(e) => setPayDetails({accNumber: e.target.value})} />}
            {payMethod === 'upi' && <input placeholder="Enter UPI ID (e.g., name@upi)" className="w-full border p-2 mb-2" onChange={(e) => setPayDetails({upiId: e.target.value})} />}
            
            <button onClick={handleConfirm} className="w-full bg-green-600 text-white p-2">Pay Now</button>
            
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-2xl font-bold text-green-600">Booking Confirmed!</h2>
            <button onClick={() => { onClose(); window.location.reload(); }} className="w-full mt-4 bg-gray-800 text-white p-2">Checkout</button>
          </div>
        )}
        </div>
        
        
        {/* Right side Bill Display */}
        <div className="w-1/3 bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold border-b pb-2 mb-4">Invoice</h3>
          <p>Room: {roomData.name}</p>
          <p>Days: {getDays()}</p>
          <p>Price: ${bill.subtotal}</p>
          <p>GST (12%): ${bill.gst.toFixed(2)}</p>
          <hr className="my-4"/>
          <p className="font-bold text-xl">Total: ${bill.total.toFixed(2)}</p>
          <p>Total: ${bill.total.toFixed(2)}</p>
        </div>
      </div>
    
  );
}
