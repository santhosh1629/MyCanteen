import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://nwczcylmflerwzxvjaon.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im53Y3pjeWxtZmxlcnd6eHZqYW9uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAxMTk5NjMsImV4cCI6MjA3NTY5NTk2M30.C5lQ_opXTb6OaJ3-WS3EMXNylkH0MORilRuxHAll3cY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);