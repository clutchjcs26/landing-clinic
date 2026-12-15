const CURRENCIES = {
    AOA: { rate: 1, fmt: (v) => `${Math.round(v).toLocaleString("pt-PT")} Kz` },
    USD: { rate: 1 / 920, fmt: (v) => `US$ ${Math.max(5, Math.round(v)).toLocaleString("en-US")}` },
    EUR: { rate: 1 / 1000, fmt: (v) => `€ ${Math.max(5, Math.round(v)).toLocaleString("pt-PT")}` },
    BRL: { rate: 1 / 160, fmt: (v) => `R$ ${Math.max(25, Math.round(v)).toLocaleString("pt-BR")}` },
};

const TRANSLATIONS = {
    pt: {
        pageTitle: "Clínica PrimeCare — Medicina Privada · Luanda",
        "brand.sub": "Medicina Privada · Luanda",
        "nav.spec": "Especialidades",
        "nav.team": "Corpo Clínico",
        "nav.book": "Agendar",
        "header.cta": "Marcar Consulta ↗",
        "header.ctaMobile": "Agendar no WhatsApp",
        "hero.status": "Maianga & Talatona · Seg–Sáb 07h30–20h",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Medicina serena,</span></span><span class="mask-line"><span class="mask-inner"><em>precisão clínica</em></span></span><span class="mask-line"><span class="mask-inner">sem tempo perdido.</span></span>',
        "hero.lead": "Consultas transparentes, diagnóstico no local e laboratório com resultados digitais em 24 horas — agendamento direto no WhatsApp em menos de 1 minuto.",
        "hero.ctaPrimary": "Agendar Consulta",
        "hero.ctaSecondary": "Ver Especialidades",
        "hero.scroll": "Scroll para explorar",
        "stage.pick": "Selecionar",
        "stage.t0": "Geral",
        "stage.t1": "Pediatria",
        "stage.t2": "Cardio",
        "stage.t3": "Lab 24h",
        "marquee.text": "<span>EXAMES COM LAUDO PDF EM 24H</span><i>✦</i><span>ECG E ANÁLISES NO LOCAL</span><i>✦</i><span>CONSULTAS COM HORA MARCADA</span><i>✦</i><span>ATENDIMENTO EM PORTUGUÊS E INGLÊS</span><i>✦</i>",
        "spec.eyebrow": "Especialidades & Honorários Transparentes",
        "spec.title": "Escolhe a especialidade,<br><em>marca sem burocracia.</em>",
        "spec.lead": "Toca em qualquer área clínica para pré-selecionar a consulta e abrir a agenda direta.",
        "trust.m1": "Laudos em PDF",
        "trust.m2": "Triagem média",
        "trust.m3": "Pacientes",
        "manifesto.lines": '<span>CIÊNCIA CLARA.</span><span class="serif-line">Escuta humana.</span><span>SAÚDE EM PAZ.</span>',
        "team.eyebrow": "Corpo Clínico",
        "team.title": "Médicos dedicados <em>ao teu acompanhamento.</em>",
        "team.lead": "Clica num médico para incluir a sua preferência diretamente no pedido de consulta.",
        "book.eyebrow": "Receção Digital · WhatsApp",
        "book.title": "Marca a tua consulta <em>em 40 segundos.</em>",
        "book.lead": "Sem chamadas em espera. Preenche os dados abaixo para enviar o pedido estruturado diretamente à receção da PrimeCare.",
        "hours.locLabel": "UNIDADES",
        "hours.timeLabel": "HORÁRIO",
        "hours.timeVal": "Segunda a Sábado · 07h30 – 20h00",
        "hours.feeLabel": "CONSULTA SELECIONADA",
        "form.kicker": "AGENDAMENTO RÁPIDO",
        "form.heading": "Dados do paciente",
        "form.nameLabel": "Nome do paciente",
        "form.namePlaceholder": "Ex.: Ana Paula Silva",
        "form.specLabel": "Especialidade",
        "opt.general": "Clínica Geral",
        "opt.pediatrics": "Pediatria",
        "opt.cardiology": "Cardiologia + ECG",
        "opt.lab": "Análises Clínicas",
        "form.docLabel": "Médico (opcional)",
        "form.anyDoc": "Primeiro disponível",
        "form.dayLabel": "Dia",
        "form.today": "Hoje",
        "form.tomorrow": "Amanhã",
        "form.week": "Esta semana",
        "form.periodLabel": "Período",
        "form.morning": "Manhã (08h–12h)",
        "form.afternoon": "Tarde (14h–18h)",
        "form.submit": "Confirmar Consulta no WhatsApp",
        "footer.credit": 'Demo interativa por <a href="https://clutchjcs26.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Clutch.jcs Solutions</a>',
        fromPrefix: "Desde ",
        toastPicked: "selecionada para agendamento",
        errName: "Indica o nome do paciente para enviar o pedido.",
        okWa: "A abrir o WhatsApp com o agendamento pronto...",
        waHead: "Olá Clínica PrimeCare! Gostaria de agendar uma consulta:",
        waPatient: "Paciente",
        waSpec: "Especialidade",
        waDoc: "Médico",
        waWhen: "Preferência",
        waFee: "Valor estimado",
    },
    en: {
        pageTitle: "PrimeCare Clinic — Private Healthcare · Luanda",
        "brand.sub": "Private Medicine · Luanda",
        "nav.spec": "Specialties",
        "nav.team": "Doctors",
        "nav.book": "Book Visit",
        "header.cta": "Book Visit ↗",
        "header.ctaMobile": "Book on WhatsApp",
        "hero.status": "Maianga & Talatona · Mon–Sat 07:30–20:00",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Calm healthcare,</span></span><span class="mask-line"><span class="mask-inner"><em>clinical precision</em></span></span><span class="mask-line"><span class="mask-inner">without waiting rooms.</span></span>',
        "hero.lead": "Transparent fees, on-site diagnostics, and 24-hour digital lab reports — book directly on WhatsApp in under a minute.",
        "hero.ctaPrimary": "Book Consultation",
        "hero.ctaSecondary": "View Specialties",
        "hero.scroll": "Scroll to explore",
        "stage.pick": "Select",
        "stage.t0": "General",
        "stage.t1": "Pediatrics",
        "stage.t2": "Cardiology",
        "stage.t3": "24h Lab",
        "marquee.text": "<span>24H DIGITAL PDF LAB REPORTS</span><i>✦</i><span>ON-SITE ECG &amp; DIAGNOSTICS</span><i>✦</i><span>ON-TIME APPOINTMENTS</span><i>✦</i><span>BILINGUAL PORTUGUESE &amp; ENGLISH</span><i>✦</i>",
        "spec.eyebrow": "Specialties & Transparent Fees",
        "spec.title": "Select a specialty,<br><em>book without friction.</em>",
        "spec.lead": "Tap any department below to pre-select your consultation and lock in your slot.",
        "trust.m1": "PDF Lab Reports",
        "trust.m2": "Avg. check-in",
        "trust.m3": "Patient score",
        "manifesto.lines": '<span>CLEAR SCIENCE.</span><span class="serif-line">Human listening.</span><span>PEACE OF MIND.</span>',
        "team.eyebrow": "Clinical Team",
        "team.title": "Dedicated doctors <em>focused on you.</em>",
        "team.lead": "Tap a physician to attach your preference automatically to the appointment request.",
        "book.eyebrow": "Digital Front Desk · WhatsApp",
        "book.title": "Schedule your visit <em>in 40 seconds.</em>",
        "book.lead": "No hold music. Complete the brief below to send a structured request directly to PrimeCare reception.",
        "hours.locLabel": "LOCATIONS",
        "hours.timeLabel": "HOURS",
        "hours.timeVal": "Monday to Saturday · 07:30 – 20:00",
        "hours.feeLabel": "SELECTED CONSULTATION",
        "form.kicker": "FAST SCHEDULING",
        "form.heading": "Patient details",
        "form.nameLabel": "Patient full name",
        "form.namePlaceholder": "e.g., Claire Thompson",
        "form.specLabel": "Specialty",
        "opt.general": "General Medicine",
        "opt.pediatrics": "Pediatrics",
        "opt.cardiology": "Cardiology + ECG",
        "opt.lab": "Clinical Lab Tests",
        "form.docLabel": "Doctor (optional)",
        "form.anyDoc": "First available",
        "form.dayLabel": "Preferred day",
        "form.today": "Today",
        "form.tomorrow": "Tomorrow",
        "form.week": "This week",
        "form.periodLabel": "Time window",
        "form.morning": "Morning (08:00–12:00)",
        "form.afternoon": "Afternoon (14:00–18:00)",
        "form.submit": "Confirm Visit on WhatsApp",
        "footer.credit": 'Interactive demo by <a href="https://clutchjcs26.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Clutch.jcs Solutions</a>',
        fromPrefix: "From ",
        toastPicked: "selected for your visit",
        errName: "Please enter the patient's name to send the request.",
        okWa: "Opening WhatsApp with your appointment request...",
        waHead: "Hi PrimeCare Clinic! I would like to schedule an appointment:",
        waPatient: "Patient",
        waSpec: "Specialty",
        waDoc: "Doctor",
        waWhen: "Preference",
        waFee: "Estimated fee",
    },
};

