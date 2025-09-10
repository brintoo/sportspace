'use client';
import { useState } from 'react';

export default function BookingModal({ turf, isOpen, onClose, onConfirm }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    slot: '',
    duration: 1
  });
  const [confirmLoading, setConfirmLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmLoading(true);
    setTimeout(() => {
      onConfirm({ ...formData, turf });
      setFormData({ name: '', phone: '', date: '', slot: '', duration: 1 });
      setConfirmLoading(false);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Book {turf?.name}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full p-2 border rounded mb-3 text-black"
            required
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="w-full p-2 border rounded mb-3 text-black"
            required
          />
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})}
            className="w-full p-2 border rounded mb-3 text-black"
            required
          />
          <select
            value={formData.slot}
            onChange={(e) => setFormData({...formData, slot: e.target.value})}
            className="w-full p-2 border rounded mb-3 text-black"
            required
          >
            <option value="">Select Time Slot</option>
            {turf?.availableSlots?.map((slot, index) => (
              <option key={index} value={slot}>{slot}</option>
            ))}
          </select>
          <select
            value={formData.duration}
            onChange={(e) => setFormData({...formData, duration: parseInt(e.target.value)})}
            className="w-full p-2 border rounded mb-4 text-black"
          >
            <option value={1}>1 Hour</option>
            <option value={2}>2 Hours</option>
            <option value={3}>3 Hours</option>
          </select>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 text-gray-700 py-2 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={confirmLoading}
              className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
            >
              {confirmLoading ? '⏳ Processing...' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}