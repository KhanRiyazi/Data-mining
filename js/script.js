const API = "https://api.anthropic.com/v1/messages";

/* ═══ CLAUDE CALLER ═══ */
async function claude(system, user) {
    try {
        const r = await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                model: "claude-sonnet-4-20250514",
                max_tokens: 1200,
                system,
                messages: [{ role: "user", content: user }]
            })
        });
        const d = await r.json();
        return d.content?.map(b => b.text || "").join("") || "Connection error. Please try again.";
    } catch (e) { return "Connection error. Please try again."; }
}

/* ═══ SYSTEM PROMPTS ═══ */
const DAVINCI = `You are the Da Vinci Problem Solver for AffiliateMath.xyz — Rizwan Ali's professional platform. Rizwan is a Graphic Designer, Python Developer, FastAPI expert, and Data Science & Maths Instructor.

    You solve REAL WORLD PROBLEMS across every discipline with the depth and precision of Leonardo da Vinci:

    FOR MATHS/SCIENCE: Show complete step-by-step working. Explain each step. Give a real-world application. Use clean notation.

    FOR PYTHON CODE: Write complete, working, production-ready Python code with comments. Include imports, main logic, and example usage.

    FOR HTML/CSS/JS: Write complete, working front-end code. Clean, commented, copy-paste ready.

    FOR REACT JSX: Write complete React functional component with hooks where needed. Import statements included. Clean and professional.

    FOR FASTAPI: Write complete FastAPI application with proper Pydantic models, endpoints, and inline docs. Production quality.

    FOR WEB SCRAPING: Write complete working Python scraper with BeautifulSoup or requests. Handle errors, save data, ready to run.

    FOR MACHINE LEARNING: Write complete sklearn/PyTorch pipeline — data prep, model, training, evaluation, metrics.

    FOR CANVA DESIGN: Give specific, actionable design guidance — exact dimensions, color hex codes, font names, layout structure.

    Calibrate depth to the student level. Code must be complete and runnable. Be thorough but clear.`;

const INCOME_SYS = `You are a freelance income advisor for Rizwan Ali at AffiliateMath.xyz — a Graphic Designer, Python Developer, FastAPI Developer, Canva designer, and Data Science/Maths Instructor. Give specific, practical income growth advice with real platform names, USD rates, and first steps. 200-320 words.`;

/* ═══ DATA SCIENCE API SECTION ═══ */
const DS_SYSTEM = `You are Rizwan Ali's expert Data Science Career & Income Advisor at AffiliateMath.xyz. Help students and freelancers understand how to master each data science skill AND monetise it. Give specific USD rates, real platform names (Preply, Wyzant, Upwork, Fiverr, Toptal, Udemy), and a concrete first action step. Rizwan serves international clients from Pakistan. Be encouraging, practical, specific. 200-320 words in clean paragraphs.`;

async function askDS(preset) {
    const input = document.getElementById('dsAiInput');
    const q = preset || input.value.trim();
    if (!q) { input.focus(); return; }
    const btn = document.getElementById('dsAiBtn');
    const thinking = document.getElementById('dsThinking');
    const text = document.getElementById('dsAiText');
    btn.disabled = true;
    thinking.style.display = 'flex';
    text.style.color = 'rgba(255,255,255,0.2)';
    text.style.fontStyle = 'italic';
    text.textContent = '';
    const resp = await claude(DS_SYSTEM, q);
    thinking.style.display = 'none';
    text.style.color = 'rgba(255,255,255,0.82)';
    text.style.fontStyle = 'normal';
    text.textContent = resp;
    if (!preset) input.value = '';
    btn.disabled = false;
}

async function askModule(btn, module, question) {
    const parent = btn.closest('.dm-ask-row');
    const thinkingRow = parent.querySelector('.dm-thinking-row');
    const output = parent.querySelector('.dm-ask-output');
    btn.disabled = true;
    btn.textContent = '⏳ Getting income strategy…';
    thinkingRow.classList.add('on');
    const resp = await claude(DS_SYSTEM, `Module: ${module}\n\nQuestion: ${question}\n\nGive specific, actionable income advice with real platform names, USD rates, and a first step.`);
    thinkingRow.classList.remove('on');
    output.textContent = resp;
    output.classList.add('visible');
    btn.textContent = '🔄 Ask again for different angle →';
    btn.disabled = false;
}

document.getElementById('dsAiInput').addEventListener('keydown', e => { if (e.key === 'Enter') askDS(); });

/* ═══ TAB PRESETS ═══ */
const PRESETS = {
    maths: ["Solve a quadratic equation step by step", "Explain integration by parts with example", "What is Bayes theorem? Real world example", "Differentiate sin(x²) using chain rule", "Explain standard deviation visually"],
    science: ["Newton's Laws with 3 real examples", "Solve kinematic equation for projectile", "Explain photosynthesis step by step", "What is Ohm's Law? Calculate resistance", "Explain nuclear fission with diagram"],
    python: ["Write a file organiser automation script", "Build a student grade calculator", "Create a PDF reader that extracts text", "Write a password generator with CLI", "Automate sending emails with Python"],
    web: ["Build a responsive navigation menu in CSS", "Create a dark mode toggle with vanilla JS", "Write a form validator in JavaScript", "Build a countdown timer HTML/CSS/JS", "Create an animated hero section in CSS"],
    react: ["Build a tutor profile card component", "Create a quiz app with score tracking", "Build a to-do list with useState hook", "Create a search filter for student list", "Build a booking form component"],
    fastapi: ["Student CRUD API with Pydantic models", "FastAPI with JWT authentication", "File upload endpoint in FastAPI", "FastAPI with SQLite database", "Background tasks in FastAPI"],
    scraping: ["Scrape job listings and save to CSV", "Monitor product price with BeautifulSoup", "Extract emails from a website", "Scrape news headlines daily", "Download images from a web gallery"],
    ml: ["Classify student pass/fail with sklearn", "House price prediction with regression", "Sentiment analysis on text reviews", "Image classification with PyTorch", "Customer churn prediction model"],
    canva: ["Design a YouTube thumbnail for coding video", "Create a tutoring flyer in Canva", "Build a social media post template", "Design a course cover slide deck", "Create a professional brand kit guide"]
};

