const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your OpenWeatherMap API key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const errorMessage = document.getElementById('error-message');
const weatherCard = document.getElementById('weather-card');
const cityNameEl = document.getElementById('city-name');
const weatherIconEl = document.getElementById('weather-icon');
const descriptionEl = document.getElementById('description');
const temperatureEl = document.getElementById('temperature');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('wind-speed');
const historyList = document.getElementById('history-list');

function fetchWeather(city) {
    fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)
        .then(response => {
            if (!response.ok) {
                throw new Error('City not found or API error');
            }
            return response.json();
        })
        .then(data => {
            displayWeather(data);
            addToHistory(city);
            errorMessage.classList.add('hidden');
        })
        .catch(err => {
            errorMessage.textContent = err.message;
            errorMessage.classList.remove('hidden');
            weatherCard.classList.add('hidden');
        });
}

function displayWeather(data) {
    cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
    const iconCode = data.weather[0].icon;
    weatherIconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIconEl.alt = data.weather[0].description;
    descriptionEl.textContent = data.weather[0].description;
    temperatureEl.textContent = data.main.temp;
    humidityEl.textContent = data.main.humidity;
    windSpeedEl.textContent = data.wind.speed;
    
    weatherCard.classList.remove('hidden');
}

function addToHistory(city) {
    let history = JSON.parse(localStorage.getItem('weatherHistory') || '[]');
    
    // Avoid duplicates
    history = history.filter(item => item.toLowerCase() !== city.toLowerCase());
    history.unshift(city);
    
    // Limit to 10 recent
    history = history.slice(0, 10);
    
    localStorage.setItem('weatherHistory', JSON.stringify(history));
    renderHistory();
}

function renderHistory() {
    const history = JSON.parse(localStorage.getItem('weatherHistory') || '[]');
    historyList.innerHTML = '';
    
    history.forEach(city => {
        const li = document.createElement('li');
        li.textContent = city;
        li.addEventListener('click', () => {
            cityInput.value = city;
            fetchWeather(city);
        });
        historyList.appendChild(li);
    });
}

// Event listeners
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        fetchWeather(city);
        cityInput.value = '';
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

// Load history on start
renderHistory();

// Optional: Load default city (e.g., London)
fetchWeather('London');