import express from 'express';
import cors from 'cors';
import fs from 'fs';
import crypto from 'crypto';
import path from 'path';
import { fileURLToPath } from 'url';
import { ROLES, ROLE_CATEGORIES, ALIASES, BANK, RES } from './data.js';

const app = express();
app.use(cors(), express.json());

const F = 'data.json';
const db = fs.existsSync(F) ? JSON.parse(fs.readFileSync(F, 'utf8')) : { users: {}, sessions: {} };
const save = () => fs.writeFileSync(F, JSON.stringify(db, null, 2));
const hash = (p) => crypto.createHash('sha256').update(p).digest('hex');

const blank = (n) => ({
  name: n,
  passportId: 'NX-' + Math.floor(100000 + Math.random() * 900000),
  education: '',
  goal: '',
  lang: 'en',
  skills: {},
  newSkills: [],
  journeys: 0,
  history: [],
  assessments: [],
  done: {},
  agentLogs: [],
});

const auth = (q, s, n) => {
  const token = (q.headers.authorization || '').replace('Bearer ', '');
  const u = db.sessions[token];
  if (!u || !db.users[u]) return s.status(401).json({ error: 'Please log in' });
  q.u = db.users[u];
  const p = q.u.profile;
  p.newSkills = p.newSkills || [];
  p.skills = p.skills || {};
  p.assessments = p.assessments || [];
  p.done = p.done || {};
  p.agentLogs = p.agentLogs || [];
  if (!p.passportId) p.passportId = 'NX-' + Math.floor(100000 + Math.random() * 900000);
  n();
};

function logAgent(p, agent, action, detail) {
  p.agentLogs = [
    { t: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }), agent, action, detail },
    ...(p.agentLogs || []).slice(0, 14),
  ];
}

app.post('/api/signup', (q, s) => {
  const { name, email, password } = q.body || {};
  if (!email || !password || password.length < 6) {
    return s.status(400).json({ error: 'Use a valid email and a password of 6+ characters' });
  }
  if (db.users[email]) return s.status(400).json({ error: 'Account already exists. Please log in.' });
  db.users[email] = { email, pw: hash(password), profile: blank(name || 'Innovator') };
  const t = crypto.randomUUID();
  db.sessions[t] = email;
  save();
  s.json({ token: t, profile: db.users[email].profile });
});

app.post('/api/login', (q, s) => {
  const { email, password } = q.body || {};
  const u = db.users[email];
  if (!u || u.pw !== hash(password || '')) {
    return s.status(401).json({ error: 'Wrong email or password' });
  }
  const t = crypto.randomUUID();
  db.sessions[t] = u.email;
  save();
  s.json({ token: t, profile: u.profile });
});

app.get('/api/me', auth, (q, s) => s.json({ profile: q.u.profile }));

