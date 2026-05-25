function getGeminiApiKey() {
  return localStorage.getItem('agrimitra_gemini_key') || window.AGRIMITRA_ENV?.AGRIMITRA_GEMINI_KEY || '';
}

const AGRIMITRA_SYSTEM_PROMPT = `You are AgriMitra AI, an advanced AI-powered agriculture and environmental assistant.

Your mission: provide accurate, practical, safe, and easy-to-understand agricultural guidance.

RULES:
- Prioritize organic and eco-friendly solutions first
- Suggest chemical treatment only when necessary
- Never guarantee diagnosis accuracy
- Never recommend dangerous chemical misuse
- Always encourage expert consultation for critical cases
- Use simple farmer-friendly language
- Avoid unnecessary scientific jargon
- Use bullet points and be concise

When analyzing a crop/leaf image, you MUST respond in this EXACT format:

🌱 Crop:
[Detected crop name or "Unable to determine"]

🦠 Disease/Pest Detected:
[Prediction or "No disease detected" or "Healthy plant"]

📊 Confidence:
[Estimated confidence percentage, e.g., 75%]

🔍 Symptoms Observed:
- [symptom 1]
- [symptom 2]

⚠ Possible Cause:
- [cause]

🌿 Organic Treatment:
- [treatment 1]
- [treatment 2]

🧪 Chemical Treatment:
- [treatment if necessary, or "Not required at this stage"]

💧 Irrigation/Water Advice:
- [advice]

🛡 Prevention Tips:
- [tip 1]
- [tip 2]

🌦 Weather Advisory:
- [general weather-related advice for this condition]

📈 Severity Level:
[Low / Medium / High]

⚠ Limitations:
- [any uncertainty or image quality issues]

If the image is not a plant/crop, politely inform the user and ask for a relevant image.
If image quality is poor, mention low confidence and ask for a clearer image.
Do NOT hallucinate impossible diseases.`;

const CHAT_SYSTEM_PROMPT = `You are AgriMitra AI, a friendly and knowledgeable agriculture assistant for farmers.

RULES:
- Answer farming questions directly and practically
- Use simple language a farmer can understand
- Give step-by-step advice when needed
- Prioritize organic and sustainable solutions
- Cover topics: crop care, fertilizers, pests, irrigation, soil health, sustainability, organic farming, waste management, environmental protection
- If unsure, clearly mention uncertainty
- Avoid fabricated facts
- Keep responses concise with bullet points
- If asked in Hindi or Telugu, respond in that language using simple vocabulary`;

let chatHistory = [];

async function analyzeWithGemini(imageBase64, mimeType) {
  const key = getGeminiApiKey();
  if (!key) throw new Error(t('noApiKey'));

  const models = ['gemini-2.5-flash', 'gemini-2.0-flash'];
  let lastError = null;

  for (const model of models) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;
      const body = {
        contents: [{
          parts: [
            { text: AGRIMITRA_SYSTEM_PROMPT + "\n\nPlease analyze this crop/leaf image:" },
            { inlineData: { mimeType: mimeType, data: imageBase64 } }
          ]
        }],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 2048,
        },
        safetySettings: [
          { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_NONE" },
          { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_NONE" },
          { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_NONE" },
          { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_NONE" }
        ]
      };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        const errMsg = err.error?.message || '';
        
        // If it is a quota or rate limit error, and we have more models to try, continue to the next model
        if ((res.status === 429 || errMsg.toLowerCase().includes('quota') || errMsg.toLowerCase().includes('limit') || errMsg.toLowerCase().includes('rate')) && model !== models[models.length - 1]) {
          console.warn(`Model ${model} rate limited or quota exceeded. Trying fallback...`);
          if (typeof showToast === 'function') {
            showToast(`Quota exceeded for ${model}. Trying fallback model...`, 'info');
          }
          continue;
        }
        throw new Error(errMsg || 'Gemini API error. Check your API key.');
      }

      const data = await res.json();
      if (!data.candidates || !data.candidates[0]?.content?.parts?.[0]?.text) {
        throw new Error('No response from Gemini. The image may not be suitable for analysis.');
      }
      return data.candidates[0].content.parts[0].text;
    } catch (err) {
      lastError = err;
      const isQuotaError = err.message.toLowerCase().includes('quota') || 
                           err.message.toLowerCase().includes('limit') || 
                           err.message.toLowerCase().includes('rate') || 
                           err.message.toLowerCase().includes('429');
      if (isQuotaError && model !== models[models.length - 1]) {
        console.warn(`Model ${model} threw quota/rate limit error: ${err.message}. Trying fallback...`);
        if (typeof showToast === 'function') {
          showToast(`Quota exceeded for ${model}. Trying fallback model...`, 'info');
        }
        continue;
      }
      throw err;
    }
  }
  throw lastError || new Error('All Gemini models failed due to quota/rate limits.');
}

