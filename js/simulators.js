
window.C68_SIMS = {
  render(simType, st, esc) {
    if (simType === "binary_bulbs") {
      const bits = st.sim.bits;
      const dec = bits[0]*8 + bits[1]*4 + bits[2]*2 + bits[3];
      return `
        <div class="rounded-2xl p-4 sm:p-5 border-2 border-sky-500/40 bg-gradient-to-br from-sky-500/10 to-indigo-500/10">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span class="text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-300">💡 Interactive Lab 1: Tap Bulbs ON (1) &amp; OFF (0)!</span>
            <span class="px-2.5 py-1 rounded-lg bg-slate-900 text-amber-300 text-xs font-mono font-bold">Binary: ${bits.join("")} = ${dec}</span>
          </div>
          <div class="grid grid-cols-4 gap-2.5">
            ${bits.map((b, i) => `
              <button type="button" data-sim="bit" data-v="${i}"
                class="sim-btn rounded-2xl p-3 border-2 transition flex flex-col items-center gap-1 ${
                  b ? "bg-amber-400/20 border-amber-400 shadow-md scale-[1.02]" : "card-surface opacity-80"
                }">
                <span class="text-2xl sm:text-3xl">${b ? "💡" : "⚫"}</span>
                <span class="text-lg font-extrabold">${b}</span>
                <span class="text-[10px] font-bold uppercase">${b ? "ON" : "OFF"}</span>
              </button>`).join("")}
          </div>
          <div class="mt-3 flex items-center justify-between text-xs font-bold card-surface rounded-xl px-3.5 py-2">
            <span>Machine Language: <span class="text-sky-600 dark:text-sky-400">${bits.join(" ")}</span> (Har 0 = OFF, Har 1 = ON)</span>
            <button type="button" data-sim="shuffle" class="sim-btn px-2.5 py-1 rounded-lg bg-sky-600 text-white text-[11px] font-bold">Shuffle</button>
          </div>
        </div>`;
    }

    if (simType === "interpreter_stepper") {
      const step = st.sim.interpStep;
      const errOn = st.sim.interpErr;
      const lines = [
        { ln: 1, txt: `Step 1: Pick up glass for ${st.student}`, bin: "01010000 01101001" },
        { ln: 2, txt: errOn ? "Step 2: WRONG COMMAND (BUG!)" : "Step 2: Bring glass near mouth", bin: errOn ? "STOP! ERROR AT LINE 2" : "01000010 01110010" },
        { ln: 3, txt: "Step 3: Take one sip of water", bin: "01010011 01101001" }
      ];
      return `
        <div class="rounded-2xl p-4 sm:p-5 border-2 border-amber-500/40 bg-gradient-to-br from-amber-500/10 to-orange-500/10">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span class="text-xs font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-300">⚙️ Interactive Lab 2: Line-by-Line Interpreter Stepper</span>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" data-sim="err" class="sim-btn px-2.5 py-1 rounded-lg text-[11px] font-bold border ${errOn ? 'bg-rose-600 text-white border-rose-400' : 'card-surface'}">${errOn ? "Line 2 Bug: ON" : "Add Bug on Line 2"}</button>
              <button type="button" data-sim="next" class="sim-btn px-3 py-1 rounded-lg bg-emerald-500 text-slate-950 text-[11px] font-extrabold">Run Next Line ▶</button>
              <button type="button" data-sim="reset" class="sim-btn px-2.5 py-1 rounded-lg card-surface text-[11px] font-bold">Reset</button>
            </div>
          </div>
          <div class="space-y-2">
            ${lines.map((l, idx) => {
              const active = step === idx + 1;
              const passed = step > idx + 1;
              const blocked = errOn && step >= 2 && idx === 2;
              const hitErr = errOn && step >= 2 && idx === 1;
              return `
                <div class="rounded-xl p-3 border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                  hitErr ? "bg-rose-500/20 border-rose-500" : (active ? "bg-amber-400/20 border-amber-400" : (passed && !blocked ? "bg-emerald-500/15 border-emerald-500/50" : "card-surface opacity-75"))
                }">
                  <div class="text-xs font-bold"><span class="font-mono text-amber-600 dark:text-amber-300">Line ${l.ln}:</span> ${esc(l.txt)}</div>
                  <div class="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-950 ${hitErr ? 'text-rose-300' : 'text-emerald-300'}">${(active || passed) && !blocked ? l.bin : (blocked ? "Stopped at Line 2!" : "Waiting...")}</div>
                </div>`;
            }).join("")}
          </div>
        </div>`;
    }

    if (simType === "python_world") {
      const items = [
        { k: "yt", icon: "📺", name: "Websites", desc: "YouTube aur Instagram ke servers Python par chalte hain!" },
        { k: "ai", icon: "🤖", name: "AI & Robots", desc: "Voice assistants, chatbots aur smart robots ke liye Python #1 hai!" },
        { k: "game", icon: "🎮", name: "Games", desc: "School games aur fun apps Python me aasani se bante hain!" },
        { k: "limit", icon: "⚖️", name: "Limitations", desc: "Line-by-line hone se C/C++ se thodi slow hai aur heavy mobile games me kam use hoti hai." }
      ];
      const cur = items.find(x => x.k === st.sim.pyCard) || items[0];
      return `
        <div class="rounded-2xl p-4 sm:p-5 border-2 border-indigo-500/40 bg-gradient-to-br from-indigo-500/10 to-fuchsia-500/10">
          <div class="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-300 mb-3">🌍 Interactive Explorer: Tap Uses &amp; Limitations of Python!</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            ${items.map(c => `
              <button type="button" data-sim="py" data-v="${c.k}"
                class="sim-btn rounded-xl p-3 border-2 text-center transition ${cur.k === c.k ? "bg-indigo-600 text-white border-indigo-400 shadow-md" : "card-surface hover:border-indigo-400"}">
                <div class="text-2xl">${c.icon}</div>
                <div class="text-xs font-extrabold mt-1">${c.name}</div>
              </button>`).join("")}
          </div>
          <div class="mt-3 rounded-xl card-surface p-3.5 text-xs sm:text-sm leading-relaxed">
            <b class="text-indigo-600 dark:text-indigo-300">${cur.icon} ${cur.name}:</b> ${esc(cur.desc)}
          </div>
        </div>`;
    }
    if (simType === "modes_lab") {
      return `
        <div class="rounded-2xl p-4 sm:p-5 border-2 border-emerald-500/40 bg-gradient-to-br from-emerald-500/10 to-sky-500/10">
          <div class="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-300 mb-3">🧪 Interactive Lab: Interactive Mode (&gt;&gt;&gt;) vs. Script Mode (.py)</div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div class="rounded-xl card-surface p-3.5 border-2 border-rose-400/50">
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="text-xs font-extrabold text-rose-600 dark:text-rose-400">1. Interactive Mode (&gt;&gt;&gt;)</span>
                <button type="button" data-sim="close_inter" class="sim-btn px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold">Close Window ✕</button>
              </div>
              <input id="simInterIn" type="text" value="${esc(st.sim.interCode)}" placeholder="Type a quick line..." class="w-full rounded-lg bg-slate-950 text-sky-300 font-mono text-xs px-3 py-2 border border-slate-700" />
              <div class="mt-2 text-[11px] font-bold ${st.sim.interLost ? 'text-rose-500' : 'text-muted'}">
                ${st.sim.interLost ? "✕ GAYAB! Window band hote hi Interactive Mode ka code mit gaya! (Yahi Limitation hai!)" : "Close Window dabakar khud dekho kya hota hai!"}
              </div>
            </div>
            <div class="rounded-xl card-surface p-3.5 border-2 border-emerald-500/60">
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">2. Script Mode (nainshi.py)</span>
                <button type="button" data-sim="save_script" class="sim-btn px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold">Save &amp; Reopen ✓</button>
              </div>
              <input id="simScriptIn" type="text" value="${esc(st.sim.scriptCode)}" placeholder="Type code to save..." class="w-full rounded-lg bg-slate-950 text-emerald-300 font-mono text-xs px-3 py-2 border border-slate-700" />
              <div class="mt-2 text-[11px] font-bold ${st.sim.scriptSaved ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted'}">
                ${st.sim.scriptSaved ? "✓ SAFE! nainshi.py me permanent SAVE ho gaya—dobara kholne par bhi wahi mila!" : "Save & Reopen dabao aur dekho Script Mode ka magic!"}
              </div>
            </div>
          </div>
        </div>`;
    }

    if (simType === "print_anatomy") {
      const info = {
        print: { t: "print (Built-in Function)", d: "Python ka ready-made Magic Speaker jo output screen par dikhata hai! Hamesha chhote letters me (print), bada Print nahi!" },
        parens: { t: "( ) Parentheses Brackets", d: "Function ko ON karne ka button aur Input Funnel! Jo dikhana hai use () ke andar rakhte hain." },
        quotes: { t: '" " Quotation Marks & String', d: 'Text ke dono taraf Glass Box! Python ko batata hai andar seedha Text (String) hai. Quotes hataye toh NameError!' }
      }[st.sim.pPart];
      return `
        <div class="rounded-2xl p-4 sm:p-5 border-2 border-sky-500/40 bg-gradient-to-br from-sky-500/10 to-indigo-500/10">
          <div class="text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-300 mb-3">🔍 Interactive Lab 1: Tap Every Piece of print("${esc(st.student)}")!</div>
          <div class="flex flex-wrap items-center justify-center gap-1.5 bg-slate-950 rounded-xl p-4 border border-slate-800 font-mono text-lg sm:text-2xl">
            <button type="button" data-sim="ppart" data-v="print" class="sim-btn px-2.5 py-1 rounded-lg font-bold ${st.sim.pPart==='print'?'bg-sky-500 text-slate-950':'text-sky-300 hover:bg-slate-800'}">print</button>
            <button type="button" data-sim="ppart" data-v="parens" class="sim-btn px-2 py-1 rounded-lg font-bold ${st.sim.pPart==='parens'?'bg-amber-400 text-slate-950':'text-amber-300 hover:bg-slate-800'}">(</button>
            <button type="button" data-sim="ppart" data-v="quotes" class="sim-btn px-2.5 py-1 rounded-lg font-bold ${st.sim.pPart==='quotes'?'bg-orange-400 text-slate-950':'text-orange-300 hover:bg-slate-800'}">"${esc(st.student)}"</button>
            <button type="button" data-sim="ppart" data-v="parens" class="sim-btn px-2 py-1 rounded-lg font-bold ${st.sim.pPart==='parens'?'bg-amber-400 text-slate-950':'text-amber-300 hover:bg-slate-800'}">)</button>
          </div>
          <div class="mt-3 rounded-xl card-surface p-3.5">
            <div class="text-xs font-extrabold text-amber-600 dark:text-amber-300">${esc(info.t)}</div>
            <p class="text-xs sm:text-sm mt-1 leading-relaxed">${esc(info.d)}</p>
          </div>
        </div>`;
    }

    if (simType === "escape_lab") {
      const m = st.sim.escMode;
      const codeMap = {
        space: `print("${st.student} Arya")`,
        newline: `print("${st.student}\\nArya")`,
        tab: `print("${st.student}\\tArya")`,
        num: `print(10 + 5)   # Number (No Quotes!)`
      };
      const outMap = {
        space: `${st.student} Arya`,
        newline: `${st.student}\nArya`,
        tab: `${st.student}        Arya`,
        num: `15`
      };
      return `
        <div class="rounded-2xl p-4 sm:p-5 border-2 border-fuchsia-500/40 bg-gradient-to-br from-fuchsia-500/10 to-indigo-500/10">
          <div class="text-xs font-extrabold uppercase tracking-wider text-fuchsia-600 dark:text-fuchsia-300 mb-3">✨ Interactive Lab 2: Live \\n (New Line), \\t (Tab) &amp; Numbers Switcher!</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
            ${[
              ["space", "Normal Space"],
              ["newline", "\\n (New Line)"],
              ["tab", "\\t (Tab Space)"],
              ["num", "Numbers: 10 + 5"]
            ].map(([k, lbl]) => `
              <button type="button" data-sim="escm" data-v="${k}" class="sim-btn py-2 px-2 rounded-xl text-xs font-extrabold border-2 ${m===k?'bg-fuchsia-600 text-white border-fuchsia-400':'card-surface'}">${lbl}</button>`).join("")}
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="rounded-xl bg-slate-950 p-3 border border-slate-800">
              <div class="text-[10px] font-bold uppercase text-sky-400 mb-1">Python Code</div>
              <pre class="text-xs sm:text-sm text-sky-200 whitespace-pre-wrap">${esc(codeMap[m])}</pre>
            </div>
            <div class="rounded-xl bg-emerald-950 p-3 border border-emerald-500/50">
              <div class="text-[10px] font-bold uppercase text-emerald-400 mb-1">Live Screen Output</div>
              <pre class="text-xs sm:text-sm text-emerald-200 whitespace-pre-wrap">${esc(outMap[m])}</pre>
            </div>
          </div>
        </div>`;
    }
    if (simType === "box_lab") {
      const kws = ["if","for","while","class","else","elif","def","True","False","None","import","print"];
      const vn = st.sim.varName.trim();
      const vv = st.sim.varVal;
      let ok = true, msg = `✓ Valid Variable! Python created box '${vn}' holding ${vv}`;
      if (!vn) { ok = false; msg = "Box ka naam likho!"; }
      else if (/^\d/.test(vn)) { ok = false; msg = `✕ Invalid! '${vn}' number se start nahi ho sakta!`; }
      else if (/\s/.test(vn)) { ok = false; msg = `✕ Invalid! Space nahi chalega — underscore (_) lagao!`; }
      else if (kws.includes(vn)) { ok = false; msg = `✕ Invalid! '${vn}' ek reserved Keyword hai!`; }
      else if (!/^[a-zA-Z_]\w*$/.test(vn)) { ok = false; msg = `✕ Invalid! Special symbols (@, -, $) allowed nahi hain!`; }
      return `
        <div class="rounded-2xl p-4 sm:p-5 border-2 border-amber-500/40 bg-gradient-to-br from-amber-500/10 to-orange-500/10">
          <div class="text-xs font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-300 mb-3">📦 Interactive Lab: Build &amp; Test Your Own Variable Box!</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            <div>
              <label class="block text-[11px] font-bold mb-1">1. Sticker (Variable Name) — try 2marks or class:</label>
              <input id="simVarName" type="text" value="${esc(st.sim.varName)}" class="w-full rounded-lg bg-slate-950 text-amber-300 font-mono text-xs px-3 py-2 border border-slate-700" />
            </div>
            <div>
              <label class="block text-[11px] font-bold mb-1">2. Value inside Box:</label>
              <input id="simVarVal" type="text" value="${esc(st.sim.varVal)}" class="w-full rounded-lg bg-slate-950 text-emerald-300 font-mono text-xs px-3 py-2 border border-slate-700" />
            </div>
          </div>
          <div class="rounded-xl p-3.5 border-2 ${ok ? 'bg-emerald-500/15 border-emerald-500' : 'bg-rose-500/15 border-rose-500'}">
            <div class="text-xs font-extrabold ${ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-600 dark:text-rose-300'}">${esc(msg)}</div>
            ${ok ? `<div class="mt-1.5 font-mono text-xs bg-slate-950 text-sky-300 px-3 py-1.5 rounded-lg inline-block">${esc(vn)} = ${esc(vv)}</div>` : ""}
          </div>
        </div>`;
    }

    if (simType === "type_lab") {
      const items = [
        { k: "25", t: "int", why: "बिना दशमलव का पूरा positive number → Integer (int)!" },
        { k: "-7", t: "int", why: "Negative पूरा number भी Integer (int) होता है!" },
        { k: "92.5", t: "float", why: "दशमलव (point) लगा है → Float!" },
        { k: '"Nainshi"', t: "str", why: "Quotes के अंदर लिखा Text → String (str)!" },
        { k: '"25"', t: "str", why: "ध्यान दो! Quotes लगने से 25 भी Text (str) बन गया!" },
        { k: "True", t: "bool", why: "बिना Quotes के बड़ा True → Boolean (bool)!" }
      ];
      const cur = items.find(x => x.k === st.sim.typePick) || items[0];
      return `
        <div class="rounded-2xl p-4 sm:p-5 border-2 border-sky-500/40 bg-gradient-to-br from-sky-500/10 to-indigo-500/10">
          <div class="text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-300 mb-3">🔎 Interactive Lab: Tap Any Value to Scan its Data Type!</div>
          <div class="flex flex-wrap gap-2 mb-3">
            ${items.map(it => `<button type="button" data-sim="tpick" data-v='${esc(it.k)}' class="sim-btn px-3 py-1.5 rounded-xl font-mono text-xs font-extrabold border-2 ${cur.k===it.k?'bg-sky-500 text-slate-950 border-sky-300':'card-surface'}">${esc(it.k)}</button>`).join("")}
          </div>
          <div class="rounded-xl bg-slate-950 p-3.5 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div class="font-mono text-xs sm:text-sm text-emerald-300">type(${esc(cur.k)})  →  &lt;class '${cur.t}'&gt;</div>
            <div class="text-xs text-amber-300 font-bold">${esc(cur.why)}</div>
          </div>
        </div>`;
    }

    if (simType === "cast_lab") {
      const m = st.sim.castMode;
      const map = {
        join:  { code: '"50" + "40"', out: '"5040"', note: "दोनों Strings (Text) हैं — इसलिए जुड़कर चिपक गए!" },
        int:   { code: 'int("50") + int("40")', out: '90', note: "int() ने दोनों को असली Numbers बना दिया → सही Math!" },
        flt:   { code: 'float("50")', out: '50.0', note: "float() ने Integer/Text को दशमलव (Decimal) बना दिया!" },
        str:   { code: 'str(95)', out: '"95"', note: "str() ने Number 95 को Quotes वाला Text बना दिया!" }
      }[m];
      return `
        <div class="rounded-2xl p-4 sm:p-5 border-2 border-emerald-500/40 bg-gradient-to-br from-emerald-500/10 to-teal-500/10">
          <div class="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-300 mb-3">🔄 Interactive Lab: Live Type Conversion Switcher!</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
            ${[["join",'"50" + "40"'],["int",'int("50")+int("40")'],["flt",'float("50")'],["str",'str(95)']].map(([k, lbl]) => `
              <button type="button" data-sim="cmode" data-v="${k}" class="sim-btn py-2 px-2 rounded-xl font-mono text-[11px] font-extrabold border-2 ${m===k?'bg-emerald-500 text-slate-950 border-emerald-300':'card-surface'}">${lbl}</button>`).join("")}
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div class="rounded-xl bg-slate-950 p-3 text-sky-300 font-mono text-xs">Code: <b>${esc(map.code)}</b></div>
            <div class="rounded-xl bg-emerald-950 p-3 text-emerald-200 font-mono text-xs border border-emerald-500/40">Output: <b>${esc(map.out)}</b></div>
          </div>
          <div class="mt-2 text-xs font-bold text-amber-600 dark:text-amber-300">💡 ${esc(map.note)}</div>
        </div>`;
    }
    if (simType === "input_lab") {
      const aNum = parseInt(st.sim.inAge, 10);
      const validAge = !isNaN(aNum);
      return `
        <div class="rounded-2xl p-4 sm:p-5 border-2 border-sky-500/40 bg-gradient-to-br from-sky-500/10 to-indigo-500/10">
          <div class="text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-300 mb-3">⌨️ Interactive Lab: Dabbu's Student Info input() Simulator!</div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3">
            <input id="simInName" type="text" value="${esc(st.sim.inName)}" placeholder="Name" class="rounded-lg bg-slate-950 text-sky-300 font-mono text-xs px-3 py-2 border border-slate-700" />
            <input id="simInAge" type="text" value="${esc(st.sim.inAge)}" placeholder="Age (e.g. 12)" class="rounded-lg bg-slate-950 text-amber-300 font-mono text-xs px-3 py-2 border border-slate-700" />
            <input id="simInSub" type="text" value="${esc(st.sim.inSub)}" placeholder="Fav Subject" class="rounded-lg bg-slate-950 text-emerald-300 font-mono text-xs px-3 py-2 border border-slate-700" />
          </div>
          <div class="rounded-xl bg-slate-950 p-3.5 text-xs font-mono text-emerald-300 border border-slate-800 space-y-1">
            <div>Raw input() Age: "${esc(st.sim.inAge)}" (str)</div>
            <div>After int(input()): ${validAge ? `${aNum} → In 5 years: ${aNum + 5}` : "ValueError (digits daalo!)"}</div>
            <div class="text-sky-300">Output: Namaste ${esc(st.sim.inName)}! Fav Subject: ${esc(st.sim.inSub)}</div>
          </div>
        </div>`;
    }
    if (simType === "ops_lab") {
      const a = st.sim.opA, b = st.sim.opB;
      return `
        <div class="rounded-2xl p-4 sm:p-5 border-2 border-amber-500/40 bg-gradient-to-br from-amber-500/10 to-orange-500/10">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span class="text-xs font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-300">➗ Interactive Lab: / vs // vs % Live Calculator!</span>
            <div class="flex gap-1.5">
              ${[[10,3],[25,4],[17,5]].map(([x,y]) => `<button type="button" data-sim="opset" data-v="${x},${y}" class="sim-btn px-2.5 py-1 rounded-lg text-xs font-bold ${a===x&&b===y?'bg-amber-400 text-slate-950':'card-surface'}">${x} &amp; ${y}</button>`).join("")}
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center font-mono text-xs">
            <div class="rounded-xl bg-slate-950 p-3 border border-sky-500/40 text-sky-300"><div class="text-[10px] text-slate-400">Normal /</div><div class="text-base font-extrabold">${a} / ${b} = ${(a/b).toFixed(2)}</div></div>
            <div class="rounded-xl bg-slate-950 p-3 border border-emerald-500/40 text-emerald-300"><div class="text-[10px] text-slate-400">Floor //</div><div class="text-base font-extrabold">${a} // ${b} = ${Math.floor(a/b)}</div></div>
            <div class="rounded-xl bg-slate-950 p-3 border border-amber-500/40 text-amber-300"><div class="text-[10px] text-slate-400">Remainder %</div><div class="text-base font-extrabold">${a} % ${b} = ${a%b}</div></div>
          </div>
        </div>`;
    }
    if (simType === "upi_lab") {
      const ok = st.sim.upiPin && st.sim.upiBal >= 200;
      return `
        <div class="rounded-2xl p-4 sm:p-5 border-2 border-emerald-500/40 bg-gradient-to-br from-emerald-500/10 to-sky-500/10">
          <div class="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-300 mb-3">📱 Interactive Lab: Real-Time UPI Payment Simulator (if / else!)</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-center">
            <div class="space-y-2">
              <div class="flex items-center justify-between card-surface rounded-xl px-3 py-2 text-xs font-bold">
                <span>Balance: ₹${st.sim.upiBal} (Bill: ₹200)</span>
                <div class="flex gap-1">
                  <button type="button" data-sim="upibal" data-v="100" class="sim-btn px-2 py-1 rounded ${st.sim.upiBal===100?'bg-sky-500 text-slate-950':'card-muted'}">₹100</button>
                  <button type="button" data-sim="upibal" data-v="500" class="sim-btn px-2 py-1 rounded ${st.sim.upiBal===500?'bg-sky-500 text-slate-950':'card-muted'}">₹500</button>
                </div>
              </div>
              <button type="button" data-sim="upipin" class="sim-btn w-full py-2 rounded-xl text-xs font-extrabold ${st.sim.upiPin?'bg-emerald-500 text-slate-950':'bg-rose-600 text-white'}">
                UPI PIN: ${st.sim.upiPin ? "Correct ✓ (Tap to Test Wrong PIN)" : "Wrong ✕ (Tap to Fix PIN)"}
              </button>
            </div>
            <div class="rounded-2xl p-4 text-center border-2 ${ok?'bg-emerald-500/20 border-emerald-400':'bg-rose-500/20 border-rose-500'}">
              <div class="text-3xl">${ok?"✅":"❌"}</div>
              <div class="text-sm font-extrabold mt-1">${ok?"GREEN TICK: Payment Done!":"RED CROSS: Payment Failed!"}</div>
              <div class="text-[11px] text-muted mt-0.5">${!st.sim.upiPin?"Wrong PIN → else block!":(st.sim.upiBal<200?"Low Balance → else block!":"Condition True → if block!")}</div>
            </div>
          </div>
        </div>`;
    }
    if (simType === "loop_lab") {
      const stop = st.sim.loopStop, step = st.sim.loopStep;
      const nums = [];
      for (let i = 1; i < stop; i += step) nums.push(i);
      return `
        <div class="rounded-2xl p-4 sm:p-5 border-2 border-fuchsia-500/40 bg-gradient-to-br from-fuchsia-500/10 to-indigo-500/10">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span class="text-xs font-extrabold uppercase tracking-wider text-fuchsia-600 dark:text-fuchsia-300">🔁 Interactive Lab: Live range(1, ${stop}, ${step}) Explorer!</span>
            <div class="flex gap-1.5">
              ${[5, 8, 11].map(v => `<button type="button" data-sim="lstop" data-v="${v}" class="sim-btn px-2 py-1 rounded text-xs font-bold ${stop===v?'bg-fuchsia-600 text-white':'card-surface'}">Stop=${v}</button>`).join("")}
              ${[1, 2].map(v => `<button type="button" data-sim="lstep" data-v="${v}" class="sim-btn px-2 py-1 rounded text-xs font-bold ${step===v?'bg-sky-500 text-slate-950':'card-surface'}">Step=${v}</button>`).join("")}
            </div>
          </div>
          <div class="rounded-xl bg-slate-950 p-3 font-mono text-xs text-emerald-300">
            for i in range(1, ${stop}, ${step}):  →  <b>[ ${nums.join(", ")} ]</b>  (ध्यान दो: ${stop} शामिल नहीं है!)
          </div>
        </div>`;
    }
    if (simType === "pattern_lab") {
      const r = st.sim.patRows;
      let pat = "";
      for (let i = 1; i <= r; i++) pat += "* ".repeat(i) + "\n";
      return `
        <div class="rounded-2xl p-4 sm:p-5 border-2 border-indigo-500/40 bg-gradient-to-br from-indigo-500/10 to-emerald-500/10">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span class="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">⭐ Interactive Lab: Live Star Pattern Builder!</span>
            <div class="flex gap-1.5">
              ${[3, 4, 5, 6].map(v => `<button type="button" data-sim="prows" data-v="${v}" class="sim-btn px-2.5 py-1 rounded-lg text-xs font-bold ${r===v?'bg-indigo-600 text-white':'card-surface'}">${v} Rows</button>`).join("")}
            </div>
          </div>
          <pre class="rounded-xl bg-slate-950 p-3.5 text-amber-300 font-mono text-sm leading-snug">${esc(pat.trim())}</pre>
        </div>`;
    }
    return "";
  }
};
