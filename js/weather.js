function getWeatherApiKey() {
  return localStorage.getItem('agrimitra_weather_key') || window.AGRIMITRA_ENV?.AGRIMITRA_WEATHER_KEY || '';
}

async function fetchWeatherByCity(city) {
  const key = getWeatherApiKey();
  if (!key) throw new Error(t('noApiKey'));
  const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${key}&units=metric`);
  if (!res.ok) throw new Error(t('weatherError'));
  return res.json();
}

async function fetchWeatherByCoords(lat, lon) {
  const key = getWeatherApiKey();
  if (!key) throw new Error(t('noApiKey'));
  const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${key}&units=metric`);
  if (!res.ok) throw new Error(t('weatherError'));
  return res.json();
}

function getWeatherEmoji(code) {
  if (code >= 200 && code < 300) return '⛈️';
  if (code >= 300 && code < 400) return '🌧️';
  if (code >= 500 && code < 600) return '🌧️';
  if (code >= 600 && code < 700) return '❄️';
  if (code >= 700 && code < 800) return '🌫️';
  if (code === 800) return '☀️';
  if (code > 800) return '⛅';
  return '🌤️';
}

function generateFarmingAdvisory(data) {
  const advisories = [];
  const temp = data.main.temp;
  const humidity = data.main.humidity;
  const wind = data.wind.speed;
  const weatherId = data.weather[0].id;
  const desc = data.weather[0].description;

  // Humidity advisories
  if (humidity > 80) {
    advisories.push({ icon: '🍄', text: '<strong>High Fungal Risk:</strong> Humidity is above 80%. Watch for fungal infections like blight, mildew, and rust. Ensure proper ventilation between crops.' });
  } else if (humidity > 60) {
    advisories.push({ icon: '💧', text: '<strong>Moderate Humidity:</strong> Conditions are favorable for most crops. Monitor for early signs of fungal growth.' });
  } else if (humidity < 30) {
    advisories.push({ icon: '🏜️', text: '<strong>Low Humidity Alert:</strong> Air is very dry. Increase irrigation frequency and consider mulching to retain soil moisture.' });
  }

  // Temperature advisories
  if (temp > 40) {
    advisories.push({ icon: '🔥', text: '<strong>Extreme Heat Stress:</strong> Temperature exceeds 40°C. Provide shade for sensitive crops, irrigate during early morning or evening, and avoid midday field work.' });
  } else if (temp > 35) {
    advisories.push({ icon: '☀️', text: '<strong>Heat Warning:</strong> High temperatures may stress crops. Ensure adequate watering and consider shade nets for vegetables.' });
  } else if (temp < 5) {
    advisories.push({ icon: '❄️', text: '<strong>Frost Risk:</strong> Temperature is near freezing. Protect tender crops with covers. Delay sowing of warm-season crops.' });
  } else if (temp >= 20 && temp <= 30) {
    advisories.push({ icon: '✅', text: '<strong>Ideal Temperature:</strong> Current temperature is favorable for most crop growth and field activities.' });
  }

  // Rain advisories
  if (weatherId >= 200 && weatherId < 600) {
    advisories.push({ icon: '🚫', text: '<strong>Avoid Spraying:</strong> Rain detected. Do not apply pesticides or fertilizers — they will wash away and harm the environment.' });
    advisories.push({ icon: '🌊', text: '<strong>Drainage Check:</strong> Ensure field drainage is clear to prevent waterlogging and root rot.' });
  } else {
    advisories.push({ icon: '✅', text: '<strong>Spraying Safe:</strong> No rain expected. Suitable conditions for pesticide or fertilizer application.' });
  }

  // Wind advisories
  if (wind > 10) {
    advisories.push({ icon: '💨', text: '<strong>High Wind:</strong> Wind speed is ' + wind.toFixed(1) + ' m/s. Avoid spraying — chemicals may drift. Secure young plants and support tall crops.' });
  } else if (wind > 5) {
    advisories.push({ icon: '🍃', text: '<strong>Moderate Wind:</strong> Be cautious with spray operations. Wind may cause uneven distribution.' });
  }

  // Irrigation advice
  if (weatherId >= 500 && weatherId < 600) {
    advisories.push({ icon: '💧', text: '<strong>Skip Irrigation:</strong> Rainfall will provide natural watering. Reduce or skip irrigation today to conserve water.' });
  } else if (temp > 35 && humidity < 50) {
    advisories.push({ icon: '💧', text: '<strong>Increase Irrigation:</strong> Hot and dry conditions require extra watering. Irrigate early morning or late evening for best absorption.' });
  }

  // Harvest advisory
  if (weatherId >= 200 && weatherId < 600) {
    advisories.push({ icon: '🌾', text: '<strong>Harvest Caution:</strong> Wet conditions may damage harvested produce. If possible, delay harvest until dry weather.' });
  } else if (humidity < 60 && temp > 20 && temp < 35 && wind < 8) {
    advisories.push({ icon: '🌾', text: '<strong>Good Harvest Window:</strong> Current conditions are suitable for harvesting and drying crops.' });
  }

  return advisories;
}

function renderWeather(data) {
  const container = document.getElementById('weatherDashboard');
  const advisories = generateFarmingAdvisory(data);
  const emoji = getWeatherEmoji(data.weather[0].id);

  container.innerHTML = `
    <div class="weather-main card">
      <div class="weather-icon">${emoji}</div>
      <div class="weather-temp">${Math.round(data.main.temp)}°C</div>
      <div class="weather-desc">${data.weather[0].description}</div>
      <div class="weather-loc">📍 ${data.name}, ${data.sys.country}</div>
    </div>
    <div class="weather-grid">
      <div class="weather-stat card">
        <div class="stat-icon">💧</div>
        <div class="stat-value">${data.main.humidity}%</div>
        <div class="stat-label">Humidity</div>
      </div>
      <div class="weather-stat card">
        <div class="stat-icon">💨</div>
        <div class="stat-value">${data.wind.speed.toFixed(1)}</div>
        <div class="stat-label">Wind m/s</div>
      </div>
      <div class="weather-stat card">
        <div class="stat-icon">🌡️</div>
        <div class="stat-value">${Math.round(data.main.feels_like)}°C</div>
        <div class="stat-label">Feels Like</div>
      </div>
      <div class="weather-stat card">
        <div class="stat-icon">👁️</div>
        <div class="stat-value">${(data.visibility / 1000).toFixed(1)}</div>
        <div class="stat-label">Visibility km</div>
      </div>
    </div>
    <div class="farming-advisory card">
      <h3 style="margin-bottom:12px;">🌾 Farming Advisory</h3>
      ${advisories.map(a => `
        <div class="advisory-item">
          <span class="adv-icon">${a.icon}</span>
          <span class="adv-text">${a.text}</span>
        </div>
      `).join('')}
      <div class="disclaimer" style="margin-top:16px;">${t('disclaimer')}</div>
    </div>
  `;
  container.style.display = 'grid';
}
