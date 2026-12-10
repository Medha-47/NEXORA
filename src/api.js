let token = localStorage.getItem('nx_token') || '';
export const setToken = (t) => {
  token = t;
  t ? localStorage.setItem('nx_token', t) : localStorage.removeItem('nx_token');
};
export const hasToken = () => !!token;

export async function api(path, body) {
  const r = await fetch('/api' + path, {
    method: body !== undefined ? 'POST' : 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'Server error (' + r.status + ')');
  return d;
}

export const LANGS = [
  { c: 'en', n: 'English', native: 'English', v: 'en-IN', tts: 'en' },
  { c: 'hi', n: 'Hindi', native: 'हिन्दी', v: 'hi-IN', tts: 'hi' },
  { c: 'kn', n: 'Kannada', native: 'ಕನ್ನಡ', v: 'kn-IN', tts: 'kn' },
  { c: 'te', n: 'Telugu', native: 'తెలుగు', v: 'te-IN', tts: 'te' },
  { c: 'ta', n: 'Tamil', native: 'தமிழ்', v: 'ta-IN', tts: 'ta' },
  { c: 'ml', n: 'Malayalam', native: 'മലയാളം', v: 'ml-IN', tts: 'ml' },
];

let activeAudio = null;

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

export function stopSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.src = '';
    activeAudio = null;
  }
}

export function speak(text, langCode = 'en-IN') {
  if (!text) return;
  stopSpeech();

  const short = langCode.slice(0, 2).toLowerCase();
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
  const voices = synth ? synth.getVoices() : [];

  const exactVoice = voices.find((x) =>
    x.lang.replace('_', '-').toLowerCase().startsWith(short)
  );

  if (short === 'en' && synth) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-IN';
    if (exactVoice) u.voice = exactVoice;
    u.rate = 0.98;
    synth.speak(u);
    return;
  }

  // Indian languages (hi, kn, te, ta, ml): stream native MP3 directly so it NEVER falls back to English
  const url = `/api/tts?lang=${encodeURIComponent(short)}&text=${encodeURIComponent(text)}`;
  activeAudio = new Audio(url);
  activeAudio.play().catch(() => {
    if (synth && exactVoice) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = langCode;
      u.voice = exactVoice;
      synth.speak(u);
    }
  });
}

export function listen(langCode, cb, end) {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) {
    alert('Voice input requires Chrome or Edge. You can type your response below.');
    if (end) end();
    return null;
  }
  const r = new R();
  r.lang = langCode || 'en-IN';
  r.interimResults = false;
  r.maxAlternatives = 1;
  r.onresult = (e) => {
    const transcript = e.results?.[0]?.[0]?.transcript || '';
    if (transcript) cb(transcript);
  };
  r.onerror = () => {
    if (end) end();
  };
  r.onend = () => {
    if (end) end();
  };
  r.start();
  return r;
}