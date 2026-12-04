
window.C68_STUDENTS = [
  { name: "Dabbu", g: "f" }, { name: "Nainshi", g: "f" }, { name: "Arya", g: "f" },
  { name: "Varshika", g: "f" }, { name: "Anjali", g: "f" }, { name: "Ananya", g: "f" },
  { name: "Aastha", g: "f" }, { name: "Trisha", g: "f" }, { name: "Shakshi", g: "f" },
  { name: "Rabbit", g: "m" }, { name: "Prince", g: "m" }, { name: "Gaurav", g: "m" },
  { name: "Adarsh", g: "m" }, { name: "Kush", g: "m" }, { name: "Chhotua", g: "m" }
];

window.C68_CHAPTERS = [
  {
    id: 1, status: "ready",
    title: "Chapter 1: Introduction to Programming",
    subtitle: "2 Lessons • Visual Concepts & Interactive Labs",
    videoFile: "videos/ch1.mp4", videoDuration: "4:15",
    videoTitle: "Sir Becomes a Computer! + What is Python?",
    videoDesc: "Programming, Program, Binary 0/1, Compiler vs. Interpreter, Guido van Rossum (1991), Python 3, Advantages & Basic Limitations.",
    videoQuestions: [
      "1. Jab Dabbu ne Sir ko kaha 'Paani pi lo!', toh Sir ne ERROR kyun bola?",
      "2. Compiler aur Interpreter me sabse bada antar kya hai?",
      "3. Python ka naam Guido van Rossum ne kis cheez par rakha?"
    ],
    lessons: [
      {
        id: "1.1",
        title: "Lesson 1.1: Programming, Programs, Machine Language & Translators",
        intro: "आज इस lesson में {S} {seekh} कि Programming क्या होती है, Computer को step-by-step instructions क्यों चाहिए, Machine Language (0 और 1) क्या है, और Compiler व Interpreter कैसे काम करते हैं।",
        prereq: "कोई पुरानी coding नहीं चाहिए — बस रोज़मर्रा के school और phone के उदाहरण काफी हैं!",
        simulators: ["binary_bulbs", "interpreter_stepper"],
        visualCards: [
          {
            icon: "📋", badge: "Q1", heading: "Program kya hota hai?",
            desc: "किसी काम को पूरा करने के लिए computer को दिए गए सही क्रम (step-by-step) के निर्देशों की list को Program कहते हैं — जैसे Maggi बनाने के 3 steps या कोई mobile game!",
            visual: `<div class="flex flex-wrap items-center gap-1.5 text-xs font-bold"><span class="px-2.5 py-1 rounded-lg bg-sky-500/20 text-sky-600 dark:text-sky-300">Step 1: पानी उबालो</span><span>→</span><span class="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-600 dark:text-amber-300">Step 2: Maggi डालो</span><span>→</span><span class="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-600 dark:text-emerald-300">Step 3: तैयार ✓</span></div>`
          },
          {
            icon: "💻", badge: "Q2", heading: "Programming kya hoti hai?",
            desc: "Computer के लिए ये step-by-step instructions लिखने के काम और प्रक्रिया (process) को Programming कहते हैं।",
            visual: `<div class="inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-lg bg-indigo-500/15 border border-indigo-400/40">🧠 Human Idea → ✍️ Code लिखना (Programming) → 📱 Working App</div>`
          },
          {
            icon: "🤖", badge: "Q3", heading: "Computer ko Instructions kyun chahiye?",
            desc: "Computer बहुत तेज़ चलता है, लेकिन उसका अपना दिमाग़ नहीं होता — वह खुद नहीं सोच सकता! वह सिर्फ़ वही करता है जो हम सही क्रम में लिखकर देते हैं।",
            visual: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-bold"><div class="rounded-lg bg-rose-500/15 border border-rose-400/40 p-2">✕ 'पानी पी लो' → Computer Confused!</div><div class="rounded-lg bg-emerald-500/15 border border-emerald-400/40 p-2">✓ Step 1 → Step 2 → Step 3 → Done!</div></div>`
          },
          {
            icon: "💡", badge: "Q4", heading: "Machine Language (0 aur 1) kya hai?",
            desc: "Computer के अंदर केवल बिजली के 2 signals होते हैं: 0 (OFF / बंद) और 1 (ON / चालू)। इसे Binary / Machine Language कहते हैं।",
            visual: `<div class="flex flex-wrap items-center gap-2 text-xs font-mono"><span class="px-2.5 py-1 rounded-lg bg-slate-950 text-sky-300 border border-slate-700">0 = OFF ⚫</span><span class="px-2.5 py-1 rounded-lg bg-slate-950 text-amber-300 border border-amber-500/50">1 = ON 💡</span><span class="px-2.5 py-1 rounded-lg bg-slate-950 text-emerald-300">Example: 01001000</span></div>`
          },
          {
            icon: "📝", badge: "Q5", heading: "High-Level Language kya hoti hai?",
            desc: "ऐसी programming language जो पढ़ने में आसान English जैसी लगती है (जैसे Python!), ताकि students और programmers आसानी से code लिख सकें।",
            visual: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono"><div class="rounded-lg bg-slate-950 text-rose-300 p-2">Machine: 01001000 01101001 (कठिन)</div><div class="rounded-lg bg-slate-950 text-emerald-300 p-2">High-Level: Python (आसान English जैसा!)</div></div>`
          },
          {
            icon: "⚙️", badge: "Q6", heading: "Compiler aur Interpreter me kya antar hai?",
            desc: "दोनों Translator हैं जो हमारे code को 0 और 1 में बदलते हैं। Compiler पूरा program एक साथ बदलता है, जबकि Python का Interpreter एक-एक लाइन (Line-by-Line) बदलकर तुरंत चलाता है!",
            visual: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-bold"><div class="rounded-lg bg-amber-500/15 border border-amber-400/40 p-2">📦 Compiler: पूरा Code एक साथ</div><div class="rounded-lg bg-sky-500/15 border border-sky-400/40 p-2">⚡ Interpreter (Python): Line 1 ✓ → Line 2 ✓</div></div>`
          }
        ],
        realLife: [
          "School Assembly: PT teacher हर कदम क्रम से बताते हैं ('Attention', 'Stand at ease') — बिल्कुल वैसे ही Program चलता है।",
          "YouTube / UPI App: जब {S} Play button {dab}, तो पीछे लिखा Program तुरंत वीडियो शुरू करता है।"
        ],
        withIt: "High-Level Language और Interpreter होने से हम आसान शब्दों में Apps, Games और School Tools जल्दी बना सकते हैं।",
        withoutIt: "बिना इनके हर छोटे काम के लिए लाखों 0 और 1 हाथ से लिखने पड़ते — एक गलती से सब crash!",
        mistakes: [
          { bad: "सोचना कि computer खुद समझ जाएगा ('बस पानी पी लो')।", fix: "Computer को हर छोटा कदम exact क्रम में बताना पड़ता है।" },
          { bad: "सोचना कि computer सीधे हिंदी या English समझता है।", fix: "Computer सिर्फ़ 0 और 1 समझता है; बीच का Interpreter अनुवाद करता है।" }
        ],
        revision: [
          "Program = Step-by-step instructions | Programming = Instructions लिखना।",
          "Machine Language = 0 (OFF) & 1 (ON) | High-Level Language = Python जैसी आसान भाषा।",
          "Python का Interpreter code को Line-by-Line चलाता है।"
        ],
        enNotes: [
          "Lesson 1.1: Introduction to Programming",
          "- Program: An ordered set of step-by-step instructions given to a computer.",
          "- Programming: The process of writing programs.",
          "- Machine Language: Binary language of 0 (OFF) and 1 (ON).",
          "- High-Level Language: Human-friendly language like Python.",
          "- Compiler translates whole code at once; Interpreter (Python) translates line by line."
        ],
        practice: [
          { lvl: "Level 1 • Basic", q: "Program और Programming में क्या अंतर है?", a: "Step-by-step instructions की list को Program कहते हैं, और उन्हें लिखने के काम को Programming कहते हैं।" },
          { lvl: "Level 2 • Understanding", q: "Computer को exact step-by-step instructions क्यों चाहिए?", a: "क्योंकि computer खुद नहीं सोच सकता; वह केवल दिए गए क्रम को follow करता है।" },
          { lvl: "Level 3 • Trace", q: "अगर 4 Binary bulbs की स्थिति ON, OFF, ON, OFF हो, तो Binary code क्या बनेगा?", a: "1010 (ON = 1, OFF = 0)।" },
          { lvl: "Level 4 • Debugging", q: "{S} की इस बात में गलती पकड़ो: 'Python का Compiler हर लाइन को एक-एक करके चलाता है।'", a: "गलत शब्द 'Compiler' है — Python में 'Interpreter' लाइन-बाय-लाइन चलाता है!" },
          { lvl: "Level 5 • Application", q: "अपनी कॉपी में 'School Bag Pack करने' के 4 साफ steps (Program) लिखो।", a: "Step 1: Timetable देखो → Step 2: Books रखो → Step 3: Pencil box व bottle रखो → Step 4: Zip बंद करो।" },
          { lvl: "Level 6 • Challenge", q: "अगर Interpreter Line 2 पर गलती पकड़ ले, तो क्या Line 3 चलेगी? क्यों?", a: "नहीं! Interpreter लाइन-बाय-लाइन चलता है और error आते ही वहीं रुक जाता है।" }
        ]
      },
      {
        id: "1.2",
        title: "Lesson 1.2: What is Python? History, Versions, Uses, Advantages & Limitations",
        intro: "आज इस lesson में {S} {samjh} कि Python क्या है, इसे किसने बनाया, Python 2 बनाम Python 3 क्या है, Python कहाँ उपयोग होता है, और इसके फायदे व सीमाएँ क्या हैं।",
        prereq: "Lesson 1.1 (High-Level Language और Interpreter की बेसिक समझ)।",
        simulators: ["python_world"],
        visualCards: [
          {
            icon: "🐍", badge: "Q1", heading: "Python kya hai?",
            desc: "Python एक High-Level, Interpreted, Free और Open-Source programming language है जो पढ़ने में बिल्कुल सीधी English जैसी लगती है।",
            visual: `<div class="flex flex-wrap gap-1.5 text-xs font-bold"><span class="px-2.5 py-1 rounded-lg bg-sky-500/20 text-sky-600 dark:text-sky-300">High-Level</span><span class="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-600 dark:text-emerald-300">100% Free</span><span class="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-600 dark:text-amber-300">Easy English Style</span></div>`
          },
          {
            icon: "👨‍💻", badge: "Q2", heading: "Python kisne aur kab banaya?",
            desc: "Python को Guido van Rossum ने 1991 में बनाया था। उन्हें मशहूर कॉमेडी शो 'Monty Python's Flying Circus' पसंद था — वहीं से नाम Python रखा!",
            visual: `<div class="inline-flex flex-wrap items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/40">📅 1991 • Guido van Rossum • 🎭 Comedy Show Name</div>`
          },
          {
            icon: "🆕", badge: "Q3", heading: "Python ke Versions kya hote hain?",
            desc: "Mobile app updates की तरह Python के versions आए — पुराना Python 2 अब बंद हो गया है, और आज हम आधुनिक Python 3 सीखते हैं।",
            visual: `<div class="inline-flex items-center gap-2 text-xs font-mono"><span class="px-2 py-1 rounded bg-slate-500/20 line-through">Python 2 (Old)</span><span>→</span><span class="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 font-bold">Python 3 (Current ✓)</span></div>`
          },
          {
            icon: "🌍", badge: "Q4", heading: "Python kahan-kahan use hota hai?",
            desc: "Websites (YouTube, Instagram), Artificial Intelligence (AI) व Robots, Games, Data Science और School Coding में Python का इस्तेमाल होता है।",
            visual: `<div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs font-bold text-center"><div class="p-1.5 rounded-lg bg-sky-500/15">📺 YouTube</div><div class="p-1.5 rounded-lg bg-indigo-500/15">🤖 AI Robots</div><div class="p-1.5 rounded-lg bg-fuchsia-500/15">🎮 Games</div><div class="p-1.5 rounded-lg bg-emerald-500/15">🎓 School</div></div>`
          },
          {
            icon: "⭐", badge: "Q5", heading: "Python ke mukhya Fayde (Advantages) kya hain?",
            desc: "1) सीखने में आसान  2) 100% Free & Open-Source  3) Portable (Windows, Mac, Linux सब पर चलती है)  4) हज़ारों Ready-Made Libraries!",
            visual: `<div class="rounded-lg bg-emerald-500/15 border border-emerald-500/40 p-2 text-xs font-bold">✓ Easy + Free + Portable (Win/Mac/Linux) + Huge Libraries</div>`
          },
          {
            icon: "⚖️", badge: "Q6", heading: "Python ki Basic Limitations (कमियाँ) kya hain?",
            desc: "1) लाइन-बाय-लाइन चलने से यह C/C++ जितनी तेज़ नहीं होती।  2) Heavy 3D Mobile Games या phone hardware apps में कम उपयोग होती है।",
            visual: `<div class="rounded-lg bg-rose-500/15 border border-rose-500/40 p-2 text-xs font-bold">⚖️ C/C++ से थोड़ी धीमी • Heavy Mobile Games में कम उपयोग</div>`
          }
        ],
        realLife: [
          "YouTube & Instagram: जब {S} वीडियो {dekh}, तो Python-powered AI सही वीडियो suggest करता है।",
          "Portable Magic: School lab के Windows PC पर बना program घर के Mac या Linux पर भी आराम से चलता है!"
        ],
        withIt: "Python होने से Class 6–8 के छात्र बिना डरे तेज़ी से coding सीखते हैं और AI/Web projects बना पाते हैं।",
        withoutIt: "बिना Python जैसी आसान भाषा के शुरुआती छात्र जटिल syntax में उलझ कर coding से डर जाते हैं।",
        mistakes: [
          { bad: "यह सोचना कि Python खरीदने के लिए पैसे लगते हैं।", fix: "Python 100% Free और Open-Source है।" },
          { bad: "यह मानना कि Python की कोई limitation नहीं है।", fix: "Python C/C++ से थोड़ी धीमी है — यही इसकी basic limitation है।" }
        ],
        revision: [
          "Creator: Guido van Rossum (1991) | Version: Python 3।",
          "फायदे: आसान, Free, Portable, Huge Libraries।",
          "कमियाँ: C/C++ से धीमी, Heavy Mobile Games में कम उपयोग।"
        ],
        enNotes: [
          "Lesson 1.2: Introduction to Python",
          "- High-level, interpreted, free & open-source language.",
          "- Created by Guido van Rossum in 1991 (named after Monty Python's Flying Circus).",
          "- Modern standard version: Python 3 (Python 2 is discontinued).",
          "- Advantages: Easy syntax, free, portable, rich libraries.",
          "- Limitations: Slower than C/C++; rarely used for heavy mobile games."
        ],
        practice: [
          { lvl: "Level 1 • Basic", q: "Python किसने और किस साल बनाया था?", a: "Guido van Rossum ने 1991 में बनाया था।" },
          { lvl: "Level 2 • Understanding", q: "'Python Portable है' का क्या मतलब है?", a: "एक ही Python program Windows, Mac और Linux सभी पर चल सकता है।" },
          { lvl: "Level 3 • Trace", q: "आज स्कूल और इंडस्ट्री में Python 2 सीखते हैं या Python 3?", a: "Python 3 (नया और आधुनिक version)।" },
          { lvl: "Level 4 • Debugging", q: "इस गलत वाक्य को सही करो: 'Python एक paid software है।' ", a: "गलत! Python बिल्कुल Free और Open-Source है।" },
          { lvl: "Level 5 • Application", q: "ऐसी 3 जगहें बताओ जहाँ Python का इस्तेमाल होता है।", a: "1) Websites (YouTube/Instagram), 2) Artificial Intelligence (AI), 3) Games व School Education।" },
          { lvl: "Level 6 • Challenge", q: "Python का 1 बड़ा फायदा और 1 basic limitation लिखो।", a: "फायदा: आसान English जैसा syntax। कमी: लाइन-बाय-लाइन चलने से C/C++ से थोड़ी धीमी।" }
        ]
      }
    ]
  },
  {
    id: 2, status: "ready",
    title: "Chapter 2: Python Environment & First Program",
    subtitle: "2 Lessons • Visual Anatomy of print(\"Nainshi\")",
    videoFile: "videos/ch2.mp4", videoDuration: "4:17",
    videoTitle: "Dabbu Writes Her First Program (Funny Mistake!)",
    videoDesc: "IDLE, Code Editor, IDE, Terminal, Interactive vs. Script Mode, Syntax/Errors, print(\"Nainshi\"), (), \"\", Text vs. Numbers & \\n / \\t.",
    videoQuestions: [
      "1. जब Dabbu ने बड़ा P लगाकर Print(Nainshi) लिखा, तो कौन-सी 2 गलतियाँ हुईं?",
      "2. print() में Text और Number लिखने में क्या अंतर है?",
      "3. \\n और \\t Escape Sequences का क्या काम है?"
    ],
    lessons: [
      {
        id: "2.1",
        title: "Lesson 2.1: IDLE, Editor, IDE, Terminal, Modes & Syntax/Errors",
        intro: "आज इस lesson में {S} {seekh} कि Python code कहाँ लिखा जाता है (IDLE, Editor, IDE, Terminal), Interactive बनाम Script Mode क्या है, और Statement, Syntax व Errors कैसे पहचानते हैं।",
        prereq: "Chapter 1 की बेसिक समझ (Program और Interpreter)।",
        simulators: ["modes_lab"],
        visualCards: [
          {
            icon: "🐍", badge: "Q1", heading: "Python IDLE kya hai?",
            desc: "IDLE Python के साथ FREE मिलने वाला आसान beginner app है जहाँ आप सीधे Python code लिखकर तुरंत चला सकते हैं।",
            visual: `<div class="inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-lg bg-sky-500/15 border border-sky-400/40">🐍 Python Install करो → IDLE Free साथ मिलता है!</div>`
          },
          {
            icon: "🧰", badge: "Q2", heading: "Code Editor, IDE aur Terminal me kya antar hai?",
            desc: "Code Editor (VS Code) स्मार्ट नोटबुक है; IDE (PyCharm) पूरा workshop है; और Terminal काले रंग की command screen है जहाँ text commands से programs चलते हैं।",
            visual: `<div class="grid grid-cols-3 gap-1.5 text-xs font-bold text-center"><div class="p-1.5 rounded-lg bg-indigo-500/15">📝 Editor (VS Code)</div><div class="p-1.5 rounded-lg bg-amber-500/15">🧰 IDE (PyCharm)</div><div class="p-1.5 rounded-lg bg-slate-800 text-emerald-300">⬛ Terminal</div></div>`
          },
          {
            icon: "⚡", badge: "Q3", heading: "Interactive Mode (>>>) aur iski Limitation kya hai?",
            desc: "Interactive Mode में >>> के आगे 1 लाइन लिखते ही तुरंत उत्तर मिलता है। लेकिन इसकी कमी (Limitation) है कि window बंद होते ही code गायब हो जाता है (Save नहीं होता)!",
            visual: `<div class="rounded-lg bg-rose-500/15 border border-rose-400/40 p-2 text-xs font-mono">>>> 10 + 5  →  15   |   ✕ Close Window = Code गायब!</div>`
          },
          {
            icon: "💾", badge: "Q4", heading: "Script Mode (.py file) kya hota hai?",
            desc: "Script Mode में हम पूरा code एक नई file (जैसे nainshi.py) में SAVE करके रखते हैं — बंद करके कल दोबारा खोलो तब भी 100% safe मिलता है!",
            visual: `<div class="rounded-lg bg-emerald-500/15 border border-emerald-400/40 p-2 text-xs font-mono">📄 nainshi.py   →   ✓ हमेशा Save • बार-बार Run &amp; Edit!</div>`
          },
          {
            icon: "📏", badge: "Q5", heading: "Statement aur Syntax kya hote hain?",
            desc: "Python में 1 पूरा निर्देश = Statement। और Python लिखने के पक्के नियमों (grammar) को Syntax कहते हैं।",
            visual: `<div class="flex flex-wrap gap-2 text-xs font-mono"><span class="px-2.5 py-1 rounded bg-slate-950 text-sky-300">Statement: print("Nainshi")</span><span class="px-2.5 py-1 rounded bg-amber-500/20 text-amber-600 dark:text-amber-300 font-sans font-bold">Syntax = Python की Grammar</span></div>`
          },
          {
            icon: "⚠️", badge: "Q6", heading: "Syntax Error aur Logical Error me kya antar hai?",
            desc: "Bracket या Quote छूटे तो Syntax Error (code चलेगा ही नहीं)। Formula गलत हो (2+2 की जगह 2*3) तो Logical Error (code चलेगा, पर गलत उत्तर आएगा)!",
            visual: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono"><div class="rounded-lg bg-rose-950/70 text-rose-200 p-2">Syntax Error: print("Hi  (No Run!)</div><div class="rounded-lg bg-amber-950/70 text-amber-200 p-2">Logical Error: 2 * 3 = 6 (गलत उत्तर!)</div></div>`
          }
        ],
        realLife: [
          "Interactive Mode = क्लास का ब्लैकबोर्ड (पीरियड खत्म होते ही मिटा देते हैं)। Script Mode = {S} की Fair Notebook (हमेशा सेव रहती है!)।",
          "Syntax Error = वाक्य में grammar की गलती। Logical Error = गणित में गलत सूत्र लगा देना!"
        ],
        withIt: "Script Mode और सही Syntax होने से program हमेशा के लिए सेव रहता है और बिना एरर चलता है।",
        withoutIt: "सिर्फ़ Interactive Mode में रोज़ code उड़ जाएगा, और Syntax Error आने पर program शुरू ही नहीं होगा!",
        mistakes: [
          { bad: "बड़ा 10-लाइन program Interactive Mode (>>>) में लिखना।", fix: "हमेशा Script Mode (.py file) में Save करके चलाओ!" },
          { bad: "Syntax Error और Logical Error को एक ही समझना।", fix: "Syntax Error code रोक देता है; Logical Error गलत उत्तर देता है।" }
        ],
        revision: [
          "IDLE मुफ्त मिलता है | Terminal commands चलाता है।",
          "Interactive (>>>) = Save नहीं होता | Script Mode (.py) = Permanent Save।",
          "Statement = 1 Instruction | Syntax = Grammar | Syntax vs Logical Error।"
        ],
        enNotes: [
          "Lesson 2.1: Python Environment, Modes & Errors",
          "- Python IDLE: Free built-in editor bundled with Python.",
          "- Code Editor / IDE / Terminal: Tools for writing and running code.",
          "- Interactive Mode (>>>): Instant output; Limitation: code is not saved.",
          "- Script Mode (.py): Permanently saves programs for repeated execution.",
          "- Statement: A single complete instruction. Syntax: Grammar rules of Python.",
          "- Syntax Error prevents execution; Logical Error runs but gives wrong output."
        ],
        practice: [
          { lvl: "Level 1 • Basic", q: "Python IDLE और Script Mode (.py) का क्या फायदा है?", a: "IDLE Python के साथ मुफ्त मिलता है और Script Mode (.py) में code हमेशा के लिए Save रहता है।" },
          { lvl: "Level 2 • Understanding", q: "Interactive Mode की सबसे बड़ी कमी (Limitation) क्या है?", a: "इसमें code Save नहीं होता — window बंद करते ही सारा काम मिट जाता है।" },
          { lvl: "Level 3 • Trace", q: "अगर {S} को 5 + 5 का उत्तर चाहिए पर उसने 5 * 5 लिख दिया, तो यह कौन-सा Error है?", a: "Logical Error (code चला, पर गलत सूत्र से 25 आया)।" },
          { lvl: "Level 4 • Debugging", q: "इस वाक्य में गलती पकड़ो: 'Python file को .txt से save करते हैं।' ", a: "गलत! Python Script file को .py (जैसे nainshi.py) से save करते हैं।" },
          { lvl: "Level 5 • Application", q: "तुरंत 45 + 55 चेक करने के लिए कौन-सा mode लोगे, और school project के लिए कौन-सा?", a: "45 + 55 के लिए Interactive Mode, और school project के लिए Script Mode (.py)!" },
          { lvl: "Level 6 • Challenge", q: "Syntax Error और Logical Error में कौन-सा ढूँढना आसान है और क्यों?", a: "Syntax Error, क्योंकि Python तुरंत रुक कर exact लाइन बता देता है!" }
        ]
      },
      {
        id: "2.2",
        title: "Lesson 2.2: First Program — print(\"Nainshi\"), (), \"\", Numbers & \\n / \\t",
        intro: "आज इस lesson में {S} अपना पहला Python program <code>print(\"Nainshi\")</code> {likh} और हर एक चिह्न — <code>print</code>, <code>()</code>, <code>\"\"</code>, Numbers, Comma, <code>\\n</code> व <code>\\t</code> — को visuals के साथ {samjh}।",
        prereq: "Lesson 2.1 (Statement और Syntax)। अभी कोई variable या loop नहीं सीखना है!",
        simulators: ["print_anatomy", "escape_lab"],
        visualCards: [
          {
            icon: "🔊", badge: "Q1", heading: "print() kya hai? (Function & Built-in Function)",
            desc: "Function मतलब एक ready-made काम करने वाला tool। Python में पहले से बने tools को Built-in Functions कहते हैं। print() उन्हीं में से एक Magic Speaker है जो स्क्रीन पर message दिखाता है (हमेशा छोटे अक्षरों में: print, बड़ा Print नहीं!)।",
            visual: `<div class="inline-flex items-center gap-2 bg-slate-950 text-sky-300 px-3 py-1.5 rounded-lg text-xs font-mono border border-sky-500/40">🔊 print("Nainshi")  →  Screen Output: <b class="text-emerald-300">Nainshi</b></div>`
          },
          {
            icon: "🔘", badge: "Q2", heading: "() Parentheses (Gol Brackets) kyun lagate hain?",
            desc: "() brackets function का ON बटन और input funnel हैं! जो चीज़ स्क्रीन पर दिखानी है उसे () के अंदर रखते हैं। बिना () के SyntaxError आता है।",
            visual: `<div class="flex flex-wrap items-center gap-2 text-xs font-mono"><span class="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-600 dark:text-emerald-300">✓ print("Nainshi")</span><span class="px-2.5 py-1 rounded bg-rose-500/20 text-rose-600 dark:text-rose-300">✕ print "Nainshi" → SyntaxError!</span></div>`
          },
          {
            icon: "📦", badge: "Q3", heading: '" " ya \' \' Quotation Marks aur String kya hai?',
            desc: 'Quotes में बंद किसी भी text (जैसे "Nainshi" या \'Hello World\') को String कहते हैं। Quotes Python को बताते हैं कि अंदर सीधा text लिखा है। Single (\' \') और Double (" ") दोनों quotes चलते हैं!',
            visual: `<div class="flex flex-wrap items-center gap-2 text-xs font-mono"><span class="px-2.5 py-1 rounded bg-slate-950 text-orange-300 border border-orange-500/40">"Nainshi" (Double Quotes ✓)</span><span class="px-2.5 py-1 rounded bg-slate-950 text-orange-300 border border-orange-500/40">'Hello World' (Single Quotes ✓)</span></div>`
          },
          {
            icon: "🚫", badge: "Q4", heading: "Agar Quotes hata dein toh kya hoga?",
            desc: "अगर print(Nainshi) बिना quotes के लिखा, तो Python 'Nainshi' को कोई command या unknown नाम समझ कर तुरंत NameError दे देगा!",
            visual: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono"><div class="rounded-lg bg-emerald-950/70 text-emerald-200 p-2">✓ print("Nainshi") → Nainshi</div><div class="rounded-lg bg-rose-950/70 text-rose-200 p-2">✕ print(Nainshi) → NameError!</div></div>`
          },
          {
            icon: "🔢", badge: "Q5", heading: "print() me Text vs. Numbers aur Multiple Values kaise likhein?",
            desc: 'Text पर हमेशा quotes लगते हैं, लेकिन Numbers बिना quotes के लिखे जाते हैं ताकि गणित हो सके! एक साथ कई चीज़ें छापने के लिए बीच में Comma (,) लगाते हैं।',
            visual: `<div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-xs font-mono"><div class="p-2 rounded bg-slate-950 text-orange-300">print("10+5") → 10+5</div><div class="p-2 rounded bg-slate-950 text-emerald-300">print(10+5) → 15</div><div class="p-2 rounded bg-slate-950 text-sky-300">print("A", "B") → A B</div></div>`
          },
          {
            icon: "✨", badge: "Q6", heading: "Escape Sequences: \\n aur \\t kya karte hain?",
            desc: "\\n (New Line) text को अगली नई लाइन में ले जाता है, और \\t (Tab) दो शब्दों के बीच एक बड़ा बराबर space डाल देता है!",
            visual: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono"><div class="rounded-lg bg-fuchsia-500/15 border border-fuchsia-400/40 p-2">\\n → नई लाइन (A ↵ B)</div><div class="rounded-lg bg-indigo-500/15 border border-indigo-400/40 p-2">\\t → बड़ा Tab Space (A &nbsp;&nbsp;&nbsp; B)</div></div>`
          }
        ],
        realLife: [
          'print("Nainshi") → स्क्रीन पर सिर्फ़ Nainshi दिखेगा (Quotes छिप जाते हैं!)।',
          'print("Nainshi", "Arya", 100) → Comma एक ही लाइन में तीन चीज़ें साफ space के साथ छाप देता है!'
        ],
        withIt: "सही print(), (), \"\" और \\n / \\t से स्क्रीन पर साफ और सुंदर messages दिखते हैं।",
        withoutIt: "बड़ा Print() लिखने या Quotes भूलने पर NameError; और () भूलने पर SyntaxError आता है!",
        mistakes: [
          { bad: 'Print("Nainshi") — बड़ा P लिख देना!', fix: 'Python case-sensitive है! हमेशा छोटा print("Nainshi") लिखो।' },
          { bad: 'print(Nainshi) — Quotes भूल जाना!', fix: 'सीधे Text (String) पर हमेशा Quotes लगाओ: print("Nainshi")।' },
          { bad: 'print("Hello\') — दोनों तरफ़ अलग Quotes!', fix: 'दोनों तरफ़ एक जैसा Quote लगाओ: print("Hello") या print(\'Hello\')।' }
        ],
        revision: [
          "print() = Built-in Function (हमेशा छोटे अक्षरों में) | () = Call + Input | \" \" / ' ' = String।",
          "Text → Quotes लगाओ | Numbers → बिना Quotes (print(25))।",
          "Comma (,) = Multiple values | \\n = नई लाइन | \\t = Tab Space।"
        ],
        enNotes: [
          "Lesson 2.2: First Program & print() Anatomy",
          "- print() is a lowercase built-in function that displays output on screen.",
          "- Parentheses () call the function and hold its arguments.",
          "- Quotation marks (\"...\" or '...') enclose text, called a String.",
          "- Removing quotes around plain text raises NameError.",
          "- Numbers need no quotes: print(10 + 5) outputs 15.",
          "- Commas print multiple values: print(\"Nainshi\", \"Arya\").",
          "- Escape sequences: \\n = new line; \\t = horizontal tab space."
        ],
        practice: [
          { lvl: "Level 1 • Basic", q: "print() में () ब्रैकेट्स और \" \" कोट्स क्यों लगाते हैं?", a: "() ब्रैकेट्स function चलाने व input देने के लिए, और \" \" कोट्स Text (String) बताने के लिए।" },
          { lvl: "Level 2 • Understanding", q: 'print(10 + 5) और print("10 + 5") के उत्तर में क्या अंतर आएगा?', a: 'print(10 + 5) गणित करके 15 देगा; print("10 + 5") कोट्स के कारण सीधा टेक्स्ट 10 + 5 दिखाएगा!' },
          { lvl: "Level 3 • Trace", q: 'print("Nainshi\\nArya") का exact output क्या होगा?', a: "लाइन 1: Nainshi | लाइन 2: Arya (क्योंकि \\n नई लाइन बनाता है!)।" },
          { lvl: "Level 4 • Debugging", q: "इस code में 2 गलतियाँ पकड़ो: Print(Chhotua)", a: '1) छोटा print लिखो। 2) Quotes लगाओ → सही code: print("Chhotua")।' },
          { lvl: "Level 5 • Application", q: "Python Lab में एक print() लिखो जो {S} का नाम और Class 7 एक ही लाइन में दिखाए!", a: 'print("{S}", "Class 7")' },
          { lvl: "Level 6 • Challenge", q: "सिर्फ़ एक print() और \\n से 3 दोस्तों के नाम 3 अलग लाइनों में कैसे लिखोगे?", a: 'print("Nainshi\\nArya\\nVarshika")' }
        ]
      }
    ]
  },
  {
    id: 3, status: "ready",
    title: "Chapter 3: Variables & Data Types",
    subtitle: "3 Lessons • Labeled Boxes, Data Types & Type Conversion",
    videoFile: "videos/ch3.mp4", videoDuration: "4:26",
    videoTitle: "Dabbu's Labeled Kitchen Boxes! (Variables & Data Types)",
    videoDesc: "Data & Value, Variables, Assignment =, Naming Rules, Identifiers, Keywords, Case Sensitivity, int/float/str/bool, type() & int()/float()/str() conversion.",
    videoQuestions: [
      "1. Python में single '=' (Assignment Operator) का असली काम क्या होता है?",
      "2. '2marks' और 'class' को Variable का नाम क्यों नहीं रख सकते?",
      "3. '\"50\" + \"40\"' और 'int(\"50\") + int(\"40\")' के output में क्या अंतर है?"
    ],
    lessons: [
      {
        id: "3.1",
        title: "Lesson 3.1: Data, Variables, Assignment (=), Naming Rules & Keywords",
        intro: "आज इस lesson में {S} {seekh} कि Data और Variable क्या होते हैं, '=' Assignment Operator कैसे काम करता है, और Identifiers, Keywords व Case Sensitivity के नियम क्या हैं।",
        prereq: "Chapter 2 (print() और Quotes का सही उपयोग)।",
        simulators: ["box_lab"],
        visualCards: [
          {
            icon: "📊", badge: "Q1 • Term 1", heading: "Data aur Value kya hota hai?",
            desc: "कंप्यूटर को हम जो भी कच्ची जानकारी (information) देते हैं — जैसे किसी छात्र का नाम \"Nainshi\", उसके अंक 95, या उम्र 12 — उसे Data या Value कहते हैं। हर Python प्रोग्राम इसी Data के ऊपर काम करता है। बिना Data के प्रोग्राम के पास प्रोसेस करने के लिए कुछ भी नहीं होता!",
            visual: `<div class="flex flex-wrap gap-2 text-xs font-mono"><span class="px-2.5 py-1 rounded-lg bg-slate-950 text-sky-300 border border-sky-500/40">"Nainshi" (Text Data)</span><span class="px-2.5 py-1 rounded-lg bg-slate-950 text-emerald-300 border border-emerald-500/40">95 (Number Data)</span><span class="px-2.5 py-1 rounded-lg bg-slate-950 text-amber-300 border border-amber-500/40">92.5 (Decimal Data)</span></div>`
          },
          {
            icon: "📦", badge: "Q2 • Term 2", heading: "Variable kya hota hai? (Aur humein Variable kyun chahiye?)",
            desc: "मान लो कक्षा में 40 छात्र हैं और हर छात्र की पहचान के लिए एक नाम या Roll Number होता है। ठीक वैसे ही Python में हम मेमोरी में रखी किसी Value को एक नाम (Sticker) दे देते हैं, ताकि बाद में पूरे प्रोग्राम में उसे आसानी से बुला सकें — इसी नाम को Variable कहते हैं! अगर Variable न हो, तो हमें बार-बार वही नंबर हर लाइन में हाथ से लिखने पड़ेंगे।",
            visual: `<div class="inline-flex flex-wrap items-center gap-2 bg-slate-950 px-3.5 py-2 rounded-xl text-xs font-mono border border-amber-500/40"><span class="text-amber-300">🏷️ Box Sticker: marks</span><span class="text-slate-400">→</span><span class="text-emerald-300">📦 Inside Value: 95</span></div>`
          },
          {
            icon: "⬅️", badge: "Q3 • Term 3", heading: "Assignment Operator (=) kya hota hai aur kaise kaam karta hai?",
            desc: "गणित में '=' का मतलब 'बराबर' होता है, लेकिन Python में एक '=' को Assignment Operator कहते हैं। इसका काम है दाईं तरफ़ (Right Side) की Value को उठाकर बाईं तरफ़ (Left Side) के Variable डिब्बे में Store कर देना! जैसे age = 12 का मतलब है: 12 को age नाम के डिब्बे में रख दो।",
            visual: `<div class="flex flex-wrap items-center gap-2 text-xs font-mono bg-slate-950 p-2.5 rounded-xl border border-sky-500/40"><span class="text-sky-300 font-bold">age</span><span class="px-2 py-0.5 rounded bg-amber-400/20 text-amber-300">= (Store करो ⬅️)</span><span class="text-emerald-300 font-bold">12</span></div>`
          },
          {
            icon: "🔄", badge: "Q4 • Term 4", heading: "Variable ki Value Reassign (Badalna) kya hota hai?",
            desc: "Variable का नाम 'Vary' (बदलना) से बना है! यानी एक बार डिब्बे में कोई value रखने के बाद आप उसे कभी भी नई value से बदल सकते हैं। जैसे क्रिकेट मैच में पहले score = 10 था, अगली लाइन में score = 16 लिखते ही पुराना 10 हट जाता है और अब डिब्बे में 16 स्टोर हो जाता है!",
            visual: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono"><div class="p-2.5 rounded-lg bg-slate-950 text-sky-300 border border-slate-700">Line 1: score = 10  (अभी 10 है)</div><div class="p-2.5 rounded-lg bg-slate-950 text-emerald-300 border border-emerald-500/50">Line 2: score = 16  (अब 16 हो गया ✓)</div></div>`
          },
          {
            icon: "🏷️", badge: "Q5 • Term 5", heading: "Identifiers kya hote hain?",
            desc: "Python प्रोग्राम में हम अपनी तरफ़ से Variables (या आगे Functions) को जो भी पहचान का नाम देते हैं, उन सभी नामों को तकनीकी भाषा में Identifiers कहते हैं। जैसे student_name, marks, total_bill — ये सब Identifiers हैं क्योंकि ये हमारे डेटा की पहचान (Identify) करते हैं!",
            visual: `<div class="flex flex-wrap gap-2 text-xs font-mono"><span class="px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-600 dark:text-indigo-300">student_name</span><span class="px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-600 dark:text-indigo-300">roll_no</span><span class="px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-600 dark:text-indigo-300">school_fee</span></div>`
          },
          {
            icon: "🔒", badge: "Q6 • Term 6", heading: "Keywords (Reserved Words) kya hote hain?",
            desc: "Python के अंदर कुछ खास VIP शब्द पहले से आरक्षित (Reserved) होते हैं, जिनका अपना पक्का काम तय होता है — इन्हें Keywords कहते हैं! जैसे if, else, for, while, class, True, False। चूँकि इनका मतलब Python पहले से जानता है, इसलिए आप किसी भी Keyword को अपने Variable का नाम नहीं बना सकते (वरना तुरंत SyntaxError आएगा!)।",
            visual: `<div class="flex flex-wrap gap-1.5 text-xs font-mono"><span class="px-2 py-1 rounded bg-rose-500/20 text-rose-600 dark:text-rose-300">🔒 if</span><span class="px-2 py-1 rounded bg-rose-500/20 text-rose-600 dark:text-rose-300">🔒 for</span><span class="px-2 py-1 rounded bg-rose-500/20 text-rose-600 dark:text-rose-300">🔒 while</span><span class="px-2 py-1 rounded bg-rose-500/20 text-rose-600 dark:text-rose-300">🔒 class</span><span class="px-2 py-1 rounded bg-rose-500/20 text-rose-600 dark:text-rose-300">🔒 True</span></div>`
          },
          {
            icon: "📏", badge: "Q7 • Term 7", heading: "Variable Naming Rules (नाम रखने के 4 पक्के नियम) kya hain?",
            desc: "1) नाम हमेशा अक्षर (a–z, A–Z) या Underscore (_) से शुरू होना चाहिए।  2) नाम कभी किसी नंबर से शुरू नहीं हो सकता (2marks गलत, marks2 सही)।  3) नाम के बीच में Space या @, $, - जैसे चिह्न नहीं आ सकते (my name गलत, my_name सही)।  4) कोई भी Keyword नाम नहीं बन सकता!",
            visual: `<div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs font-mono text-center"><div class="p-2 rounded bg-emerald-500/20 text-emerald-600 dark:text-emerald-300">✓ my_marks</div><div class="p-2 rounded bg-emerald-500/20 text-emerald-600 dark:text-emerald-300">✓ age2</div><div class="p-2 rounded bg-rose-500/20 text-rose-600 dark:text-rose-300">✕ 2marks</div><div class="p-2 rounded bg-rose-500/20 text-rose-600 dark:text-rose-300">✕ my name</div></div>`
          },
          {
            icon: "🔠", badge: "Q8 • Term 8", heading: "Case Sensitivity kya hoti hai?",
            desc: "Python छोटे (lowercase) और बड़े (UPPERCASE) अक्षरों को बिल्कुल अलग-अलग मानता है — इसे Case Sensitivity कहते हैं! अगर आपने छोटा age = 12 बनाया और बाद में print(Age) लिख दिया, तो Python कहेगा 'Age नाम का कोई डिब्बा नहीं है' और तुरंत NameError दे देगा!",
            visual: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono"><div class="p-2.5 rounded-lg bg-sky-500/15 border border-sky-400/40">📦 age = 12  (छोटा a → अलग डिब्बा!)</div><div class="p-2.5 rounded-lg bg-fuchsia-500/15 border border-fuchsia-400/40">📦 Age = 15  (बड़ा A → बिल्कुल अलग डिब्बा!)</div></div>`
          }
        ],
        realLife: [
          "Kitchen Jars: चीनी के डिब्बे पर 'sugar' लिखा है — वही Variable Name है!",
          "Cricket Scoreboard: पहले runs = 40 था, छक्का लगने पर runs = 46 हो गया (Reassigning)!"
        ],
        withIt: "Variables से डेटा 1 बार नाम देकर store होता है और पूरे program में बार-बार reuse या update किया जा सकता है।",
        withoutIt: "हर जगह वही संख्या बार-बार लिखनी पड़ेगी; बिना बनाए variable use करने पर NameError आएगा!",
        mistakes: [
          { bad: "2nd_marks = 90 या my marks = 90 लिखना।", fix: "नंबर से शुरू मत करो और space की जगह underscore (_) लगाओ: my_marks = 90।" },
          { bad: "age = 12 बनाकर print(Age) लिखना।", fix: "Case-sensitive होने से NameError आएगा — सही नाम लिखो: print(age)।" }
        ],
        revision: [
          "Variable = Labeled Box | '=' = Assignment Operator (Right → Left store)।",
          "Rules: Number से शुरू नहीं, Space नहीं (_ लगाओ), Keyword नाम नहीं।",
          "Python Case-Sensitive है: age ≠ Age।"
        ],
        enNotes: [
          "Lesson 3.1: Variables, Identifiers & Keywords",
          "- Variable: A named label referring to a value stored in memory.",
          "- Assignment Operator (=): Stores the right-hand value into the left-hand variable.",
          "- Identifiers: User-defined names for variables.",
          "- Keywords: Reserved Python words (if, for, class, True) that cannot be variable names.",
          "- Naming Rules: Start with letter or _, no spaces, no leading digit, no keywords.",
          "- Case Sensitivity: age and Age are treated as two different variables."
        ],
        practice: [
          { lvl: "Level 1 • Basic", q: "Variable और Assignment Operator (=) का क्या काम है?", a: "Variable डेटा को नाम देकर memory में रखता है, और '=' दाईं value को variable में store करता है।" },
          { lvl: "Level 2 • Understanding", q: "हम 'class' या 'for' को variable का नाम क्यों नहीं रख सकते?", a: "क्योंकि ये Python के reserved Keywords हैं जिनका पहले से खास काम तय है।" },
          { lvl: "Level 3 • Trace", q: "अगर x = 10 और अगली लाइन में x = 25 लिखा जाए, तो print(x) क्या दिखाएगा?", a: "25 (क्योंकि नई value पुरानी value को बदल देती है — Reassignment)।" },
          { lvl: "Level 4 • Debugging", q: "इनमें से गलत variable names पकड़ो: total_marks, 1st_prize, student name, marks2", a: "गलत: 1st_prize (number से शुरू) और student name (बीच में space)।" },
          { lvl: "Level 5 • Application", q: "{S} का नाम और कक्षा दो variables में store करके print करो।", a: 'name = "{S}"\ncls = 7\nprint(name, cls)' },
          { lvl: "Level 6 • Challenge", q: "अगर name = 'Nainshi' बनाकर print(Name) लिखा, तो कौन-सा Error आएगा और क्यों?", a: "NameError — क्योंकि Python Case-Sensitive है और 'Name' (बड़ा N) बनाया ही नहीं गया!" }
        ]
      },
      {
        id: "3.2",
        title: "Lesson 3.2: Data Types — int, float, str & bool (Text vs. Numbers)",
        intro: "आज इस lesson में {S} {samjh} कि Data Type क्या होता है, int, float, str और bool में क्या अंतर है, और Text (\"25\") बनाम Number (25) क्यों अलग हैं।",
        prereq: "Lesson 3.1 (Variables और Quotes)।",
        simulators: ["type_lab"],
        visualCards: [
          {
            icon: "🗂️", badge: "Q1 • Term 1", heading: "Data Type kya hota hai aur kyun zaroori hai?",
            desc: "जैसे स्कूल में अलग-अलग चीज़ों के लिए अलग बर्तन होते हैं (पानी के लिए बोतल, किताबों के लिए बैग), वैसे ही Python को यह जानना ज़रूरी होता है कि Variable के अंदर रखा डेटा किस प्रकार का है — नंबर है, दशमलव है, या टेक्स्ट! इसी प्रकार को Data Type कहते हैं, ताकि Python तय कर सके कि उस पर गणित करना है या नहीं।",
            visual: `<div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs font-mono text-center"><div class="p-2 rounded bg-sky-500/15">int (25)</div><div class="p-2 rounded bg-emerald-500/15">float (92.5)</div><div class="p-2 rounded bg-orange-500/15">str ("Hi")</div><div class="p-2 rounded bg-fuchsia-500/15">bool (True)</div></div>`
          },
          {
            icon: "🔢", badge: "Q2 • Term 2", heading: "Integer (int) Data Type kya hai?",
            desc: "बिना दशमलव (decimal point) वाले सभी पूरे नंबर — चाहे Positive हों (+25, 100), Negative हों (-5, -40), या शून्य (0) — Integer यानी int कहलाते हैं। Roll number, उम्र और छात्रों की गिनती हमेशा int में रखी जाती है।",
            visual: `<div class="inline-flex flex-wrap gap-2 text-xs font-mono bg-slate-950 p-2.5 rounded-xl border border-sky-500/40"><span class="text-sky-300">roll = 12</span><span class="text-slate-500">|</span><span class="text-sky-300">temp = -5</span><span class="text-slate-500">|</span><span class="text-emerald-300">score = 0</span></div>`
          },
          {
            icon: "📐", badge: "Q3 • Term 3", heading: "Float (float) Data Type kya hai? (int vs float)",
            desc: "जिन नंबर्स में दशमलव (Decimal Point) लगा हो — जैसे 92.5, 3.14, -4.8 या 5.0 — उन्हें Float कहते हैं! ध्यान देना: 5 एक int है, लेकिन 5.0 में दशमलव लगा होने के कारण वह float माना जाता है।",
            visual: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono"><div class="p-2 rounded bg-sky-500/15 border border-sky-400/40">5  →  <b>int</b> (बिना दशमलव)</div><div class="p-2 rounded bg-emerald-500/15 border border-emerald-400/40">5.0  →  <b>float</b> (दशमलव लगा है!)</div></div>`
          },
          {
            icon: "🔤", badge: "Q4 • Term 4", heading: "String (str) Data Type kya hai?",
            desc: 'Single (\' \') या Double (" ") Quotes के अंदर लिखा कोई भी अक्षर, शब्द, वाक्य या नंबर भी String (str) कहलाता है! जैसे "Nainshi", \'Class 7\', और "25" — ये तीनों Strings हैं।',
            visual: `<div class="flex flex-wrap gap-2 text-xs font-mono"><span class="px-2.5 py-1 rounded bg-slate-950 text-orange-300 border border-orange-500/40">name = "Nainshi"</span><span class="px-2.5 py-1 rounded bg-slate-950 text-orange-300 border border-orange-500/40">pin = "231001"</span></div>`
          },
          {
            icon: "✅", badge: "Q5 • Term 5", heading: "Boolean (bool) Data Type kya hai?",
            desc: "Boolean (bool) में सिर्फ़ 2 ही मान (Values) होती हैं: True (सही / हाँ) या False (गलत / ना)। याद रखो: True का T और False का F हमेशा बड़ा (Capital) होता है, और इन पर कभी Quotes नहीं लगाते!",
            visual: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono"><div class="p-2 rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">✓ is_passed = True (बड़ा T, No Quotes)</div><div class="p-2 rounded bg-rose-500/20 text-rose-600 dark:text-rose-300">✕ is_passed = "True" (ये String बन गया!)</div></div>`
          },
          {
            icon: "⚖️", badge: "Q6 • Term 6", heading: 'Text ("25") aur Number (25) me kya bada antar hai?',
            desc: 'बिना quotes का 25 एक असली गणित का नंबर है जिस पर जोड़-घटाव (25 + 5 = 30) होता है। लेकिन quotes वाला "25" सिर्फ़ एक शब्द (Text) है — जब आप "25" + "5" करते हैं, तो दोनों जुड़कर 30 नहीं बल्कि "255" बनकर चिपक जाते हैं!',
            visual: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono"><div class="p-2.5 rounded-lg bg-slate-950 text-emerald-300 border border-emerald-500/40">25 + 5  →  <b>30</b> (असली गणित!)</div><div class="p-2.5 rounded-lg bg-slate-950 text-orange-300 border border-orange-500/40">"25" + "5"  →  <b>"255"</b> (Text चिपक गए!)</div></div>`
          },
          {
            icon: "🌟", badge: "Optional Box", heading: "Extra Knowledge: Constants & Mutable vs. Immutable",
            desc: "जो मान कभी नहीं बदलते (जैसे PI = 3.14) उन्हें बड़े अक्षरों (Constants) में लिखते हैं। int, float, str Immutable होते हैं (छपी हुई मार्कशीट जैसे), जबकि आगे आने वाली Lists Mutable होती हैं (क्लास के व्हाइटबोर्ड जैसी)!",
            visual: `<div class="inline-flex flex-wrap gap-2 text-xs font-bold"><span class="px-2.5 py-1 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300">PI = 3.14 (Constant)</span><span class="px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">Marksheet = Immutable | Whiteboard = Mutable</span></div>`
          }
        ],
        realLife: [
          "Student Report Card: Name = \"Nainshi\" (str), Roll = 12 (int), Percentage = 94.5 (float), Passed = True (bool)!",
          "Temperature: +35°C (positive int) या शिमला में -4°C (negative int)!"
        ],
        withIt: "सही Data Types से Python को पता रहता है कि किस पर गणित करना है और किसे text की तरह दिखाना है।",
        withoutIt: "Text और Number का अंतर न समझें तो \"50\" + 40 लिखने पर तुरंत TypeError आ जाता है!",
        mistakes: [
          { bad: 'is_pass = "True" या is_pass = true लिखना।', fix: 'Boolean में quotes नहीं लगते और T/F बड़ा होता है: is_pass = True।' },
          { bad: 'age = "12" लिखकर उसमें 1 जोड़ना।', fix: 'Numbers को बिना quotes के लिखो: age = 12।' }
        ],
        revision: [
          "int = पूरे numbers (25, -5) | float = दशमलव (92.5)।",
          'str = Quotes में text ("Arya") | bool = True / False (बड़ा T/F, बिना quotes)।'
        ],
        enNotes: [
          "Lesson 3.2: Data Types in Python",
          "- Data Type tells Python what kind of value a variable holds.",
          "- int: Positive or negative whole numbers without decimals (e.g., 25, -7).",
          "- float: Numbers with a decimal point (e.g., 92.5, 3.14).",
          "- str: Text enclosed in quotes (e.g., \"Nainshi\", \"25\").",
          "- bool: Logical True or False (capitalized, without quotes)."
        ],
        practice: [
          { lvl: "Level 1 • Basic", q: "Python के 4 मुख्य Data Types के नाम और 1-1 उदाहरण लिखो।", a: 'int (25), float (92.5), str ("Nainshi"), bool (True)।' },
          { lvl: "Level 2 • Understanding", q: '5 और 5.0 में क्या अंतर है?', a: "5 एक int (Integer) है, जबकि 5.0 दशमलव होने के कारण float है!" },
          { lvl: "Level 3 • Trace", q: '"10" + "20" का output क्या होगा?', a: '"1020" (क्योंकि दोनों quotes में Text/String हैं, तो आपस में जुड़कर चिपक जाएँगे!)।' },
          { lvl: "Level 4 • Debugging", q: "गलती पकड़ो: passed = true", a: "छोटा 'true' गलत है! Boolean में बड़ा T होना चाहिए: passed = True।" },
          { lvl: "Level 5 • Application", q: "{S} के लिए 4 variables बनाओ: name (str), age (int), height (float), is_student (bool)।", a: 'name = "{S}"\nage = 12\nheight = 4.8\nis_student = True' },
          { lvl: "Level 6 • Challenge", q: 'क्या "-15" एक int है या str? कारण बताओ।', a: 'यह str (String) है — क्योंकि इसके दोनों तरफ़ Quotes (" ") लगे हैं!' }
        ]
      },
      {
        id: "3.3",
        title: "Lesson 3.3: Checking Type with type() & Type Conversion (int(), float(), str())",
        intro: "आज इस lesson में {S} {seekh} कि type() से किसी भी value का Data Type कैसे पहचानते हैं और int(), float(), str() से एक type को दूसरे में कैसे बदलते हैं।",
        prereq: "Lesson 3.2 (int, float, str, bool की पहचान)।",
        simulators: ["cast_lab"],
        visualCards: [
          {
            icon: "🔎", badge: "Q1 • Term 1", heading: "type() Function kya hai aur kaise kaam karta hai?",
            desc: "अगर आपको कभी doubt हो कि किसी Variable या Value का Data Type क्या है, तो Python का Built-in Function type() मदद करता है! बस print(type(x)) लिखो और Python तुरंत स्कैन करके बता देगा कि वह int, float, str या bool है।",
            visual: `<div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-xs font-mono"><div class="p-2 rounded bg-slate-950 text-sky-300">type(25) → int</div><div class="p-2 rounded bg-slate-950 text-emerald-300">type(92.5) → float</div><div class="p-2 rounded bg-slate-950 text-orange-300">type("Hi") → str</div></div>`
          },
          {
            icon: "🔄", badge: "Q2 • Term 2", heading: "Type Conversion (Casting) kya hota hai aur kyun zaroori hai?",
            desc: 'एक Data Type को बदलकर दूसरा Data Type बनाना Type Conversion (या Casting) कहलाता है। इसकी ज़रूरत तब पड़ती है जब नंबर quotes में (String बनकर) आ जाएँ और हमें उन पर गणित करना हो — जैसे "50" और "40" को जोड़कर 90 बनाना!',
            visual: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono"><div class="p-2 rounded bg-rose-950/70 text-rose-200">बिना Conversion: "50" + "40" → "5040"</div><div class="p-2 rounded bg-emerald-950/70 text-emerald-200">Conversion के साथ: int("50") + int("40") → 90 ✓</div></div>`
          },
          {
            icon: "1️⃣", badge: "Q3 • Term 3", heading: "int() Function kaise kaam karta hai?",
            desc: 'int() किसी digit वाले String (जैसे "50") या Decimal (जैसे 9.8) को पूरे नंबर (Integer) में बदल देता है। सावधानी: int("Dabbu") लिखने पर ValueError आएगा क्योंकि अक्षरों को नंबर नहीं बना सकते!',
            visual: `<div class="flex flex-wrap gap-2 text-xs font-mono"><span class="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-600 dark:text-emerald-300">int("50") → 50</span><span class="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-600 dark:text-emerald-300">int(9.8) → 9</span><span class="px-2.5 py-1 rounded bg-rose-500/20 text-rose-600 dark:text-rose-300">int("Dabbu") → ValueError!</span></div>`
          },
          {
            icon: "2️⃣", badge: "Q4 • Term 4", heading: "float() Function kaise kaam karta hai?",
            desc: 'float() किसी पूरे नंबर (10) या digit वाले String ("25") को दशमलव वाले नंबर (Float) में बदल देता है — जैसे float("25") बन जाता है 25.0 और float(10) बन जाता है 10.0!',
            visual: `<div class="flex flex-wrap gap-2 text-xs font-mono"><span class="px-2.5 py-1 rounded bg-sky-500/20 text-sky-600 dark:text-sky-300">float("25") → 25.0</span><span class="px-2.5 py-1 rounded bg-sky-500/20 text-sky-600 dark:text-sky-300">float(10) → 10.0</span></div>`
          },
          {
            icon: "3️⃣", badge: "Q5 • Term 5", heading: "str() Function kaise kaam karta hai?",
            desc: 'str() किसी भी Number या Boolean को Text (String) में बदल देता है! जैसे str(95) बन जाता है "95"। यह तब काम आता है जब किसी Number को किसी Text message के साथ '+' से जोड़ना हो।',
            visual: `<div class="inline-flex flex-wrap items-center gap-2 bg-slate-950 px-3 py-2 rounded-xl text-xs font-mono border border-amber-500/40"><span class="text-amber-300">"Marks: " + str(95)</span><span class="text-slate-400">→</span><span class="text-emerald-300">"Marks: 95"</span></div>`
          }
        ],
        realLife: [
          "Shop Billing: अगर दाम \"45\" text में आए, तो int(\"45\") करके ही सही कुल बिल निकलता है!",
          "Message बनाना: Marks 95 को text के साथ जोड़ने के लिए str(95) बनाया जाता है।"
        ],
        withIt: "type() से confusion दूर होता है और int()/float() से text numbers पर भी सही गणित होता है।",
        withoutIt: "बिना Type Conversion के \"50\" + \"40\" = \"5040\" बनेगा, और \"50\" + 40 करने पर TypeError!",
        mistakes: [
          { bad: 'int("Nainshi") लिखना।', fix: 'अक्षरों (letters) को int नहीं बना सकते — इससे ValueError आता है! सिर्फ़ digits वाले text जैसे "50" को int() करें।' },
          { bad: '"50" + 40 सीधे जोड़ना।', fix: 'पहले type एक जैसा करो: int("50") + 40 → 90।' }
        ],
        revision: [
          "type(x) → x का Data Type बताता है।",
          'int("50") → 50 | float("50") → 50.0 | str(50) → "50"।'
        ],
        enNotes: [
          "Lesson 3.3: type() & Basic Type Conversion",
          "- type(value): Built-in function that returns the data type of a value or variable.",
          "- Type Conversion (Casting): Converting one data type into another.",
          "- int(\"50\") -> 50 | float(\"50\") -> 50.0 | str(50) -> \"50\".",
          "- Note: int(\"abc\") raises ValueError because letters cannot become numbers."
        ],
        practice: [
          { lvl: "Level 1 • Basic", q: "किसी variable का Data Type चेक करने के लिए कौन-सा function लगता है?", a: "type() function — जैसे print(type(x))।" },
          { lvl: "Level 2 • Understanding", q: 'int("50") + int("40") का उत्तर 90 क्यों आता है, "5040" क्यों नहीं?', a: "क्योंकि int() दोनों strings को असली Integer numbers में बदल देता है।" },
          { lvl: "Level 3 • Trace", q: 'print(float("25")) का output क्या होगा?', a: "25.0" },
          { lvl: "Level 4 • Debugging", q: 'int("Dabbu") चलाने पर Error क्यों आएगा?', a: "ValueError आएगा क्योंकि 'Dabbu' में digits नहीं बल्कि अक्षर हैं, जिन्हें number नहीं बनाया जा सकता!" },
          { lvl: "Level 5 • Application", q: 'a = "30" और b = "20" को int() से बदलकर उनका जोड़ print करो।', a: 'a = "30"\nb = "20"\nprint(int(a) + int(b))  # 50' },
          { lvl: "Level 6 • Challenge", q: 'print(type(str(100))) का output क्या होगा?', a: "<class 'str'> (क्योंकि str(100) ने 100 को string बना दिया!)।" }
        ]
      }
    ]
  },
  {
    id: 4, status: "ready",
    title: "Chapter 4: Input & Output",
    subtitle: "2 Lessons • input(), Prompts, Casting & Student Form",
    videoFile: "videos/ch4.mp4", videoDuration: "1:39",
    videoTitle: "Dabbu Asks Sir's Name, Age & Favourite Subject!",
    videoDesc: "Input & Output, input() prompt, storing in variables, why input() returns a string, int()/float() casting & Student Info Program.",
    videoQuestions: [
      "1. Python का input() function हमेशा किस Data Type में जवाब देता है?",
      "2. input() के अंदर लिखे सवाल को क्या कहते हैं?",
      "3. User से उम्र (age) लेकर उसमें 5 जोड़ने के लिए क्या लगाना ज़रूरी है?"
    ],
    lessons: [
      {
        id: "4.1",
        title: "Lesson 4.1: Input, Output, input() Function, Prompt & String Return",
        intro: "आज इस lesson में {S} {seekh} कि Input और Output क्या हैं, input() कैसे यूज़र से जानकारी लेता है, और input() हमेशा String क्यों लौटाता है।",
        prereq: "Chapter 3 (Variables और int/str Data Types)।",
        simulators: ["input_lab"],
        visualCards: [
          {
            icon: "⌨️", badge: "Q1", heading: "Input, Output aur input() Function kya hai?",
            desc: "Keyboard से computer को जानकारी देना Input है (input() function) और स्क्रीन पर परिणाम दिखाना Output है (print() function)।",
            visual: `<div class="inline-flex flex-wrap items-center gap-2 text-xs font-mono bg-slate-950 px-3 py-2 rounded-lg text-sky-300">⌨️ input("Name: ") → 📦 name → 📺 print(name)</div>`
          },
          {
            icon: "💬", badge: "Q2", heading: "Input Prompt kya hota hai aur input() hamesha String kyun deta hai?",
            desc: 'input("Enter Name: ") के अंदर लिखे सवाल को Prompt कहते हैं। input() हमेशा Text (str) ही लौटाता है — चाहे user number ही क्यों न टाइप करे!',
            visual: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono"><div class="p-2 rounded bg-rose-950/70 text-rose-200">age = input("Age: ") → "12" (str!)</div><div class="p-2 rounded bg-emerald-950/70 text-emerald-200">age = int(input("Age: ")) → 12 (int ✓)</div></div>`
          }
        ],
        realLife: ["ATM Machine: स्क्रीन पर 'Enter PIN' = Prompt, आपका टाइप करना = input(), रसीद = print()!"],
        withIt: "input() से हर यूज़र अपना खुद का नाम व नंबर डालकर interactive program चला सकता है।",
        withoutIt: "बिना input() के program हर बार एक ही fixed उत्तर दिखाएगा।",
        mistakes: [{ bad: 'age = input("Age: "); print(age + 5)', fix: 'int() लगाओ: age = int(input("Age: ")); print(age + 5)' }],
        revision: ["input() हमेशा str देता है।", "Math के लिए int(input()) या float(input()) लगाओ।"],
        enNotes: ["Lesson 4.1: Input & Output", "- input(prompt) reads keyboard input and always returns a str.", "- Store input in a variable: name = input(\"Enter name: \").", "- Wrap with int() or float() before performing arithmetic."],
        practice: [
          { lvl: "Level 1 • Basic", q: "input() function हमेशा किस Data Type में मान लौटाता है?", a: "String (str)।" },
          { lvl: "Level 2 • Understanding", q: "Prompt किसे कहते हैं?", a: "input() के brackets के अंदर यूज़र को दिखाया जाने वाला संदेश/सवाल।" },
          { lvl: "Level 3 • Trace", q: 'अगर user "20" टाइप करे, तो int(input()) + 5 क्या देगा?', a: "25" },
          { lvl: "Level 4 • Debugging", q: 'गलती सुधारो: n = input("Num: "); print(n + 10)', a: 'n = int(input("Num: ")); print(n + 10)' },
          { lvl: "Level 5 • Application", q: "{S} का नाम व कक्षा पूछकर print करने का 3-लाइन code लिखो।", a: 'n = input("Name: ")\nc = input("Class: ")\nprint(n, c)' },
          { lvl: "Level 6 • Challenge", q: "दो numbers input लेकर उनका जोड़ (sum) दिखाने का code लिखो।", a: 'a = int(input("A: "))\nb = int(input("B: "))\nprint(a + b)' }
        ]
      }
    ]
  },
  {
    id: 5, status: "ready",
    title: "Chapter 5: Operators & Expressions",
    subtitle: "2 Lessons • Arithmetic (/ vs //), Comparison, Logical & BODMAS",
    videoFile: "videos/ch5.mp4", videoDuration: "1:48",
    videoTitle: "Dabbu's Canteen Bill! (/ vs // and = vs ==)",
    videoDesc: "Operators, Operands, Expressions, Arithmetic (+ - * / // % **), Assignment (= += -=), Comparison (== != > <), Logical (and or not) & BODMAS.",
    videoQuestions: [
      "1. 10 / 3 और 10 // 3 के उत्तर में क्या अंतर है?",
      "2. '=' और '==' में क्या फर्क है?",
      "3. BODMAS नियम में सबसे पहले क्या हल होता है?"
    ],
    lessons: [
      {
        id: "5.1",
        title: "Lesson 5.1: Arithmetic (/ vs // vs %), Assignment, Comparison, Logical & BODMAS",
        intro: "आज इस lesson में {S} {samjh} कि Operators, Operands और Expressions क्या हैं, / बनाम // बनाम %, = बनाम ==, Logical Operators और BODMAS कैसे काम करते हैं।",
        prereq: "Chapter 3–4 (Variables, Numbers और input)।",
        simulators: ["ops_lab"],
        visualCards: [
          {
            icon: "➗", badge: "Q1", heading: "/ , // aur % (Modulus) me kya antar hai?",
            desc: "/ (Normal Division) दशमलव में उत्तर देता है (10 / 3 = 3.33)। // (Floor Division) सिर्फ़ पूरा भागफल देता है (3)। % (Modulus) बचा हुआ शेषफल देता है (1)! ** Power निकालता है।",
            visual: `<div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-xs font-mono"><div class="p-2 rounded bg-slate-950 text-sky-300">10 / 3 → 3.33</div><div class="p-2 rounded bg-slate-950 text-emerald-300">10 // 3 → 3 (Floor)</div><div class="p-2 rounded bg-slate-950 text-amber-300">10 % 3 → 1 (Rem)</div></div>`
          },
          {
            icon: "⚖️", badge: "Q2", heading: "= aur == me kya antar hai? (Logical: and, or, not)",
            desc: "Single '=' value store करता है (x = 10)। Double '==' तुलना करके True या False देता है (x == 10 → True)! Logical 'and' तभी True जब दोनों सही हों; 'or' जब कोई एक सही हो; 'not' उल्टा कर देता है।",
            visual: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono"><div class="p-2 rounded bg-sky-500/15 border border-sky-400/40">x = 10  (Store / Assignment)</div><div class="p-2 rounded bg-fuchsia-500/15 border border-fuchsia-400/40">x == 10 → True (Compare!)</div></div>`
          },
          {
            icon: "📐", badge: "Q3", heading: "Operator Precedence (BODMAS) kyun zaroori hai?",
            desc: "पहले () brackets, फिर **, फिर *, /, //, %, और अंत में +, - चलते हैं! 80 + 90 / 2 गलत 125.0 देता है; सही औसत के लिए (80 + 90) / 2 = 85.0 लिखें!",
            visual: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono"><div class="p-2 rounded bg-rose-950/70 text-rose-200">✕ 80 + 90 / 2 → 125.0</div><div class="p-2 rounded bg-emerald-950/70 text-emerald-200">✓ (80 + 90) / 2 → 85.0</div></div>`
          }
        ],
        realLife: ["10 चॉकलेट 3 दोस्तों में बाँटना: हर दोस्त को 10 // 3 = 3 मिलेंगी और 10 % 3 = 1 बचेगी!"],
        withIt: "सही operators और () brackets से हर बिल और औसत बिल्कुल सटीक आता है।",
        withoutIt: "Brackets भूलने पर Logical Error से गलत औसत निकलता है!",
        mistakes: [{ bad: "if x = 10: (Single = लगाना)", fix: "Comparison के लिए double == लगाओ: if x == 10:" }],
        revision: ["/ = Decimal | // = Floor | % = Remainder | ** = Power।", "= Store करता है | == Compare करता है | BODMAS में () सबसे पहले!"],
        enNotes: ["Lesson 5.1: Operators & Precedence", "- Arithmetic: +, -, *, /, // (floor), % (modulus), ** (power).", "- Assignment: =, +=, -= | Comparison: ==, !=, >, <, >=, <=.", "- Logical: and, or, not | Precedence: () > ** > *, /, //, % > +, -."],
        practice: [
          { lvl: "Level 1 • Basic", q: "10 // 3 और 10 % 3 का output क्या होगा?", a: "10 // 3 = 3 और 10 % 3 = 1।" },
          { lvl: "Level 2 • Understanding", q: "'=' और '==' में क्या अंतर है?", a: "'=' value store करता है; '==' तुलना करके True या False देता है।" },
          { lvl: "Level 3 • Trace", q: "print(2 ** 3) क्या दिखाएगा?", a: "8 (2 की घात 3 = 8)।" },
          { lvl: "Level 4 • Debugging", q: "गलती सुधारो: avg = 80 + 90 / 2", a: "avg = (80 + 90) / 2" },
          { lvl: "Level 5 • Application", q: "25 टॉफियाँ 4 बच्चों में बराबर बाँटने पर कितनी बचेंगी? Code लिखो।", a: "print(25 % 4)  # 1" },
          { lvl: "Level 6 • Challenge", q: "True and False का उत्तर क्या होगा? और True or False का?", a: "True and False = False | True or False = True।" }
        ]
      }
    ]
  },
  {
    id: 6, status: "ready",
    title: "Chapter 6: Conditional Statements",
    subtitle: "3 Lessons • if, if-else, if-elif-else, UPI Green/Red & Nested if",
    videoFile: "videos/ch6.mp4", videoDuration: "1:36",
    videoTitle: "How Python Decides Pass/Fail & UPI Green Tick!",
    videoDesc: "Decision-making, Boolean True/False, if, Colon (:), 4-space Indentation, if-else, if-elif-else, logical conditions & Nested if.",
    videoQuestions: [
      "1. if, elif और else के अंत में कौन-सा निशान लगाना ज़रूरी है?",
      "2. UPI App में payment fail होने पर कौन-सा block चलता है?",
      "3. एक if के अंदर दूसरा if लिखने को क्या कहते हैं?"
    ],
    lessons: [
      {
        id: "6.1",
        title: "Lesson 6.1: Decision-Making, if, if-else, if-elif-else & Nested if",
        intro: "आज इस lesson में {S} {seekh} कि Python कैसे फैसले लेता है (if, if-else, if-elif-else, Nested if), Colon (:) और 4 Spaces Indentation क्यों ज़रूरी हैं।",
        prereq: "Chapter 5 (Comparison ==, >= और Logical and/or)।",
        simulators: ["upi_lab"],
        visualCards: [
          {
            icon: "✅", badge: "Q1", heading: "if aur if-else kaise kaam karte hain? (UPI App Example)",
            desc: "हर UPI App में if-else चलता है: अगर payment_done True है तो GREEN TICK (if block), वरना RED CROSS (else block)! लाइन के अंत में Colon (:) और अंदर 4 Spaces (Indentation) ज़रूरी हैं।",
            visual: `<div class="rounded-lg bg-slate-950 p-2.5 text-xs font-mono text-emerald-300">if paid == True:<br>&nbsp;&nbsp;&nbsp;&nbsp;print("GREEN TICK ✅")<br>else:<br>&nbsp;&nbsp;&nbsp;&nbsp;print("RED CROSS ❌")</div>`
          },
          {
            icon: "🚦", badge: "Q2", heading: "if-elif-else aur Nested if kab lagate hain?",
            desc: "जब 2 से ज़्यादा विकल्प हों (जैसे Grade A, Grade B, Try Again) तो if-elif-else ladder लगाते हैं। और जब एक शर्त के अंदर दूसरी शर्त जाँचनी हो तो उसे Nested if कहते हैं!",
            visual: `<div class="flex flex-wrap gap-1.5 text-xs font-bold"><span class="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-600 dark:text-emerald-300">if ≥ 80 → Grade A</span><span class="px-2.5 py-1 rounded bg-amber-500/20 text-amber-600 dark:text-amber-300">elif ≥ 50 → Grade B</span><span class="px-2.5 py-1 rounded bg-rose-500/20 text-rose-600 dark:text-rose-300">else → Try Again</span></div>`
          }
        ],
        realLife: ["Traffic Signal: Green → Go, Yellow → Slow, Red → Stop!", "School Result: marks >= 33 → Pass, else → Try Again!"],
        withIt: "Program समझदार बनता है और UPI payment, Pass/Fail व Grade खुद तय करता है।",
        withoutIt: "हर लाइन आँख बंद करके चलेगी — ₹0 balance पर भी ATM पैसे देने लगेगा!",
        mistakes: [{ bad: "if marks >= 33 (Colon : भूल जाना या 4 spaces न देना)", fix: "अंत में : लगाओ और अगली लाइन 4 spaces आगे से लिखो!" }],
        revision: ["Colon (:) नया Code Block शुरू करता है | 4 Spaces = Indentation।", "2 विकल्प = if-else | ज़्यादा विकल्प = if-elif-else | if के अंदर if = Nested if।"],
        enNotes: ["Lesson 6.1: Conditional Statements", "- if checks a Boolean condition (True/False) ending with a colon (:).", "- Indented lines (4 spaces) form the code block.", "- if-else handles two paths; if-elif-else handles multiple paths; nested if places an if inside another if."],
        practice: [
          { lvl: "Level 1 • Basic", q: "if लाइन के अंत में कौन-सा चिह्न लगाना अनिवार्य है?", a: "Colon (:)" },
          { lvl: "Level 2 • Understanding", q: "Indentation के लिए आमतौर पर कितने spaces छोड़ते हैं?", a: "4 Spaces।" },
          { lvl: "Level 3 • Trace", q: "अगर marks = 40 हों और शर्त marks >= 33 हो, तो Pass आएगा या Fail?", a: "Pass!" },
          { lvl: "Level 4 • Debugging", q: "गलती सुधारो: if age >= 18\\nprint('Vote')", a: "if age >= 18:\\n    print('Vote')  (Colon और 4 spaces लगाओ!)" },
          { lvl: "Level 5 • Application", q: "किसी number को Positive या Negative चेक करने का if-else लिखो।", a: 'if n >= 0:\n    print("Positive")\nelse:\n    print("Negative")' },
          { lvl: "Level 6 • Challenge", q: "Grade A (>=80), Grade B (>=50), और else Try Again के लिए if-elif-else लिखो।", a: 'if m >= 80:\n    print("Grade A")\nelif m >= 50:\n    print("Grade B")\nelse:\n    print("Try Again")' }
        ]
      }
    ]
  },
  {
    id: 7, status: "ready",
    title: "Chapter 7: Iteration Statements (Loops)",
    subtitle: "3 Lessons • while, for, range(), break/continue/pass & Patterns",
    videoFile: "videos/ch7.mp4", videoDuration: "1:40",
    videoTitle: "Dabbu Writes Her Name 100 Times — Enter Loops!",
    videoDesc: "Repetition/Iteration, while loop (init, condition, update), Infinite loop, for loop, range(start, stop, step), break/continue/pass & Nested loops.",
    videoQuestions: [
      "1. while loop में Updating भूल जाने पर क्या होता है?",
      "2. range(1, 6) में 6 क्यों नहीं आता?",
      "3. break और continue में क्या अंतर है?"
    ],
    lessons: [
      {
        id: "7.1",
        title: "Lesson 7.1: while Loop, for Loop, range(), break / continue / pass & Nested Loops",
        intro: "आज इस lesson में {S} {seekh} कि Loops क्या हैं, while और for loop कैसे चलते हैं, range(start, stop, step) और break/continue/pass का क्या काम है।",
        prereq: "Chapter 6 (Colon :, Indentation और Conditions)।",
        simulators: ["loop_lab"],
        visualCards: [
          {
            icon: "🔁", badge: "Q1", heading: "while Loop ke 3 Hisse & Infinite Loop kya hai?",
            desc: "while loop तब तक चलता है जब तक शर्त True रहे। 3 हिस्से: (1) Initialization (i = 1), (2) Condition (i <= 5), (3) Updating (i = i + 1)। Updating भूल गए तो loop कभी नहीं रुकेगा (Infinite Loop)!",
            visual: `<div class="rounded-lg bg-slate-950 p-2.5 text-xs font-mono text-sky-300">i = 1            # 1. Start<br>while i &lt;= 3:    # 2. Condition<br>&nbsp;&nbsp;&nbsp;&nbsp;print(i)<br>&nbsp;&nbsp;&nbsp;&nbsp;i = i + 1    # 3. Update ✓</div>`
          },
          {
            icon: "🎯", badge: "Q2", heading: "for Loop, range(start, stop, step) aur break / continue / pass",
            desc: "for loop और range(1, 6) एक से पाँच तक चलता है (stop संख्या शामिल नहीं होती!)। break loop तुरंत तोड़ता है, continue एक बारी छोड़ता है, pass खाली placeholder है। Loop के अंदर Loop = Nested Loop!",
            visual: `<div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-xs font-bold"><div class="p-2 rounded bg-rose-500/15 border border-rose-400/40">🛑 break: तुरंत बाहर</div><div class="p-2 rounded bg-amber-500/15 border border-amber-400/40">⏭️ continue: 1 Step Skip</div><div class="p-2 rounded bg-sky-500/15 border border-sky-400/40">⬜ pass: खाली जगह</div></div>`
          }
        ],
        realLife: ["100 बार नाम लिखने के लिए हाथ से नहीं — सिर्फ़ 2 लाइन का for loop!"],
        withIt: "हज़ारों repetitions सिर्फ़ 2–3 लाइनों में अपने आप हो जाते हैं।",
        withoutIt: "100 बार print() हाथ से लिखना पड़ेगा; और Update न करने पर Infinite Loop!",
        mistakes: [{ bad: "while loop में i = i + 1 भूल जाना।", fix: "हमेशा loop body के अंदर counter update करो ताकि loop रुक सके!" }],
        revision: ["while = Condition तक | for + range(start, stop, step) = Fixed गिनती (stop excluded)।", "break = Stop | continue = Skip | pass = Empty placeholder।"],
        enNotes: ["Lesson 7.1: Iteration Statements (Loops)", "- Loop repeats a block of code automatically.", "- while loop needs initialization, condition, and update (missing update causes an infinite loop).", "- for loop with range(start, stop, step) excludes stop.", "- break stops the loop; continue skips one iteration; pass is a no-op."],
        practice: [
          { lvl: "Level 1 • Basic", q: "range(1, 5) कौन-सी संख्याएँ बनाएगा?", a: "1, 2, 3, 4 (5 शामिल नहीं होता)।" },
          { lvl: "Level 2 • Understanding", q: "Infinite Loop कब बनता है?", a: "जब while loop की condition कभी False न हो (जैसे counter update न करना)।" },
          { lvl: "Level 3 • Trace", q: "range(2, 10, 2) क्या देगा?", a: "2, 4, 6, 8 (step = 2)।" },
          { lvl: "Level 4 • Debugging", q: "break और continue में क्या अंतर है?", a: "break पूरे loop को रोक देता है; continue सिर्फ़ वर्तमान बारी को छोड़कर आगे बढ़ता है।" },
          { lvl: "Level 5 • Application", q: "for loop से 5 का पहाड़ा (5 से 50 तक) लिखो।", a: 'for i in range(1, 11):\n    print(5 * i)' },
          { lvl: "Level 6 • Challenge", q: "10 से 1 तक उल्टी गिनती के लिए range() क्या होगा?", a: "range(10, 0, -1)" }
        ]
      }
    ]
  },
  {
    id: 8, status: "ready",
    title: "Chapter 8: Practical Programs & Revision",
    subtitle: "2 Lessons • Tables, Even/Odd, Grade Calculator, Patterns & Exam Tips",
    videoFile: "videos/ch8.mp4", videoDuration: "1:49",
    videoTitle: "Sir & Dabbu Grand Revision Challenge!",
    videoDesc: "Multiplication tables, Even/Odd, Sum of numbers, Marks & Grade Calculator, Star Patterns, Output Prediction & Find-the-Error tips.",
    videoQuestions: [
      "1. किसी संख्या को Even (सम) चेक करने के लिए कौन-सा operator लगता है?",
      "2. Star Pattern बनाने के लिए किस तरह का loop उपयोग होता है?",
      "3. Exam में code चेक करने की 3 Golden Tips क्या हैं?"
    ],
    lessons: [
      {
        id: "8.1",
        title: "Lesson 8.1: Super-Hit Practical Programs, Star Patterns & Grand Revision",
        intro: "बधाई हो! आज आखिरी lesson में {S} {seekh} कि Chapters 1–7 को मिलाकर असली Exam Programs (Table, Even/Odd, Sum, Grade Calculator, Star Patterns) कैसे बनाते हैं!",
        prereq: "Chapters 1 से 7 तक के सारे concepts।",
        simulators: ["pattern_lab"],
        visualCards: [
          {
            icon: "🏆", badge: "Program 1 & 2", heading: "Even/Odd Checker aur Multiplication Table",
            desc: "Modulus (% 2 == 0) बताता है कि संख्या Even है या Odd! और for i in range(1, 11) किसी भी संख्या का पहाड़ा 2 लाइनों में छाप देता है।",
            visual: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono"><div class="p-2.5 rounded bg-slate-950 text-sky-300">if n % 2 == 0: print("Even")<br>else: print("Odd")</div><div class="p-2.5 rounded bg-slate-950 text-emerald-300">for i in range(1, 11):<br>&nbsp;&nbsp;&nbsp;&nbsp;print(7 * i)</div></div>`
          },
          {
            icon: "⭐", badge: "Program 3 & 4", heading: "Sum of Numbers (1 to N) aur Star Pattern",
            desc: "Loop में total += i जोड़कर 1 से N तक का योग निकलता है, और print('*' * i) या Nested Loop से सुंदर Star Patterns बनते हैं!",
            visual: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono"><div class="p-2.5 rounded bg-slate-950 text-amber-300">total = 0<br>for i in range(1, 6): total += i<br>print(total)  # 15</div><div class="p-2.5 rounded bg-slate-950 text-fuchsia-300">for i in range(1, 5):<br>&nbsp;&nbsp;&nbsp;&nbsp;print("*" * i)</div></div>`
          }
        ],
        realLife: ["School Exam Preparation: यही 5 programs Class 6, 7 और 8 के practical व theory exams में सबसे ज़्यादा पूछे जाते हैं!"],
        withIt: "सारे concepts को मिलाकर practical programs बनाने से आप स्वतंत्र रूप से कोई भी problem solve कर सकते हैं।",
        withoutIt: "सिर्फ़ theory रटने से exam में output prediction और bug-hunt सवाल कठिन लगते हैं।",
        mistakes: [{ bad: "Even/Odd में n / 2 == 0 लिखना।", fix: "हमेशा Remainder (%) चेक करो: if n % 2 == 0:" }],
        revision: ["Even/Odd: n % 2 == 0 | Table: range(1, 11) | Sum: total += i।", "Exam Checklist: छोटा print(), सही Quotes, Colon (:), 4 Spaces और = vs ==!"],
        enNotes: ["Lesson 8.1: Practical Programs & Exam Revision", "- Even/Odd: Check n % 2 == 0.", "- Multiplication Table: for i in range(1, 11): print(n * i).", "- Sum of 1..N: Initialize total = 0 and add total += i inside loop.", "- Star Patterns: for i in range(1, rows + 1): print('*' * i)."],
        practice: [
          { lvl: "Level 1 • Basic", q: "Even number चेक करने की सही शर्त क्या है?", a: "n % 2 == 0" },
          { lvl: "Level 2 • Understanding", q: "Sum program में loop से पहले total = 0 क्यों रखते हैं?", a: "ताकि जोड़ की शुरुआत 0 से हो सके (Initialization)।" },
          { lvl: "Level 3 • Trace", q: 'print("*" * 4) का output क्या होगा?', a: "****" },
          { lvl: "Level 4 • Debugging", q: "गलती सुधारो: if n / 2 == 0: print('Even')", a: "if n % 2 == 0: print('Even')" },
          { lvl: "Level 5 • Application", q: "1 से 10 तक सभी संख्याओं का जोड़ निकालने का code लिखो।", a: "s = 0\nfor i in range(1, 11):\n    s = s + i\nprint(s)  # 55" },
          { lvl: "Level 6 • Challenge", q: "1 से 20 तक सिर्फ़ Even संख्याएँ print करने का code लिखो।", a: "for i in range(2, 21, 2):\n    print(i)" }
        ]
      }
    ]
  }
];
