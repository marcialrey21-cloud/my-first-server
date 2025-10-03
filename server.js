const express = require('express');
const path = require('path');
const axios = require('axios'); // Import Axios

const app = express();
const port = 3000;

// IMPORTANT: Move your API key here, safe on the server
const apiKey = '46bb9a303b9cd3bfb09752260d50bcc8'; 

// Serve the static files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Create our new API endpoint
app.get('/weather', async (req, res) => {
  try {
    const city = req.query.city;
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    
    const response = await axios.get(apiUrl);
    res.json(response.data); // Send the weather data back to our front-end
  } catch (error) {
    res.status(500).json({ message: 'Error fetching weather data' });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});