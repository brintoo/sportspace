'use client';
import { useState } from 'react';
import { getBookings } from '../services/database';
import supabase from '../services/supabase';

export default function Bookings() {
  const [phone, setPhone] = useState('');
  const [userBookings, setUserBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBookings = async () => {
    if (!phone) return;
    setLoading(true);
    
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          turfs (name, location, price)
        `)
        .eq('phone', phone);
      
      if (error) throw error;
      setUserBookings(data || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      alert('Error fetching bookings');
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (bookingToCancel) => {
    try {
      const { error } = await supabase
        .from('bookings')
        .delete()
        .eq('id', bookingToCancel.id);
      
      if (error) throw error;
      
      setUserBookings(prev => prev.filter(booking => booking.id !== bookingToCancel.id));
      alert('Booking cancelled successfully!');
    } catch (error) {
      console.error('Error cancelling booking:', error);
      alert('Error cancelling booking');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
          <button
            onClick={() => window.location.href = '/turfs'}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Book New Turf
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg p-6 mb-6">
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your phone number"
                className="w-full p-3 border rounded-md text-black"
              />
            </div>
            <button
              onClick={fetchBookings}
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? '⏳ Loading...' : 'View Bookings'}
            </button>
          </div>
        </div>

        {loading && (
          <div className="text-center py-8">
            <p>Loading bookings...</p>
          </div>
        )}

        {userBookings.length > 0 && (
          <div className="space-y-4">
            {userBookings.map((booking, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{booking.turfs?.name}</h3>
                    <p className="text-gray-600">{booking.turfs?.location}</p>
                    <div className=" text-black mt-2 space-y-1">
                      <p className="text-sm"><span className="font-medium">Date:</span> {booking.date}</p>
                      <p className="text-sm"><span className="font-medium">Time:</span> {booking.time_slot}</p>
                      <p className="text-sm"><span className="font-medium">Duration:</span> {booking.duration} hour(s)</p>
                      <p className="text-sm"><span className="font-medium">Name:</span> {booking.user_name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600">₹{booking.total_price}</p>
                    <p className="text-sm text-gray-500 mb-3">Total Amount</p>
                    <button
                      onClick={() => cancelBooking(booking)}
                      className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 text-sm"
                    >
                      Cancel Booking
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && userBookings.length === 0 && phone && (
          <div className="text-center py-8">
            <p className="text-gray-500">No bookings found for this phone number.</p>
          </div>
        )}
      </main>
    </div>
  );
}