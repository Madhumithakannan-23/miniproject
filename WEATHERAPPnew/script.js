const API_KEY = 'dc5a0eee50e94a23a55402fe5dcdbd98';

document.addEventListener('DOMContentLoaded', function() {
    const searchBtn = document.getElementById('search-btn');
    const cityInput = document.getElementById('city-input');
    
    searchBtn.addEventListener('click', function() {
        const city = cityInput.value.trim() || 'London';
        getWeather(city);
    });
    

    getWeather('London');
});

async function getWeather(city) {
    try {
        
        document.getElementById('current-weather').style.display = 'none';
        document.getElementById('error-message').style.display = 'none';

        
        const response = await fetch('https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric');
        
        if (!response.ok) throw new Error('City not found');
        
        const data = await response.json();
        
        // Update DOM
        document.getElementById('city-name').textContent = data.name;
        document.getElementById('temperature').textContent = Math.round(data.main.temp) + '°C';
        document.getElementById('humidity').textContent = data.main.humidity + '%';
        document.getElementById('weather-condition').textContent = data.weather[0].description;
        
        // Show weather card
        document.getElementById('current-weather').style.display = 'block';
        
    } catch (error) {
        document.getElementById('error-message').textContent = 'City not found. Please check spelling.';
        document.getElementById('error-message').style.display = 'block';
    }
}