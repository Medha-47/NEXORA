import { useState, useEffect, useRef } from 'react';
import { api, setToken, hasToken, LANGS, speak, listen, stopSpeech } from './api.js';
import { Globe, useTilt } from './fx.jsx';

const AGENT_PIPELINE = [
  { id: 'A1', name: 'Discovery', desc: 'Voice & NLP' },
  { id: 'A2', name: 'Assessment', desc: 'Skill Verification' },
  { id: 'A3', name: 'Skill Graph', desc: 'Topology Map' },
  { id: 'A4', name: 'Market Intel', desc: '36 Career Tracks' },
  { id: 'A5', name: 'Gap Engine', desc: 'Priority Ranking' },
  { id: 'A6', name: 'Roadmap', desc: 'Sprint Planner' },
];

const DOMAINS = [
  'Commerce & CA',
  'Banking & Finance',
  'Electrical & ECE',
  'Mechanical & Civil',
  'AI & Data Science',
  'Software & Cloud',
];

const SkillGraph = ({ nodes = [] }) => {
  const [selected, setSelected] = useState(null);
  const activeNode = nodes.find((n) => n.skill === selected) || nodes[0];
  const stepX = 165;
  const w = Math.max(nodes.length * stepX + 40, 560);

  return (
    <div>
      <div className="scroll">
        <svg viewBox={`0 0 ${w} 195`} width={w} height="195" role="img" aria-label="Interactive skill graph">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#9ca3af" />
            </marker>
            <marker id="arrowOn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f4c5c" />
            </marker>
          </defs>
          {nodes.map((n, i) =>
            i > 0 ? (
              <line
                key={'l' + i}
                x1={(i - 1) * stepX + 120}
                y1="86"
                x2={i * stepX + 38}
                y2="86"
                className={nodes[i - 1].has ? 'ln on' : 'ln'}
                markerEnd={nodes[i - 1].has ? 'url(#arrowOn)' : 'url(#arrow)'}
              />
            ) : null
          )}
          {nodes.map((n, i) => {
            const cx = i * stepX + 82;
            const isSel = activeNode?.skill === n.skill;
            return (
              <g
                key={n.skill}
                transform={`translate(${cx}, 86)`}
                className="node-g"
                onClick={() => setSelected(n.skill)}
              >
                {isSel && <circle r="44" className="nd-halo" />}
                <circle
                  r="36"
                  className={
                    'nd ' +
                    (n.level === 'Missing'
                      ? 'miss'
                      : n.level === 'Beginner'
                      ? 'beg'
                      : n.level === 'Intermediate'
                      ? 'mid'
                      : 'adv')
                  }
                />
                <text y="-2" className="nt">
                  {n.skill.length > 12 ? n.skill.slice(0, 11) + '…' : n.skill}
                </text>
                <text y="14" className="nscore">
                  {n.has ? `${n.score}%` : '0%'}
                </text>
                <text y="58" className="ns">
                  {n.level}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      {activeNode && (
        <div className="node-inspector">
          <div className="ni-left">
            <span className="pill-mini">Selected Node</span>
            <strong>{activeNode.skill}</strong>
          </div>
          <div className="node-metrics">
            <span>Tier: <b>{activeNode.level}</b></span>
            <span>Your Score: <b>{activeNode.score}%</b></span>
            <span>Industry Target: <b>{activeNode.industryBenchmark}%</b></span>
          </div>
        </div>
      )}
    </div>
  );
};

const RadarChart = ({ nodes = [] }) => {
  const items = nodes.slice(0, 7);
  if (items.length < 3) return <p className="mute">Complete discovery to unlock radar telemetry.</p>;

  const size = 290;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 96;
  const total = items.length;

  const pointAt = (idx, pct) => {
    const angle = (Math.PI * 2 * idx) / total - Math.PI / 2;
    const r = (pct / 100) * maxR;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  };

  const userPoly = items.map((n, i) => pointAt(i, n.score || 0).join(',')).join(' ');
  const benchPoly = items.map((n, i) => pointAt(i, n.industryBenchmark || 85).join(',')).join(' ');

  return (
    <div className="radar-wrap">
      <svg viewBox={`0 0 ${size} ${size}`} className="radar-svg" role="img" aria-label="Skill radar chart">
        {[25, 50, 75, 100].map((lvl) => (
          <polygon
            key={lvl}
            points={items.map((_, i) => pointAt(i, lvl).join(',')).join(' ')}
            className="radar-web"
          />
        ))}
        {items.map((n, i) => {
          const [x2, y2] = pointAt(i, 100);
          const [lx, ly] = pointAt(i, 121);
          return (
            <g key={n.skill}>
              <line x1={cx} y1={cy} x2={x2} y2={y2} className="radar-axis" />
              <text x={lx} y={ly} className="radar-lbl">
                {n.skill.length > 10 ? n.skill.slice(0, 9) + '…' : n.skill}
              </text>
            </g>
          );
        })}
        <polygon points={benchPoly} className="radar-bench" />
        <polygon points={userPoly} className="radar-user" />
        {items.map((n, i) => {
          const [px, py] = pointAt(i, n.score || 0);
          return <circle key={n.skill} cx={px} cy={py} r="4" className="radar-dot" />;
        })}
      </svg>
      <div className="radar-legend">
        <span><i className="leg-user" /> Your Mastery</span>
        <span><i className="leg-bench" /> Industry Target</span>
      </div>
    </div>
  );
};

const HistoryChart = ({ assessments = [] }) => {
  if (!assessments.length) return <p className="mute">Take an assessment to unlock score progression.</p>;
  const recent = assessments.slice(-6);
  return (
    <div className="hist-chart">
      {recent.map((a, i) => {
        const pct = a.accuracy ?? Math.round((a.right / Math.max(a.total, 1)) * 100);
        return (
          <div key={i} className="hist-col">
            <span className="hist-val">{pct}%</span>
            <div className="hist-track">
              <div className="hist-fill" style={{ height: `${Math.max(pct, 10)}%` }} />
            </div>
            <span className="hist-lbl">Run {i + 1}</span>
          </div>
        );
      })}
    </div>
  );
};

const Ring = ({ v = 0 }) => (
  <div className="ring" style={{ '--v': v }}>
    <div className="ring-inner">
      <b>{v}%</b>
      <span>Job Ready</span>
    </div>
  </div>
);

function Home({ go }) {
  const [warp, setWarp] = useState(false);
  const launch = (m) => {
    if (warp) return;
    setWarp(true);
    setTimeout(() => go('auth', m), 780);
  };
  return (
    <div className={'home ' + (warp ? 'warp' : '')}>
      <div className="globe-stage"><Globe warp={warp} /></div>
      <div className="flash" />
      <nav>
        <div className="brand-lockup">
          <div className="brand-mark"><span /></div>
          <span className="logo">NEXORA</span>
        </div>
        <div className="nav-actions">
          <button className="ghost" onClick={() => launch('login')}>Log in</button>
          <button className="solid sm" onClick={() => launch('signup')}>Sign up</button>
        </div>
      </nav>

      <main className="clean-hero">
        <span className="eyebrow"><i className="live-dot" /> Multilingual workforce intelligence</span>
        <h1 className="wordmark">NEXORA</h1>
        <h2 className="tagline">
          Speak your skills.<br />
          Own your <em>future</em>.
        </h2>
        <p className="clean-sub">
          Talk in the language you think in. NEXORA listens, tests what you can really do, and maps the shortest path to the job you want. No resume needed.
        </p>
        <div className="hero-cta">
          <button className="solid big" onClick={() => launch('signup')}>Start your journey <span className="arr">→</span></button>
          <button className="ghost big-ghost" onClick={() => launch('login')}>I already have an account</button>
        </div>
        <div className="langs-row" aria-label="Supported languages">
          {LANGS.map((l) => <span key={l.c} className="lang-chip">{l.native}</span>)}
        </div>
      </main>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...DOMAINS, ...DOMAINS].map((d, i) => <span key={i}>{d}</span>)}
        </div>
      </div>
    </div>
  );
}

function Auth({ mode, setMode, onIn, back }) {
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState('');
  const [b, setB] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const sub = async (e) => {
    e.preventDefault();
    setB(true);
    setErr('');
    try {
      const d = await api('/' + mode, f);
      setToken(d.token);
      setLeaving(true);
      await new Promise((r) => setTimeout(r, 600));
      onIn(d.profile);
    } catch (x) {
      setErr(x.message);
    }
    setB(false);
  };

  return (
    <div className="authwrap">
      <div className="authside">
        <div className="side-globe"><Globe small /></div>
        <div className="brand-lockup" onClick={back} style={{ cursor: 'pointer' }}>
          <div className="brand-mark"><span /></div>
          <span className="logo">NEXORA</span>
        </div>
        <h2>
          Every discipline.<br />
          <span className="serif-italic">One</span> verified standard.
        </h2>
        <p>
          From Chartered Accountancy and Banking to Mechanical, Civil, Electrical, and AI—discover your strengths in 6 Indian languages.
        </p>
        <div className="auth-agents">
          {AGENT_PIPELINE.map((a) => (
            <div key={a.id} className="auth-ag-row">
              <span>{a.id}</span> <b>{a.name}</b> <em>{a.desc}</em>
            </div>
          ))}
        </div>
      </div>

      <div className="auth-right">
        <form className={'card auth ' + (leaving ? 'flipout' : '')} onSubmit={sub}>
          <h3>{mode === 'signup' ? 'Create your account' : 'Welcome back'}</h3>
          <p className="mute" style={{ marginTop: '-0.4rem' }}>
            {mode === 'signup'
              ? 'Start with an empty workspace and build your verified passport.'
              : 'Sign in to view your skill graph and roadmap.'}
          </p>
          {mode === 'signup' && (
            <label>
              Full name
              <input
                required
                placeholder="Your name"
                value={f.name}
                onChange={(e) => setF({ ...f, name: e.target.value })}
              />
            </label>
          )}
          <label>
            Email address
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={f.email}
              onChange={(e) => setF({ ...f, email: e.target.value })}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              required
              minLength="6"
              placeholder="6+ characters"
              value={f.password}
              onChange={(e) => setF({ ...f, password: e.target.value })}
            />
          </label>
          {err && <p className="err" role="alert">{err}</p>}
          <button className="solid big" style={{ width: '100%' }} disabled={b}>
            {b ? 'Please wait…' : mode === 'signup' ? 'Continue →' : 'Log in →'}
          </button>
          <p className="swap">
            {mode === 'signup' ? 'Already have an account?' : 'New here?'}{' '}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setMode(mode === 'signup' ? 'login' : 'signup');
              }}
            >
              {mode === 'signup' ? 'Log in' : 'Sign up'}
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}

function Discover({ p, setP, done, lang, setLang }) {
  const [msgs, setMsgs] = useState([]);
  const [txt, setTxt] = useState('');
  const [step, setStep] = useState(0);
  const [mic, setMic] = useState(false);
  const [fin, setFin] = useState(false);
  const [err, setErr] = useState('');
  const end = useRef(null);
  const L = LANGS.find((x) => x.c === lang) || LANGS[0];

  const ask = async (text, st, selectedLang = lang) => {
    const activeL = LANGS.find((x) => x.c === selectedLang) || LANGS[0];
    try {
      setErr('');
      const d = await api('/agent/discover', { text, step: st, lang: selectedLang });
      setMsgs((m) => [...m, { r: 'ai', t: d.reply }]);
      speak(d.reply, activeL.v);
      if (d.profile) setP(d.profile);
      if (d.done) setFin(true);
      setStep(st + 1);
    } catch (e) {
      setErr(e.message || 'Connection error.');
    }
  };

  useEffect(() => {
    ask('', 0, lang);
    return () => stopSpeech();
  }, []);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs]);

  const handleLangChange = (newLang) => {
    setLang(newLang);
    if (step <= 1) {
      setMsgs([]);
      setStep(0);
      ask('', 0, newLang);
    }
  };

  const send = (t) => {
    if (!t.trim() || fin) return;
    setMsgs((m) => [...m, { r: 'me', t }]);
    setTxt('');
    ask(t, step, lang);
  };

  const isEditMode = (p.journeys || 0) > 0;

  return (
    <div className="chatwrap">
      <div className="bar">
        <button className="ghost" onClick={() => { stopSpeech(); done('dash'); }}>
          ← Dashboard
        </button>
        <div className="chip">
          <span className="pulse-dot" /> <b>Agent 1</b> · {L.native}
        </div>
        <select value={lang} onChange={(e) => handleLangChange(e.target.value)} aria-label="Language">
          {LANGS.map((l) => (
            <option key={l.c} value={l.c}>{l.native} ({l.n})</option>
          ))}
        </select>
      </div>

      <div className={'orb ' + (mic ? 'listen' : '')} aria-hidden="true"><i /><i /><i /><b /></div>

      <div className="telemetry-strip">
        <span>
          <b>Skills Found:</b>{' '}
          {Object.keys(p.skills || {}).length ? Object.keys(p.skills).join(', ') : 'Listening…'}
        </span>
        <span><b>Target Role:</b> {p.goal || 'Detecting…'}</span>
      </div>

      <div className="chat">
        {msgs.map((m, i) => (
          <div key={i} className={'bub ' + m.r}>
            <div className="bub-head">{m.r === 'ai' ? 'Agent 1' : p.name}</div>
            <div>{m.t}</div>
            {m.r === 'ai' && (
              <button className="spk" onClick={() => speak(m.t, L.v)}>
                🔊 Replay ({L.native})
              </button>
            )}
          </div>
        ))}
        {err && (
          <div className="card pad">
            <p className="err">{err}</p>
            <button className="ghost" onClick={() => ask('', step, lang)}>Retry</button>
          </div>
        )}
        <div ref={end} />
      </div>

      {fin ? (
        <div className="dock fin-dock">
          <button
            className="solid big"
            onClick={() => { stopSpeech(); done(isEditMode ? 'quiz-new' : 'quiz-all'); }}
          >
            {isEditMode ? 'Verify Newly Added Skills →' : 'Verify My Skills (Agent 2) →'}
          </button>
          <button className="ghost" onClick={() => { stopSpeech(); done('dash'); }}>
            View Dashboard
          </button>
        </div>
      ) : (
        <div className="dock">
          <button
            className={'mic ' + (mic ? 'on' : '')}
            onClick={() => {
              stopSpeech();
              setMic(true);
              listen(L.v, (t) => send(t), () => setMic(false));
            }}
          >
            {mic ? '● Listening…' : `🎙 Speak`}
          </button>
          <input
            value={txt}
            placeholder={`Reply in ${L.native} (e.g. Tally, GST, AutoCAD, Circuits, Python)…`}
            onChange={(e) => setTxt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send(txt)}
          />
          <button className="solid sm" onClick={() => send(txt)}>Send</button>
        </div>
      )}
    </div>
  );
}

