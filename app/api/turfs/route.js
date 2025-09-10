export async function GET() {
  // Replace with your actual database query or external API call
  const turfs = [
    {
      id: 1,
      name: 'Green Valley Sports Complex',
      location: 'Sector 15, Gurgaon',
      description: 'Premium artificial grass with floodlights',
      price: 800,
      image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
      lat: 15.747904, lng: 78.218368,
      availableSlots: ['6:00 AM', '8:00 AM', '10:00 AM', '4:00 PM', '6:00 PM']
    },
    {
      id: 2,
      name: 'City Football Arena',
      location: 'MG Road, Bangalore',
      description: 'Professional grade turf with changing rooms',
      price: 1200,
      image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop',
      lat: 12.9716, lng: 77.5946,
      availableSlots: ['7:00 AM', '9:00 AM', '11:00 AM', '5:00 PM', '7:00 PM']
    },
    {
      id: 3,
      name: 'Sports Hub',
      location: 'Andheri West, Mumbai',
      description: 'Multi-sport facility with parking',
      price: 1000,
      image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?w=400&h=300&fit=crop',
      lat: 19.1136, lng: 72.8697,
      availableSlots: ['6:00 AM', '9:00 AM', '12:00 PM', '3:00 PM', '8:00 PM']
    },
    {
  id: 4,
  name: 'Riverbank Sports Arena',
  location: 'Thrissur Town, Kerala',
  description: 'Floodlit synthetic turf with indoor seating',
  price: 1000,
  image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07a?w=400&h=300&fit=crop',
  lat: 10.407448, lng: 76.107549,
  availableSlots: ['7:00 AM', '9:00 AM', '11:00 AM', '5:00 PM', '7:00 PM']
},
{
  id: 5,
  name: 'Highland Turf Ground',
  location: 'Ollur, Thrissur',
  description: 'Open-air turf with cafeteria and parking',
  price: 750,
  image: 'https://images.unsplash.com/photo-1601987077421-ec2f4cdeed4d?w=400&h=300&fit=crop',
  lat: 10.423939, lng: 76.253744,
  availableSlots: ['6:30 AM', '8:30 AM', '10:30 AM', '3:30 PM', '6:30 PM']
}
  ];

  return Response.json(turfs);
}