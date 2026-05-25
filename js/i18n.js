const translations = {
  en: {
    appName: "AgriMitra AI",
    tagline: "Your AI-Powered Agriculture & Environmental Assistant",
    heroDesc: "Analyze crops, detect diseases, get weather-smart farming advice, and chat with your personal farming assistant.",
    scanCrop: "Scan Crop", checkWeather: "Check Weather", askQuestion: "Ask a Question", settings: "Settings",
    qaCropTitle: "Crop Scanner", qaCropDesc: "Analyze plant diseases", qaWeatherTitle: "Weather Intel",
    qaWeatherDesc: "Smart farming forecast", qaChatTitle: "Farm Chat", qaChatDesc: "Ask anything about farming",
    qaEnvTitle: "Eco Guide", qaEnvDesc: "Sustainability tips",
    analyzerTitle: "Crop Analyzer", analyzerSubtitle: "Upload or capture a crop/leaf image for AI-powered disease detection",
    uploadText: "Drop image here or tap to upload", uploadHint: "Supports JPG, PNG • Max 10MB",
    captureBtn: "Camera", uploadBtn: "Gallery", analyzeBtn: "Analyze Crop",
    weatherTitle: "Weather Intelligence", weatherSubtitle: "Get weather-aware farming guidance for your location",
    searchPlaceholder: "Enter city name...", locateMe: "📍", searchBtn: "Search",
    chatTitle: "Farm Assistant", chatSubtitle: "Ask any farming question — crop care, pests, soil, irrigation, and more",
    chatPlaceholder: "Ask about farming...", sendBtn: "➤",
    settingsTitle: "Settings", settingsSubtitle: "Configure your AgriMitra AI experience",
    apiKeysTitle: "🔑 API Keys", geminiKeyLabel: "Google Gemini API Key",
    geminiKeyHint: "Get free key from aistudio.google.com", weatherKeyLabel: "OpenWeatherMap API Key",
    weatherKeyHint: "Get free key from openweathermap.org", saveKeys: "Save Keys",
    prefsTitle: "⚙️ Preferences", darkMode: "Dark Mode", langLabel: "Language",
    disclaimer: "⚠ This recommendation is AI-generated and may not fully replace expert agricultural advice. Consult local agriculture officers or certified experts for critical farming decisions.",
    analyzing: "Analyzing your crop image...", noApiKey: "Please set your API key in Settings first.",
    noImage: "Please upload or capture an image first.", weatherError: "Could not fetch weather data. Check your API key.",
    welcome: "Namaste! 🙏 I'm AgriMitra AI, your farming assistant. Ask me anything about crops, diseases, soil, irrigation, or sustainable farming!",
  },
  hi: {
    appName: "एग्रीमित्र AI",
    tagline: "आपका AI-संचालित कृषि एवं पर्यावरण सहायक",
    heroDesc: "फसलों का विश्लेषण करें, रोगों का पता लगाएं, मौसम-आधारित खेती की सलाह पाएं।",
    scanCrop: "फसल स्कैन", checkWeather: "मौसम जांचें", askQuestion: "सवाल पूछें", settings: "सेटिंग्स",
    qaCropTitle: "फसल स्कैनर", qaCropDesc: "पौधों के रोगों का विश्लेषण",
    qaWeatherTitle: "मौसम जानकारी", qaWeatherDesc: "स्मार्ट खेती पूर्वानुमान",
    qaChatTitle: "खेती चैट", qaChatDesc: "खेती के बारे में कुछ भी पूछें",
    qaEnvTitle: "इको गाइड", qaEnvDesc: "स्थिरता के सुझाव",
    analyzerTitle: "फसल विश्लेषक", analyzerSubtitle: "AI रोग पहचान के लिए फसल/पत्ती की तस्वीर अपलोड करें",
    uploadText: "यहाँ छवि डालें या अपलोड करें", uploadHint: "JPG, PNG • अधिकतम 10MB",
    captureBtn: "कैमरा", uploadBtn: "गैलरी", analyzeBtn: "फसल का विश्लेषण करें",
    weatherTitle: "मौसम जानकारी", weatherSubtitle: "अपने स्थान के लिए मौसम-आधारित खेती मार्गदर्शन प्राप्त करें",
    searchPlaceholder: "शहर का नाम दर्ज करें...", locateMe: "📍", searchBtn: "खोजें",
    chatTitle: "खेती सहायक", chatSubtitle: "खेती संबंधी कोई भी प्रश्न पूछें",
    chatPlaceholder: "खेती के बारे में पूछें...", sendBtn: "➤",
    settingsTitle: "सेटिंग्स", settingsSubtitle: "अपना एग्रीमित्र AI अनुभव कॉन्फ़िगर करें",
    apiKeysTitle: "🔑 API कुंजियाँ", geminiKeyLabel: "Google Gemini API कुंजी",
    geminiKeyHint: "aistudio.google.com से मुफ्त कुंजी प्राप्त करें", weatherKeyLabel: "OpenWeatherMap API कुंजी",
    weatherKeyHint: "openweathermap.org से मुफ्त कुंजी प्राप्त करें", saveKeys: "कुंजियाँ सहेजें",
    prefsTitle: "⚙️ प्राथमिकताएँ", darkMode: "डार्क मोड", langLabel: "भाषा",
    disclaimer: "⚠ यह सिफारिश AI-जनित है। गंभीर कृषि निर्णयों के लिए स्थानीय कृषि अधिकारियों से परामर्श करें।",
    analyzing: "आपकी फसल छवि का विश्लेषण हो रहा है...", noApiKey: "कृपया पहले सेटिंग्स में API कुंजी सेट करें।",
    noImage: "कृपया पहले एक छवि अपलोड करें।", weatherError: "मौसम डेटा प्राप्त नहीं हो सका।",
    welcome: "नमस्ते! 🙏 मैं एग्रीमित्र AI हूँ, आपका खेती सहायक। फसल, रोग, मिट्टी, सिंचाई या टिकाऊ खेती के बारे में कुछ भी पूछें!",
  },
  te: {
    appName: "అగ్రిమిత్ర AI",
    tagline: "మీ AI-ఆధారిత వ్యవసాయ & పర్యావరణ సహాయకుడు",
    heroDesc: "పంటలను విశ్లేషించండి, వ్యాధులను గుర్తించండి, వాతావరణ-ఆధారిత వ్యవసాయ సలహా పొందండి।",
    scanCrop: "పంట స్కాన్", checkWeather: "వాతావరణం", askQuestion: "ప్రశ్న అడగండి", settings: "సెట్టింగ్‌లు",
    qaCropTitle: "పంట స్కానర్", qaCropDesc: "మొక్కల వ్యాధి విశ్లేషణ",
    qaWeatherTitle: "వాతావరణ సమాచారం", qaWeatherDesc: "స్మార్ట్ వ్యవసాయ అంచనా",
    qaChatTitle: "వ్యవసాయ చాట్", qaChatDesc: "వ్యవసాయం గురించి ఏదైనా అడగండి",
    qaEnvTitle: "ఇకో గైడ్", qaEnvDesc: "సుస్థిరత చిట్కాలు",
    analyzerTitle: "పంట విశ్లేషకుడు", analyzerSubtitle: "AI వ్యాధి గుర్తింపు కోసం పంట/ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి",
    uploadText: "చిత్రాన్ని ఇక్కడ వదలండి లేదా అప్‌లోడ్ చేయండి", uploadHint: "JPG, PNG • గరిష్టంగా 10MB",
    captureBtn: "కెమెరా", uploadBtn: "గ్యాలరీ", analyzeBtn: "పంటను విశ్లేషించు",
    weatherTitle: "వాతావరణ సమాచారం", weatherSubtitle: "మీ ప్రాంతానికి వాతావరణ-ఆధారిత వ్యవసాయ మార్గదర్శకత్వం",
    searchPlaceholder: "నగరం పేరు నమోదు చేయండి...", locateMe: "📍", searchBtn: "వెతుకు",
    chatTitle: "వ్యవసాయ సహాయకుడు", chatSubtitle: "వ్యవసాయ సంబంధిత ఏదైనా ప్రశ్న అడగండి",
    chatPlaceholder: "వ్యవసాయం గురించి అడగండి...", sendBtn: "➤",
    settingsTitle: "సెట్టింగ్‌లు", settingsSubtitle: "మీ అగ్రిమిత్ర AI అనుభవాన్ని కాన్ఫిగర్ చేయండి",
    apiKeysTitle: "🔑 API కీలు", geminiKeyLabel: "Google Gemini API కీ",
    geminiKeyHint: "aistudio.google.com నుండి ఉచిత కీ పొందండి", weatherKeyLabel: "OpenWeatherMap API కీ",
    weatherKeyHint: "openweathermap.org నుండి ఉచిత కీ పొందండి", saveKeys: "కీలు సేవ్ చేయి",
    prefsTitle: "⚙️ ప్రాధాన్యతలు", darkMode: "డార్క్ మోడ్", langLabel: "భాష",
    disclaimer: "⚠ ఈ సిఫారసు AI-ఉత్పన్నం. తీవ్రమైన వ్యవసాయ నిర్ణయాలకు స్థానిక వ్యవసాయ అధికారులను సంప్రదించండి.",
    analyzing: "మీ పంట చిత్రాన్ని విశ్లేషిస్తోంది...", noApiKey: "దయచేసి ముందు సెట్టింగ్‌లలో API కీ సెట్ చేయండి.",
    noImage: "దయచేసి ముందు ఒక చిత్రాన్ని అప్‌లోడ్ చేయండి.", weatherError: "వాతావరణ డేటా పొందడం సాధ్యం కాలేదు.",
    welcome: "నమస్కారం! 🙏 నేను అగ్రిమిత్ర AI, మీ వ్యవసాయ సహాయకుడు. పంటలు, వ్యాధులు, నేల, నీటిపారుదల గురించి ఏదైనా అడగండి!",
  }
};

let currentLang = localStorage.getItem('agrimitra_lang') || 'en';

function t(key) {
  return (translations[currentLang] && translations[currentLang][key]) || translations.en[key] || key;
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('agrimitra_lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = t(key);
    } else {
      el.textContent = t(key);
    }
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

function getLanguage() { return currentLang; }
