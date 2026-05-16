import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vfhzhzyslxtmoizhjupu.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZmaHpoenlzbHh0bW9pemhqdXB1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkxNzI2ODgsImV4cCI6MjA5NDc0ODY4OH0.K4zq0GmOBLSis_3uol5NWZvVTPdZfJu4YgDM-HT9v20'

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
 const { data, error } = await supabase
 .from('Estudiantes')
 .select('*')

 if (error) {
   console.log('Error:', error)
 } else {
   console.log('Datos:', data)
 }
}

obtenerEstudiantes()
