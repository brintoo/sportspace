import supabase from './supabase'

// Turfs
export const getTurfs = async () => {
  const { data, error } = await supabase.from('turfs').select('*')
  if (error) throw error
  return data
}

export const createTurf = async (turf) => {
  const { data, error } = await supabase.from('turfs').insert([turf]).select()
  if (error) throw error
  return data[0]
}

// Bookings
export const getBookings = async () => {
  const { data, error } = await supabase
    .from('bookings')
    .select(`
      *,
      turfs (name, location, price)
    `)
  if (error) {
    console.error('Database error:', error)
    throw error
  }
  return data
}

export const createBooking = async (booking) => {
  const { data, error } = await supabase.from('bookings').insert([booking]).select()
  if (error) throw error
  return data[0]
}

export const getBookingsByPhone = async (phone) => {
  const { data, error } = await supabase
    .from('bookings')
    .select(`
      *,
      turfs (name, location, price)
    `)
    .eq('phone', phone)
  if (error) throw error
  return data
}

export const deleteBooking = async (id) => {
  const { error } = await supabase.from('bookings').delete().eq('id', id)
  if (error) throw error
}