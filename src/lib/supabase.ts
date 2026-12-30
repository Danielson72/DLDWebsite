import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Netlify previews don't get the key. Throwing here left every preview page
// blank, so only the parts that need Supabase stop working instead.
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables: sign-in, music and email signup will not work.');
}

export const supabase = createClient(
  supabaseUrl || 'https://supabase-not-configured.invalid',
  supabaseAnonKey || 'not-configured'
);