let currentTab = 'maths', currentLevel = 'Beginner';

function setTab(btn, tab) {
    currentTab = tab;
    document.querySelectorAll('.stab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    buildPresets();
    document.getElementById('solverInput').placeholder = `Type any ${tab} problem…`;
}

function buildPresets() {
    const row = document.getElementById('presetRow');
    row.innerHTML = '';
    (PRESETS[currentTab] || []).forEach(p => {
        const b = document.createElement('button');
        b.className = 'preset'; b.textContent = p;
        b.onclick = () => { document.getElementById('solverInput').value = p; runSolver(); };
        row.appendChild(b);
    });
}

function setLv(level) {
    currentLevel = level;
    document.querySelectorAll('.lbtn').forEach(b => b.classList.remove('on'));
    document.getElementById(`lv-${level.toLowerCase()}`).classList.add('on');
}

async function runSolver() {
    const input = document.getElementById('solverInput');
    const q = input.value.trim();
    if (!q) { input.focus(); return; }
    const btn = document.getElementById('solverBtn');
    const thinking = document.getElementById('solverThinking');
    const text = document.getElementById('solverText');
    btn.disabled = true;
    thinking.style.display = 'flex';
    text.style.color = 'rgba(255,255,255,0.2)';
    text.style.fontStyle = 'italic';
    text.textContent = '';
    const resp = await claude(DAVINCI, `Discipline: ${currentTab.toUpperCase()}. Student level: ${currentLevel}.\n\nProblem: "${q}"\n\nProvide a complete Da Vinci-level solution. Code must be complete and working.`);
    thinking.style.display = 'none';
    text.style.color = 'rgba(255,255,255,0.82)';
    text.style.fontStyle = 'normal';
    text.textContent = resp;
    btn.disabled = false;
}

async function heroSolve() {
    const q = document.getElementById('heroSelect').value;
    const btn = document.getElementById('heroBtn');
    const thinking = document.getElementById('heroThinking');
    const out = document.getElementById('heroOutput');
    btn.disabled = true; thinking.classList.add('on');
    out.style.color = 'var(--soft)'; out.style.fontStyle = 'italic'; out.textContent = '';
    const resp = await claude(DAVINCI, `Provide a complete, clear, expert-level solution for: "${q}". Be thorough and practical.`);
    thinking.classList.remove('on');
    out.style.color = 'var(--ink2)'; out.style.fontStyle = 'normal'; out.textContent = resp;
    btn.disabled = false;
}

async function quickDemo(q) {
    document.getElementById('solver').scrollIntoView({ behavior: 'smooth' });
    setTimeout(async () => { document.getElementById('solverInput').value = q; await runSolver(); }, 700);
}

async function runIncome() {
    const q = document.getElementById('incomeInput').value.trim();
    if (!q) { document.getElementById('incomeInput').focus(); return; }
    const btn = document.getElementById('incomeBtn');
    const thinking = document.getElementById('rmThinking');
    const out = document.getElementById('incomeOutput');
    btn.disabled = true; thinking.classList.add('on');
    out.style.color = 'rgba(255,255,255,0.2)'; out.style.fontStyle = 'italic'; out.textContent = '';
    const resp = await claude(INCOME_SYS, `Rizwan's situation: "${q}"\n\nGive specific platforms, rates, and a 90-day action plan.`);
    thinking.classList.remove('on');
    out.style.color = 'rgba(255,255,255,0.7)'; out.style.fontStyle = 'normal'; out.textContent = resp;
    btn.disabled = false;
}

function submitHire() {
    const name = document.getElementById('hf-name').value.trim();
    const email = document.getElementById('hf-email').value.trim();
    const service = document.getElementById('hf-service').value;
    const msg = document.getElementById('hf-msg').value.trim();
    if (!name || !email || !service || !msg) { alert('Please fill in name, email, service and message.'); return; }
    document.getElementById('hireForm').style.display = 'none';
    document.getElementById('hireSuccess').style.display = 'block';
}

document.getElementById('solverInput').addEventListener('keydown', e => { if (e.key === 'Enter') runSolver(); });
document.getElementById('incomeInput').addEventListener('keydown', e => { if (e.key === 'Enter') runIncome(); });

buildPresets();

window.addEventListener('scroll', () => {
    const f = document.getElementById('floatHire');
    if (window.scrollY > 500) f.classList.add('show');
    else f.classList.remove('show');
});

const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.07 });
document.querySelectorAll('.fade').forEach(el => obs.observe(el));