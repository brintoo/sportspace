import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://jcpeendvxpbdvkccxgte.supabase.co'
const supabaseServiceKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpjcGVlbmR2eHBiZHZrY2N4Z3RlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc0NDI5MzgsImV4cCI6MjA3MzAxODkzOH0.b2qqkkNUPYSVe7wWJfIiZfDvVtYc4qtgduVrJdVOdUc"

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

export default supabaseAdmin