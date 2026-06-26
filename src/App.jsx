import { useState, useEffect } from 'react';
import AdminLogin from './components/AdminLogin';
import CustomerPanel from './components/CustomerPanel';
import AdminPanel from './components/AdminPanel';
import img1 from './assets/images/img1.webp';
import img2 from './assets/images/img2.jpg';
import img3 from './assets/images/img3.jpg';
import img4 from './assets/images/img4.webp';
import img5 from './assets/images/img5.jpg';
import img6 from './assets/images/img6.jpg';

// src/App.jsx

function App() {
  const [view, setView] = useState('customer');
  
const [isAdminAuth, setIsAdminAuth] = useState(false);
  // 2. Initialize state from localStorage or default values
  const [rooms, setRooms] = useState(() => {
    const savedRooms = sessionStorage.getItem("hotelRooms");
    return savedRooms ? JSON.parse(savedRooms) : {
      singleAC: { name: 'Single AC', total: 5, booked: 0, price: 150, img: img1 },
      singleNonAC: { name: 'Single Non-AC', total: 5, booked: 0, price: 100, img: img2 },
      doubleAC: { name: 'Double AC', total: 3, booked: 0, price: 250, img: img3 },
      doubleNonAC: { name: 'Double Non-AC', total: 2, booked: 0, price: 200, img: img4 },
      deluxeAC: { name: 'Deluxe AC', total: 2, booked: 0, price: 450, img: img5 },
      deluxeNonAC: { name: 'Deluxe Non-AC', total: 1, booked: 0, price: 400, img: img6 }
    };
  });

  const [bookings, setBookings] = useState(() => {
    const savedBookings = sessionStorage.getItem("hotelBookings");
    return savedBookings ? JSON.parse(savedBookings) : [];
  });

  // 3. Sync changes to localStorage whenever state updates
  useEffect(() => {
    sessionStorage.setItem("hotelRooms", JSON.stringify(rooms));
    sessionStorage.setItem("hotelBookings", JSON.stringify(bookings));
  }, [rooms, bookings]);

  const resetSession = () => {
  sessionStorage.clear();
  setBookings([]);
  setRooms(initialRooms);
};


  const addBooking = (bookingData) => {
  setBookings((prev) => [...prev, bookingData]);

  if (rooms.booked >= rooms.total) {
    alert("Sorry, no rooms available in this category.");
    return;
  }

  setRooms((prev) => {
    // 1. Safety Check: If the room type doesn't exist, return previous state
    if (!prev[bookingData.type]) {
      console.error("Invalid room type:", bookingData.type);
      return prev;
    }

    // 2. Perform the update
    return {
      ...prev,
      [bookingData.type]: {
        ...prev[bookingData.type],
        booked: prev[bookingData.type].booked + 1
      }
    };
  });
};

  // ... rest of your return logic

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-slate-900 text-white p-6 flex justify-between shadow-xl">
        <h1 className="text-2xl font-bold tracking-widest">PENINSULA MEMORIES</h1>

        <div className="space-x-6">
          <button onClick={() => setView('customer')}>Customer</button>
          <button onClick={() => {
    setView('admin'); 
    setIsAdminAuth(false); // This forces the Login screen to show
}}>Admin</button>
        </div>
      </nav>
      
      <main className="p-6">
        {/* Logic: If Admin AND Auth is false, show login. If Admin AND Auth is true, show Panel. Otherwise, Customer. */}
        {view === 'admin' ? (
          isAdminAuth ? (
            <AdminPanel rooms={rooms} bookings={bookings} setBookings={setBookings} />
          ) : (
            <AdminLogin onLoginSuccess={() => setIsAdminAuth(true)} />
          )
        ) : (
          <CustomerPanel rooms={rooms} addBooking={addBooking} bookings={bookings} />
        )}
      </main>
    
      
    </div>
  );
}
export default App;