const SPECIALTIES = [
    { value: "general", num: "01", word: "CUIDADO", edge: "#071718", center: "#134a48", accent: "#5eead4", glow: "rgba(94,234,212,0.3)", priceAoa: 15000, img: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1200&q=82", pt: { idx: "01 / 04 — MEDICINA FAMILIAR", status: "Vagas hoje", note: "Consulta completa", title: "Clínica Geral & Família", desc: "Check-up preventivo, diagnóstico atento, receitas e acompanhamento contínuo." }, en: { idx: "01 / 04 — FAMILY CARE", status: "Slots today", note: "Full visit", title: "General & Family Care", desc: "Preventive checkups, attentive diagnosis, prescriptions, and ongoing family care." } },
    { value: "pediatrics", num: "02", word: "INFÂNCIA", edge: "#081422", center: "#1a3c63", accent: "#7dd3fc", glow: "rgba(125,211,252,0.3)", priceAoa: 18000, img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=1200&q=82", pt: { idx: "02 / 04 — PEDIATRIA", status: "Atendimento suave", note: "Consulta pediátrica", title: "Pediatria Dedicada", desc: "Cuidado especializado para bebés, crianças e adolescentes num ambiente tranquilo." }, en: { idx: "02 / 04 — PEDIATRICS", status: "Gentle care", note: "Pediatric visit", title: "Dedicated Pediatrics", desc: "Specialized care for infants, children, and teens in a warm, calm setting." } },
    { value: "cardiology", num: "03", word: "CORAÇÃO", edge: "#1b0d10", center: "#501f29", accent: "#fca5a5", glow: "rgba(252,165,165,0.28)", priceAoa: 28000, img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1200&q=82", pt: { idx: "03 / 04 — CARDIOLOGIA", status: "ECG incluído", note: "Consulta + ECG", title: "Cardiologia Moderna", desc: "Avaliação do coração, controlo da pressão arterial e diagnóstico preciso no local." }, en: { idx: "03 / 04 — CARDIOLOGY", status: "ECG included", note: "Visit + ECG", title: "Modern Cardiology", desc: "Heart health evaluation, blood pressure care, and accurate on-site ECG." } },
    { value: "lab", num: "04", word: "PRECISÃO", edge: "#071814", center: "#15463b", accent: "#6ee7b7", glow: "rgba(110,231,183,0.3)", priceAoa: 8000, isFrom: true, img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=82", pt: { idx: "04 / 04 — LABORATÓRIO", status: "Laudo em 24h", note: "Análises clínicas", title: "Laboratório Próprio", desc: "Exames de rotina e testes rápidos com envio seguro dos resultados em PDF." }, en: { idx: "04 / 04 — LABORATORY", status: "24h PDF reports", note: "Lab panels", title: "On-Site Laboratory", desc: "Routine blood panels and rapid tests with secure digital PDF delivery." } },
];

const DOCTORS = [
    { name: "Dra. Helena Costa", spec: "general", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80", pt: { role: "Medicina Familiar", bio: "12 anos em medicina preventiva e check-ups executivos em Luanda e Lisboa." }, en: { role: "Family Medicine", bio: "12 years in preventive medicine and executive health checkups." } },
    { name: "Dr. Marcos Mendes", spec: "cardiology", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80", pt: { role: "Cardiologia Clínica", bio: "Diagnóstico cardiovascular, hipertensão e ecocardiografia de alta precisão." }, en: { role: "Clinical Cardiology", bio: "Cardiovascular diagnostics, hypertension care, and on-site ECG." } },
    { name: "Dra. Sofia Ferreira", spec: "pediatrics", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=80", pt: { role: "Pediatria & Neonatologia", bio: "Acompanhamento de desenvolvimento infantil e vacinação sem stress." }, en: { role: "Pediatrics & Child Care", bio: "Gentle child development care, wellness visits, and immunizations." } },
];

const params = new URLSearchParams(window.location.search);
let currentLang = params.get("lang") === "en" ? "en" : "pt";
let currentCur = CURRENCIES[params.get("cur")?.toUpperCase()] ? params.get("cur").toUpperCase() : "AOA";
let currentStage = 0;
let activeSpecVal = "general";
let pickedDoctor = "";
let slideSlot = "a";
let autoTimer = null;
let hasInitializedLang = false;

function formatPrice(aoa, isFrom = false) {
    const c = CURRENCIES[currentCur];
    return `${isFrom ? TRANSLATIONS[currentLang].fromPrefix : ""}${c.fmt(aoa * c.rate)}`;
}

const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg) { toastEl.textContent = msg; toastEl.classList.add("is-visible"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2400); }

const rootEl = document.documentElement;
const giantWordEl = document.getElementById("hero-giant-word");
function setUniverse(idx, animate = true) {
    currentStage = idx;
    const s = SPECIALTIES[idx];
    const copy = s[currentLang];
    rootEl.style.setProperty("--hero-edge", s.edge);
    rootEl.style.setProperty("--hero-center", s.center);
    rootEl.style.setProperty("--accent", s.accent);
    rootEl.style.setProperty("--accent-glow", s.glow);

    if (animate && giantWordEl.textContent !== s.word) {
        giantWordEl.classList.add("is-switching");
        setTimeout(() => { giantWordEl.textContent = s.word; giantWordEl.classList.remove("is-switching"); }, 180);
    } else { giantWordEl.textContent = s.word; }

    document.getElementById("hero-index").textContent = copy.idx;
    document.getElementById("dossier-status").textContent = copy.status;
    document.getElementById("dossier-note").textContent = copy.note;
    document.getElementById("dossier-title").textContent = copy.title;
    document.getElementById("dossier-desc").textContent = copy.desc;
    document.getElementById("dossier-price").textContent = formatPrice(s.priceAoa, s.isFrom);

    const cur = slideSlot === "a" ? document.getElementById("hero-slide-a") : document.getElementById("hero-slide-b");
    const next = slideSlot === "a" ? document.getElementById("hero-slide-b") : document.getElementById("hero-slide-a");
    if (animate && cur.src !== s.img) {
        next.classList.remove("is-exiting", "is-active");
        next.src = s.img; next.alt = copy.title; next.removeAttribute("aria-hidden");
        void next.offsetWidth;
        cur.classList.remove("is-active"); cur.classList.add("is-exiting"); cur.setAttribute("aria-hidden", "true");
        next.classList.add("is-active");
        slideSlot = slideSlot === "a" ? "b" : "a";
    } else { cur.src = s.img; cur.alt = copy.title; }

    document.querySelectorAll(".orb-item").forEach((b, i) => { b.classList.toggle("is-active", i === idx); b.setAttribute("aria-selected", String(i === idx)); });
}
function startAuto() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clearInterval(autoTimer);
    autoTimer = setInterval(() => setUniverse((currentStage + 1) % SPECIALTIES.length, true), 5800);
}
document.querySelectorAll(".orb-item").forEach((b) => b.addEventListener("click", () => { setUniverse(Number(b.dataset.stage), true); startAuto(); }));

const specSelectEl = document.getElementById("c-spec");
const feeDisplayEl = document.getElementById("selected-fee-display");
function syncSelectedSpec(val, scrollToForm = false) {
    activeSpecVal = val;
    specSelectEl.value = val;
    const s = SPECIALTIES.find((x) => x.value === val) || SPECIALTIES[0];
    feeDisplayEl.textContent = `${s[currentLang].title} · ${formatPrice(s.priceAoa, s.isFrom)}`;
    renderLedger();
    if (scrollToForm) {
        document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
        revealTargetSection("#agendar");
    }
}
document.getElementById("dossier-select").addEventListener("click", () => syncSelectedSpec(SPECIALTIES[currentStage].value, true));
specSelectEl.addEventListener("change", () => syncSelectedSpec(specSelectEl.value, false));

const ledgerEl = document.getElementById("specialty-ledger");
const previewFrame = document.getElementById("ledger-preview-frame");
const previewImg = document.getElementById("ledger-preview-img");
function updatePreview(s) {
    if (previewImg.src !== s.img) {
        previewFrame.classList.add("is-swapping");
        setTimeout(() => { previewImg.src = s.img; previewImg.alt = s[currentLang].title; previewFrame.classList.remove("is-swapping"); }, 130);
    }
    document.getElementById("ledger-preview-num").textContent = s.num;
    document.getElementById("ledger-preview-status").textContent = s[currentLang].status;
}
function renderLedger() {
    ledgerEl.innerHTML = SPECIALTIES.map((s) => `
        <button type="button" class="spec-row${s.value === activeSpecVal ? " is-active" : ""}" data-val="${s.value}" data-cursor="AGENDAR">
            <span class="s-num">${s.num}</span>
            <span class="s-main"><h3>${s[currentLang].title}</h3><p>${s[currentLang].desc}</p></span>
            <span class="s-right"><strong class="s-price">${formatPrice(s.priceAoa, s.isFrom)}</strong><span class="s-note">${s[currentLang].status}</span></span>
        </button>
    `).join("");
    ledgerEl.querySelectorAll(".spec-row").forEach((row) => {
        const s = SPECIALTIES.find((x) => x.value === row.dataset.val);
        row.addEventListener("mouseenter", () => updatePreview(s));
        row.addEventListener("click", () => { updatePreview(s); syncSelectedSpec(s.value, true); });
    });
    bindCursorTargets();
}

const doctorsGrid = document.getElementById("doctors-grid");
function renderDoctors() {
    doctorsGrid.innerHTML = DOCTORS.map((d) => `
        <button type="button" class="doctor-card${pickedDoctor === d.name ? " is-picked" : ""}" data-doc="${d.name}" data-spec="${d.spec}" data-cursor="ESCOLHER">
            <div class="doctor-photo"><img src="${d.img}" alt="${d.name}" loading="lazy"></div>
            <div class="doctor-info"><span class="doctor-role">${d[currentLang].role}</span><h3>${d.name}</h3><p>${d[currentLang].bio}</p></div>
        </button>
    `).join("");
    doctorsGrid.querySelectorAll(".doctor-card").forEach((c) => {
        c.addEventListener("click", () => {
            pickedDoctor = c.dataset.doc;
            document.getElementById("c-doctor").value = pickedDoctor;
            syncSelectedSpec(c.dataset.spec, false);
            renderDoctors();
            showToast(`${pickedDoctor} — ${TRANSLATIONS[currentLang].toastPicked}`);
        });
    });
    bindCursorTargets();
}

const curDesktop = document.getElementById("currency-select");
const curMobile = document.getElementById("currency-select-mobile");
function setCurrency(cur) { if (!CURRENCIES[cur]) return; currentCur = cur; curDesktop.value = cur; curMobile.value = cur; setUniverse(currentStage, false); syncSelectedSpec(activeSpecVal, false); }
curDesktop.addEventListener("change", () => setCurrency(curDesktop.value));
curMobile.addEventListener("change", () => setCurrency(curMobile.value));

function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    if (hasInitializedLang) document.body.classList.add("lang-switched");
    currentLang = lang;
    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang === "pt" ? "pt-AO" : "en";
    document.title = dict.pageTitle;
    document.querySelectorAll("[data-i18n]").forEach((el) => { if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n]; });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { if (dict[el.dataset.i18nHtml]) el.innerHTML = dict[el.dataset.i18nHtml]; });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { if (dict[el.dataset.i18nPlaceholder]) el.setAttribute("placeholder", dict[el.dataset.i18nPlaceholder]); });
    document.querySelectorAll(".lang-btn").forEach((b) => { b.classList.toggle("is-active", b.dataset.lang === lang); b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    setUniverse(currentStage, false);
    syncSelectedSpec(activeSpecVal, false);
    renderDoctors();
    revealInView();
    hasInitializedLang = true;
}
document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang)));

