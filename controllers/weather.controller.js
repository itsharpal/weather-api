import { weatherModel } from "../models/weather.model.js";

export const getWeatherData = async (req, res) => {
    try {
        const {city} = req.params;
        if (!city) {
            return res.status(400).json({
                message: "City is required",
                success: false
            })
        }

        const data = await weatherModel(city);

        return res.status(200).json({
            success: true,
            data
        })
    } catch (error) {
        console.log(error)
    }
}