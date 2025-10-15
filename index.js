import express from 'express';
import dotenv from "dotenv";
dotenv.config({});
import { rateLimit } from "express-rate-limit";
import weatherRoute from './routes/weather.route.js'

const app = express();
const PORT = process.env.PORT || 3000;
const limiter=rateLimit({
    windowMs:15*60*1000,
    max:100
})

app.use(limiter)
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use('/api', weatherRoute);


app.listen(PORT, () => {
    console.log(`Server running at PORT ${PORT}`);
})