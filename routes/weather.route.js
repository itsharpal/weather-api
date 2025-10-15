import express from 'express';
import { getWeatherData } from '../controllers/weather.controller.js';

const router = express.Router();

router.route('/weather/:city').get(getWeatherData);

export default router