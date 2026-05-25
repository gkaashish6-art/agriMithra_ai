document.addEventListener('DOMContentLoaded', async () => {
  await loadEnv();
  initTheme();
  initNavigation();
  initCamera();
  initSettings();
  initWeatherSection();
  initChatSection();
  initAnalyzer();
  setLanguage(localStorage.getItem('agrimitra_lang') || 'en');
  navigateTo(window.location.hash.slice(1) || 'home');
});

window.AGRIMITRA_ENV = {};

async function loadEnv() {
  try {
    const res = await fetch('.env');
    if (!res.ok) return;
    const text = await res.text();
    const env = {};
    text.split(/\r?\n/).forEach(line => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) return;
      const index = trimmed.indexOf('=');
      if (index === -1) return;
      const key = trimmed.slice(0, index).trim();
      let val = trimmed.slice(index + 1).trim();
      // Remove surrounding quotes if any
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      env[key] = val;
    });
    window.AGRIMITRA_ENV = env;
  } catch (e) {
    console.warn('Could not load .env file:', e);
  }
}

// === NAVIGATION ===
function initNavigation() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => navigateTo(item.dataset.section));
  });
  // Quick action cards
  document.querySelectorAll('.quick-action').forEach(item => {
    item.addEventListener('click', () => navigateTo(item.dataset.section));
  });
  // Hero buttons
  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.nav));
  });
}

function navigateTo(sectionId) {
  if (!sectionId) sectionId = 'home';
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const section = document.getElementById(sectionId);
  if (section) section.classList.add('active');
  const navItem = document.querySelector(`.nav-item[data-section="${sectionId}"]`);
  if (navItem) navItem.classList.add('active');
  window.location.hash = sectionId;
}

// === THEME ===
function initTheme() {
  const isDark = localStorage.getItem('agrimitra_dark') === 'true';
  if (isDark) document.documentElement.setAttribute('data-theme', 'dark');
  updateThemeToggle(isDark);
}

function toggleTheme() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (isDark) {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('agrimitra_dark', 'false');
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('agrimitra_dark', 'true');
  }
  updateThemeToggle(!isDark);
}

function updateThemeToggle(isDark) {
  const toggle = document.getElementById('darkModeToggle');
  if (toggle) toggle.classList.toggle('active', isDark);
  const headerToggle = document.getElementById('headerThemeBtn');
  if (headerToggle) headerToggle.textContent = isDark ? '☀️' : '🌙';
}

// === SETTINGS ===
function initSettings() {
  const geminiInput = document.getElementById('geminiKeyInput');
  const weatherInput = document.getElementById('weatherKeyInput');
  const saveBtn = document.getElementById('saveKeysBtn');
  const darkToggle = document.getElementById('darkModeToggle');

  const storageGemini = localStorage.getItem('agrimitra_gemini_key') || '';
  const storageWeather = localStorage.getItem('agrimitra_weather_key') || '';

  if (geminiInput) {
    geminiInput.value = storageGemini;
    if (!storageGemini && window.AGRIMITRA_ENV?.AGRIMITRA_GEMINI_KEY) {
      geminiInput.placeholder = 'Configured via .env';
    }
  }
  if (weatherInput) {
    weatherInput.value = storageWeather;
    if (!storageWeather && window.AGRIMITRA_ENV?.AGRIMITRA_WEATHER_KEY) {
      weatherInput.placeholder = 'Configured via .env';
    }
  }

  saveBtn?.addEventListener('click', () => {
    localStorage.setItem('agrimitra_gemini_key', geminiInput.value.trim());
    localStorage.setItem('agrimitra_weather_key', weatherInput.value.trim());
    showToast('API keys saved successfully!', 'success');
  });

  darkToggle?.addEventListener('click', toggleTheme);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });
}

