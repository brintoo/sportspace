-- Create turfs table
CREATE TABLE turfs (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  description TEXT,
  price INTEGER NOT NULL,
  image TEXT,
  lat DECIMAL(10, 8),
  lng DECIMAL(11, 8),
  available_slots TEXT[],
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create bookings table
CREATE TABLE bookings (
  id SERIAL PRIMARY KEY,
  turf_id INTEGER REFERENCES turfs(id) ON DELETE CASCADE,
  user_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  date DATE NOT NULL,
  time_slot TEXT NOT NULL,
  duration INTEGER DEFAULT 1,
  total_price INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert sample turfs
INSERT INTO turfs (name, location, description, price, image, lat, lng, available_slots) VALUES
('Green Valley Sports Complex', 'Sector 15, Gurgaon', 'Premium artificial grass with floodlights', 800, 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop', 28.4595, 77.0266, ARRAY['6:00 AM', '8:00 AM', '10:00 AM', '4:00 PM', '6:00 PM']),
('City Football Arena', 'MG Road, Bangalore', 'Professional grade turf with changing rooms', 1200, 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop', 12.9716, 77.5946, ARRAY['7:00 AM', '9:00 AM', '11:00 AM', '5:00 PM', '7:00 PM']),
('Sports Hub', 'Andheri West, Mumbai', 'Multi-sport facility with parking', 1000, 'https://images.unsplash.com/photo-1459865264687-595d652de67e?w=400&h=300&fit=crop', 19.1136, 72.8697, ARRAY['6:00 AM', '9:00 AM', '12:00 PM', '3:00 PM', '8:00 PM']),
('Riverbank Sports Arena', 'Thrissur Town, Kerala', 'Floodlit synthetic turf with indoor seating', 1000, 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop', 10.457448, 76.107549, ARRAY['7:00 AM', '9:00 AM', '11:00 AM', '5:00 PM', '7:00 PM']),
('Highland Turf Ground', 'Ollur, Thrissur', 'Open-air turf with cafeteria and parking', 750, 'https://images.unsplash.com/photo-1459865264687-595d652de67e?w=400&h=300&fit=crop', 10.423939, 76.253744, ARRAY['6:30 AM', '8:30 AM', '10:30 AM', '3:30 PM', '6:30 PM']);

-- Enable RLS on tables
ALTER TABLE turfs ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Allow anonymous users to read turfs
CREATE POLICY "Allow anonymous read turfs" ON turfs
  FOR SELECT USING (true);

-- Allow anonymous users to read, insert, and delete bookings
CREATE POLICY "Allow anonymous read bookings" ON bookings
  FOR SELECT USING (true);

CREATE POLICY "Allow anonymous insert bookings" ON bookings
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow anonymous delete bookings" ON bookings
  FOR DELETE USING (true);