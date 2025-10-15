import { createClient } from 'redis';
import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

// ✅ Create Redis Client
const redisClient = createClient({
  username: 'default',
  password: 'SoV2fBjQ2Xd0z9ae7VodfCoGbOOb0OcU',
  socket: {
    host: 'redis-14070.c15.us-east-1-2.ec2.redns.redis-cloud.com',
    port: 14070,
  },
});

// ✅ Handle Redis errors
redisClient.on('error', (err) => console.error('Redis Client Error:', err));

// ✅ Connect once at startup
(async () => {
  try {
    await redisClient.connect();
    console.log('✅ Redis connected successfully');
  } catch (error) {
    console.error('❌ Failed to connect to Redis:', error);
  }
})();

// ✅ Fetch from cache
const getDataFromCache = async (city) => {
  try {
    const cachedData = await redisClient.get(city);
    return cachedData ? JSON.parse(cachedData) : null;
  } catch (error) {
    console.error('Error retrieving data from Redis cache:', error);
    return null;
  }
};

// ✅ Fetch from API
const fetchDataFromApi = async (city) => {
  const apiKey = process.env.WEATHER_API_KEY;
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=metric&key=${apiKey}&contentType=json`;

  try {
    const { data } = await axios.get(url);
    return data;
  } catch (error) {
    console.error('Error fetching from API:', error.message);
    throw error;
  }
};

// ✅ Save to cache
const saveDataToCache = async (city, weatherData) => {
  try {
    await redisClient.set(city, JSON.stringify(weatherData), { EX: 3600 }); // cache for 1 hr
  } catch (error) {
    console.error('Error saving to Redis cache:', error);
  }
};

// ✅ Main function
const getWeatherModel = async (city) => {
  try {
    const cachedData = await getDataFromCache(city);
    if (cachedData) {
      console.log(`☁️ Data for ${city} fetched from Redis cache.`);
      return { source: 'cache', data: cachedData };
    }

    const weatherData = await fetchDataFromApi(city);
    await saveDataToCache(city, weatherData);
    console.log(`🌤️ Weather data for ${city} fetched from API and saved to cache.`);
    return { source: 'API', data: weatherData };
  } catch (error) {
    console.error('Error in getWeatherModel:', error);
    throw error;
  }
};

export const weatherModel = getWeatherModel;