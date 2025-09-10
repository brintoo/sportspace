import { createBooking, getBookings } from '../../services/database'

export async function POST(request) {
  try {
    const booking = await request.json()
    const newBooking = await createBooking(booking)
    return Response.json({ success: true, data: newBooking })
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}

export async function GET() {
  try {
    const bookings = await getBookings()
    return Response.json(bookings)
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}