const bookingForm = document.getElementById("booking-form");
const formStatus = document.getElementById("form-status");
bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dict = TRANSLATIONS[currentLang];
    const name = bookingForm.elements.name.value.trim();
    formStatus.classList.remove("is-error");
    if (!name) { formStatus.textContent = dict.errName; formStatus.classList.add("is-error"); return; }
    const s = SPECIALTIES.find((x) => x.value === bookingForm.elements.specialty.value) || SPECIALTIES[0];
    const msg = `${dict.waHead}\n\n${dict.waPatient}: ${name}\n${dict.waSpec}: ${s[currentLang].title}\n${dict.waDoc}: ${bookingForm.elements.doctor.value}\n${dict.waWhen}: ${bookingForm.elements.day.value} · ${bookingForm.elements.period.value}\n${dict.waFee}: ${formatPrice(s.priceAoa, s.isFrom)}`;
    formStatus.textContent = dict.okWa;
    window.open(`https://wa.me/244959863822?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

const progressBar = document.getElementById("scroll-progress");
const siteHeader = document.getElementById("top");
const giantLayer = document.getElementById("hero-giant-layer");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealEls = Array.from(document.querySelectorAll(".reveal"));
function revealInView() {
    const threshold = window.innerHeight * 0.98;
    revealEls.forEach((el) => { if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= threshold) el.classList.add("is-visible"); });
}
function revealTargetSection(hash) {
    if (!hash || hash === "#") return;
    const t = document.querySelector(hash);
    if (t) {
        const limitY = t.getBoundingClientRect().top + window.scrollY + window.innerHeight;
        revealEls.forEach((el) => {
            const elY = el.getBoundingClientRect().top + window.scrollY;
            if (elY <= limitY || t.contains(el)) el.classList.add("is-visible");
        });
    }
    setTimeout(revealInView, 150);
    setTimeout(revealInView, 500);
}
window.addEventListener("scroll", () => {
    const st = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = max > 0 ? `${(st / max) * 100}%` : "0%";
    siteHeader.classList.toggle("is-scrolled", st > 24);
    if (!reducedMotion && st < window.innerHeight * 1.2) giantLayer.style.transform = `translateY(${st * 0.15}px)`;
    if (!reducedMotion) {
        document.querySelectorAll("[data-parallax]").forEach((el) => {
            const offset = (el.getBoundingClientRect().top - window.innerHeight * 0.5) * (Number(el.dataset.parallax) || 0.05);
            el.style.transform = `translateY(${offset.toFixed(1)}px)`;
        });
    }
    revealInView();
}, { passive: true });
if ("IntersectionObserver" in window && !reducedMotion) {
    const obs = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } }), { threshold: 0.01, rootMargin: "0px 0px 40px 0px" });
    revealEls.forEach((el) => obs.observe(el));
} else { revealEls.forEach((el) => el.classList.add("is-visible")); }
document.querySelectorAll('a[href^="#"]').forEach((l) => l.addEventListener("click", () => revealTargetSection(l.getAttribute("href"))));
window.addEventListener("hashchange", () => revealTargetSection(window.location.hash));

const finePointer = window.matchMedia("(pointer: fine)").matches && !reducedMotion;
const cursorEl = document.getElementById("custom-cursor");
const cursorLabel = document.getElementById("cursor-label");
const visualFrame = document.getElementById("visual-frame");
if (finePointer) {
    let cx = 0, cy = 0, tx = 0, ty = 0;
    document.addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; cursorEl.classList.add("is-visible"); });
    document.addEventListener("mouseleave", () => cursorEl.classList.remove("is-visible"));
    (function loop() { cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18; cursorEl.style.left = `${cx}px`; cursorEl.style.top = `${cy}px`; requestAnimationFrame(loop); })();
    const heroEl = document.getElementById("hero");
    heroEl.addEventListener("mousemove", (e) => { const r = heroEl.getBoundingClientRect(); visualFrame.style.transform = `translate3d(${((e.clientX - r.left) / r.width - 0.5) * -14}px, ${((e.clientY - r.top) / r.height - 0.5) * -10}px, 0)`; });
    heroEl.addEventListener("mouseleave", () => { visualFrame.style.transform = ""; });
    document.querySelectorAll(".magnetic").forEach((btn) => {
        btn.addEventListener("mousemove", (e) => { const r = btn.getBoundingClientRect(); btn.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.16}px, ${(e.clientY - (r.top + r.height / 2)) * 0.16}px)`; });
        btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });
}
function bindCursorTargets() {
    if (!finePointer) return;
    document.querySelectorAll("[data-cursor]").forEach((el) => {
        if (el.dataset.cursorBound) return;
        el.dataset.cursorBound = "1";
        el.addEventListener("mouseenter", () => { cursorLabel.textContent = el.dataset.cursor; cursorEl.classList.add("is-expanded"); });
        el.addEventListener("mouseleave", () => { cursorEl.classList.remove("is-expanded"); cursorLabel.textContent = ""; });
    });
}

const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerClose = document.getElementById("drawer-close");
function openDrawer() { mobileDrawer.classList.add("is-open"); mobileDrawer.setAttribute("aria-hidden", "false"); drawerBackdrop.hidden = false; requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible")); menuToggle.setAttribute("aria-expanded", "true"); document.body.classList.add("drawer-open"); drawerClose.focus(); }
function closeDrawer() { mobileDrawer.classList.remove("is-open"); mobileDrawer.setAttribute("aria-hidden", "true"); drawerBackdrop.classList.remove("is-visible"); menuToggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("drawer-open"); setTimeout(() => { if (!mobileDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true; }, 240); }
menuToggle.addEventListener("click", openDrawer);
drawerClose.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.querySelectorAll("[data-drawer-close]").forEach((el) => el.addEventListener("click", closeDrawer));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) closeDrawer(); });

setCurrency(currentCur);
setLanguage(currentLang);
bindCursorTargets();
startAuto();