// === ANALYZER ===
function initAnalyzer() {
  const analyzeBtn = document.getElementById('analyzeBtn');
  analyzeBtn?.addEventListener('click', async () => {
    const base64 = getImageBase64();
    const mime = getImageMimeType();
    if (!base64) { showToast(t('noImage'), 'error'); return; }
    if (!getGeminiApiKey()) { showToast(t('noApiKey'), 'error'); return; }

    const loader = document.getElementById('analyzerLoader');
    const result = document.getElementById('resultContainer');
    loader.classList.add('visible');
    result.classList.remove('visible');
    analyzeBtn.disabled = true;

    try {
      const response = await analyzeWithGemini(base64, mime);
      document.getElementById('resultBody').innerHTML = formatAIResponse(response) +
        `<div class="disclaimer">${t('disclaimer')}</div>`;
      result.classList.add('visible');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      loader.classList.remove('visible');
      analyzeBtn.disabled = false;
    }
  });
}

// === WEATHER ===
function initWeatherSection() {
  const searchBtn = document.getElementById('weatherSearchBtn');
  const locateBtn = document.getElementById('locateMeBtn');
  const input = document.getElementById('weatherInput');

  searchBtn?.addEventListener('click', () => searchWeather());
  input?.addEventListener('keypress', e => { if (e.key === 'Enter') searchWeather(); });

  locateBtn?.addEventListener('click', () => {
    if (!navigator.geolocation) { showToast('Geolocation not supported', 'error'); return; }
    if (!getWeatherApiKey()) { showToast(t('noApiKey'), 'error'); return; }
    locateBtn.textContent = '⏳';
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const data = await fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
          renderWeather(data);
        } catch (err) { showToast(err.message, 'error'); }
        finally { locateBtn.textContent = '📍'; }
      },
      () => { showToast('Location access denied', 'error'); locateBtn.textContent = '📍'; }
    );
  });
}

async function searchWeather() {
  const input = document.getElementById('weatherInput');
  const city = input?.value.trim();
  if (!city) { showToast('Please enter a city name', 'error'); return; }
  if (!getWeatherApiKey()) { showToast(t('noApiKey'), 'error'); return; }

  try {
    const data = await fetchWeatherByCity(city);
    renderWeather(data);
  } catch (err) { showToast(err.message, 'error'); }
}

// === CHAT ===
function initChatSection() {
  const sendBtn = document.getElementById('chatSendBtn');
  const textarea = document.getElementById('chatInput');

  sendBtn?.addEventListener('click', sendChatMessage);
  textarea?.addEventListener('keypress', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChatMessage(); }
  });
  textarea?.addEventListener('input', () => {
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
  });

  // Welcome message
  const msgs = document.getElementById('chatMessages');
  if (msgs && msgs.children.length <= 1) {
    addChatMessage(t('welcome'), 'bot');
  }
}

async function sendChatMessage() {
  const textarea = document.getElementById('chatInput');
  const msg = textarea?.value.trim();
  if (!msg) return;
  if (!getGeminiApiKey()) { showToast(t('noApiKey'), 'error'); return; }

  textarea.value = '';
  textarea.style.height = 'auto';
  addChatMessage(msg, 'user');
  showTypingIndicator(true);

  try {
    const reply = await chatWithGemini(msg);
    showTypingIndicator(false);
    addChatMessage(reply, 'bot');
  } catch (err) {
    showTypingIndicator(false);
    addChatMessage('Sorry, I encountered an error: ' + err.message, 'bot');
  }
}

function addChatMessage(text, sender) {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `chat-msg ${sender}`;
  div.innerHTML = sender === 'bot' ? formatAIResponse(text) : escapeHtml(text);
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function showTypingIndicator(show) {
  const indicator = document.getElementById('typingIndicator');
  if (indicator) indicator.classList.toggle('visible', show);
  if (show) {
    const container = document.getElementById('chatMessages');
    container.scrollTop = container.scrollHeight;
  }
}

// === TOAST ===
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 4000);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
