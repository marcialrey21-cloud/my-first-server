// --- Dark Mode Toggle ---
// (This code might be from an earlier lesson, included here for completeness)
const themeToggleButton = document.getElementById('action-button'); // Assuming this is your theme toggle
if (themeToggleButton) {
  themeToggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
  });
}


// --- API Fetching Code for To-Do Item ---

const fetchButton = document.getElementById('fetch-button');
const todoDisplay = document.getElementById('todo-display');

function getTodo() {
  const randomNumber = Math.floor(Math.random() * 200) + 1;
  const apiUrl = `https://jsonplaceholder.typicode.com/todos/${randomNumber}`;

  fetch(apiUrl)
    .then(response => response.json())
    .then(data => {
      todoDisplay.innerHTML = `
        <h3>Title: ${data.title}</h3>
        <p>User ID: ${data.userId}</p>
        <p>Completed: ${data.completed}</p>
      `;
    })
    .catch(error => {
      console.error('Error fetching data:', error);
      todoDisplay.innerHTML = `<p>Sorry, could not fetch a to-do item. Please try again.</p>`;
    });
}

if(fetchButton) {
  fetchButton.addEventListener('click', getTodo);
}


// --- Weather App Code (Refactored with Full-Stack Flow) ---

const weatherButton = document.getElementById('weather-button');
const cityInput = document.getElementById('city-input');
const weatherDisplay = document.getElementById('weather-display');

// This function now correctly fetches from OUR back-end
async function fetchWeatherData(city) {
  try {
    const apiUrl = `/weather?city=${city}`;
    const response = await fetch(apiUrl);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching weather data from own server:', error);
    return null;
  }
}

// This function is responsible ONLY for updating the HTML.
function updateWeatherUI(data) {
  if (!data || data.cod === '404') {
    weatherDisplay.innerHTML = `<p>City not found. Please try again.</p>`;
    return;
  }

  const temperature = data.main.temp;
  const description = data.weather[0].description;
  const icon = data.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  weatherDisplay.innerHTML = `
    <h3>Weather in ${data.name}</h3>
    <img src="${iconUrl}" alt="Weather icon">
    <p>Temperature: ${temperature}°C</p>
    <p>Condition: ${description}</p>
  `;

  localStorage.setItem('lastCity', data.name);
}

// The main function that orchestrates the weather search.
async function handleWeatherSearch() {
  const city = cityInput.value;
  if (!city) {
    alert('Please enter a city name.');
    return;
  }
  const weatherData = await fetchWeatherData(city);
  updateWeatherUI(weatherData);
}

// --- Weather App Event Listeners ---
if (weatherButton) {
  weatherButton.addEventListener('click', handleWeatherSearch);
}

window.addEventListener('load', async () => {
  const lastCity = localStorage.getItem('lastCity');
  if (lastCity) {
    const weatherData = await fetchWeatherData(lastCity);
    updateWeatherUI(weatherData);
  }
});


// --- Form Validation Code ---

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const formFeedback = document.getElementById('form-feedback');

  contactForm.addEventListener('submit', function(event) {
    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const messageValue = messageInput.value.trim();
    
    let isValid = true;
    let feedbackMessage = '';

    if (nameValue === '') {
      isValid = false;
      feedbackMessage = 'Please enter your name.';
    } else if (emailValue === '' || !emailValue.includes('@')) {
      isValid = false;
      feedbackMessage = 'Please enter a valid email address.';
    } else if (messageValue === '') {
      isValid = false;
      feedbackMessage = 'Please enter a message.';
    }

    if (!isValid) {
      event.preventDefault();
      formFeedback.textContent = feedbackMessage;
      formFeedback.style.color = 'red';
    } else {
      formFeedback.textContent = '';
    }
  });
}