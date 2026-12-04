
(function() {
  const STORE = "py_c68_v2";
  const st = {
    theme: "dark", nav: "chapters", student: "Nainshi",
    chId: 3, lIdx: 0, tab: "learn",
    done: new Set(), revealed: new Set(), xp: 0,
    notesOpen: false, notesAll: false,
    labCode: 'a = 4\nb = 5\nprint(a + b)', labInputs: "Nainshi\n12", labOut: "", labErr: false, labHint: "",
    sim: { bits: [1, 0, 1, 0], interpStep: 0, interpErr: false, pyCard: "yt",
           interCode: 'print("Nainshi")', interLost: false, scriptCode: 'print("Nainshi")', scriptSaved: false,
           pPart: "print", escMode: "newline", varName: "marks", varVal: "95", typePick: "25", castMode: "int" }
  };

  function load() {
    try {
      const d = JSON.parse(localStorage.getItem(STORE) || "{}");
      if (d.theme) st.theme = d.theme;
      if (d.student) st.student = d.student;
      if (Array.isArray(d.done)) st.done = new Set(d.done);
      if (typeof d.xp === "number") st.xp = d.xp;
    } catch (e) {}
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify({ theme: st.theme, student: st.student, done: [...st.done], xp: st.xp })); } catch (e) {}
  }
  function esc(s) { return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function isGirl() {
    const obj = window.C68_STUDENTS.find(x => x.name === st.student);
    return !obj || obj.g === "f";
  }
  function P(s) {
    const f = isGirl();
    return String(s)
      .replace(/\{S\}/g, st.student)
      .replace(/\{seekh\}/g, f ? "सीखेगी" : "सीखेगा")
      .replace(/\{samjh\}/g, f ? "समझेगी" : "समझेगा")
      .replace(/\{likh\}/g, f ? "लिखेगी" : "लिखेगा")
      .replace(/\{dab\}/g, f ? "दबाती है" : "दबाता है")
      .replace(/\{dekh\}/g, f ? "देखती है" : "देखता है");
  }

  let tt = null;
  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg; el.classList.remove("hidden");
    clearTimeout(tt); tt = setTimeout(() => el.classList.add("hidden"), 2300);
  }
  function copyTxt(t, m) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(() => toast(m), () => fbCopy(t, m));
    else fbCopy(t, m);
  }
  function fbCopy(t, m) {
    const ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); toast(m); } catch (e) {}
    document.body.removeChild(ta);
  }

  function runLab(code) {
    const lines = code.replace(/\r\n/g, "\n").split("\n");
    const out = [];
    const env = { True: true, False: false, None: null };

    function pyStr(v) {
      if (v === true) return "True";
      if (v === false) return "False";
      if (v === null || v === undefined) return "None";
      if (Array.isArray(v)) return "[" + v.map(x => typeof x === "string" ? `'${x}'` : pyStr(x)).join(", ") + "]";
      if (typeof v === "object" && v.__py_type__) return `<class '${v.__py_type__}'>`;
      return String(v);
    }

    function stripComment(ln) {
      let q = null;
      for (let i = 0; i < ln.length; i++) {
        const c = ln[i];
        if (q) { if (c === q && ln[i - 1] !== "\\") q = null; }
        else { if (c === '"' || c === "'") q = c; else if (c === "#") return ln.slice(0, i); }
      }
      return ln;
    }

    function splitArgs(str) {
      const res = []; let cur = "", q = null, d = 0;
      for (let i = 0; i < str.length; i++) {
        const c = str[i];
        if (q) { cur += c; if (c === q && str[i - 1] !== "\\") q = null; }
        else {
          if (c === '"' || c === "'") { q = c; cur += c; }
          else if ("([{".includes(c)) { d++; cur += c; }
          else if (")]}".includes(c)) { d--; cur += c; }
          else if (c === "," && d === 0) { res.push(cur.trim()); cur = ""; }
          else cur += c;
        }
      }
      if (cur.trim()) res.push(cur.trim());
      return res;
    }

    const inputQueue = (st.labInputs || "").split("\n");
    let inputIdx = 0;

    function evalExpr(expr) {
      let e = expr.trim();
      // f-strings
      e = e.replace(/\bf(["'])((?:\\.|(?!\1).)*)\1/g, (_, q, inner) => {
        const parts = []; let last = 0, m;
        const re = /\{([^}]+)\}/g;
        while ((m = re.exec(inner)) !== null) {
          if (m.index > last) parts.push(JSON.stringify(inner.slice(last, m.index)));
          parts.push(JSON.stringify(pyStr(evalExpr(m[1]))));
          last = re.lastIndex;
        }
        if (last < inner.length) parts.push(JSON.stringify(inner.slice(last)));
        return parts.length ? "(" + parts.join(" + ") + ")" : '""';
      });
      // Python operators -> JS
      e = e.replace(/\bTrue\b/g, "true").replace(/\bFalse\b/g, "false").replace(/\bNone\b/g, "null");
      e = e.replace(/\band\b/g, "&&").replace(/\bor\b/g, "||").replace(/\bnot\s+/g, "!");
      e = e.replace(/(\w+|\([^)]+\))\s*\/\/\s*(\w+|\([^)]+\))/g, "Math.floor(($1)/($2))");

      // Shadow window.print & browser globals so browser Print/PDF dialog NEVER opens!
      const helpers = {
        print: (...args) => { out.push(args.map(pyStr).join(" ")); return null; },
        Print: () => { throw new Error("NameError: name 'Print' is not defined"); },
        int: v => { const n = parseInt(v, 10); if (isNaN(n)) throw new Error(`ValueError: invalid literal for int(): '${v}'`); return n; },
        float: v => { const n = parseFloat(v); if (isNaN(n)) throw new Error(`ValueError: invalid float: '${v}'`); return n; },
        str: v => pyStr(v),
        bool: v => Boolean(v),
        len: v => (v && v.length !== undefined ? v.length : 0),
        abs: Math.abs, round: Math.round, max: Math.max, min: Math.min,
        sum: a => a.reduce((x, y) => x + y, 0),
        range: (a, b, step = 1) => {
          const stv = b === undefined ? 0 : a, spv = b === undefined ? a : b, r = [];
          if (step === 0) throw new Error("ValueError: range() arg 3 must not be zero");
          for (let i = stv; step > 0 ? i < spv : i > spv; i += step) r.push(i);
          return r;
        },
        type: v => {
          let t = typeof v === "number" ? (Number.isInteger(v) ? "int" : "float")
                : (typeof v === "string" ? "str" : (typeof v === "boolean" ? "bool" : (Array.isArray(v) ? "list" : "NoneType")));
          return { __py_type__: t };
        },
        input: (promptTxt = "") => {
          const val = (inputIdx < inputQueue.length && inputQueue[inputIdx] !== "") ? inputQueue[inputIdx++] : st.student;
          if (promptTxt) out.push(String(promptTxt) + val);
          return val;
        }
      };

      const scope = Object.assign({}, helpers, env);
      const keys = Object.keys(scope).filter(k => /^[a-zA-Z_]\w*$/.test(k));
      const vals = keys.map(k => scope[k]);
      try {
        const res = new Function(...keys, `"use strict"; return (${e});`)(...vals);
        if ((res === Infinity || res === -Infinity || Number.isNaN(res)) && /\/\s*0\b/.test(e)) {
          throw new Error("ZeroDivisionError: division by zero");
        }
        return res;
      } catch (err) {
        if (err instanceof ReferenceError) {
          const m = err.message.match(/(\w+) is not defined/);
          throw new Error(`NameError: name '${m ? m[1] : "name"}' is not defined`);
        }
        throw err;
      }
    }

    function skipBlock(idx, parentInd) {
      let k = idx;
      while (k < lines.length) {
        const r = stripComment(lines[k]);
        if (!r.trim()) { k++; continue; }
        if (r.match(/^(\s*)/)[1].length <= parentInd) break;
        k++;
      }
      return k;
    }

    function runBlock(startIdx, expInd) {
      let i = startIdx;
      let ctrl = null;
      while (i < lines.length) {
        const raw = stripComment(lines[i]);
        if (!raw.trim()) { i++; continue; }
        const ind = raw.match(/^(\s*)/)[1].length;
        if (ind < expInd) break;
        if (ind > expInd) throw new Error(`IndentationError: unexpected indent on line ${i + 1}`);
        const s = raw.trim();

        if (s === "pass") { i++; continue; }
        if (s === "break") return { next: i + 1, ctrl: "break" };
        if (s === "continue") return { next: i + 1, ctrl: "continue" };

        if (/^Print\s*\(/.test(s)) throw new Error("NameError: name 'Print' is not defined");
        if (/^print\b/.test(s) && !/^print\s*\(/.test(s)) throw new Error(`SyntaxError: Missing parentheses in call to 'print' on line ${i + 1}`);

        if (/^print\s*\(/.test(s) && s.endsWith(")")) {
          const inner = s.slice(s.indexOf("(") + 1, -1);
          const rawArgs = inner.trim() ? splitArgs(inner) : [];
          let sep = " ", endStr = "\n";
          const pos = [];
          for (const a of rawArgs) {
            if (/^sep\s*=/.test(a)) sep = pyStr(evalExpr(a.replace(/^sep\s*=\s*/, "")));
            else if (/^end\s*=/.test(a)) endStr = pyStr(evalExpr(a.replace(/^end\s*=\s*/, "")));
            else pos.push(pyStr(evalExpr(a)));
          }
          const textLine = pos.join(sep);
          if (endStr === "\n") out.push(textLine);
          else if (out.length === 0) out.push(textLine + endStr);
          else out[out.length - 1] += textLine + endStr;
          i++;
        } else if (s.startsWith("if ") && s.endsWith(":")) {
          const cond = Boolean(evalExpr(s.slice(3, -1)));
          let nextI = i + 1, matched = false;
          const bInd = nextI < lines.length && stripComment(lines[nextI]).trim() ? stripComment(lines[nextI]).match(/^(\s*)/)[1].length : expInd + 4;
          if (cond) {
            const r = runBlock(nextI, bInd);
            nextI = skipBlock(nextI, expInd);
            matched = true;
            if (r.ctrl) return { next: nextI, ctrl: r.ctrl };
          } else nextI = skipBlock(nextI, expInd);
          while (nextI < lines.length) {
            const r3 = stripComment(lines[nextI]);
            if (!r3.trim()) { nextI++; continue; }
            if (r3.match(/^(\s*)/)[1].length !== expInd) break;
            const st3 = r3.trim();
            if (st3.startsWith("elif ") && st3.endsWith(":")) {
              const c2 = !matched && Boolean(evalExpr(st3.slice(5, -1)));
              nextI++;
              const bi2 = nextI < lines.length && stripComment(lines[nextI]).trim() ? stripComment(lines[nextI]).match(/^(\s*)/)[1].length : expInd + 4;
              if (c2) { const r = runBlock(nextI, bi2); nextI = skipBlock(nextI, expInd); matched = true; if (r.ctrl) return { next: nextI, ctrl: r.ctrl }; }
              else nextI = skipBlock(nextI, expInd);
            } else if (st3 === "else:") {
              nextI++;
              const bi2 = nextI < lines.length && stripComment(lines[nextI]).trim() ? stripComment(lines[nextI]).match(/^(\s*)/)[1].length : expInd + 4;
              if (!matched) { const r = runBlock(nextI, bi2); nextI = skipBlock(nextI, expInd); if (r.ctrl) return { next: nextI, ctrl: r.ctrl }; }
              else nextI = skipBlock(nextI, expInd);
              break;
            } else break;
          }
          i = nextI;
        } else if (s.startsWith("for ") && s.includes(" in ") && s.endsWith(":")) {
          const m = s.match(/^for\s+([a-zA-Z_]\w*)\s+in\s+(.+):$/);
          if (!m) throw new Error(`SyntaxError: invalid for loop on line ${i + 1}`);
          const seq = evalExpr(m[2]);
          const bodyStart = i + 1;
          const bInd = bodyStart < lines.length && stripComment(lines[bodyStart]).trim() ? stripComment(lines[bodyStart]).match(/^(\s*)/)[1].length : expInd + 4;
          for (const item of seq) {
            env[m[1]] = item;
            const r = runBlock(bodyStart, bInd);
            if (r.ctrl === "break") break;
          }
          i = skipBlock(bodyStart, expInd);
        } else if (s.startsWith("while ") && s.endsWith(":")) {
          const condExpr = s.slice(6, -1);
          const bodyStart = i + 1;
          const bInd = bodyStart < lines.length && stripComment(lines[bodyStart]).trim() ? stripComment(lines[bodyStart]).match(/^(\s*)/)[1].length : expInd + 4;
          let guard = 0;
          while (Boolean(evalExpr(condExpr))) {
            if (++guard > 500) throw new Error("RuntimeError: Infinite loop stopped safely (500+ steps)!");
            const r = runBlock(bodyStart, bInd);
            if (r.ctrl === "break") break;
          }
          i = skipBlock(bodyStart, expInd);
        } else if (/^[a-zA-Z_]\w*\s*(\+=|-=|\*=|\/=)\s*.+$/.test(s)) {
          const m = s.match(/^([a-zA-Z_]\w*)\s*(\+=|-=|\*=|\/=)\s*(.+)$/);
          const vn = m[1], op = m[2], rhs = evalExpr(m[3]);
          if (!(vn in env)) throw new Error(`NameError: name '${vn}' is not defined`);
          if (op === "+=") env[vn] = env[vn] + rhs;
          else if (op === "-=") env[vn] = env[vn] - rhs;
          else if (op === "*=") env[vn] = env[vn] * rhs;
          else if (op === "/=") env[vn] = env[vn] / rhs;
          i++;
        } else if (/^[^=<>!]+=(?!=).+$/.test(s)) {
          const eq = s.indexOf("=");
          const lhs = s.slice(0, eq).trim(), rhs = s.slice(eq + 1).trim();
          const lp = splitArgs(lhs), rp = splitArgs(rhs);
          if (lp.length > 1 && lp.length === rp.length) {
            const vals = rp.map(evalExpr);
            lp.forEach((k, idx) => {
              if (!/^[a-zA-Z_]\w*$/.test(k)) throw new Error(`SyntaxError: invalid variable name '${k}'`);
              env[k] = vals[idx];
            });
          } else {
            if (!/^[a-zA-Z_]\w*$/.test(lhs)) throw new Error(`SyntaxError: invalid variable name '${lhs}'`);
            env[lhs] = evalExpr(rhs);
          }
          // Assignment NEVER prints anything!
          i++;
        } else {
          // Expression statement (e.g. standalone 25 + 15 in Scratchpad): only show if no print() used
          evalExpr(s);
          i++;
        }
      }
      return { next: i, ctrl };
    }

    runBlock(0, 0);
    return out.length ? out.join("\n") : "(Code ran cleanly! Use print(...) to display output on screen.)";
  }

  function labHint(code, err) {
    if (/\bPrint\s*\(/.test(code) || String(err).includes("'Print'")) return "Sir's Hint: Python case-sensitive है! बड़ा 'Print' नहीं, छोटा 'print(\"Nainshi\")' लिखो!";
    if (String(err).includes("IndentationError")) return "Sir's Hint: लाइन के शुरू में फालतू space आ गया है!";
    return "Sir's Hint: Spelling, छोटा print(), quotes (\"\") और () brackets चेक करो!";
  }

  function activeCh() { return window.C68_CHAPTERS.find(c => c.id === st.chId) || window.C68_CHAPTERS[0]; }

  function renderHeader() {
    document.documentElement.classList.toggle("dark", st.theme === "dark");
    document.getElementById("themeBtn").textContent = st.theme === "dark" ? "☀️ Light" : "🌙 Dark";
    document.getElementById("xpBadge").textContent = `⚡ ${st.xp} XP`;
    const sel = document.getElementById("studentSelect");
    if (!sel.options.length) sel.innerHTML = window.C68_STUDENTS.map(x => `<option value="${x.name}">${x.name}</option>`).join("");
    sel.value = st.student;
    document.querySelectorAll(".top-nav-btn").forEach(b => {
      const a = b.dataset.nav === st.nav;
      b.className = `top-nav-btn px-3.5 py-1.5 rounded-lg text-xs font-bold ${a ? "bg-blue-600 text-white" : "text-muted hover:text-blue-500"}`;
    });
    document.querySelectorAll(".mob-nav-btn").forEach(b => {
      const a = b.dataset.nav === st.nav;
      b.className = `mob-nav-btn flex flex-col items-center justify-center py-1.5 rounded-xl text-[11px] font-bold ${a ? "bg-blue-600/15 text-blue-600 dark:text-sky-300" : "text-muted"}`;
    });
  }

  function renderSidebar() {
    document.getElementById("chapterNav").innerHTML = window.C68_CHAPTERS.map(ch => {
      const ready = ch.status === "ready";
      return `
        <div class="mb-3">
          <div class="px-2 mb-1 flex items-center justify-between gap-1">
            <span class="text-[11px] font-extrabold uppercase tracking-wider ${ready ? "text-blue-600 dark:text-sky-400" : "text-muted"}">${esc(ch.title)}</span>
            ${!ready ? `<span class="text-[9px] px-1.5 py-0.5 rounded bg-slate-500/20 text-muted font-bold shrink-0">Phase ${ch.id}</span>` : ""}
          </div>
          ${ready ? `<div class="space-y-1">
            ${ch.lessons.map((ls, idx) => {
              const act = st.nav === "chapters" && st.chId === ch.id && st.lIdx === idx;
              const dn = st.done.has(ls.id);
              return `
                <button type="button" data-ch="${ch.id}" data-lidx="${idx}"
                  class="lesson-link w-full text-left px-2.5 py-2 rounded-xl text-xs transition flex items-start gap-2 ${act ? "bg-blue-600 text-white font-bold" : "hover:bg-slate-500/10"}">
                  <span class="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${dn ? "bg-emerald-400 text-slate-950" : (act ? "bg-white text-blue-700" : "bg-slate-500/20")}">${dn ? "✓" : idx + 1}</span>
                  <span class="leading-snug">${esc(ls.title)}</span>
                </button>`;
            }).join("")}
          </div>` : `<div class="px-2.5 py-1 text-[11px] text-muted">${esc(ch.subtitle)}</div>`}
        </div>`;
    }).join("");
  }

  function renderNotes() {
    document.getElementById("notesDrawer").classList.toggle("translate-x-full", !st.notesOpen);
    const ch = activeCh();
    const ls = (ch.lessons && ch.lessons[st.lIdx]) || window.C68_CHAPTERS[0].lessons[0];
    document.getElementById("toggleAllNotesBtn").textContent = st.notesAll ? "Current Lesson Only" : `All Chapter ${ch.id} Notes`;
    if (st.notesAll && ch.lessons) {
      document.getElementById("notesTitle").textContent = `${ch.title} — English Notes`;
      document.getElementById("notesBody").innerHTML = ch.lessons.map(l => `
        <div class="pb-3 border-b border-amber-200 last:border-0">
          ${l.enNotes.map((x, i) => `<div class="${i===0?'font-bold text-slate-950':'pl-2'}">${esc(x)}</div>`).join("")}
        </div>`).join("");
    } else {
      document.getElementById("notesTitle").textContent = `${ls.id} — English Copy Notes`;
      document.getElementById("notesBody").innerHTML = `
        <div>${ls.enNotes.map((x, i) => `<div class="${i===0?'font-bold text-slate-950 text-base mb-1':'pl-2'}">${esc(x)}</div>`).join("")}</div>
        <div class="mt-4 pt-3 border-t border-amber-200">
          <div class="font-bold text-emerald-800">With vs. Without:</div>
          <div>• With: ${esc(ls.withIt)}</div>
          <div>• Without: ${esc(ls.withoutIt)}</div>
        </div>`;
    }
  }

  function renderMain() {
    const main = document.getElementById("mainContent");

    if (st.nav === "videos") {
      main.innerHTML = `
        <div class="mb-5">
          <span class="inline-block px-3 py-1 rounded-full bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-300 border border-fuchsia-500/30 text-xs font-extrabold mb-2">Separate Video Hub • 8 Chapters</span>
          <h2 class="text-2xl sm:text-3xl font-extrabold">Sir &amp; Girl Dabbu — Chapter Video Library</h2>
          <p class="text-xs sm:text-sm text-muted mt-1">हर Chapter का पूरा 3D-animated Hindi/Hinglish वीडियो।</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${window.C68_CHAPTERS.map(ch => `
            <div class="card-surface rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div>
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${ch.status==='ready'?'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300':'bg-slate-500/20 text-muted'}">${ch.status==='ready'?`✓ Ready • ${ch.videoDuration}`:ch.videoDuration}</span>
                </div>
                <h3 class="text-base font-extrabold">${esc(ch.title)}</h3>
                <p class="text-xs text-muted mt-1.5 leading-relaxed">${esc(ch.videoDesc)}</p>
              </div>
              ${ch.status==='ready'
                ? `<button type="button" data-open-vid="${ch.id}" class="open-vid-btn w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold">▶ Watch Full Chapter ${ch.id} Video</button>`
                : `<div class="w-full py-2 rounded-xl card-muted text-center text-xs font-bold text-muted">Building in Phase ${ch.id}</div>`}
            </div>`).join("")}
        </div>`;
      return;
    }

    if (st.nav === "lab") {
      main.innerHTML = `
        <div class="mb-5">
          <h2 class="text-2xl font-extrabold">⚡ Python Practice Lab — ${esc(st.student)}</h2>
          <p class="text-xs sm:text-sm text-muted mt-1">अपना छोटा Python code चलाकर देखो! (Try <code>print("${esc(st.student)}")</code> ya <code>Print("MAX")</code>)</p>
        </div>
        <div class="card-surface rounded-2xl p-4 sm:p-5">
          <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-extrabold uppercase text-blue-600 dark:text-sky-400">Scratchpad</span>
            <button id="runLabBtn" type="button" class="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-extrabold">▶ Run</button>
          </div>
          <textarea id="labEditor" rows="5" spellcheck="false" class="code-ed w-full rounded-xl bg-slate-950 text-sky-200 p-3.5 text-sm border border-slate-700">${esc(st.labCode)}</textarea>
          <pre class="mt-3 rounded-xl p-3 text-xs sm:text-sm whitespace-pre-wrap break-words ${st.labErr?'bg-rose-950 text-rose-200 border border-rose-500/60':'bg-slate-950 text-emerald-200 border border-slate-800'}">${esc(st.labOut || "Tap ▶ Run to test!")}</pre>
          ${st.labHint ? `<div class="mt-2.5 rounded-xl bg-amber-500/15 border border-amber-400/50 p-3 text-xs font-bold text-amber-700 dark:text-amber-200">💡 ${esc(st.labHint)}</div>` : ""}
        </div>`;
      return;
    }

    const ch = activeCh();
    const ls = ch.lessons[st.lIdx] || ch.lessons[0];
    const isDone = st.done.has(ls.id);

    let tabBody = "";
    if (st.tab === "learn") {
      tabBody = `
        <!-- Clean Goal + Prerequisite Banner (No Hook Chat!) -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-5">
          <div class="card-surface rounded-2xl p-4">
            <div class="text-xs font-extrabold uppercase text-blue-600 dark:text-sky-400 mb-1">🎯 आज हम क्या सीखेंगे?</div>
            <p class="text-xs sm:text-sm leading-relaxed">${P(ls.intro)}</p>
          </div>
          <div class="card-surface rounded-2xl p-4">
            <div class="text-xs font-extrabold uppercase text-emerald-600 dark:text-emerald-400 mb-1">📘 पहले से क्या आना चाहिए?</div>
            <p class="text-xs sm:text-sm leading-relaxed">${esc(ls.prereq)}</p>
          </div>
        </div>

        <!-- Interactive Visual Simulators -->
        <div class="space-y-4 mb-5">
          ${ls.simulators.map(s => window.C68_SIMS.render(s, st, esc)).join("")}
        </div>

        <!-- Visual Concept Explanation Cards (Not Dry Q&A!) -->
        <section class="mb-5">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span class="px-3 py-1 rounded-full text-xs font-extrabold bg-blue-600/15 text-blue-600 dark:text-sky-300">✨ हर Topic का आसान मतलब + Visual (Hindi / Hinglish)</span>
            <button id="openNotesInlineBtn" type="button" class="text-xs font-extrabold text-amber-600 dark:text-amber-300 hover:underline">📝 Copy English Notes →</button>
          </div>
          <div class="space-y-4">
            ${ls.visualCards.map(vc => `
              <div class="card-surface rounded-2xl p-4 sm:p-5 border-l-4 border-l-blue-500">
                <div class="flex items-center gap-2 mb-1.5">
                  <span class="text-xl">${vc.icon}</span>
                  <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-blue-500/15 text-blue-600 dark:text-sky-300">${esc(vc.badge)}</span>
                </div>
                <h3 class="text-sm sm:text-base font-extrabold mb-1.5">${esc(vc.heading)}</h3>
                <p class="text-xs sm:text-sm leading-relaxed text-muted mb-3">${esc(P(vc.desc))}</p>
                <div>${vc.visual}</div>
              </div>`).join("")}
          </div>
        </section>

        <!-- Real-Life Examples -->
        <section class="card-surface rounded-2xl p-4 sm:p-5">
          <div class="text-xs font-extrabold uppercase text-indigo-600 dark:text-indigo-300 mb-2">🏫 रियल-लाइफ़ उदाहरण (Classroom &amp; Daily Life)</div>
          <ul class="space-y-2 text-xs sm:text-sm list-disc pl-5">
            ${ls.realLife.map(r => `<li>${esc(P(r))}</li>`).join("")}
          </ul>
        </section>`;
    } else if (st.tab === "mistakes") {
      tabBody = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          <div class="rounded-2xl p-4 border-2 border-emerald-500/40 bg-emerald-500/10">
            <div class="text-xs font-extrabold uppercase text-emerald-700 dark:text-emerald-300 mb-1">✓ Term 1: अगर यह हो (With It)</div>
            <p class="text-sm leading-relaxed">${esc(ls.withIt)}</p>
          </div>
          <div class="rounded-2xl p-4 border-2 border-rose-500/40 bg-rose-500/10">
            <div class="text-xs font-extrabold uppercase text-rose-700 dark:text-rose-300 mb-1">✕ Term 2: अगर यह न हो (Without It)</div>
            <p class="text-sm leading-relaxed">${esc(ls.withoutIt)}</p>
          </div>
        </div>
        <section class="card-surface rounded-2xl p-4 sm:p-5 mb-5">
          <div class="text-xs font-extrabold uppercase text-rose-600 dark:text-rose-400 mb-3">आम गलतियाँ और सही तरीका (Common Mistakes)</div>
          <div class="space-y-3">
            ${ls.mistakes.map(m => `
              <div class="rounded-xl card-muted p-3.5 space-y-1.5 text-xs sm:text-sm">
                <div class="text-rose-600 dark:text-rose-400 font-bold">✕ गलत: ${esc(m.bad)}</div>
                <div class="text-emerald-700 dark:text-emerald-300 font-bold">✓ सही: ${esc(m.fix)}</div>
              </div>`).join("")}
          </div>
        </section>
        <section class="card-surface rounded-2xl p-4 sm:p-5">
          <div class="text-xs font-extrabold uppercase text-amber-600 dark:text-amber-300 mb-2">⚡ Quick Revision (मुख्य बातें)</div>
          <ul class="space-y-1.5 text-xs sm:text-sm list-disc pl-5">${ls.revision.map(r => `<li>${esc(r)}</li>`).join("")}</ul>
        </section>`;
    } else if (st.tab === "practice") {
      tabBody = `
        <div class="space-y-3">
          ${ls.practice.map((pq, idx) => {
            const key = `${ls.id}_${idx}`;
            const shown = st.revealed.has(key);
            return `
              <div class="card-surface rounded-2xl p-4">
                <div class="flex items-center justify-between gap-2 mb-1.5">
                  <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-300">${esc(pq.lvl)}</span>
                  <button type="button" data-rev="${key}" class="rev-ans-btn px-2.5 py-1 rounded-lg bg-blue-600 text-white text-[11px] font-bold">${shown ? "Hide Answer" : "उत्तर देखें"}</button>
                </div>
                <p class="text-sm font-bold">${esc(P(pq.q))}</p>
                ${shown ? `<div class="mt-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 p-3 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-200">✓ उत्तर: ${esc(P(pq.a))}</div>` : ""}
              </div>`;
          }).join("")}
        </div>`;
    } else {
      tabBody = `
        <div class="card-surface rounded-2xl p-4 sm:p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-600 dark:text-emerald-300">Full Chapter ${ch.id} Video • ${ch.videoDuration}</span>
              <h3 class="text-base sm:text-lg font-extrabold mt-1">${esc(ch.videoTitle)}</h3>
            </div>
            <label class="cursor-pointer px-3 py-2 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold">
              Load MP4 Manually
              <input id="inlineVidFile" type="file" accept="video/mp4,video/*" class="hidden" />
            </label>
          </div>
          <video id="inlineVidEl" controls playsinline src="${esc(ch.videoFile)}" class="w-full rounded-2xl bg-black border border-slate-700 max-h-[460px]"></video>
          <div class="rounded-xl card-muted p-4">
            <div class="text-xs font-extrabold uppercase text-blue-600 dark:text-sky-300 mb-2">वीडियो देखने के बाद 3 सवाल</div>
            <ul class="space-y-1.5 text-xs sm:text-sm">${ch.videoQuestions.map(q => `<li>${esc(q)}</li>`).join("")}</ul>
          </div>
        </div>`;
    }

    main.innerHTML = `
      <div class="rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white p-4 sm:p-5 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
        <div>
          <div class="text-[11px] font-bold uppercase tracking-wider text-blue-100">${esc(ch.title)} • Classes 6–8</div>
          <h2 class="text-lg sm:text-2xl font-extrabold mt-0.5">${esc(ls.title)}</h2>
        </div>
        <button id="markDoneBtn" type="button" class="shrink-0 px-3.5 py-2 rounded-xl text-xs font-extrabold border ${isDone?'bg-emerald-400 text-slate-950 border-emerald-300':'bg-white/15 border-white/30 text-white'}">${isDone ? "✓ Learned" : "Mark Learned (+25 XP)"}</button>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 card-muted p-1.5 rounded-2xl mb-5">
        ${[
          ["learn", "🎮 Play & Learn"],
          ["mistakes", "⚡ Mistakes & With/Without"],
          ["practice", "📝 Practice (6 Levels)"],
          ["video", "🎬 Watch Video"]
        ].map(([k, lbl]) => `
          <button type="button" data-ltab="${k}" class="ltab-btn py-2 px-2.5 rounded-xl text-xs font-extrabold transition ${st.tab===k?"bg-blue-600 text-white shadow-xs":"text-muted hover:text-blue-500"}">${lbl}</button>`).join("")}
      </div>
      ${tabBody}
      <div class="mt-6 pt-4 border-t border-slate-500/20 flex items-center justify-between">
        ${st.lIdx > 0 ? `<button type="button" data-gol="${st.lIdx - 1}" class="go-lesson-btn px-4 py-2 rounded-xl card-surface text-xs font-bold">← Previous Lesson</button>` : `<div></div>`}
        ${st.lIdx < ch.lessons.length - 1 ? `<button type="button" data-gol="${st.lIdx + 1}" class="go-lesson-btn px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-extrabold">Next Lesson →</button>` : `<div></div>`}
      </div>`;
  }

  function renderAll() { renderHeader(); renderSidebar(); renderMain(); renderNotes(); }
  function closeSb() { document.getElementById("sidebar").classList.add("-translate-x-full"); document.getElementById("mobileBackdrop").classList.add("hidden"); }

  function init() {
    load();
    document.getElementById("themeBtn").addEventListener("click", () => { st.theme = st.theme === "dark" ? "light" : "dark"; save(); renderHeader(); });
    document.getElementById("studentSelect").addEventListener("change", e => { st.student = e.target.value; save(); toast(`Welcome ${st.student}!`); renderAll(); });
    document.getElementById("mobTopicsBtn").addEventListener("click", () => {
      const sb = document.getElementById("sidebar");
      if (sb.classList.contains("-translate-x-full")) { sb.classList.remove("-translate-x-full"); document.getElementById("mobileBackdrop").classList.remove("hidden"); }
      else closeSb();
    });
    document.getElementById("mobileBackdrop").addEventListener("click", closeSb);
    document.querySelectorAll(".top-nav-btn, .mob-nav-btn").forEach(b => b.addEventListener("click", () => { st.nav = b.dataset.nav; closeSb(); renderAll(); window.scrollTo({top:0,behavior:"smooth"}); }));
    document.getElementById("chapterNav").addEventListener("click", e => {
      const b = e.target.closest(".lesson-link");
      if (!b) return;
      st.chId = Number(b.dataset.ch); st.lIdx = Number(b.dataset.lidx); st.nav = "chapters"; st.tab = "learn";
      closeSb(); renderAll(); window.scrollTo({top:0,behavior:"smooth"});
    });
    const togNotes = () => { st.notesOpen = !st.notesOpen; renderNotes(); };
    document.getElementById("notesCornerBtn").addEventListener("click", togNotes);
    document.getElementById("mobNotesBtn").addEventListener("click", togNotes);
    document.getElementById("closeNotesBtn").addEventListener("click", () => { st.notesOpen = false; renderNotes(); });
    document.getElementById("toggleAllNotesBtn").addEventListener("click", () => { st.notesAll = !st.notesAll; renderNotes(); });
    document.getElementById("copyNotesBtn").addEventListener("click", () => copyTxt(document.getElementById("notesBody").innerText, "English Copy Notes copied!"));

    document.getElementById("mainContent").addEventListener("click", e => {
      const lt = e.target.closest(".ltab-btn");
      if (lt) { st.tab = lt.dataset.ltab; renderMain(); return; }
      const gl = e.target.closest(".go-lesson-btn");
      if (gl) { st.lIdx = Number(gl.dataset.gol); st.tab = "learn"; renderAll(); window.scrollTo({top:0,behavior:"smooth"}); return; }
      const ov = e.target.closest(".open-vid-btn");
      if (ov) { st.chId = Number(ov.dataset.openVid); st.nav = "chapters"; st.tab = "video"; renderAll(); window.scrollTo({top:0,behavior:"smooth"}); return; }
      if (e.target.closest("#openNotesInlineBtn")) { st.notesOpen = true; renderNotes(); return; }
      if (e.target.closest("#markDoneBtn")) {
        const ls = activeCh().lessons[st.lIdx];
        if (st.done.has(ls.id)) st.done.delete(ls.id);
        else { st.done.add(ls.id); st.xp += 25; toast("+25 XP! Lesson completed!"); }
        save(); renderAll(); return;
      }
      const rv = e.target.closest(".rev-ans-btn");
      if (rv) {
        const k = rv.dataset.rev;
        if (st.revealed.has(k)) st.revealed.delete(k); else st.revealed.add(k);
        renderMain(); return;
      }
      const sb = e.target.closest(".sim-btn");
      if (sb) {
        const a = sb.dataset.sim;
        if (a === "bit") { const i = Number(sb.dataset.v); st.sim.bits[i] = st.sim.bits[i] ? 0 : 1; }
        else if (a === "shuffle") st.sim.bits = st.sim.bits.map(() => Math.random() > 0.5 ? 1 : 0);
        else if (a === "err") { st.sim.interpErr = !st.sim.interpErr; st.sim.interpStep = 0; }
        else if (a === "next") st.sim.interpStep = Math.min(3, st.sim.interpStep + 1);
        else if (a === "reset") st.sim.interpStep = 0;
        else if (a === "py") st.sim.pyCard = sb.dataset.v;
        else if (a === "close_inter") { st.sim.interCode = ""; st.sim.interLost = true; }
        else if (a === "save_script") { st.sim.scriptSaved = true; toast("Saved in nainshi.py!"); }
        else if (a === "ppart") st.sim.pPart = sb.dataset.v;
        else if (a === "escm") st.sim.escMode = sb.dataset.v;
        else if (a === "tpick") st.sim.typePick = sb.dataset.v;
        else if (a === "cmode") st.sim.castMode = sb.dataset.v;
        renderMain(); return;
      }
      if (e.target.closest("#runLabBtn")) {
        const ed = document.getElementById("labEditor");
        if (ed) st.labCode = ed.value;
        try { st.labOut = runLab(st.labCode); st.labErr = false; st.labHint = ""; st.xp += 5; save(); }
        catch (err) { st.labOut = err.message || String(err); st.labErr = true; st.labHint = labHint(st.labCode, st.labOut); }
        renderHeader(); renderMain();
      }
    });
    document.getElementById("mainContent").addEventListener("change", e => {
      if (e.target.id === "inlineVidFile") {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        const v = document.getElementById("inlineVidEl");
        if (v) { v.src = URL.createObjectURL(f); v.play(); }
      }
    });
    document.getElementById("mainContent").addEventListener("input", e => {
      if (e.target.id === "labEditor") st.labCode = e.target.value;
      if (e.target.id === "labInputs") st.labInputs = e.target.value;
      if (e.target.id === "simInterIn") { st.sim.interCode = e.target.value; st.sim.interLost = false; }
      if (e.target.id === "simScriptIn") { st.sim.scriptCode = e.target.value; st.sim.scriptSaved = false; }
      if (e.target.id === "simVarName") { st.sim.varName = e.target.value; renderMain(); }
      if (e.target.id === "simVarVal") { st.sim.varVal = e.target.value; renderMain(); }
    });
    renderAll();
  }
  init();
})();
