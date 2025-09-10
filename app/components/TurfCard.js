import { useState } from 'react';
import Image from 'next/image';

export default function TurfCard({ turf, onBook, showDistance }) {
  const [showSlots, setShowSlots] = useState(false);
  const [bookLoading, setBookLoading] = useState(false);

  const handleBookClick = () => {
    setBookLoading(true);
    setTimeout(() => {
      onBook(turf);
      setBookLoading(false);
    }, 300);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <Image 
        src={turf.image} 
        alt={turf.name}
        width={400}
        height={192}
        className="w-full h-48 object-cover rounded-md mb-4"
      />
      <h3 className="text-black text-xl font-semibold mb-2">{turf.name}</h3>
      <p className="text-gray-600 mb-2">{turf.location}</p>
      {showDistance && turf.distance && (
        <p className="text-blue-600 text-sm mb-2">📍 {turf.distance.toFixed(1)} km away</p>
      )}
      <p className="text-gray-800 mb-4">{turf.description}</p>
      
      <button 
        onClick={() => setShowSlots(!showSlots)}
        className="text-sm text-blue-600 hover:text-blue-800 mb-3"
      >
        {showSlots ? 'Hide Slots' : 'Available Slots'}
      </button>
      
      {showSlots && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {turf.availableSlots?.map((slot, index) => (
              <span key={index} className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                {slot}
              </span>
            ))}
          </div>
        </div>
      )}
      
      <div className="flex justify-between items-center">
        <span className="text-2xl font-bold text-green-600">₹{turf.price}/hour</span>
        <button 
          onClick={handleBookClick}
          disabled={bookLoading}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {bookLoading ? '⏳' : 'Book Now'}
        </button>
      </div>
    </div>
  );
}