function Quiz({ done, setP, config = { mode: 'all', topic: 'Random', count: 5 }, audioFirst, lang }) {
  const [qs, setQs] = useState(null);
  const [ans, setAns] = useState({});
  const [rep, setRep] = useState(null);
  const [err, setErr] = useState('');
  const L = LANGS.find((x) => x.c === lang) || LANGS[0];

  useEffect(() => {
    api('/agent/quiz', config)
      .then((d) => {
        setQs(d.questions);
        if (audioFirst && d.questions?.[0]) {
          speak(`Question 1. ${d.questions[0].q}`, L.v);
        }
      })
      .catch((e) => setErr(e.message));
    return () => stopSpeech();
  }, []);

  const submit = async () => {
    try {
      const d = await api('/agent/grade', {
        results: qs.map((q) => ({ skill: q.skill, correct: ans[q.id] === q.a })),
      });
      setRep(d.report);
      if (d.profile) setP(d.profile);
      if (audioFirst && d.report) {
        speak(`Assessment complete. Score ${d.report.accuracy} percent. Level: ${d.report.overall}.`, L.v);
      }
    } catch (e) {
      setErr(e.message);
    }
  };

  if (err)
    return (
      <div className="chatwrap">
        <div className="card pad" style={{ marginTop: '2rem' }}>
          <h3>Notice</h3>
          <p>{err}</p>
          <button className="solid" onClick={done}>Back to Dashboard</button>
        </div>
      </div>
    );

  if (!qs)
    return (
      <div className="chatwrap">
        <div className="card pad" style={{ marginTop: '3rem', textAlign: 'center' }}>
          <h3>Preparing {config.count} verification questions…</h3>
        </div>
      </div>
    );

  if (rep)
    return (
      <div className="chatwrap">
        <div className="card pad" style={{ marginTop: '2rem' }}>
          <span className="pill-mini">VERIFICATION COMPLETE</span>
          <h2>Assessment Report</h2>
          <p className="big2">
            Score: <b>{rep.right} / {rep.total}</b> ({rep.accuracy}%) · Tier:{' '}
            <span className={'lv ' + rep.overall}>{rep.overall}</span>
          </p>
          <div style={{ margin: '1.2rem 0' }}>
            {rep.rep.map((r) => (
              <div key={r.skill} className="row">
                <span><b>{r.skill}</b></span>
                <span>{r.right}/{r.total} ({r.score}%)</span>
                <span className={'lv ' + r.level}>{r.level}</span>
              </div>
            ))}
          </div>
          <button className="solid big" onClick={done}>Open Updated Dashboard →</button>
        </div>
      </div>
    );

  return (
    <div className="chatwrap">
      <div className="bar">
        <button className="ghost" onClick={done}>← Dashboard</button>
        <div className="chip">
          <span className="pulse-dot" /> <b>Agent 2</b> · {config.mode === 'new' ? 'New Skills' : config.topic}
        </div>
      </div>

      <div className="chat">
        {qs.map((q, i) => (
          <div key={q.id} className="card pad qq">
            <div className="q-top">
              <small><b>{q.skill}</b> · Q{i + 1}/{qs.length}</small>
              <button type="button" className="spk" onClick={() => speak(`${q.q}. Options: ${q.o.join(', ')}`, L.v)}>
                🔊 Listen
              </button>
            </div>
            <p><b>{q.q}</b></p>
            {q.o.map((o, j) => (
              <label key={j} className={'opt ' + (ans[q.id] === j ? 'sel' : '')}>
                <input
                  type="radio"
                  name={'q' + q.id}
                  checked={ans[q.id] === j}
                  onChange={() => setAns({ ...ans, [q.id]: j })}
                />
                {o}
              </label>
            ))}
          </div>
        ))}
        <button className="solid big" disabled={Object.keys(ans).length < qs.length} onClick={submit}>
          Submit Answers ({Object.keys(ans).length}/{qs.length})
        </button>
      </div>
    </div>
  );
}

