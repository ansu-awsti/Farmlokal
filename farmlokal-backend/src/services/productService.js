import { supabase } from '../config/supabase.js';
import { redis } from '../config/redis.js';

export const fetchProducts = async (filters) => {
  const cacheKey = `products:${JSON.stringify(filters)}`;
  
  // 1. Try Cache
  const cachedData = await redis.get(cacheKey);
  if (cachedData) return JSON.parse(cachedData);

  // 2. Database Query
  let query = supabase
    .from('products')
    .select('*')
    .limit(filters.limit)
    .order('id', { ascending: true });

  if (filters.category) query = query.eq('category', filters.category);
  if (filters.cursor) query = query.gt('id', filters.cursor);

  const { data, error } = await query;
  if (error) throw error;

  // 3. Set Cache (TTL of 1 hour)
  await redis.setex(cacheKey, 3600, JSON.stringify(data));

  return data;
};