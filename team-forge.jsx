import { useState } from "react";

const COLORS = {
  bg: "#0A0E1A",
  surface: "#111827",
  card: "#161D2E",
  border: "#1E2D45",
  accent: "#3B82F6",
  accentGlow: "#3B82F620",
  teal: "#14B8A6",
  amber: "#F59E0B",
  purple: "#8B5CF6",
  text: "#F1F5F9",
  muted: "#64748B",
  subtle: "#1E293B",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Space Grotesk', sans-serif; background: ${COLORS.bg}; color: ${COLORS.text}; }
  ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 2px; }
  button { cursor: pointer; border: none; font-family: inherit; }
  input, textarea, select { font-family: inherit; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:.5; } }
  @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
  .fade-up { animation: fadeUp .4s ease forwards; }
  .glow-btn { position:relative; overflow:hidden; }
  .glow-btn::before { content:''; position:absolute; inset:-2px; background: linear-gradient(45deg,${COLORS.accent},${COLORS.teal},${COLORS.purple}); border-radius:inherit; opacity:0; transition:.3s; z-index:-1; }
  .glow-btn:hover::before { opacity:1; }
  .nav-item { transition: all .2s; }
  .nav-item:hover { background: ${COLORS.subtle}; color: ${COLORS.text}; }
  .nav-item.active { background: ${COLORS.accentGlow}; color: ${COLORS.accent}; border-right: 2px solid ${COLORS.accent}; }
  .card-hover { transition: all .2s; }
  .card-hover:hover { border-color: ${COLORS.accent}40; transform: translateY(-2px); }
  .tag { display:inline-block; padding:2px 10px; border-radius:20px; font-size:11px; font-weight:600; letter-spacing:.04em; }
  .btn-primary { background: ${COLORS.accent}; color:#fff; border-radius:10px; padding:10px 20px; font-size:14px; font-weight:600; transition: all .2s; }
  .btn-primary:hover { background: #2563EB; transform: scale(1.02); }
  .btn-ghost { background: transparent; color: ${COLORS.muted}; border: 1px solid ${COLORS.border}; border-radius:10px; padding:8px 16px; font-size:13px; font-weight:500; transition: all .2s; }
  .btn-ghost:hover { border-color: ${COLORS.accent}; color: ${COLORS.accent}; }
  .input-field { background: ${COLORS.subtle}; border: 1px solid ${COLORS.border}; border-radius:10px; padding:10px 14px; color:${COLORS.text}; font-size:14px; width:100%; outline:none; transition:.2s; }
  .input-field:focus { border-color: ${COLORS.accent}; box-shadow: 0 0 0 3px ${COLORS.accent}20; }
  .skill-pill { background: ${COLORS.subtle}; border: 1px solid ${COLORS.border}; border-radius:20px; padding:4px 12px; font-size:12px; color:${COLORS.muted}; cursor:pointer; transition:.2s; }
  .skill-pill.selected { background: ${COLORS.accent}20; border-color:${COLORS.accent}; color:${COLORS.accent}; }
  .avatar { border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:14px; flex-shrink:0; }
  .badge { display:inline-flex; align-items:center; gap:4px; padding:3px 10px; border-radius:20px; font-size:11px; font-weight:600; }
  .star { color: ${COLORS.amber}; }
  .progress-bar { height:4px; border-radius:2px; background:${COLORS.border}; overflow:hidden; }
  .progress-fill { height:100%; border-radius:2px; transition: width .6s ease; }
`;

const SKILLS = ["React","Python","ML/AI","UI/UX","Node.js","Flutter","Figma","Data Analysis","IoT","Blockchain","Java","C++","DevOps","Cloud","Cybersecurity"];
const SOFT = ["Leadership","Teamwork","Communication","Adaptability","Punctuality","Problem Solving","Creativity","Critical Thinking"];

const EVENTS = [
  { id:1, type:"hackathon", title:"TechSpark 2026", org:"IIT Delhi", topic:"AI for Social Good", duration:"36 hrs", deadline:"Jun 15", slots:4, prize:"₹1,00,000", color: COLORS.accent },
  { id:2, type:"internship", title:"Google Summer Intern", org:"Google", topic:"Software Engineering", duration:"10 weeks", deadline:"May 30", slots:1, prize:"₹80k/mo", color: COLORS.teal },
  { id:3, type:"competition", title:"Robocon 2026", org:"DD Bharati", topic:"Autonomous Robots", duration:"8 months", deadline:"Jul 1", slots:6, prize:"National Trophy", color: COLORS.purple },
  { id:4, type:"hackathon", title:"HackWithInfy", org:"Infosys", topic:"FinTech Innovation", duration:"24 hrs", deadline:"Jun 20", slots:4, prize:"₹50,000", color: COLORS.amber },
];

const AI_MEMBERS = [
  { id:1, name:"Priya Sharma", university:"BITS Pilani", year:"3rd yr", skills:["React","UI/UX","Figma"], rating:4.8, match:96, avatar:"PS", color:"#3B82F6" },
  { id:2, name:"Arjun Mehta", university:"IIT Bombay", year:"4th yr", skills:["Python","ML/AI","Data Analysis"], rating:4.9, match:94, avatar:"AM", color:"#14B8A6" },
  { id:3, name:"Kavya Reddy", university:"NIT Warangal", year:"2nd yr", skills:["Node.js","DevOps","Cloud"], rating:4.6, match:89, avatar:"KR", color:"#8B5CF6" },
  { id:4, name:"Rohan Das", university:"VIT Vellore", year:"3rd yr", skills:["Flutter","React","UI/UX"], rating:4.5, match:85, avatar:"RD", color:"#F59E0B" },
  { id:5, name:"Sneha Patel", university:"IIIT Hyderabad", year:"4th yr", skills:["Blockchain","Python","C++"], rating:4.7, match:82, avatar:"SP", color:"#EF4444" },
];

const MENTORS = [
  { id:1, name:"Rahul Gupta", role:"SDE-2 @ Google", expertise:["React","System Design","DSA"], sessions:48, rating:4.9, points:200, avatar:"RG", color:"#3B82F6", badge:"Top Mentor" },
  { id:2, name:"Ananya Iyer", role:"Data Scientist @ Amazon", expertise:["ML/AI","Python","Statistics"], sessions:31, rating:4.8, points:150, avatar:"AI", color:"#14B8A6", badge:"Expert" },
  { id:3, name:"Vikram Singh", role:"Finalist - Smart India 2025", expertise:["Hackathons","IoT","C++"], sessions:22, rating:4.7, points:100, avatar:"VS", color:"#F59E0B", badge:"Hackathon Pro" },
];

const MESSAGES = [
  { id:1, from:"Priya Sharma", text:"Hey! Saw you're building an AI app for TechSpark. Want to collaborate?", time:"2m ago", avatar:"PS", color:"#3B82F6", unread:true },
  { id:2, from:"Rahul Gupta", text:"Your session is confirmed for tomorrow 5PM. Prep your portfolio!", time:"1h ago", avatar:"RG", color:"#3B82F6", unread:true },
  { id:3, from:"Team Alpha", text:"We accepted your request. Check the project board.", time:"3h ago", avatar:"TA", color:"#14B8A6", unread:false },
];

function Sidebar({ page, setPage }) {
  const items = [
    { id:"dashboard", icon:"⊞", label:"Dashboard" },
    { id:"events", icon:"◈", label:"Events" },
    { id:"connect", icon:"◎", label:"Connect" },
    { id:"mentor", icon:"◉", label:"Mentor Hub" },
    { id:"messages", icon:"◷", label:"Messages" },
    { id:"profile", icon:"◐", label:"Profile" },
  ];
  return (
    <div style={{ width:220, background:COLORS.surface, borderRight:`1px solid ${COLORS.border}`, display:"flex", flexDirection:"column", minHeight:"100vh", position:"sticky", top:0 }}>
      <div style={{ padding:"24px 20px 16px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
          <div style={{ width:32, height:32, borderRadius:8, background:`linear-gradient(135deg,${COLORS.accent},${COLORS.teal})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>⬡</div>
          <div>
            <div style={{ fontWeight:700, fontSize:16, letterSpacing:"-.02em" }}>TeamForge</div>
            <div style={{ fontSize:10, color:COLORS.muted, fontFamily:"JetBrains Mono" }}>v1.0 beta</div>
          </div>
        </div>
      </div>
      <nav style={{ padding:"0 8px", flex:1 }}>
        {items.map(i => (
          <button key={i.id} onClick={() => setPage(i.id)}
            className={`nav-item${page===i.id?" active":""}`}
            style={{ width:"100%", display:"flex", alignItems:"center", gap:12, padding:"10px 12px", borderRadius:10, marginBottom:2, background:"transparent", color:page===i.id?COLORS.accent:COLORS.muted, fontSize:14, fontWeight:500, textAlign:"left", borderRight: page===i.id?`2px solid ${COLORS.accent}`:"2px solid transparent" }}>
            <span style={{ fontSize:18 }}>{i.icon}</span>{i.label}
          </button>
        ))}
      </nav>
      <div style={{ padding:"16px 12px", borderTop:`1px solid ${COLORS.border}` }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 10px", borderRadius:10, background:COLORS.subtle }}>
          <div className="avatar" style={{ width:32, height:32, background:`linear-gradient(135deg,${COLORS.purple},${COLORS.accent})`, fontSize:12 }}>YA</div>
          <div>
            <div style={{ fontSize:13, fontWeight:600 }}>You</div>
            <div style={{ fontSize:11, color:COLORS.amber }}>⬡ 840 pts</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ setPage }) {
  const stats = [
    { label:"Points", val:"840", icon:"⬡", color:COLORS.amber },
    { label:"Team Matches", val:"12", icon:"◎", color:COLORS.accent },
    { label:"Mentors", val:"3", icon:"◉", color:COLORS.teal },
    { label:"Events", val:"5", icon:"◈", color:COLORS.purple },
  ];
  return (
    <div className="fade-up" style={{ padding:32 }}>
      <div style={{ marginBottom:28 }}>
        <div style={{ fontSize:24, fontWeight:700, letterSpacing:"-.03em" }}>Good morning, Yash 👋</div>
        <div style={{ color:COLORS.muted, fontSize:14, marginTop:4 }}>3 new team requests · 2 upcoming events · 1 mentor reply</div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:28 }}>
        {stats.map(s => (
          <div key={s.label} className="card-hover" style={{ background:COLORS.card, border:`1px solid ${COLORS.border}`, borderRadius:14, padding:"18px 20px" }}>
            <div style={{ fontSize:22, marginBottom:8 }}>{s.icon}</div>
            <div style={{ fontSize:28, fontWeight:700, color:s.color }}>{s.val}</div>
            <div style={{ fontSize:12, color:COLORS.muted, marginTop:2 }}>{s.label}</div>
          </div>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1.4fr 1fr", gap:20 }}>
        <div style={{ background:COLORS.card, border:`1px solid ${COLORS.border}`, borderRadius:14, padding:20 }}>
          <div style={{ fontWeight:600, marginBottom:16, fontSize:15 }}>Upcoming Events</div>
          {EVENTS.slice(0,3).map(e => (
            <div key={e.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", borderBottom:`1px solid ${COLORS.border}` }}>
              <div style={{ width:36, height:36, borderRadius:8, background:`${e.color}20`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>
                {e.type==="hackathon"?"⚡":e.type==="internship"?"💼":"🏆"}
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:600 }}>{e.title}</div>
                <div style={{ fontSize:11, color:COLORS.muted }}>Deadline: {e.deadline} · {e.slots} slots</div>
              </div>
              <span className="badge" style={{ background:`${e.color}20`, color:e.color }}>{e.type}</span>
            </div>
          ))}
          <button className="btn-ghost" style={{ marginTop:14, width:"100%" }} onClick={() => setPage("events")}>View all events →</button>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <div style={{ background:COLORS.card, border:`1px solid ${COLORS.border}`, borderRadius:14, padding:20 }}>
            <div style={{ fontWeight:600, marginBottom:12, fontSize:15 }}>AI Team Suggestions</div>
            {AI_MEMBERS.slice(0,2).map(m => (
              <div key={m.id} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
                <div className="avatar" style={{ width:36, height:36, background:`${m.color}30`, color:m.color }}>{m.avatar}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:600 }}>{m.name}</div>
                  <div style={{ fontSize:11, color:COLORS.muted }}>{m.match}% match</div>
                </div>
                <div style={{ fontSize:11, color:COLORS.amber }}>★ {m.rating}</div>
              </div>
            ))}
            <button className="btn-primary" style={{ width:"100%", marginTop:8, fontSize:13 }} onClick={() => setPage("connect")}>Find your team →</button>
          </div>
          <div style={{ background:`linear-gradient(135deg,${COLORS.accent}15,${COLORS.teal}15)`, border:`1px solid ${COLORS.accent}30`, borderRadius:14, padding:20 }}>
            <div style={{ fontSize:13, fontWeight:600, marginBottom:4 }}>⬡ Points: 840</div>
            <div className="progress-bar" style={{ marginBottom:8 }}>
              <div className="progress-fill" style={{ width:"68%", background:`linear-gradient(90deg,${COLORS.accent},${COLORS.teal})` }} />
            </div>
            <div style={{ fontSize:11, color:COLORS.muted }}>160 pts to unlock Premium</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Events() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const types = ["all","hackathon","internship","competition"];
  const filtered = filter==="all" ? EVENTS : EVENTS.filter(e=>e.type===filter);

  if (selected) {
    const e = selected;
    return (
      <div className="fade-up" style={{ padding:32 }}>
        <button className="btn-ghost" style={{ marginBottom:20 }} onClick={() => setSelected(null)}>← Back</button>
        <div style={{ background:COLORS.card, border:`1px solid ${COLORS.border}`, borderRadius:16, padding:28, maxWidth:720 }}>
          <div style={{ display:"flex", alignItems:"flex-start", gap:16, marginBottom:24 }}>
            <div style={{ width:52, height:52, borderRadius:12, background:`${e.color}20`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24 }}>
              {e.type==="hackathon"?"⚡":e.type==="internship"?"💼":"🏆"}
            </div>
            <div>
              <div style={{ fontSize:22, fontWeight:700 }}>{e.title}</div>
              <div style={{ color:COLORS.muted, fontSize:14 }}>{e.org}</div>
            </div>
            <span className="badge" style={{ marginLeft:"auto", background:`${e.color}20`, color:e.color, fontSize:12 }}>{e.type}</span>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:24 }}>
            {[["Topic",e.topic],["Duration",e.duration],["Registration Deadline",e.deadline],["Team Size",`${e.slots} members`],["Prize",e.prize]].map(([k,v]) => (
              <div key={k} style={{ background:COLORS.subtle, borderRadius:10, padding:"12px 16px" }}>
                <div style={{ fontSize:11, color:COLORS.muted, marginBottom:4 }}>{k}</div>
                <div style={{ fontSize:14, fontWeight:600 }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ marginBottom:20 }}>
            <div style={{ fontWeight:600, marginBottom:10 }}>Requirements</div>
            {["Min 2 members","Submit project idea on Day 1","Open to all universities","Prototype required for final round"].map(r => (
              <div key={r} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6, fontSize:13, color:COLORS.muted }}>
                <span style={{ color:COLORS.teal, fontSize:16 }}>✓</span> {r}
              </div>
            ))}
          </div>
          <div style={{ display:"flex", gap:12 }}>
            <button className="btn-primary">Register Now</button>
            <button className="btn-ghost">Find Team for This →</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-up" style={{ padding:32 }}>
      <div style={{ marginBottom:24 }}>
        <div style={{ fontSize:22, fontWeight:700, marginBottom:4 }}>Events</div>
        <div style={{ color:COLORS.muted, fontSize:14 }}>Hackathons, internships, competitions — all in one place</div>
      </div>
      <div style={{ display:"flex", gap:8, marginBottom:24 }}>
        {types.map(t => (
          <button key={t} onClick={() => setFilter(t)}
            style={{ padding:"6px 16px", borderRadius:20, fontSize:13, fontWeight:500, cursor:"pointer", background:filter===t?COLORS.accent:COLORS.subtle, color:filter===t?"#fff":COLORS.muted, border:`1px solid ${filter===t?COLORS.accent:COLORS.border}`, transition:".2s" }}>
            {t.charAt(0).toUpperCase()+t.slice(1)}
          </button>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        {filtered.map(e => (
          <div key={e.id} className="card-hover" onClick={() => setSelected(e)}
            style={{ background:COLORS.card, border:`1px solid ${COLORS.border}`, borderRadius:14, padding:20, cursor:"pointer" }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
              <div style={{ width:44, height:44, borderRadius:10, background:`${e.color}20`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>
                {e.type==="hackathon"?"⚡":e.type==="internship"?"💼":"🏆"}
              </div>
              <div>
                <div style={{ fontWeight:600, fontSize:15 }}>{e.title}</div>
                <div style={{ fontSize:12, color:COLORS.muted }}>{e.org}</div>
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:14 }}>
              {[["Topic",e.topic],["Duration",e.duration],["Deadline",e.deadline],["Prize",e.prize]].map(([k,v]) => (
                <div key={k}>
                  <div style={{ fontSize:10, color:COLORS.muted }}>{k}</div>
                  <div style={{ fontSize:12, fontWeight:500, marginTop:1 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <span className="badge" style={{ background:`${e.color}20`, color:e.color }}>{e.slots} slots open</span>
              <span style={{ fontSize:12, color:COLORS.accent }}>View details →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Connect() {
  const [step, setStep] = useState(1);
  const [reqs, setReqs] = useState({ skills:[], size:"", role:"" });
  const [selected, setSelected] = useState([]);
  const [sent, setSent] = useState(false);

  const toggleSkill = (s) => setReqs(r => ({ ...r, skills: r.skills.includes(s) ? r.skills.filter(x=>x!==s) : [...r.skills,s] }));
  const toggleMember = (id) => setSelected(s => s.includes(id) ? s.filter(x=>x!==id) : [...s,id]);

  if (sent) return (
    <div className="fade-up" style={{ padding:32, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:"60vh", textAlign:"center" }}>
      <div style={{ fontSize:56, marginBottom:16 }}>🚀</div>
      <div style={{ fontSize:24, fontWeight:700, marginBottom:8 }}>Requests Sent!</div>
      <div style={{ color:COLORS.muted, marginBottom:24 }}>Waiting for {selected.length} member(s) to confirm. You'll be notified.</div>
      <button className="btn-primary" onClick={() => { setStep(1); setSelected([]); setSent(false); }}>Start New Search</button>
    </div>
  );

  return (
    <div className="fade-up" style={{ padding:32 }}>
      <div style={{ marginBottom:24 }}>
        <div style={{ fontSize:22, fontWeight:700, marginBottom:4 }}>AI Team Connect</div>
        <div style={{ color:COLORS.muted, fontSize:14 }}>Find the perfect teammates with AI-powered matching</div>
      </div>
      <div style={{ display:"flex", gap:0, marginBottom:28 }}>
        {[1,2,3].map((n,i) => (
          <div key={n} style={{ display:"flex", alignItems:"center" }}>
            <div onClick={() => n < step && setStep(n)} style={{ display:"flex", alignItems:"center", gap:8, cursor:n<step?"pointer":"default" }}>
              <div style={{ width:28, height:28, borderRadius:"50%", background:step>=n?COLORS.accent:COLORS.border, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color:"#fff", transition:".3s" }}>{n}</div>
              <span style={{ fontSize:13, color:step>=n?COLORS.text:COLORS.muted, fontWeight:step===n?600:400 }}>
                {["Set Requirements","Choose Members","Confirm & Send"][i]}
              </span>
            </div>
            {i<2 && <div style={{ width:40, height:1, background:step>n?COLORS.accent:COLORS.border, margin:"0 12px", transition:".3s" }} />}
          </div>
        ))}
      </div>

      {step===1 && (
        <div style={{ maxWidth:600 }}>
          <div style={{ fontWeight:600, marginBottom:12 }}>What skills do you need?</div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:20 }}>
            {SKILLS.map(s => <button key={s} className={`skill-pill${reqs.skills.includes(s)?" selected":""}`} onClick={() => toggleSkill(s)}>{s}</button>)}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:20 }}>
            <div>
              <div style={{ fontSize:13, color:COLORS.muted, marginBottom:6 }}>Team size needed</div>
              <select className="input-field" value={reqs.size} onChange={e => setReqs(r=>({...r,size:e.target.value}))}
                style={{ background:COLORS.subtle, border:`1px solid ${COLORS.border}`, borderRadius:10, padding:"10px 14px", color:COLORS.text }}>
                <option value="">Select size</option>
                {[2,3,4,5,6].map(n => <option key={n}>{n} members</option>)}
              </select>
            </div>
            <div>
              <div style={{ fontSize:13, color:COLORS.muted, marginBottom:6 }}>Your role</div>
              <select className="input-field" value={reqs.role} onChange={e => setReqs(r=>({...r,role:e.target.value}))}
                style={{ background:COLORS.subtle, border:`1px solid ${COLORS.border}`, borderRadius:10, padding:"10px 14px", color:COLORS.text }}>
                <option value="">Select your role</option>
                {["Team Lead","Developer","Designer","Data Scientist","IoT/Hardware","Manager"].map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
          </div>
          <button className="btn-primary" onClick={() => setStep(2)} disabled={!reqs.skills.length}>Get AI Recommendations →</button>
        </div>
      )}

      {step===2 && (
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
            <div style={{ fontWeight:600 }}>AI-Recommended Members <span style={{ fontSize:12, color:COLORS.muted, fontWeight:400 }}>based on skills · rating · requirements</span></div>
            <span style={{ fontSize:12, color:COLORS.teal }}>★ Sorted by match %</span>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:20 }}>
            {AI_MEMBERS.map(m => (
              <div key={m.id} className="card-hover" onClick={() => toggleMember(m.id)}
                style={{ background:COLORS.card, border:`1px solid ${selected.includes(m.id)?COLORS.accent:COLORS.border}`, borderRadius:12, padding:"14px 18px", cursor:"pointer", display:"flex", alignItems:"center", gap:14 }}>
                <div className="avatar" style={{ width:44, height:44, background:`${m.color}25`, color:m.color, fontSize:14 }}>{m.avatar}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:600, fontSize:14 }}>{m.name}</div>
                  <div style={{ fontSize:12, color:COLORS.muted }}>{m.university} · {m.year}</div>
                  <div style={{ display:"flex", gap:6, marginTop:6, flexWrap:"wrap" }}>
                    {m.skills.map(s => <span key={s} className="tag" style={{ background:`${COLORS.accent}15`, color:COLORS.accent }}>{s}</span>)}
                  </div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:18, fontWeight:700, color:m.match>90?COLORS.teal:COLORS.accent }}>{m.match}%</div>
                  <div style={{ fontSize:10, color:COLORS.muted }}>match</div>
                  <div style={{ fontSize:12, color:COLORS.amber, marginTop:4 }}>★ {m.rating}</div>
                </div>
                {selected.includes(m.id) && <div style={{ color:COLORS.accent, fontSize:20 }}>✓</div>}
              </div>
            ))}
          </div>
          <div style={{ display:"flex", gap:12 }}>
            <button className="btn-ghost" onClick={() => setStep(1)}>← Back</button>
            <button className="btn-primary" onClick={() => setStep(3)} disabled={!selected.length}>
              Continue with {selected.length} member{selected.length!==1?"s":""} →
            </button>
          </div>
        </div>
      )}

      {step===3 && (
        <div style={{ maxWidth:560 }}>
          <div style={{ fontWeight:600, marginBottom:16 }}>Review & Send Requests</div>
          {AI_MEMBERS.filter(m => selected.includes(m.id)).map(m => (
            <div key={m.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 16px", background:COLORS.card, border:`1px solid ${COLORS.border}`, borderRadius:10, marginBottom:10 }}>
              <div className="avatar" style={{ width:38, height:38, background:`${m.color}25`, color:m.color }}>{m.avatar}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600, fontSize:13 }}>{m.name}</div>
                <div style={{ fontSize:11, color:COLORS.muted }}>{m.university}</div>
              </div>
              <span style={{ fontSize:12, color:COLORS.teal }}>Request pending</span>
            </div>
          ))}
          <div style={{ background:`${COLORS.accent}10`, border:`1px solid ${COLORS.accent}25`, borderRadius:10, padding:"12px 16px", marginTop:16, marginBottom:20, fontSize:13, color:COLORS.muted }}>
            ℹ️ They'll receive a notification and can accept or decline. No personal info is shared until both sides confirm.
          </div>
          <div style={{ display:"flex", gap:12 }}>
            <button className="btn-ghost" onClick={() => setStep(2)}>← Back</button>
            <button className="btn-primary" onClick={() => setSent(true)}>Send {selected.length} Request{selected.length!==1?"s":""} 🚀</button>
          </div>
        </div>
      )}
    </div>
  );
}

function MentorHub() {
  const [booking, setBooking] = useState(null);
  const [booked, setBooked] = useState(false);

  if (booked) return (
    <div className="fade-up" style={{ padding:32, textAlign:"center", paddingTop:80 }}>
      <div style={{ fontSize:52 }}>✅</div>
      <div style={{ fontSize:22, fontWeight:700, margin:"16px 0 8px" }}>Session Booked!</div>
      <div style={{ color:COLORS.muted }}>You used 150 points · Session confirmed with {booking?.name}</div>
      <button className="btn-primary" style={{ marginTop:20 }} onClick={() => { setBooked(false); setBooking(null); }}>Back to Mentors</button>
    </div>
  );

  return (
    <div className="fade-up" style={{ padding:32 }}>
      <div style={{ marginBottom:24 }}>
        <div style={{ fontSize:22, fontWeight:700, marginBottom:4 }}>Mentor Hub</div>
        <div style={{ color:COLORS.muted, fontSize:14 }}>Learn from seniors · Guide juniors · Earn points</div>
      </div>
      <div style={{ display:"flex", gap:16 }}>
        <div style={{ flex:1 }}>
          <div style={{ fontWeight:600, marginBottom:14 }}>Available Mentors</div>
          {MENTORS.map(m => (
            <div key={m.id} className="card-hover" style={{ background:COLORS.card, border:`1px solid ${COLORS.border}`, borderRadius:14, padding:20, marginBottom:12 }}>
              <div style={{ display:"flex", gap:14, marginBottom:14 }}>
                <div className="avatar" style={{ width:52, height:52, background:`${m.color}25`, color:m.color, fontSize:16 }}>{m.avatar}</div>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <div style={{ fontWeight:700, fontSize:15 }}>{m.name}</div>
                    <span className="badge" style={{ background:`${m.color}20`, color:m.color, fontSize:10 }}>{m.badge}</span>
                  </div>
                  <div style={{ fontSize:12, color:COLORS.muted }}>{m.role}</div>
                  <div style={{ display:"flex", gap:6, marginTop:8, flexWrap:"wrap" }}>
                    {m.expertise.map(e => <span key={e} className="tag" style={{ background:COLORS.subtle, color:COLORS.muted }}>{e}</span>)}
                  </div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:13, color:COLORS.amber }}>★ {m.rating}</div>
                  <div style={{ fontSize:11, color:COLORS.muted }}>{m.sessions} sessions</div>
                </div>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", borderTop:`1px solid ${COLORS.border}`, paddingTop:12 }}>
                <div style={{ fontSize:13 }}>
                  <span style={{ color:COLORS.amber }}>⬡</span>
                  <span style={{ fontWeight:600, marginLeft:4 }}>{m.points} pts</span>
                  <span style={{ color:COLORS.muted }}> / session</span>
                </div>
                <button className="btn-primary" style={{ fontSize:12, padding:"7px 16px" }} onClick={() => { setBooking(m); setBooked(true); }}>Book Session</button>
              </div>
            </div>
          ))}
        </div>
        <div style={{ width:260 }}>
          <div style={{ background:COLORS.card, border:`1px solid ${COLORS.border}`, borderRadius:14, padding:20, marginBottom:16 }}>
            <div style={{ fontWeight:600, marginBottom:12 }}>Become a Mentor</div>
            <div style={{ fontSize:13, color:COLORS.muted, lineHeight:1.7, marginBottom:14 }}>Share your experience with hackathons, internships, and projects. Earn points for every session.</div>
            <div style={{ marginBottom:14 }}>
              {["Guide juniors","Earn ⬡ points","Build reputation","Get rated & reviewed"].map(b => (
                <div key={b} style={{ display:"flex", gap:8, alignItems:"center", marginBottom:6, fontSize:13, color:COLORS.muted }}>
                  <span style={{ color:COLORS.teal }}>✓</span> {b}
                </div>
              ))}
            </div>
            <button className="btn-primary" style={{ width:"100%", fontSize:13 }}>Become a Mentor →</button>
          </div>
          <div style={{ background:COLORS.card, border:`1px solid ${COLORS.border}`, borderRadius:14, padding:20 }}>
            <div style={{ fontWeight:600, marginBottom:12 }}>Rate a Mentor</div>
            {["Technical Skills","Communication","Punctuality","Overall"].map((c,i) => (
              <div key={c} style={{ marginBottom:12 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:COLORS.muted, marginBottom:4 }}>
                  <span>{c}</span><span>{[4.9,4.7,4.8,4.8][i]}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width:`${[98,94,96,96][i]}%`, background:`linear-gradient(90deg,${COLORS.accent},${COLORS.teal})` }} />
                </div>
              </div>
            ))}
            <button className="btn-ghost" style={{ width:"100%", fontSize:13, marginTop:4 }}>Submit Rating</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Messages() {
  const [active, setActive] = useState(MESSAGES[0]);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState([
    { from:"them", text:"Hey! Saw you're building an AI app for TechSpark. Want to collaborate?", time:"2m ago" },
    { from:"me", text:"Yes! I'm working on the backend side. Are you doing frontend?", time:"1m ago" },
    { from:"them", text:"Exactly! I specialize in React + UI/UX. Let's form a team!", time:"Just now" },
  ]);

  const send = () => {
    if (!input.trim()) return;
    setMsgs(m => [...m, { from:"me", text:input, time:"Now" }]);
    setInput("");
  };

  return (
    <div className="fade-up" style={{ padding:32 }}>
      <div style={{ marginBottom:20, fontSize:22, fontWeight:700 }}>Messages</div>
      <div style={{ display:"flex", gap:0, height:500, background:COLORS.card, border:`1px solid ${COLORS.border}`, borderRadius:14, overflow:"hidden" }}>
        <div style={{ width:260, borderRight:`1px solid ${COLORS.border}`, overflowY:"auto" }}>
          {MESSAGES.map(m => (
            <div key={m.id} onClick={() => setActive(m)}
              style={{ padding:"14px 16px", cursor:"pointer", background:active?.id===m.id?COLORS.subtle:"transparent", borderBottom:`1px solid ${COLORS.border}`, transition:".2s" }}>
              <div style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
                <div className="avatar" style={{ width:38, height:38, background:`${m.color}25`, color:m.color, flexShrink:0, fontSize:13 }}>{m.avatar}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:"flex", justifyContent:"space-between" }}>
                    <div style={{ fontSize:13, fontWeight:600, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis", maxWidth:130 }}>{m.from}</div>
                    <div style={{ fontSize:10, color:COLORS.muted }}>{m.time}</div>
                  </div>
                  <div style={{ fontSize:12, color:COLORS.muted, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{m.text}</div>
                  {m.unread && <div style={{ width:6, height:6, borderRadius:"50%", background:COLORS.accent, marginTop:4 }} />}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ flex:1, display:"flex", flexDirection:"column" }}>
          <div style={{ padding:"14px 18px", borderBottom:`1px solid ${COLORS.border}`, display:"flex", alignItems:"center", gap:10 }}>
            <div className="avatar" style={{ width:34, height:34, background:`${active?.color}25`, color:active?.color, fontSize:12 }}>{active?.avatar}</div>
            <div>
              <div style={{ fontWeight:600, fontSize:14 }}>{active?.from}</div>
              <div style={{ fontSize:11, color:COLORS.teal }}>● Online</div>
            </div>
            <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
              <button className="btn-ghost" style={{ padding:"6px 12px", fontSize:12 }}>🎤 Voice</button>
              <button className="btn-ghost" style={{ padding:"6px 12px", fontSize:12 }}>📹 Meet</button>
            </div>
          </div>
          <div style={{ flex:1, overflowY:"auto", padding:"16px 18px", display:"flex", flexDirection:"column", gap:10 }}>
            {msgs.map((m,i) => (
              <div key={i} style={{ display:"flex", justifyContent:m.from==="me"?"flex-end":"flex-start" }}>
                <div style={{ maxWidth:"70%", background:m.from==="me"?COLORS.accent:COLORS.subtle, borderRadius:m.from==="me"?"14px 14px 4px 14px":"14px 14px 14px 4px", padding:"9px 14px", fontSize:13, color:m.from==="me"?"#fff":COLORS.text }}>
                  {m.text}
                  <div style={{ fontSize:10, color:m.from==="me"?"rgba(255,255,255,.6)":COLORS.muted, marginTop:2 }}>{m.time}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ padding:"12px 16px", borderTop:`1px solid ${COLORS.border}`, display:"flex", gap:10 }}>
            <input className="input-field" placeholder="Type a message..." value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key==="Enter" && send()}
              style={{ background:COLORS.subtle, border:`1px solid ${COLORS.border}` }} />
            <button className="btn-primary" style={{ padding:"10px 18px" }} onClick={send}>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Profile() {
  const [activeTab, setActiveTab] = useState("skills");
  const skills = ["React","Python","UI/UX","Node.js"];
  const certs = ["Google ML Crash Course","AWS Cloud Practitioner","HackMIT 2025 Finalist"];

  return (
    <div className="fade-up" style={{ padding:32 }}>
      <div style={{ display:"flex", gap:24, marginBottom:28 }}>
        <div style={{ background:COLORS.card, border:`1px solid ${COLORS.border}`, borderRadius:14, padding:24, flex:1, display:"flex", gap:20, alignItems:"flex-start" }}>
          <div className="avatar" style={{ width:72, height:72, background:`linear-gradient(135deg,${COLORS.accent},${COLORS.purple})`, fontSize:24, color:"#fff" }}>YA</div>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:20, fontWeight:700 }}>Yash Agarwal</div>
            <div style={{ fontSize:13, color:COLORS.muted }}>yash@university.edu · 3rd Year · B.Tech CSE</div>
            <div style={{ fontSize:12, color:COLORS.muted, marginTop:2 }}>Jaipur Engineering College · Reg: JEC/2022/044</div>
            <div style={{ display:"flex", gap:8, marginTop:10, flexWrap:"wrap" }}>
              {skills.map(s => <span key={s} className="tag" style={{ background:`${COLORS.accent}15`, color:COLORS.accent }}>{s}</span>)}
            </div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:28, fontWeight:700, color:COLORS.amber }}>⬡ 840</div>
            <div style={{ fontSize:11, color:COLORS.muted }}>points</div>
            <div style={{ fontSize:13, color:COLORS.amber, marginTop:4 }}>★ 4.7 rating</div>
          </div>
        </div>
        <div style={{ width:200 }}>
          <div style={{ background:COLORS.card, border:`1px solid ${COLORS.border}`, borderRadius:14, padding:16, marginBottom:12 }}>
            <div style={{ fontSize:12, color:COLORS.muted, marginBottom:8 }}>Point breakdown</div>
            {[["Certificates","320 pts"],["Mentoring","280 pts"],["Projects","160 pts"],["Referrals","80 pts"]].map(([k,v]) => (
              <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:6 }}>
                <span style={{ color:COLORS.muted }}>{k}</span>
                <span style={{ color:COLORS.amber, fontWeight:600 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display:"flex", gap:8, marginBottom:20 }}>
        {["skills","experience","certificates","ratings"].map(t => (
          <button key={t} onClick={() => setActiveTab(t)}
            style={{ padding:"7px 16px", borderRadius:20, fontSize:13, fontWeight:500, cursor:"pointer",
              background:activeTab===t?COLORS.accent:COLORS.subtle, color:activeTab===t?"#fff":COLORS.muted,
              border:`1px solid ${activeTab===t?COLORS.accent:COLORS.border}`, transition:".2s", textTransform:"capitalize" }}>
            {t}
          </button>
        ))}
      </div>

      {activeTab==="skills" && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          <div style={{ background:COLORS.card, border:`1px solid ${COLORS.border}`, borderRadius:14, padding:20 }}>
            <div style={{ fontWeight:600, marginBottom:14 }}>Technical Skills</div>
            {[["React",90],["Python",80],["UI/UX",75],["Node.js",65]].map(([s,p]) => (
              <div key={s} style={{ marginBottom:12 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:4 }}>
                  <span>{s}</span><span style={{ color:COLORS.muted }}>{p}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width:`${p}%`, background:`linear-gradient(90deg,${COLORS.accent},${COLORS.teal})` }} />
                </div>
              </div>
            ))}
          </div>
          <div style={{ background:COLORS.card, border:`1px solid ${COLORS.border}`, borderRadius:14, padding:20 }}>
            <div style={{ fontWeight:600, marginBottom:14 }}>Soft Skills</div>
            {[["Leadership",85],["Communication",78],["Adaptability",88],["Punctuality",92]].map(([s,p]) => (
              <div key={s} style={{ marginBottom:12 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:4 }}>
                  <span>{s}</span><span style={{ color:COLORS.muted }}>{p}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width:`${p}%`, background:`linear-gradient(90deg,${COLORS.purple},${COLORS.accent})` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab==="experience" && (
        <div style={{ background:COLORS.card, border:`1px solid ${COLORS.border}`, borderRadius:14, padding:20 }}>
          {[
            { type:"Hackathon", title:"Smart India Hackathon 2025", result:"Finalist", icon:"⚡", color:COLORS.accent },
            { type:"Internship", title:"Web Dev Intern @ StartupXYZ", result:"3 months", icon:"💼", color:COLORS.teal },
            { type:"Workshop", title:"ML Bootcamp — IIT Delhi", result:"Completed", icon:"🎓", color:COLORS.purple },
            { type:"Competition", title:"Code Relay — College Fest", result:"2nd Place", icon:"🏆", color:COLORS.amber },
          ].map((e,i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:14, padding:"12px 0", borderBottom:i<3?`1px solid ${COLORS.border}`:"none" }}>
              <div style={{ width:40, height:40, borderRadius:10, background:`${e.color}20`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>{e.icon}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600, fontSize:13 }}>{e.title}</div>
                <div style={{ fontSize:11, color:COLORS.muted }}>{e.type}</div>
              </div>
              <span className="badge" style={{ background:`${e.color}20`, color:e.color }}>{e.result}</span>
            </div>
          ))}
        </div>
      )}

      {activeTab==="certificates" && (
        <div style={{ background:COLORS.card, border:`1px solid ${COLORS.border}`, borderRadius:14, padding:20 }}>
          {certs.map((c,i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:14, padding:"12px 0", borderBottom:i<certs.length-1?`1px solid ${COLORS.border}`:"none" }}>
              <div style={{ width:40, height:40, borderRadius:10, background:`${COLORS.teal}20`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>📜</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600, fontSize:13 }}>{c}</div>
                <div style={{ fontSize:11, color:COLORS.muted }}>Verified · +80 pts</div>
              </div>
              <span className="badge" style={{ background:`${COLORS.teal}20`, color:COLORS.teal }}>Verified</span>
            </div>
          ))}
          <button className="btn-ghost" style={{ marginTop:14, width:"100%", fontSize:13 }}>+ Upload Certificate</button>
        </div>
      )}

      {activeTab==="ratings" && (
        <div style={{ background:COLORS.card, border:`1px solid ${COLORS.border}`, borderRadius:14, padding:20, maxWidth:500 }}>
          <div style={{ fontWeight:600, marginBottom:16 }}>Your ratings from teams</div>
          {[["Technical Skills",4.8],["Soft Skills",4.6],["Personality",4.9],["Overall",4.7]].map(([c,r]) => (
            <div key={c} style={{ marginBottom:14 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4, fontSize:13 }}>
                <span>{c}</span><span style={{ color:COLORS.amber, fontWeight:600 }}>★ {r}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width:`${(r/5)*100}%`, background:`linear-gradient(90deg,${COLORS.amber},${COLORS.accent})` }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Signup({ onDone }) {
  const [step, setStep] = useState(1);
  const [skills, setSkills] = useState([]);
  const [soft, setSoft] = useState([]);
  const toggle = (arr, setArr, v) => setArr(a => a.includes(v) ? a.filter(x=>x!==v) : [...a,v]);

  return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:COLORS.bg, padding:24 }}>
      <div style={{ width:"100%", maxWidth:480, background:COLORS.card, border:`1px solid ${COLORS.border}`, borderRadius:20, padding:36 }}>
        <div style={{ textAlign:"center", marginBottom:28 }}>
          <div style={{ width:48, height:48, borderRadius:12, background:`linear-gradient(135deg,${COLORS.accent},${COLORS.teal})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, margin:"0 auto 12px" }}>⬡</div>
          <div style={{ fontSize:22, fontWeight:700 }}>TeamForge</div>
          <div style={{ fontSize:13, color:COLORS.muted, marginTop:4 }}>{step===1?"Personal Info":step===2?"Skills & Experience":"You're all set!"}</div>
        </div>

        <div style={{ display:"flex", gap:6, marginBottom:24 }}>
          {[1,2].map(n => <div key={n} style={{ flex:1, height:3, borderRadius:2, background:step>=n?COLORS.accent:COLORS.border, transition:".3s" }} />)}
        </div>

        {step===1 && (
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {[["Full Name","text","Yash Agarwal"],["Email","email","yash@college.edu"],["University / School","text","Jaipur Engineering College"],["Registration No.","text","JEC/2022/044"]].map(([label,type,ph]) => (
              <div key={label}>
                <div style={{ fontSize:12, color:COLORS.muted, marginBottom:5 }}>{label}</div>
                <input className="input-field" type={type} placeholder={ph} style={{ background:COLORS.subtle, border:`1px solid ${COLORS.border}` }} />
              </div>
            ))}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              {[["Year","1st,2nd,3rd,4th"],["Course","B.Tech,BCA,MCA,MBA,BSc"]].map(([label,opts]) => (
                <div key={label}>
                  <div style={{ fontSize:12, color:COLORS.muted, marginBottom:5 }}>{label}</div>
                  <select style={{ background:COLORS.subtle, border:`1px solid ${COLORS.border}`, borderRadius:10, padding:"10px 14px", color:COLORS.text, width:"100%", fontSize:14, outline:"none" }}>
                    {opts.split(",").map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <button className="btn-primary" style={{ marginTop:8 }} onClick={() => setStep(2)}>Next: Skills →</button>
          </div>
        )}

        {step===2 && (
          <div>
            <div style={{ marginBottom:16 }}>
              <div style={{ fontWeight:600, fontSize:14, marginBottom:10 }}>Technical Skills</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
                {SKILLS.slice(0,10).map(s => <button key={s} className={`skill-pill${skills.includes(s)?" selected":""}`} onClick={() => toggle(skills,setSkills,s)}>{s}</button>)}
              </div>
            </div>
            <div style={{ marginBottom:16 }}>
              <div style={{ fontWeight:600, fontSize:14, marginBottom:10 }}>Soft Skills</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
                {SOFT.map(s => <button key={s} className={`skill-pill${soft.includes(s)?" selected":""}`} onClick={() => toggle(soft,setSoft,s)}>{s}</button>)}
              </div>
            </div>
            <div style={{ marginBottom:20 }}>
              <div style={{ fontWeight:600, fontSize:14, marginBottom:10 }}>Experience</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
                {["Hackathon","Internship","Workshop","Competition","Research"].map(s => <button key={s} className="skill-pill">{s}</button>)}
              </div>
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button className="btn-ghost" onClick={() => setStep(1)}>← Back</button>
              <button className="btn-primary" style={{ flex:1 }} onClick={onDone}>Create Account 🚀</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [authed, setAuthed] = useState(false);
  const [page, setPage] = useState("dashboard");

  if (!authed) return (
    <>
      <style>{css}</style>
      <Signup onDone={() => setAuthed(true)} />
    </>
  );

  const pages = { dashboard: <Dashboard setPage={setPage} />, events: <Events />, connect: <Connect />, mentor: <MentorHub />, messages: <Messages />, profile: <Profile /> };

  return (
    <>
      <style>{css}</style>
      <div style={{ display:"flex", minHeight:"100vh" }}>
        <Sidebar page={page} setPage={setPage} />
        <div style={{ flex:1, overflowY:"auto" }}>
          {pages[page]}
        </div>
      </div>
    </>
  );
}
