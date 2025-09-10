import Link from 'next/link';

export const metadata = {
  title: 'SportSpace - Book Your Perfect Turf'
};

export default function Home() {

  return (
    <div className="min-h-screen bg-cover bg-center relative" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1920&h=1080&fit=crop&blur=3)'}}>
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10">
      <header className="bg-transparent">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-white">SportSpace</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Book Your Perfect Turf
          </h1>
          <p className="text-xl text-white mb-12 max-w-2xl mx-auto">
            Find and book premium sports turfs in your city. Easy booking, instant confirmation.
          </p>
           
          
          <Link href="/turfs">
            <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors">
              Book Now
            </button>
          </Link>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⚽</span>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-white">Premium Turfs</h3>
            <p className="text-white">High-quality artificial grass and facilities</p>
          </div>
          
          <div className="text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📱</span>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-white">Easy Booking</h3>
            <p className="text-white">Book in just a few clicks</p>
          </div>
          
          <div className="text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">✅</span>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-white">Instant Confirmation</h3>
            <p className="text-white">Get immediate booking confirmation</p>
          </div>
        </div>
      </main>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">About SportSpace</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We connect sports enthusiasts with premium turf facilities across the city. 
              Our platform makes it easy to find, book, and play at the best sports venues.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose Us?</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <span className="text-green-600 mr-2">✓</span>
                  Verified premium turf facilities
                </li>
                <li className="flex items-center">
                  <span className="text-green-600 mr-2">✓</span>
                  Real-time availability and instant booking
                </li>
                <li className="flex items-center">
                  <span className="text-green-600 mr-2">✓</span>
                  Secure payment and booking confirmation
                </li>
                <li className="flex items-center">
                  <span className="text-green-600 mr-2">✓</span>
                  24/7 customer support
                </li>
              </ul>
            </div>
            
            <div className="bg-gray-100 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To make sports accessible to everyone by providing a seamless platform 
                for booking quality sports facilities. We believe in promoting an active 
                lifestyle and building stronger communities through sports.
              </p>
            </div>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}