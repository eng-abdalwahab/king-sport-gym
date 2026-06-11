// ═══════════════════════════════════
//  KING SPORT GYM — app.js
// ═══════════════════════════════════

const COLORS = ["#ef4444","#f97316","#eab308","#22c55e","#3b82f6","#a855f7","#ec4899","#14b8a6"];
const ICONS  = ["💪","🫁","🔙","🦵","🔝","⚡","🏋️","🤸","🔥","🦾"];

const DEFAULT_MUSCLES = [
  { id:1, name:"صدر",   icon:"🫁", color:"#ef4444", exercises:["بنش برس","فلاي كيبل","دمبل برس"] },
  { id:2, name:"ظهر",   icon:"🔙", color:"#f97316", exercises:["ديدليفت","لات بول داون","روينج"] },
  { id:3, name:"أرجل",  icon:"🦵", color:"#eab308", exercises:["سكوات","ليج برس","ليج كيرل"] },
  { id:4, name:"أكتاف", icon:"🔝", color:"#3b82f6", exercises:["شولدر برس","لاترال ريز"] },
  { id:5, name:"ذراع",  icon:"💪", color:"#22c55e", exercises:["كيرل بايسبس","تراي بوشداون"] },
  { id:6, name:"بطن",   icon:"⚡", color:"#a855f7", exercises:["كرانش","بلانك"] },
];

// ── State ──────────────────────────
let muscles  = JSON.parse(localStorage.getItem("ksg_muscles") || "null") || DEFAULT_MUSCLES;
let history  = JSON.parse(localStorage.getItem("ksg_history") || "[]");
let screen   = "main";   // main | muscle | log
let activeId = null;
let activeEx = null;
let sets     = [{w:"",r:""}];
let mainTab  = "muscles";
let newMIcon = "💪";
let newMColor= COLORS[0];
let showForm = false;

function save() {
  localStorage.setItem("ksg_muscles", JSON.stringify(muscles));
  localStorage.setItem("ksg_history", JSON.stringify(history));
}

// ── Render helpers ─────────────────
const $ = id => document.getElementById(id);
const el = (tag, attrs={}, ...children) => {
  const e = document.createElement(tag);
  Object.entries(attrs).forEach(([k,v]) => {
    if (k === "style" && typeof v === "object") Object.assign(e.style, v);
    else if (k.startsWith("on")) e.addEventListener(k.slice(2).toLowerCase(), v);
    else e.setAttribute(k, v);
  });
  children.flat().forEach(c => e.appendChild(typeof c === "string" ? document.createTextNode(c) : c));
  return e;
};

const css = {
  page:  { minHeight:"100vh", background:"#0a0a0a", color:"#f0f0f0", fontFamily:"system-ui,sans-serif", direction:"rtl" },
  input: { background:"#1e1e2e", border:"1px solid #333", borderRadius:"8px", color:"#fff", padding:"10px 12px", fontSize:"14px", width:"100%", outline:"none" },
  btn:   (bg="#ff6b00") => ({ background:bg, border:"none", borderRadius:"10px", color:"#fff", padding:"11px 16px", cursor:"pointer", fontWeight:"700", fontSize:"14px" }),
};

// ── RENDER ─────────────────────────
function render() {
  const root = $("root");
  root.innerHTML = "";

  if (screen === "main")   root.appendChild(renderMain());
  if (screen === "muscle") root.appendChild(renderMuscle());
  if (screen === "log")    root.appendChild(renderLog());
}

