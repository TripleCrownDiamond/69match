import { createClient } from '@supabase/supabase-js'

// Remplace avec tes propres valeurs Supabase
const SUPABASE_URL = 'https://gjzjxxmlgumottcalica.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdqemp4eG1sZ3Vtb3R0Y2FsaWNhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExNDUwODMsImV4cCI6MjA3NjcyMTA4M30.Ou2FnIfWVhqjIPlfJfdGExPRydQO4miNgaIJUdOXFv4'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