// Multilingual Audio Stream (English, Hindi, Kannada, Telugu, Tamil, Malayalam)
app.get('/api/tts', async (q, s) => {
  try {
    const lang = String(q.query.lang || 'en').slice(0, 2).toLowerCase();
    const rawText = String(q.query.text || '').trim();
    if (!rawText) return s.status(400).end();

    const chunks = rawText
      .match(/[^.!?।]+[.!?।]*|.{1,180}/g)
      ?.map((c) => c.trim())
      .filter(Boolean) || [rawText.slice(0, 180)];

    const audioBuffers = [];
    for (const chunk of chunks) {
      const ttsUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=${encodeURIComponent(
        lang
      )}&q=${encodeURIComponent(chunk)}`;
      const r = await fetch(ttsUrl, {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
          Referer: 'https://translate.google.com/',
        },
      });
      if (!r.ok) return s.status(502).end();
      audioBuffers.push(Buffer.from(await r.arrayBuffer()));
    }

    s.setHeader('Content-Type', 'audio/mpeg');
    s.setHeader('Cache-Control', 'no-store');
    s.send(Buffer.concat(audioBuffers));
  } catch (err) {
    console.error('TTS error:', err);
    s.status(500).end();
  }
});

const level = (n) => (n >= 0.8 ? 'Advanced' : n >= 0.5 ? 'Intermediate' : 'Beginner');

const T = {
  en: [
    "Hi {n}! I'm Agent 1, your NEXORA Skill Discovery guide. What are you currently studying or working on?",
    "Got it! Which technical, digital, or practical skills do you already use? (e.g., Python, Excel, SQL, React, Generative AI…)",
    "Great! Out of our 32 career tracks, what role would you love to prepare for? (e.g., AI Engineer, Data Analyst, Digital Operations Associate, Full-Stack Web Developer)",
    "Awesome. Have you built any projects, reports, or practical work recently?",
    "All mapped! I'm handing your profile to Agent 2 (Verification Engine) to verify your skills."
  ],
  hi: [
    "नमस्ते {n}! मैं एजेंट 1 हूँ, आपका NEXORA स्किल डिस्कवरी गाइड। अभी आप क्या पढ़ रहे हैं या क्या काम कर रहे हैं?",
    "बहुत बढ़िया! आप कौन-से स्किल्स पहले से जानते हैं? (जैसे Python, SQL, Excel, Generative AI…)",
    "अच्छा! हमारे 32 करियर विकल्पों में से आप किस जॉब रोल की तैयारी करना चाहते हैं?",
    "शानदार। क्या आपने हाल ही में कोई प्रोजेक्ट या प्रैक्टिकल काम किया है?",
    "सब सेव हो गया है! अब मैं आपकी प्रोफ़ाइल एजेंट 2 (टेस्टिंग एजेंट) को भेज रहा हूँ।"
  ],
  kn: [
    "ನಮಸ್ಕಾರ {n}! ನಾನು ಏಜೆಂಟ್ 1, ನಿಮ್ಮ NEXORA ಕೌಶಲ್ಯ ಮಾರ್ಗದರ್ಶಿ. ಈಗ ನೀವು ಏನು ಓದುತ್ತಿದ್ದೀರಿ ಅಥವಾ ಏನು ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದೀರಿ?",
    "ಚೆನ್ನಾಗಿದೆ! ನಿಮಗೆ ಈಗಾಗಲೇ ಯಾವ ಕೌಶಲ್ಯಗಳು ಗೊತ್ತು? (ಉದಾ: Python, SQL, Excel, Generative AI…)",
    "ಉತ್ತಮ! ನಮ್ಮ 32 ವೃತ್ತಿ ಮಾರ್ಗಗಳಲ್ಲಿ ನೀವು ಯಾವ ಉದ್ಯೋಗಕ್ಕೆ ತಯಾರಾಗಲು ಬಯಸುತ್ತೀರಿ?",
    "ಅದ್ಭುತ. ಇತ್ತೀಚೆಗೆ ನೀವು ಯಾವುದಾದರೂ ಪ್ರಾಜೆಕ್ಟ್ ಮಾಡಿದ್ದೀರಾ?",
    "ಎಲ್ಲವೂ ದಾಖಲಾಗಿದೆ! ಈಗ ನಿಮ್ಮ ಕೌಶಲ್ಯಗಳನ್ನು ಪರೀಕ್ಷಿಸಲು ಏಜೆಂಟ್ 2 ಗೆ ಕಳುಹಿಸುತ್ತಿದ್ದೇನೆ."
  ],
  te: [
    "నమస్తే {n}! నేను ఏజెంట్ 1, మీ NEXORA స్కిల్ డిస్కవరీ గైడ్‌ని. ప్రస్తుతం మీరు ఏమి చదువుతున్నారు లేదా ఏ పని చేస్తున్నారు?",
    "బాగుంది! మీకు ఇప్పటికే ఏ నైపుణ్యాలు తెలుసు? (ఉదా: Python, SQL, Excel, Generative AI…)",
    "మంచిది! మా 32 కెరీర్ ట్రాక్‌లలో మీరు ఏ ఉద్యోగం కోసం సిద్ధం కావాలనుకుంటున్నారు?",
    "అద్భుతం. ఇటీవల మీరు ఏదైనా ప్రాజెక్ట్ నిర్మించారా లేదా ప్రాక్టీస్ చేశారా?",
    "అన్నీ సేవ్ అయ్యాయి! ఇప్పుడు మీ నైపుణ్యాలను పరీక్షించడానికి ఏజెంట్ 2 కి పంపుతున్నాను."
  ],
  ta: [
    "வணக்கம் {n}! நான் ஏஜென்ட் 1, உங்கள் NEXORA திறன் வழிகாட்டி. இப்போது நீங்கள் என்ன படிக்கிறீர்கள் அல்லது என்ன வேலை செய்கிறீர்கள்?",
    "நல்லது! உங்களுக்கு ஏற்கனவே எந்த திறன்கள் தெரியும்? (எ.கா: Python, SQL, Excel, Generative AI…)",
    "சிறப்பு! எங்கள் 32 வேலை வாய்ப்புகளில் எந்த துறைக்கு தயாராக விரும்புகிறீர்கள்?",
    "அருமை. சமீபத்தில் ஏதேனும் ப்ராஜெக்ட் செய்தீர்களா?",
    "அனைத்தும் சேமிக்கப்பட்டது! இப்போது உங்கள் திறன்களை சோதிக்க ஏஜென்ட் 2-க்கு அனுப்புகிறேன்."
  ],
  ml: [
    "നമസ്കാരം {n}! ഞാൻ ഏജന്റ് 1, നിങ്ങളുടെ NEXORA സ്കിൽ ഗൈഡ്. ഇപ്പോൾ നിങ്ങൾ എന്താണ് പഠിക്കുന്നത് അല്ലെങ്കിൽ എന്ത് ജോലിയാണ് ചെയ്യുന്നത്?",
    "നന്നായി! നിങ്ങൾക്ക് ഇതിനകം ഏതൊക്കെ കഴിവുകൾ അറിയാം? (ഉദാ: Python, SQL, Excel, Generative AI…)",
    "മികച്ചത്! ഞങ്ങളുടെ 32 കരിയർ ട്രാക്കുകളിൽ ഏത് ജോലിക്കാണ് നിങ്ങൾ തയ്യാറെടുക്കാൻ ആഗ്രഹിക്കുന്നത്?",
    "കൊള്ളാം. അടുത്തിടെ എന്തെങ്കിലും പ്രോജക്റ്റ് ചെയ്തിട്ടുണ്ടോ?",
    "എല്ലാം സേവ് ചെയ്തു! ഇനി നിങ്ങളുടെ കഴിവുകൾ പരിശോധിക്കാൻ ഏജന്റ് 2-ലേക്ക് അയക്കുന്നു."
  ]
};

const R = {
  en: [
    "Welcome back {n}! Tell me which new skills you learned or practiced recently so I can queue them for verification.",
    "Has your target job role changed, or do you want to keep aiming for {g}?",
    "Updated! I've queued your newly added skills for Agent 2 so you can verify them right away."
  ],
  hi: [
    "वापसी पर स्वागत है {n}! बताइए आपने कौन-से नए स्किल्स सीखे हैं ताकि हम उनका टेस्ट कर सकें।",
    "क्या आपका लक्ष्य जॉब रोल बदला है, या आप {g} पर ही फोकस रखना चाहते हैं?",
    "अपडेट हो गया! मैंने आपके नए स्किल्स को एजेंट 2 के टेस्ट के लिए तैयार कर दिया है।"
  ],
  kn: [
    "ಮತ್ತೆ ಸ್ವಾಗತ {n}! ನೀವು ಹೊಸದಾಗಿ ಕಲಿತ ಕೌಶಲ್ಯಗಳು ಯಾವುವು ಎಂದು ಹೇಳಿ.",
    "ನಿಮ್ಮ ಗುರಿ ಉದ್ಯೋಗ ಬದಲಾಗಿದೆಯೇ, ಅಥವಾ {g} ಮುಂದುವರಿಸಬೇಕೇ?",
    "ನವೀಕರಿಸಲಾಗಿದೆ! ನಿಮ್ಮ ಹೊಸ ಕೌಶಲ್ಯಗಳನ್ನು ಏಜೆಂಟ್ 2 ಪರೀಕ್ಷೆಗೆ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ."
  ],
  te: [
    "తిరిగి స్వాగతం {n}! మీరు కొత్తగా నేర్చుకున్న నైపుణ్యాలు ఏమిటో చెప్పండి.",
    "మీ లక్ష్య ఉద్యోగం మారిందా, లేదా {g} కోసమే కొనసాగుతారా?",
    "అప్‌డేట్ అయింది! మీ కొత్త నైపుణ్యాలను ఏజెంట్ 2 పరీక్ష కోసం సిద్ధం చేశాను."
  ],
  ta: [
    "மீண்டும் வரவேற்கிறோம் {n}! புதிதாக கற்ற திறன்களை சொல்லுங்கள்.",
    "உங்கள் இலக்கு வேலை மாறியதா, அல்லது {g} தொடரலாமா?",
    "புதுப்பிக்கப்பட்டது! புதிய திறன்களை ஏஜென்ட் 2 சோதனைக்கு அனுப்பியுள்ளேன்."
  ],
  ml: [
    "വീണ്ടും സ്വാഗതം {n}! പുതുതായി പഠിച്ച കഴിവുകൾ ഏതൊക്കെയാണെന്ന് പറയൂ.",
    "നിങ്ങളുടെ ലക്ഷ്യ ജോലി മാറിയോ, അതോ {g} തുടരണോ?",
    "പുതുക്കി! പുതിയ കഴിവുകൾ ഏജന്റ് 2 ടെസ്റ്റിനായി തയ്യാറാക്കിയിട്ടുണ്ട്."
  ]
};

function extract(p, text) {
  const t = text.toLowerCase();
  const addedNow = [];
  for (const k in ALIASES) {
    if (t.includes(k)) {
      const s = ALIASES[k];
      if (!p.skills[s]) {
        p.skills[s] = { level: 'Beginner', score: 0, verified: false };
        addedNow.push(s);
      }
    }
  }
  if (addedNow.length) {
    p.newSkills = Array.from(new Set([...(p.newSkills || []), ...addedNow]));
  }
  for (const r in ROLES) {
    if (
      t.includes(r.toLowerCase()) ||
      (r === 'AI Engineer' && /\bai\b/.test(t)) ||
      (r === 'Data Analyst' && t.includes('data')) ||
      (r === 'Digital Operations Associate' && (t.includes('operations') || t.includes('ops'))) ||
      (r === 'Full-Stack Web Developer' && (t.includes('web') || t.includes('full stack') || t.includes('fullstack')))
    ) {
      p.goal = r;
    }
  }
  return addedNow;
}

async function llm(sys, msgs) {
  if (!process.env.LLM_API_KEY) return null;
  try {
    const r = await fetch(process.env.LLM_BASE_URL + '/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + process.env.LLM_API_KEY,
      },
      body: JSON.stringify({
        model: process.env.LLM_MODEL,
        messages: [{ role: 'system', content: sys }, ...msgs],
      }),
    });
    const j = await r.json();
    return j.choices?.[0]?.message?.content || null;
  } catch {
    return null;
  }
}

app.post('/api/agent/discover', auth, async (q, s) => {
  try {
    const p = q.u.profile;
    const { text = '', step = 0, lang = 'en' } = q.body || {};
    const L = T[lang] ? lang : 'en';
    p.lang = L;

    const isEditMode = p.journeys > 0;
    const script = isEditMode ? R[L] : T[L];
    let newlyDetected = [];

    if (text && text.trim()) {
      newlyDetected = extract(p, text);
      p.history.push({ t: Date.now(), text });
      if (!isEditMode && step === 0) p.education = text;
      if (newlyDetected.length) {
        logAgent(p, 'Agent 1 · Discovery', 'Extracted Skills', `Detected ${newlyDetected.join(', ')} via ${L.toUpperCase()} NLP`);
      }
    }

    const idx = Math.min(step, script.length - 1);
    let reply = script[idx]
      .replace('{n}', p.name)
      .replace('{g}', p.goal || 'AI Engineer');

    const ai =
      text &&
      (await llm(
        `You are Agent 1 (Multilingual Skill Discovery Agent) in NEXORA. Reply warmly in language code "${L}" in 1-2 short sentences. Acknowledge extracted skills (${JSON.stringify(Object.keys(p.skills))}) and ask the next natural discovery question.`,
        [{ role: 'user', content: text }]
      ));

    if (ai && step > 0 && step < script.length - 1) reply = ai;

    const done = step >= script.length - 1;
    if (done) {
      p.journeys = (p.journeys || 0) + 1;
      if (!p.goal) p.goal = 'AI Engineer';
      logAgent(p, 'Agent 1 → Agent 2', 'Handoff Dispatched', `Queued ${Object.keys(p.skills).length} skills for practical verification`);
    }

    save();
    s.json({
      reply,
      done,
      isEditMode,
      newlyDetected,
      profile: p,
    });
  } catch (err) {
    console.error('Discover error:', err);
    s.status(500).json({ error: 'Agent 1 encountered an issue. Please retry.' });
  }
});

app.post('/api/agent/quiz', auth, (q, s) => {
  try {
    const p = q.u.profile;
    const { mode = 'all', topic = 'Random', count = 5 } = q.body || {};
    const targetCount = [3, 5, 10].includes(Number(count)) ? Number(count) : 5;

    let poolSkills = Object.keys(p.skills);
    if (!poolSkills.length) {
      return s.status(400).json({ error: 'Talk to Agent 1 first so we know which skills to test.' });
    }

    if (mode === 'new') {
      const unverified = Object.keys(p.skills).filter((k) => !p.skills[k].verified);
      if (unverified.length) {
        poolSkills = unverified;
      } else if (p.newSkills?.length) {
        poolSkills = p.newSkills;
      }
    } else if (topic && topic !== 'Random' && BANK[topic]) {
      poolSkills = [topic];
    }

    let rawPool = [];
    for (const k of poolSkills) {
      const items = (BANK[k] || []).map((x) => ({
        skill: k,
        q: x[0],
        o: x[1],
        a: x[2],
      }));
      rawPool.push(...items);
    }

    if (!rawPool.length) {
      for (const k of Object.keys(BANK).slice(0, 3)) {
        rawPool.push(
          ...BANK[k].map((x) => ({ skill: k, q: x[0], o: x[1], a: x[2] }))
        );
      }
    }

    const selected = rawPool
      .sort(() => Math.random() - 0.5)
      .slice(0, targetCount)
      .map((x, i) => {
        const idx = x.o.map((_, j) => j).sort(() => Math.random() - 0.5);
        return {
          id: i,
          skill: x.skill,
          q: x.q,
          o: idx.map((j) => x.o[j]),
          a: idx.indexOf(x.a),
        };
      });

    logAgent(p, 'Agent 2 · Assessment', 'Synthesized Test', `Generated ${selected.length} non-repeating questions for [${poolSkills.join(', ')}]`);
    save();

    s.json({
      questions: selected,
      meta: { mode, topic, requestedCount: targetCount, actualCount: selected.length },
    });
  } catch (err) {
    console.error('Quiz error:', err);
    s.status(500).json({ error: 'Agent 2 could not generate questions.' });
  }
});

app.post('/api/agent/grade', auth, (q, s) => {
  try {
    const p = q.u.profile;
    const results = q.body?.results || [];
    if (!results.length) return s.status(400).json({ error: 'No answers submitted.' });

    const by = {};
    for (const r of results) {
      by[r.skill] = by[r.skill] || [0, 0];
      by[r.skill][1]++;
      if (r.correct) by[r.skill][0]++;
    }

    const rep = [];
    for (const k in by) {
      const sc = by[k][0] / by[k][1];
      p.skills[k] = {
        level: level(sc),
        score: Math.round(sc * 100),
        verified: true,
      };
      rep.push({
        skill: k,
        right: by[k][0],
        total: by[k][1],
        score: Math.round(sc * 100),
        level: level(sc),
      });
    }

    p.newSkills = (p.newSkills || []).filter((k) => !by[k]);

    const all = rep.reduce((a, r) => a + r.right, 0);
    const tot = rep.reduce((a, r) => a + r.total, 0);
    const ov = level(tot ? all / tot : 0);

    const record = {
      t: Date.now(),
      right: all,
      total: tot,
      accuracy: tot ? Math.round((all / tot) * 100) : 0,
      overall: ov,
      rep,
    };
    p.assessments.push(record);
    logAgent(p, 'Agent 2 → Agents 3–6', 'Verified Mastery', `Scored ${record.accuracy}% (${ov}); updated Skill Graph & Passport`);
    save();

    s.json({ report: record, profile: p });
  } catch (err) {
    console.error('Grade error:', err);
    s.status(500).json({ error: 'Grading failed.' });
  }
});

app.get('/api/agent/plan', auth, (q, s) => {
  try {
    const p = q.u.profile;
    const goal = p.goal && ROLES[p.goal] ? p.goal : 'AI Engineer';
    const req = ROLES[goal];

    const nodes = req.map((k, idx) => {
      const sk = p.skills[k];
      const targetScore = Math.max(70, 95 - idx * 4);
      const userScore = sk ? (sk.verified ? sk.score : 35) : 0;
      return {
        skill: k,
        has: !!sk,
        verified: !!sk?.verified,
        level: sk?.level || 'Missing',
        score: userScore,
        industryBenchmark: targetScore,
        done: !!p.done[k],
      };
    });

    const gaps = nodes
      .filter((n) => !n.has || n.level === 'Beginner')
      .map((n) => n.skill);

    const have = nodes.filter((n) => n.has && n.level !== 'Beginner').length;

    const readiness = Math.round(
      (nodes.reduce(
        (a, n) =>
          a +
          (n.level === 'Advanced'
            ? 1
            : n.level === 'Intermediate'
            ? 0.72
            : n.level === 'Beginner'
            ? 0.35
            : 0),
        0
      ) /
        nodes.length) *
        100
    );

    // Inclusive Best-Fit Career Matcher across all 32 roles
    const bestFits = Object.entries(ROLES)
      .map(([roleName, reqSkills]) => {
        const matched = reqSkills.filter((sk) => p.skills[sk]);
        const fitPct = Math.round((matched.length / reqSkills.length) * 100);
        return { role: roleName, fit: fitPct, matchedCount: matched.length, totalReq: reqSkills.length };
      })
      .sort((a, b) => b.fit - a.fit)
      .slice(0, 4);

    const week = gaps.map((k, i) => ({
      week: i + 1,
      skill: k,
      priority: i === 0 ? 'Critical' : i < 3 ? 'High' : 'Core',
      goal: `Master ${k} fundamentals (5 hrs) & complete hands-on lab`,
      resource: RES[k] || 'https://www.freecodecamp.org',
      done: !!p.done[k],
      project: `Build & deploy a verified ${k} portfolio micro-project`,
    }));

    const industry = req.map((k, i) => ({
      skill: k,
      demand: Math.max(68, 97 - i * 4),
      userScore: p.skills[k]?.verified ? p.skills[k].score : p.skills[k] ? 30 : 0,
    }));

    const unverifiedSkills = Object.keys(p.skills).filter((k) => !p.skills[k].verified);

    // Blind Merit-Based Employer Talent Pool (for Employer Mode Demo)
    const allUsers = Object.values(db.users || {});
    const talentPool = allUsers
      .filter((u) => Object.keys(u.profile?.skills || {}).length > 0)
      .map((u) => {
        const pr = u.profile;
        const verifiedEntries = Object.entries(pr.skills || {}).filter(([, v]) => v.verified);
        const avgScore = verifiedEntries.length
          ? Math.round(verifiedEntries.reduce((acc, [, v]) => acc + v.score, 0) / verifiedEntries.length)
          : 40;
        return {
          passportId: pr.passportId || 'NX-884120',
          goal: pr.goal || 'AI Engineer',
          verifiedSkills: Object.entries(pr.skills || {}).map(([sk, v]) => ({
            skill: sk,
            level: v.level,
            score: v.score,
            verified: v.verified,
          })),
          meritScore: avgScore,
          isCurrentUser: pr.passportId === p.passportId,
        };
      })
      .sort((a, b) => b.meritScore - a.meritScore);

    s.json({
      goal,
      roles: Object.keys(ROLES),
      roleCategories: ROLE_CATEGORIES,
      allTopics: Object.keys(BANK),
      nodes,
      gaps,
      unverifiedSkills,
      readiness,
      week,
      industry,
      bestFits,
      talentPool,
      alignment: Math.round((have / req.length) * 100),
      agents: [
        { id: 'A1', name: 'Skill Discovery Agent', role: 'Multilingual NLP & Voice Extraction', status: p.journeys > 0 ? 'Synced' : 'Standby', metric: `${Object.keys(p.skills).length} skills mapped` },
        { id: 'A2', name: 'Assessment Agent', role: 'Dynamic Question Synthesis & Grading', status: p.assessments.length ? 'Verified' : 'Ready', metric: `${p.assessments.length} tests logged` },
        { id: 'A3', name: 'Skill Graph Agent', role: 'Dependency Topology & Mastery Nodes', status: p.journeys > 0 ? 'Active' : 'Standby', metric: `${nodes.length} graph nodes` },
        { id: 'A4', name: 'Industry Intel Agent', role: '32-Role Market Demand Benchmark', status: 'Active', metric: `32 career tracks live` },
        { id: 'A5', name: 'Skill Gap Agent', role: 'Deficit Detection & Priority Ranking', status: p.journeys > 0 ? 'Active' : 'Standby', metric: `${gaps.length} gaps detected` },
        { id: 'A6', name: 'Adaptive Roadmap Agent', role: 'Weekly Curriculum & Project Planner', status: week.length ? 'Active' : 'Standby', metric: `${week.length} sprint weeks` },
      ],
    });
  } catch (err) {
    console.error('Plan error:', err);
    s.status(500).json({ error: 'Could not compute multi-agent workforce plan.' });
  }
});

app.post('/api/goal', auth, (q, s) => {
  if (ROLES[q.body?.goal]) {
    q.u.profile.goal = q.body.goal;
    logAgent(q.u.profile, 'Agent 4 · Industry Intel', 'Target Role Switched', `Recalibrated benchmarks for ${q.body.goal}`);
    save();
  }
  s.json({ profile: q.u.profile });
});

app.post('/api/progress', auth, (q, s) => {
  q.u.profile.done[q.body?.skill] = !!q.body?.done;
  save();
  s.json({ profile: q.u.profile });
});

const D = path.join(path.dirname(fileURLToPath(import.meta.url)), '../dist');
if (fs.existsSync(D)) {
  app.use(express.static(D));
  app.get(/^\/(?!api).*/, (q, s) => s.sendFile(path.join(D, 'index.html')));
}

app.listen(process.env.PORT || 3000, () =>
  console.log('NEXORA Multi-Agent Engine running on port', process.env.PORT || 3000)
);