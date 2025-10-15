## This Readme file is generated using AI.


# 🌤️ Weather API (Node.js + Express + Redis + Rate Limiter)

A simple yet powerful **Weather API** built using **Node.js**, **Express**, **Redis**, and a **Rate Limiter** to prevent abuse.  
It fetches real-time weather data from the **Visual Crossing API** and caches results in Redis to reduce redundant API calls and improve performance.

---

## 🚀 Features

- 🌍 Fetch real-time weather data for any city  
- ⚡ Redis caching for faster repeated requests  
- ⏱️ Rate limiting to prevent excessive API usage  
- 🧩 Clean modular structure with routes, controllers, and models separation  
- 🧠 Automatic cache expiration (1 hour)  

---

## 🧩 Tech Stack

- **Node.js**
- **Express.js**
- **Redis (Cloud / Local)**
- **Axios**
- **dotenv**
- **express-rate-limit**

---

## 🛠️ Setup Instructions

Follow these steps to run the project locally 👇

### 1. Clone the repository
```bash
git clone https://github.com/itsharpal/weather-api.git
cd weather-api
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create a `.env` file
In the root directory, create a file named `.env` and add the following:

```
PORT=8000
WEATHER_API_KEY=your_visual_crossing_api_key

REDIS_HOST=your_redis_host
REDIS_PORT=your_redis_port
REDIS_PASSWORD=your_redis_password
```

---

### 4. Start the server
```bash
npm start
```
or with nodemon:
```bash
npm run dev
```

Once started, the server runs at:
```
http://localhost:8000
```

---

## 🌦️ API Endpoint

### **GET /api/weather/:city**

Fetches weather details for a given city.

**Example Request:**
```
GET http://localhost:8000/api/weather/London
```

---

## 🧠 How It Works

1. User hits the `/api/weather/:city` endpoint.  
2. The server first checks if data for that city exists in **Redis cache**.  
3. If cached → returns instantly.  
4. If not cached → fetches from **Visual Crossing API**, saves to Redis, and returns.  
5. Cached data auto-expires after **1 hour (3600 seconds)**.  

---

## 🛡️ Rate Limiting

To prevent abuse, requests are limited using `express-rate-limit`.  
By default:
- Each IP can make **100 requests every 15 minutes**.

If this limit is exceeded, the API returns:
```json
{
  "message": "Too many requests from this IP, please try again later."
}
```

---

## 📂 Project Structure

```
weather-api/
├── backend/
│   ├── controllers/
│   │   └── weather.controller.js
│   ├── models/
│   │   └── weather.model.js
│   ├── routes/
│   │   └── weather.routes.js
│   ├── server.js
│   ├── index.js
│   ├── .env
│   └── package.json
└── README.md
```

---

## 🧰 Common Commands

| Command | Description |
|----------|-------------|
| `npm install` | Install dependencies |
| `npm run dev` | Run server with nodemon |
| `npm start` | Run server normally |

---

## 💡 Notes

- Redis caching significantly speeds up performance.  
- Cached data is refreshed automatically every hour.  
- Ideal for learning, API testing, and small-scale backend systems.

---

## 👨‍💻 Author

**Harpal Chapatwala**  
📬 [LinkedIn](www.linkedin.com/in/harpalvc)  

https://roadmap.sh/projects/weather-api-wrapper-service
