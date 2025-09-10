"use client";
import { useState, useEffect } from "react";
import TurfCard from "../components/TurfCard";
import BookingModal from "../components/BookingModal";
import { getTurfs } from "../services/database";

const sampleTurfs = [
  {
    id: 1,
    name: "Green Valley Sports Complex",
    location: "Sector 15, Gurgaon",
    description: "Premium artificial grass with floodlights",
    price: 800,
    image:
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop",
    lat: 28.4595,
    lng: 77.0266,
    availableSlots: ["6:00 AM", "8:00 AM", "10:00 AM", "4:00 PM", "6:00 PM"],
  },
  {
    id: 2,
    name: "City Football Arena",
    location: "MG Road, Bangalore",
    description: "Professional grade turf with changing rooms",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop",
    lat: 12.9716,
    lng: 77.5946,
    availableSlots: ["7:00 AM", "9:00 AM", "11:00 AM", "5:00 PM", "7:00 PM"],
  },
  {
    id: 3,
    name: "Sports Hub",
    location: "Andheri West, Mumbai",
    description: "Multi-sport facility with parking",
    price: 1000,
    image:
      "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=400&h=300&fit=crop",
    lat: 19.1136,
    lng: 72.8697,
    availableSlots: ["6:00 AM", "9:00 AM", "12:00 PM", "3:00 PM", "8:00 PM"],
  },
  {
  id: 4,
  name: 'Riverbank Sports Arena',
  location: 'Thrissur Town, Kerala',
  description: 'Floodlit synthetic turf with indoor seating',
  price: 1000,
  image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop',
  lat: 10.457448, lng: 76.107549,
  availableSlots: ['7:00 AM', '9:00 AM', '11:00 AM', '5:00 PM', '7:00 PM']
},
{
  id: 5,
  name: 'Highland Turf Ground',
  location: 'Ollur, Thrissur',
  description: 'Open-air turf with cafeteria and parking',
  price: 750,
  image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?w=400&h=300&fit=crop',
  lat: 10.423939, lng: 76.253744,
  availableSlots: ['6:30 AM', '8:30 AM', '10:30 AM', '3:30 PM', '6:30 PM']
},
];

const calculateDistance = (lat1, lng1, lat2, lng2) => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

export default function Turfs() {
  const [selectedTurf, setSelectedTurf] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [location, setLocation] = useState(null);
  const [turfsWithDistance, setTurfsWithDistance] = useState(sampleTurfs);
  const [locationLoading, setLocationLoading] = useState(false);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredTurfs, setFilteredTurfs] = useState(sampleTurfs);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadTurfs();
  }, []);

  const loadTurfs = async () => {
    try {
      const turfs = await getTurfs();
      if (turfs && turfs.length > 0) {
        setTurfsWithDistance(turfs);
        setFilteredTurfs(turfs);
      }
    } catch (error) {
      console.error('Error loading turfs:', error);
    }
  };

  const handleBook = (turf) => {
    setSelectedTurf(turf);
    setShowModal(true);
  };

  const handleConfirmBooking = async (bookingData) => {
    try {
      const booking = {
        turf_id: bookingData.turf.id,
        user_name: bookingData.name,
        phone: bookingData.phone,
        date: bookingData.date,
        time_slot: bookingData.slot,
        duration_hours: bookingData.duration,
        total_price: bookingData.turf.price * bookingData.duration
      };
      
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(booking)
      });
      
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      
      setShowModal(false);
      alert("Booking confirmed!");
    } catch (error) {
      console.error('Error creating booking:', error);
      alert(`Booking failed: ${error.message}`);
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    if (!term) {
      setFilteredTurfs(turfsWithDistance);
    } else {
      const filtered = turfsWithDistance.filter(turf => 
        turf.name.toLowerCase().includes(term.toLowerCase())
      );
      setFilteredTurfs(filtered);
    }
  };

  const detectLocation = async () => {
    console.log('Detect location clicked');
    
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    try {
      const permission = await navigator.permissions.query({name: 'geolocation'});
      console.log('Permission status:', permission.state);
    } catch (e) {
      console.log('Permission API not supported');
    }

    setLocationLoading(true);
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log('Location success:', position);
        const userLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        
        setLocation(userLocation);

        const currentTurfs = turfsWithDistance.length > 0 ? turfsWithDistance : sampleTurfs;
        const turfsWithDist = currentTurfs
          .map((turf) => ({
            ...turf,
            distance: calculateDistance(
              userLocation.lat,
              userLocation.lng,
              turf.lat,
              turf.lng
            ),
          }))
          .filter((turf) => turf.distance <= 50)
          .sort((a, b) => a.distance - b.distance);

        setTurfsWithDistance(turfsWithDist);
        setFilteredTurfs(turfsWithDist);
        setLocationLoading(false);
      },
      (error) => {
        console.error('Geolocation error:', error);
        alert(`Location error: ${error.message}`);
        setLocationLoading(false);
      },
      {
        enableHighAccuracy: false,
        timeout: 15000,
        maximumAge: 300000
      }
    );
  };

  const handleBookingsClick = () => {
    setBookingsLoading(true);
    setTimeout(() => {
      window.location.href = '/bookings';
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold text-gray-900">Available Turfs</h1>
            <div className="flex gap-3">
              <button
                onClick={() => window.location.href = '/'}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                🏠 Home
              </button>
              <button
                onClick={() => window.location.href = '/turfs'}
                className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
              >
                🏟️ All Turfs
              </button>
              <button
                onClick={handleBookingsClick}
                disabled={bookingsLoading}
                className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 disabled:opacity-50"
              >
                {bookingsLoading ? '⏳' : 'View My Bookings'}
              </button>
              <button
onClick={() => detectLocation()}
                disabled={locationLoading}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
              >
                {locationLoading ? '⏳' : '📍 Detect Location'}
              </button>
            </div>
          </div>
          <div className="max-w-md">
            <input
              type="text"
              placeholder="Search turfs by name..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full p-3 border rounded-md text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="text-center py-8">
            <p>Loading turfs...</p>
          </div>
        ) : (
          <>
            {location && (
              <div className="mb-6 p-4 bg-green-100 rounded-lg">
                <p className="text-green-800">
                  📍 Showing turfs within 20 km of your location (
                  {turfsWithDistance.length} found)
                </p>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTurfs.map((turf) => (
                <TurfCard
                  key={turf.id}
                  turf={turf}
                  onBook={handleBook}
                  showDistance={!!location}
                />
              ))}
            </div>
            {filteredTurfs.length === 0 && searchTerm && (
              <div className="text-center py-8">
                <p className="text-gray-500">No turfs found matching {searchTerm}</p>
              </div>
            )}
          </>
        )}
      </main>

      <BookingModal
        turf={selectedTurf}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={handleConfirmBooking}
      />
    </div>
  );
}