// ════════════════════════════════════
//  SCREEN: MAIN
// ════════════════════════════════════
function renderMain() {
  const div = el("div", { style: css.page });

  // Header
  div.appendChild(el("div", { style:{ background:"linear-gradient(90deg,#ff6b00,#ff0080)", padding:"18px 16px", textAlign:"center" }},
    el("div", { style:{ fontSize:"22px", fontWeight:"900", letterSpacing:"1px" }}, "👑 King Sport Gym"),
    el("div", { style:{ fontSize:"12px", opacity:".8", marginTop:"4px" }}, new Date().toLocaleDateString("ar-SA", { weekday:"long", year:"numeric", month:"long", day:"numeric" }))
  ));

  // Tabs
  const tabBar = el("div", { style:{ display:"flex", background:"#111", borderBottom:"1px solid #222" }});
  [["muscles","🏋️ العضلات"],["history","📊 السجل"]].forEach(([k,l]) => {
    const active = mainTab === k;
    const t = el("button", {
      style:{ flex:"1", padding:"13px", background:"none", border:"none", color: active?"#ff6b00":"#888",
              fontWeight: active?"800":"500", fontSize:"14px", cursor:"pointer",
              borderBottom: active?"3px solid #ff6b00":"3px solid transparent" },
      onClick: () => { mainTab = k; render(); }
    }, l);
    tabBar.appendChild(t);
  });
  div.appendChild(tabBar);

  const body = el("div", { style:{ padding:"14px 14px 90px" }});

  if (mainTab === "muscles") {
    // Grid
    const grid = el("div", { style:{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px", marginBottom:"14px" }});
    muscles.forEach(m => {
      const card = el("button", {
        style:{ background:`linear-gradient(135deg,${m.color}22,${m.color}11)`, border:`1px solid ${m.color}44`,
                borderRadius:"16px", padding:"20px 14px", cursor:"pointer", textAlign:"center", color:"#fff", width:"100%" },
        onClick: () => { activeId = m.id; screen = "muscle"; render(); }
      },
        el("div", { style:{ fontSize:"32px" }}, m.icon),
        el("div", { style:{ fontWeight:"800", fontSize:"15px", marginTop:"6px" }}, m.name),
        el("div", { style:{ fontSize:"11px", color:m.color, marginTop:"3px" }}, `${m.exercises.length} تمرين`)
      );
      grid.appendChild(card);
    });
    body.appendChild(grid);

    // Add Muscle Button / Form
    if (!showForm) {
      body.appendChild(el("button", {
        style:{ ...css.btn(), width:"100%" },
        onClick: () => { showForm = true; newMIcon = "💪"; newMColor = COLORS[0]; render(); }
      }, "+ إضافة عضلة جديدة"));
    } else {
      const form = el("div", { style:{ background:"#1e1e2e", border:"1px solid #ff6b0040", borderRadius:"14px", padding:"16px" }});
      form.appendChild(el("div", { style:{ fontWeight:"700", color:"#ff6b00", marginBottom:"12px" }}, "✨ عضلة جديدة"));

      const nameInput = el("input", { placeholder:"اسم العضلة...", style:{ ...css.input, marginBottom:"10px", display:"block" }});
      form.appendChild(nameInput);

      // Icon picker
      form.appendChild(el("div", { style:{ fontSize:"12px", color:"#888", marginBottom:"6px" }}, "الأيقونة:"));
      const iconRow = el("div", { style:{ display:"flex", flexWrap:"wrap", gap:"6px", marginBottom:"10px" }});
      ICONS.forEach(ic => {
        const b = el("button", {
          style:{ background: newMIcon===ic?"#ff6b0030":"#252535", border: newMIcon===ic?"2px solid #ff6b00":"2px solid transparent",
                  borderRadius:"8px", padding:"5px 8px", cursor:"pointer", fontSize:"20px" },
          onClick: () => { newMIcon = ic; render(); setTimeout(() => nameInput.focus(), 0); }
        }, ic);
        iconRow.appendChild(b);
      });
      form.appendChild(iconRow);

      // Color picker
      form.appendChild(el("div", { style:{ fontSize:"12px", color:"#888", marginBottom:"6px" }}, "اللون:"));
      const colorRow = el("div", { style:{ display:"flex", gap:"8px", marginBottom:"14px" }});
      COLORS.forEach(c => {
        const b = el("button", {
          style:{ width:"28px", height:"28px", borderRadius:"50%", background:c, cursor:"pointer",
                  border: newMColor===c?"3px solid #fff":"3px solid transparent" },
          onClick: () => { newMColor = c; render(); }
        });
        colorRow.appendChild(b);
      });
      form.appendChild(colorRow);

      const btns = el("div", { style:{ display:"flex", gap:"8px" }});
      btns.appendChild(el("button", {
        style:{ ...css.btn(), flex:"1" },
        onClick: () => {
          const name = nameInput.value.trim();
          if (!name) return;
          muscles.push({ id: Date.now(), name, icon: newMIcon, color: newMColor, exercises: [] });
          save(); showForm = false; render();
        }
      }, "إضافة"));
      btns.appendChild(el("button", {
        style:{ ...css.btn("#2a2a2a"), flex:"1" },
        onClick: () => { showForm = false; render(); }
      }, "إلغاء"));
      form.appendChild(btns);
      body.appendChild(form);
    }
  }

  if (mainTab === "history") {
    if (history.length === 0) {
      body.appendChild(el("div", { style:{ textAlign:"center", padding:"60px 0", color:"#555" }},
        el("div", { style:{ fontSize:"40px" }}, "📊"),
        el("p", { style:{ marginTop:"8px" }}, "لا يوجد سجل بعد")
      ));
    } else {
      history.forEach(h => {
        const card = el("div", { style:{ background:"#1e1e2e", border:`1px solid ${h.color}30`, borderRight:`4px solid ${h.color}`, borderRadius:"12px", padding:"12px 14px", marginBottom:"10px" }});
        const top = el("div", { style:{ display:"flex", justifyContent:"space-between", marginBottom:"6px" }});
        const left = el("div");
        left.appendChild(el("span", { style:{ fontWeight:"700" }}, h.ex));
        left.appendChild(el("span", { style:{ fontSize:"11px", color:h.color, marginRight:"8px", background:`${h.color}20`, borderRadius:"6px", padding:"2px 7px" }}, h.muscle));
        top.appendChild(left);
        top.appendChild(el("span", { style:{ color:"#ff6b00", fontWeight:"700" }}, `${h.vol} كغ`));
        card.appendChild(top);
        card.appendChild(el("div", { style:{ fontSize:"11px", color:"#555", marginBottom:"6px" }}, h.date));
        const setsRow = el("div", { style:{ display:"flex", gap:"6px", flexWrap:"wrap" }});
        h.sets.forEach((s,i) => {
          setsRow.appendChild(el("span", { style:{ background:"#252540", borderRadius:"6px", padding:"3px 8px", fontSize:"12px" }}, `${s.w}كغ × ${s.r}`));
        });
        card.appendChild(setsRow);
        body.appendChild(card);
      });
    }
  }

  div.appendChild(body);
  return div;
}

// ════════════════════════════════════
//  SCREEN: MUSCLE
// ════════════════════════════════════
function renderMuscle() {
  const m = muscles.find(x => x.id === activeId);
  const div = el("div", { style: css.page });

  div.appendChild(el("div", { style:{ background:`linear-gradient(90deg,${m.color},${m.color}88)`, padding:"18px 16px", textAlign:"center" }},
    el("div", { style:{ fontSize:"20px", fontWeight:"900" }}, `${m.icon} ${m.name}`),
    el("div", { style:{ fontSize:"12px", opacity:".8" }}, `${m.exercises.length} تمرين`)
  ));

  const body = el("div", { style:{ padding:"14px 14px 90px" }});

  // Back
  body.appendChild(el("button", {
    style:{ background:"#1e1e2e", border:"none", color:"#aaa", borderRadius:"8px", padding:"7px 14px", cursor:"pointer", fontSize:"13px", marginBottom:"14px" },
    onClick: () => { screen = "main"; render(); }
  }, "← العضلات"));

  // Add exercise input
  const row = el("div", { style:{ display:"flex", gap:"8px", marginBottom:"16px" }});
  const exInput = el("input", { placeholder:"اسم التمرين الجديد...", style:{ ...css.input, flex:"1" }});
  exInput.addEventListener("keydown", e => { if (e.key === "Enter") addEx(); });
  function addEx() {
    const name = exInput.value.trim();
    if (!name) return;
    m.exercises.push(name);
    save(); render();
  }
  row.appendChild(exInput);
  row.appendChild(el("button", { style:{ ...css.btn(m.color), whiteSpace:"nowrap" }, onClick: addEx }, "+ إضافة"));
  body.appendChild(row);

  // Exercise list
  if (m.exercises.length === 0) {
    body.appendChild(el("div", { style:{ textAlign:"center", padding:"40px 0", color:"#555" }},
      el("div", { style:{ fontSize:"36px" }}, "🏋️"),
      el("p", { style:{ marginTop:"8px" }}, "لا يوجد تمارين بعد")
    ));
  } else {
    m.exercises.forEach((ex, i) => {
      const card = el("div", { style:{ background:"#1e1e2e", border:`1px solid ${m.color}30`, borderRight:`4px solid ${m.color}`, borderRadius:"12px", padding:"12px 14px", marginBottom:"8px", display:"flex", alignItems:"center", gap:"10px" }});
      card.appendChild(el("span", { style:{ flex:"1", fontWeight:"600" }}, ex));
      card.appendChild(el("button", {
        style:{ ...css.btn(m.color), padding:"7px 14px", fontSize:"13px" },
        onClick: () => { activeEx = ex; sets = [{w:"",r:""}]; screen = "log"; render(); }
      }, "تسجيل 🔥"));
      card.appendChild(el("button", {
        style:{ background:"none", border:"none", color:"#f44", cursor:"pointer", fontSize:"16px" },
        onClick: () => { m.exercises.splice(i,1); save(); render(); }
      }, "🗑️"));
      body.appendChild(card);
    });
  }

  // Delete muscle
  body.appendChild(el("button", {
    style:{ ...css.btn("#1a0a0a"), width:"100%", marginTop:"20px", border:"1px solid #f4444430", color:"#f44" },
    onClick: () => {
      if (confirm(`حذف عضلة ${m.name}؟`)) {
        muscles = muscles.filter(x => x.id !== m.id);
        save(); screen = "main"; render();
      }
    }
  }, `🗑️ حذف عضلة ${m.name}`));

  div.appendChild(body);
  return div;
}

// ════════════════════════════════════
//  SCREEN: LOG
// ════════════════════════════════════
function renderLog() {
  const m = muscles.find(x => x.id === activeId);
  const div = el("div", { style: css.page });

  div.appendChild(el("div", { style:{ background:`linear-gradient(90deg,${m.color},${m.color}99)`, padding:"18px 16px", textAlign:"center" }},
    el("div", { style:{ fontSize:"18px", fontWeight:"900" }}, `${m.icon} ${m.name} — ${activeEx}`)
  ));

  const body = el("div", { style:{ padding:"14px 14px 90px" }});

  // Back
  body.appendChild(el("button", {
    style:{ background:"#1e1e2e", border:"none", color:"#aaa", borderRadius:"8px", padding:"7px 14px", cursor:"pointer", fontSize:"13px", marginBottom:"14px" },
    onClick: () => { screen = "muscle"; render(); }
  }, "← رجوع"));

  // Header row
  const hdr = el("div", { style:{ display:"grid", gridTemplateColumns:"32px 1fr 1fr 32px", gap:"8px", color:"#888", fontSize:"12px", textAlign:"center", marginBottom:"6px" }});
  ["#","وزن (كغ)","تكرارات",""].forEach(t => hdr.appendChild(el("span",{},t)));
  body.appendChild(hdr);

  // Sets
  const setsContainer = el("div", { id:"sets-container" });
  function renderSets() {
    setsContainer.innerHTML = "";
    sets.forEach((s, i) => {
      const row = el("div", { style:{ display:"grid", gridTemplateColumns:"32px 1fr 1fr 32px", gap:"8px", marginBottom:"8px", alignItems:"center" }});
      row.appendChild(el("div", { style:{ background:m.color, borderRadius:"7px", height:"34px", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:"800", fontSize:"13px", color:"#fff" }}, String(i+1)));
      const wInput = el("input", { type:"number", placeholder:"0", style:{ ...css.input, textAlign:"center" }});
      wInput.value = s.w;
      wInput.addEventListener("input", e => { sets[i].w = e.target.value; });
      const rInput = el("input", { type:"number", placeholder:"0", style:{ ...css.input, textAlign:"center" }});
      rInput.value = s.r;
      rInput.addEventListener("input", e => { sets[i].r = e.target.value; });
      row.appendChild(wInput);
      row.appendChild(rInput);
      row.appendChild(el("button", {
        style:{ background:"#2a0a0a", border:"none", borderRadius:"7px", color:"#f66", cursor:"pointer", height:"34px", fontSize:"14px", width:"100%" },
        onClick: () => { sets.splice(i,1); renderSets(); }
      }, "✕"));
      setsContainer.appendChild(row);
    });
  }
  renderSets();
  body.appendChild(setsContainer);

  body.appendChild(el("button", {
    style:{ width:"100%", background:"transparent", border:"2px dashed #333", borderRadius:"10px", color:"#888", padding:"10px", cursor:"pointer", marginBottom:"10px", fontSize:"14px" },
    onClick: () => { sets.push({w:"",r:""}); renderSets(); }
  }, "+ إضافة عدة"));

  body.appendChild(el("button", {
    style:{ ...css.btn(m.color), width:"100%" },
    onClick: () => {
      const valid = sets.filter(s => s.w && s.r);
      if (!valid.length) return;
      const vol = valid.reduce((a,s) => a + parseFloat(s.w)*parseInt(s.r), 0);
      history.unshift({
        id: Date.now(), muscle: m.name, color: m.color, ex: activeEx,
        sets: valid.map(s => ({w:s.w, r:s.r})), vol,
        date: new Date().toLocaleDateString("ar-SA")
      });
      save();
      sets = [{w:"",r:""}];
      screen = "muscle"; render();
    }
  }, "💾 حفظ التمرين"));

  div.appendChild(body);
  return div;
}

// ── Boot ───────────────────────────
render();
