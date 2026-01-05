import { Redis } from 'ioredis'
require('dotenv').config();

const redisClient = () => {
    const redisHost = process.env.REDIS_HOST || 'localhost';
    const redisPort = process.env.REDIS_PORT || '6379';
    const redisPassword = process.env.REDIS_PASSWORD;

    if (redisHost && redisPort) {
        console.log("Redis connected");
        if (redisPassword) {
            return {
                host: redisHost,
                port: parseInt(redisPort),
                password: redisPassword
            };
        } else {
            return {
                host: redisHost,
                port: parseInt(redisPort)
            };
        }
    } else {
        throw new Error('Redis connection failed');
    }
}

export const redis = new Redis(redisClient());