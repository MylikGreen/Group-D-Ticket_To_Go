
const SUPABASE_URL = "https://tugivlqgjuljaqruxcci.supabase.co";
const SUPABASE_KEY = "sb_publishable_j0PV-UilEQAl02Xo1Fjrbg_9vsa5mq2";

const studyToGoSupabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

console.log("Supabase connected:", !!studyToGoSupabase);