function Dashboard({ p, setP, go, out, lang, setLang, startQuiz, audioFirst, setAudioFirst }) {
  const [pl, setPl] = useState(null);
  const [viewMode, setViewMode] = useState('worker');
  const [showLangModal, setShowLangModal] = useState(false);
  const [showRetakeModal, setShowRetakeModal] = useState(false);
  const [showPassportModal, setShowPassportModal] = useState(false);
  const [showTraceDrawer, setShowTraceDrawer] = useState(false);
  const [retakeTopic, setRetakeTopic] = useState('Random');
  const [retakeCount, setRetakeCount] = useState(5);
  const [empFilter, setEmpFilter] = useState('All');

  useEffect(() => {
    api('/agent/plan').then(setPl).catch(() => setPl(null));
  }, [p]);

  const started = (p.journeys || 0) > 0;
  const assessments = p.assessments || [];
  const skills = p.skills || {};
  const last = assessments.at(-1);
  const unverifiedCount = (pl?.unverifiedSkills || []).length;
  const L = LANGS.find((x) => x.c === lang) || LANGS[0];

  const toggle = async (skill, d) => {
    const r = await api('/progress', { skill, done: d });
    if (r.profile) setP(r.profile);
  };

  const setGoal = async (g) => {
    const r = await api('/goal', { goal: g });
    if (r.profile) setP(r.profile);
  };

  const learn = pl?.week?.length
    ? Math.round((pl.week.filter((w) => w.done).length / pl.week.length) * 100)
    : 0;

  return (
    <div className="dash">
      <header>
        <div className="brand-lockup">
          <div className="brand-mark"><span /></div>
          <span className="logo">NEXORA</span>
          <span className="badge-pill">ID #{p.passportId || 'NX-492810'}</span>
        </div>

        <div className="nav-actions">
          <button
            className={'ghost sm ' + (audioFirst ? 'b' : '')}
            onClick={() => {
              const next = !audioFirst;
              setAudioFirst(next);
              if (next && pl) {
                speak(`Audio mode enabled. Readiness for ${pl.goal} is ${pl.readiness} percent.`, L.v);
              } else {
                stopSpeech();
              }
            }}
          >
            {audioFirst ? '🔊 Audio: ON' : '🔈 Audio Mode'}
          </button>

          <div className="seg-switch">
            <button className={viewMode === 'worker' ? 'active' : ''} onClick={() => setViewMode('worker')}>
              Candidate
            </button>
            <button className={viewMode === 'employer' ? 'active' : ''} onClick={() => setViewMode('employer')}>
              Employer View
            </button>
          </div>

          <span className="hi">{p.name}</span>
          <button className="ghost sm" onClick={out}>Log out</button>
        </div>
      </header>

      {/* Compact 6-Agent Status Strip */}
      <section className="agents-bar">
        {(pl?.agents || AGENT_PIPELINE.map((a) => ({ ...a, status: 'Standby', metric: 'Ready' }))).map((ag) => (
          <div key={ag.id} className="ag-node">
            <div className="ag-top">
              <span className="ag-badge">{ag.id}</span>
              <span className={'ag-status ' + ag.status.toLowerCase()}>{ag.status}</span>
            </div>
            <strong>{ag.name}</strong>
            <small>{ag.metric}</small>
          </div>
        ))}
      </section>

      {viewMode === 'employer' ? (
        <section className="card" style={{ padding: '2rem' }}>
          <div className="sec-head">
            <div>
              <span className="pill-mini">BLIND MERIT-BASED HIRING</span>
              <h2>Verified Candidate Talent Pool</h2>
              <p className="mute">Names, degrees, and background details are masked—ranked purely by verified capability.</p>
            </div>
            <select value={empFilter} onChange={(e) => setEmpFilter(e.target.value)}>
              <option value="All">All 36 Career Tracks</option>
              {(pl?.roles || []).map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          <div className="talent-grid">
            {(pl?.talentPool || [])
              .filter((c) => empFilter === 'All' || c.goal === empFilter)
              .map((cand) => (
                <div key={cand.passportId} className={'talent-card ' + (cand.isCurrentUser ? 'mine' : '')}>
                  <div className="tc-top">
                    <strong>Passport #{cand.passportId}</strong>
                    <span className="pill-mini">{cand.meritScore}% Merit</span>
                  </div>
                  <p className="mute">Role: <b>{cand.goal}</b> {cand.isCurrentUser ? '(You)' : ''}</p>
                  <div className="tc-skills">
                    {cand.verifiedSkills.map((s) => (
                      <span key={s.skill} className={'sg-pill ' + (s.score >= 80 ? 'ok' : 'mid')}>
                        {s.skill} · {s.score}% {s.verified ? '✓' : ''}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </section>
      ) : (
        <>
          {!started ? (
            <section className="card empty">
              <div className="empty-globe"><Globe small /></div>
              <h2>Start Your Skill Discovery</h2>
              <p>
                Choose your language and talk with Agent 1 across Engineering, Commerce, Banking, or Tech to build your verified Skill Passport.
              </p>
              <button className="solid big" onClick={() => setShowLangModal(true)}>
                Start My Journey →
              </button>
            </section>
          ) : (
            <div className="actions-bar">
              <button className="solid" onClick={() => go('discover')}>
                + Edit Journey / Add Skills
              </button>
              {unverifiedCount > 0 && (
                <button
                  className="solid accent-btn"
                  onClick={() => startQuiz({ mode: 'new', topic: 'New Skills', count: Math.min(10, Math.max(3, unverifiedCount * 2)) })}
                >
                  Verify {unverifiedCount} New Skill{unverifiedCount > 1 ? 's' : ''}
                </button>
              )}
              <button className="ghost b" onClick={() => setShowRetakeModal(true)}>
                Retake Assessment
              </button>
              <button className="ghost" onClick={() => setShowPassportModal(true)}>
                🪪 Skill Passport
              </button>
              <button className="ghost" onClick={() => setShowTraceDrawer(!showTraceDrawer)}>
                ⚡ Agent Log ({(p.agentLogs || []).length})
              </button>
            </div>
          )}

          {showTraceDrawer && (
            <section className="card trace-drawer">
              <div className="sec-head">
                <h4>Inter-Agent Reasoning Trace</h4>
                <button className="ghost sm" onClick={() => setShowTraceDrawer(false)}>Close</button>
              </div>
              {(p.agentLogs || []).length ? (
                (p.agentLogs || []).map((log, idx) => (
                  <div key={idx} className="row">
                    <span><b>{log.agent}</b> · {log.action}</span>
                    <span className="mute">{log.detail}</span>
                    <small className="mute">{log.t}</small>
                  </div>
                ))
              ) : (
                <p className="mute">No logs yet.</p>
              )}
            </section>
          )}

          <div className="grid">
            <section className="card">
              <h4>Skill Readiness</h4>
              {started && pl ? <Ring v={pl.readiness} /> : <p className="mute">Complete discovery first.</p>}
            </section>

            <section className="card">
              <h4>Target Career (36 Tracks)</h4>
              {started ? (
                <>
                  <select value={p.goal || pl?.goal || ''} onChange={(e) => setGoal(e.target.value)}>
                    {Object.entries(pl?.roleCategories || {}).map(([cat, list]) => (
                      <optgroup key={cat} label={cat}>
                        {list.map((r) => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  {pl && (
                    <div style={{ marginTop: '0.85rem' }}>
                      <div className="row" style={{ border: 0 }}>
                        <span>Alignment</span>
                        <b>{pl.alignment}%</b>
                      </div>
                      <div className="bar2"><i style={{ width: pl.alignment + '%' }} /></div>
                    </div>
                  )}
                </>
              ) : (
                <p className="mute">Not chosen yet.</p>
              )}
            </section>

            <section className="card">
              <h4>Best-Fit Roles Right Now</h4>
              {started && pl?.bestFits ? (
                pl.bestFits.map((bf) => (
                  <div key={bf.role} className="row" style={{ cursor: 'pointer' }} onClick={() => setGoal(bf.role)}>
                    <span style={{ fontWeight: 500 }}>{bf.role}</span>
                    <span className="pill-mini" style={{ margin: 0 }}>{bf.fit}% Fit</span>
                  </div>
                ))
              ) : (
                <p className="mute">Evaluated across all 36 careers after discovery.</p>
              )}
            </section>

            <section className="card wide">
              <div className="sec-head">
                <h4>Skill Topology Graph</h4>
                <div className="key">
                  <i className="adv" /> Advanced
                  <i className="mid" /> Intermediate
                  <i className="beg" /> Beginner
                  <i className="miss" /> Missing
                </div>
              </div>
              {started && pl ? <SkillGraph nodes={pl.nodes} /> : <p className="mute">Unlocks after discovery.</p>}
            </section>

            <section className="card">
              <h4>Skill Radar</h4>
              {started && pl ? <RadarChart nodes={pl.nodes} /> : <p className="mute">Unlocks after discovery.</p>}
            </section>

            <section className="card">
              <h4>Verified Skills</h4>
              {Object.keys(skills).length ? (
                Object.entries(skills).map(([k, v]) => (
                  <div key={k} className="row">
                    <span>{k}</span>
                    <span className={'lv ' + v.level}>
                      {v.level} ({v.score}%) {v.verified ? '✓' : ''}
                    </span>
                  </div>
                ))
              ) : (
                <p className="mute">Empty for now.</p>
              )}
            </section>

            <section className="card">
              <h4>Assessment History</h4>
              <HistoryChart assessments={assessments} />
              {assessments.length > 0 && (
                <div style={{ marginTop: '0.6rem' }}>
                  {assessments.slice().reverse().slice(0, 3).map((a, i) => (
                    <div key={i} className="row">
                      <span>{new Date(a.t).toLocaleDateString()}</span>
                      <span>{a.right}/{a.total}</span>
                      <span className={'lv ' + a.overall}>{a.overall}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="card">
              <h4>Skill Gaps</h4>
              {started && pl ? (
                pl.gaps.length ? (
                  <div>{pl.gaps.map((g) => <span key={g} className="tag2">{g}</span>)}</div>
                ) : (
                  <p>No gaps detected!</p>
                )
              ) : (
                <p className="mute">Empty for now.</p>
              )}
            </section>

            <section className="card">
              <h4>Sprint Progress</h4>
              {started ? (
                <>
                  <div className="big2" style={{ margin: '0.35rem 0' }}>
                    <b>{learn}%</b> <span className="mute" style={{ fontSize: '0.88rem' }}>done</span>
                  </div>
                  <div className="bar2"><i style={{ width: learn + '%' }} /></div>
                  <p className="mute" style={{ marginTop: '0.6rem' }}>
                    {pl?.week?.filter((w) => w.done).length || 0} of {pl?.week?.length || 0} milestones
                  </p>
                </>
              ) : (
                <p className="mute">No plan yet.</p>
              )}
            </section>

            <section className="card">
              <h4>Next Steps</h4>
              {started && pl ? (
                <ul>
                  <li>{last ? `Focus on ${pl.gaps[0] || 'capstone work'} next.` : 'Verify your skills with Agent 2.'}</li>
                  <li>Key skills for <b>{pl.goal}</b>: {pl.industry.slice(0, 3).map((i) => i.skill).join(', ')}.</li>
                </ul>
              ) : (
                <p className="mute">Start your journey to see recommendations.</p>
              )}
            </section>

            <section className="card wide">
              <h4>Industry Demand vs. Your Score ({pl?.goal || 'Target Role'})</h4>
              {started && pl ? (
                pl.industry.map((i) => (
                  <div key={i.skill} className="dm">
                    <span className="dm-name">{i.skill}</span>
                    <div className="dm-bars">
                      <div className="bar2"><i style={{ width: i.demand + '%' }} /></div>
                      <div className="bar2 user-b"><i style={{ width: i.userScore + '%' }} /></div>
                    </div>
                    <small className="dm-nums">Req {i.demand}% · You {i.userScore}%</small>
                  </div>
                ))
              ) : (
                <p className="mute">Appears after discovery.</p>
              )}
            </section>

            <section className="card wide">
              <h4>Adaptive Learning Roadmap</h4>
              {started && pl ? (
                pl.week.length ? (
                  pl.week.map((w) => (
                    <div key={w.skill} className="wk">
                      <input type="checkbox" checked={w.done} onChange={(e) => toggle(w.skill, e.target.checked)} />
                      <div style={{ flex: 1 }}>
                        <div className="wk-top">
                          <b>Week {w.week}: {w.skill}</b>
                          <span className="pill-mini">{w.priority}</span>
                        </div>
                        <p>{w.goal}</p>
                        <a href={w.resource} target="_blank" rel="noreferrer">Open Free Resource ↗</a>
                      </div>
                    </div>
                  ))
                ) : (
                  <p>All roadmap milestones completed!</p>
                )
              ) : (
                <p className="mute">Your weekly roadmap appears here.</p>
              )}
            </section>
          </div>
        </>
      )}

      {/* Language Modal */}
      {showLangModal && (
        <div className="modal-backdrop" onClick={() => setShowLangModal(false)}>
          <div className="card modal-box" onClick={(e) => e.stopPropagation()}>
            <h3>Select Language</h3>
            <p className="mute">Agent 1 will speak and listen in this language.</p>
            <div className="lang-grid">
              {LANGS.map((l) => (
                <button
                  key={l.c}
                  className={'lang-choice ' + (lang === l.c ? 'active' : '')}
                  onClick={() => setLang(l.c)}
                >
                  <b>{l.native}</b>
                  <span>{l.n}</span>
                </button>
              ))}
            </div>
            <div className="modal-foot">
              <button className="ghost" onClick={() => setShowLangModal(false)}>Cancel</button>
              <button className="solid big" onClick={() => { setShowLangModal(false); go('discover'); }}>
                Continue →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Retake Modal */}
      {showRetakeModal && (
        <div className="modal-backdrop" onClick={() => setShowRetakeModal(false)}>
          <div className="card modal-box" onClick={(e) => e.stopPropagation()}>
            <h3>Assessment Options</h3>
            <label style={{ marginTop: '1rem' }}>
              Topic
              <select value={retakeTopic} onChange={(e) => setRetakeTopic(e.target.value)}>
                <option value="Random">Random (All My Skills)</option>
                {Array.from(new Set([...Object.keys(skills), ...(pl?.allTopics || [])])).map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </label>
            <label style={{ marginTop: '1rem' }}>
              Questions
              <div className="count-row">
                {[3, 5, 10].map((num) => (
                  <button
                    key={num}
                    type="button"
                    className={'count-btn ' + (retakeCount === num ? 'active' : '')}
                    onClick={() => setRetakeCount(num)}
                  >
                    {num} Qs
                  </button>
                ))}
              </div>
            </label>
            <div className="modal-foot">
              <button className="ghost" onClick={() => setShowRetakeModal(false)}>Cancel</button>
              <button
                className="solid big"
                onClick={() => {
                  setShowRetakeModal(false);
                  startQuiz({ mode: 'retake', topic: retakeTopic, count: retakeCount });
                }}
              >
                Start Test →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Skill Passport Modal */}
      {showPassportModal && (
        <div className="modal-backdrop" onClick={() => setShowPassportModal(false)}>
          <div className="card modal-box passport-card" onClick={(e) => e.stopPropagation()}>
            <div className="pp-header">
              <div>
                <span className="pill-mini">VERIFIED CREDENTIAL</span>
                <h2>NEXORA Skill Passport</h2>
              </div>
              <div className="pp-id">#{p.passportId || 'NX-492810'}</div>
            </div>
            <div className="pp-meta">
              <div><small>Candidate</small><strong>{p.name}</strong></div>
              <div><small>Career Track</small><strong>{pl?.goal || p.goal || 'AI Engineer'}</strong></div>
              <div><small>Readiness</small><strong>{pl?.readiness || 0}%</strong></div>
            </div>
            <div className="pp-skills">
              {Object.entries(skills).length ? (
                Object.entries(skills).map(([sk, v]) => (
                  <div key={sk} className="row">
                    <span><b>{sk}</b></span>
                    <span>{v.score}% · {v.level}</span>
                    <span className={v.verified ? 'lv Advanced' : 'mute'}>
                      {v.verified ? '✓ Verified' : 'Self-Reported'}
                    </span>
                  </div>
                ))
              ) : (
                <p className="mute">Complete discovery to populate badges.</p>
              )}
            </div>
            <div className="modal-foot">
              <button className="ghost" onClick={() => window.print()}>🖨 Print</button>
              <button className="solid" onClick={() => setShowPassportModal(false)}>Done</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  useTilt();
  const [view, setView] = useState('home');
  const [mode, setMode] = useState('signup');
  const [p, setP] = useState(null);
  const [lang, setLang] = useState('en');
  const [audioFirst, setAudioFirst] = useState(false);
  const [quizConfig, setQuizConfig] = useState({ mode: 'all', topic: 'Random', count: 5 });

  useEffect(() => {
    if (hasToken()) {
      api('/me')
        .then((d) => {
          setP(d.profile);
          if (d.profile?.lang) setLang(d.profile.lang);
          setView('dash');
        })
        .catch(() => setToken(''));
    }
  }, []);

  const go = (v, m) => {
    if (m) setMode(m);
    setView(v);
  };

  const startQuiz = (cfg) => {
    setQuizConfig(cfg);
    setView('quiz');
  };

  return (
    <div key={view} className={'page ' + (audioFirst ? 'a11y-large' : '')}>
      {view === 'home' && <Home go={go} />}
      {view === 'auth' && (
        <Auth
          mode={mode}
          setMode={setMode}
          back={() => setView('home')}
          onIn={(pr) => {
            setP(pr);
            setView('dash');
          }}
        />
      )}
      {view !== 'home' && view !== 'auth' && p && (
        <>
          {view === 'discover' && (
            <Discover
              p={p}
              setP={setP}
              lang={lang}
              setLang={setLang}
              done={(next) => {
                if (next === 'quiz-new') {
                  startQuiz({ mode: 'new', topic: 'New Skills', count: 5 });
                } else if (next === 'quiz-all') {
                  startQuiz({ mode: 'all', topic: 'Random', count: 5 });
                } else {
                  setView('dash');
                }
              }}
            />
          )}
          {view === 'quiz' && (
            <Quiz
              setP={setP}
              config={quizConfig}
              audioFirst={audioFirst}
              lang={lang}
              done={() => setView('dash')}
            />
          )}
          {view === 'dash' && (
            <Dashboard
              p={p}
              setP={setP}
              go={go}
              out={() => {
                setToken('');
                setP(null);
                setView('home');
              }}
              lang={lang}
              setLang={setLang}
              startQuiz={startQuiz}
              audioFirst={audioFirst}
              setAudioFirst={setAudioFirst}
            />
          )}
        </>
      )}
    </div>
  );
}