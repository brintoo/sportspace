let bookings = [];

export async function GET(request, { params }) {
  const phone = params.phone;
  const userBookings = bookings.filter(booking => booking.phone === phone);
  return Response.json(userBookings);
}