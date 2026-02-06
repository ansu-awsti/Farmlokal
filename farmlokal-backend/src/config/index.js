const { createClient } = require('@supabase/supabase-js');
const Redis = require('ioredis');

// Supabase Client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// Redis (Upstash) Client
const redis = new Redis(process.env.REDIS_URL);

module.exports = { supabase, redis };