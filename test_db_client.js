import { createClient } from '@supabase/supabase-js';
import fs from 'fs';

const env = fs.readFileSync('.env', 'utf8');
const url = env.match(/VITE_SUPABASE_URL=(.*)/)[1].trim();
const key = env.match(/VITE_SUPABASE_ANON_KEY=(.*)/)[1].trim();

const supabase = createClient(url, key);

async function test() {
  const { data, error } = await supabase.from('pipelines').select('*').limit(1);
  if (error) {
    console.error('ERROR FETCHING PIPELINES:', error);
  } else {
    console.log('SUCCESS! pipelines response:', data);
  }
  process.exit(0);
}

test();
