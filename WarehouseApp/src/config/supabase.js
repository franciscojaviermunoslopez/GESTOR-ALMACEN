import { createClient } from "@supabase/supabase-js";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SUPABASE_URL = "https://frupjfnvblxueqiebdjo.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZydXBqZm52Ymx4dWVxaWViZGpvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQxNTkzNjgsImV4cCI6MjA3OTczNTM2OH0.THoRW4tXxR8pqFjlF0bf3Pq1Rz40mJlVLmlfkrzjx_E";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
        autoRefreshToken: true, //si el token expira, se refresca automaticamente
        persistSession: true, //si la sesion expira, se persiste automaticamente
        storage: AsyncStorage, //almacena la sesion en el almacenamiento local
    }
});