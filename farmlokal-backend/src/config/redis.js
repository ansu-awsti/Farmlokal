import Redis from 'ioredis';

// Upstash provides a connection string
export const redis = new Redis(process.env.REDIS_URL);