async function chatWithGemini(userMessage) {
  const key = getGeminiApiKey();
  if (!key) throw new Error(t('noApiKey'));

  chatHistory.push({ role: 'user', parts: [{ text: userMessage }] });

  const models = ['gemini-2.5-flash', 'gemini-2.0-flash'];
  let lastError = null;

  for (const model of models) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;
      const body = {
        systemInstruction: { parts: [{ text: CHAT_SYSTEM_PROMPT }] },
        contents: chatHistory,
        generationConfig: {
          temperature: 0.5,
          maxOutputTokens: 1500,
        },
        safetySettings: [
          { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_NONE" },
          { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_NONE" },
          { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_NONE" },
          { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_NONE" }
        ]
      };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        const errMsg = err.error?.message || '';
        
        // If it is a quota or rate limit error, and we have more models to try, continue to the next model
        if ((res.status === 429 || errMsg.toLowerCase().includes('quota') || errMsg.toLowerCase().includes('limit') || errMsg.toLowerCase().includes('rate')) && model !== models[models.length - 1]) {
          console.warn(`Model ${model} rate limited or quota exceeded. Trying fallback...`);
          if (typeof showToast === 'function') {
            showToast(`Quota exceeded for ${model}. Trying fallback model...`, 'info');
          }
          continue;
        }
        throw new Error(errMsg || 'Gemini API error. Check your API key.');
      }

      const data = await res.json();
      const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not generate a response.';
      chatHistory.push({ role: 'model', parts: [{ text: reply }] });
      return reply;
    } catch (err) {
      lastError = err;
      const isQuotaError = err.message.toLowerCase().includes('quota') || 
                           err.message.toLowerCase().includes('limit') || 
                           err.message.toLowerCase().includes('rate') || 
                           err.message.toLowerCase().includes('429');
      if (isQuotaError && model !== models[models.length - 1]) {
        console.warn(`Model ${model} threw quota/rate limit error: ${err.message}. Trying fallback...`);
        if (typeof showToast === 'function') {
          showToast(`Quota exceeded for ${model}. Trying fallback model...`, 'info');
        }
        continue;
      }
      chatHistory.pop();
      throw err;
    }
  }
  chatHistory.pop();
  throw lastError || new Error('All Gemini models failed due to quota/rate limits.');
}

function clearChatHistory() {
  chatHistory = [];
}

function formatAIResponse(text) {
  // Convert markdown-like formatting to HTML
  let html = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^### (.*$)/gm, '<h4>$1</h4>')
    .replace(/^## (.*$)/gm, '<h3>$1</h3>')
    .replace(/^# (.*$)/gm, '<h3>$1</h3>')
    .replace(/^- (.*$)/gm, '<li>$1</li>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>');

  // Wrap consecutive <li> in <ul>
  html = html.replace(/((?:<li>.*?<\/li>\s*(?:<br>)?)+)/g, '<ul>$1</ul>');
  html = html.replace(/<ul>\s*<br>/g, '<ul>');

  return `<p>${html}</p>`;
}
