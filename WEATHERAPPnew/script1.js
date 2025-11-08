const API_KEY = 'dc5a0eee50e94a23a55402fe5dcdbd98';

document.addEventListener('DOMContentLoaded', function() {
    const searchBtn = document.getElementById('search-btn');
    const cityInput = document.getElementById('city-input');
    
    searchBtn.addEventListener('click', function() {
        const city = cityInput.value.trim();
        getWeather(city);
    });
    
    getWeather(city);
});

async function getWeather(city) {
    try {
        const response = await fetch('https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={dc5a0eee50e94a23a55402fe5dcdbd98}');
        
        if (!response.ok) throw new Error('City not found');
        
        const data = await response.json();
        
        document.getElementById('city-name').textContent = data.name;
        document.getElementById('temperature').textContent = Math.round(data.main.temp) + '°C';
        document.getElementById('humidity').textContent = data.main.humidity + '%';
        document.getElementById('weather-condition').textContent = data.weather[0].description;
        
        document.getElementById('current-weather').style.display = 'block';
        
    } catch (error) {
        document.getElementById('error-message').textContent = error.message;
        document.getElementById('error-message').style.display = 'block';
    }
}