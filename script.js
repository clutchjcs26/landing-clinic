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
        "nav.stats": "Indicadores",
        "nav.spec": "Especialidades",
        "nav.team": "Corpo Clínico",
        "nav.book": "Agendar",
        "header.cta": "Marcar Consulta ↗",
        "header.ctaMobile": "Agendar no WhatsApp",
        "hero.status": "Vagas disponíveis hoje · Maianga & Talatona",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Cuidado médico</span></span><span class="mask-line"><span class="mask-inner"><em>claro, sereno</em></span></span><span class="mask-line"><span class="mask-inner">e sem espera.</span></span>',
        "hero.lead": "Consultas com honorários transparentes, ECG e análises clínicas no local, e laudos enviados em PDF em 24 horas — agendamento direto no WhatsApp.",
        "hero.ctaPrimary": "Agendar Consulta →",
        "hero.ctaSecondary": "Explorar Especialidades",
        "tele.kicker": "PROTOCOLO PRIMECARE",
        "tele.title": "Resultados digitais em 24h",
        "tele.desc": "Seg–Sáb · 07h30–20h00 · Atendimento bilingue PT/EN",
        "stat.s1": "Consultas realizadas",
        "stat.s2": "Entrega de laudos PDF",
        "stat.s3": "Triagem média",
        "stat.s4": "Pacientes recomendam",
        "spec.eyebrow": "Especialidades & Honorários Transparentes",
        "spec.title": "Seleciona a especialidade,<br><em>vê o que está incluído.</em>",
        "spec.lead": "Alterna entre as áreas clínicas para consultar valores nas 4 moedas e pré-selecionar a tua consulta.",
        "spec.feeLabel": "Honorário de consulta",
        "spec.bookThis": "Agendar esta especialidade →",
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
        "nav.stats": "Metrics",
        "nav.spec": "Specialties",
        "nav.team": "Doctors",
        "nav.book": "Book Visit",
        "header.cta": "Book Visit ↗",
        "header.ctaMobile": "Book on WhatsApp",
        "hero.status": "Same-day slots open · Maianga & Talatona",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Calm healthcare,</span></span><span class="mask-line"><span class="mask-inner"><em>clear precision</em></span></span><span class="mask-line"><span class="mask-inner">and zero queues.</span></span>',
        "hero.lead": "Transparent fees, on-site ECG & clinical lab, and digital PDF reports delivered in 24 hours — direct scheduling on WhatsApp.",
        "hero.ctaPrimary": "Book Consultation →",
        "hero.ctaSecondary": "Explore Specialties",
        "tele.kicker": "PRIMECARE STANDARD",
        "tele.title": "Digital lab reports in 24h",
        "tele.desc": "Mon–Sat · 07:30–20:00 · Bilingual PT/EN care",
        "stat.s1": "Consultations delivered",
        "stat.s2": "PDF report turnaround",
        "stat.s3": "Average check-in",
        "stat.s4": "Patients recommend us",
        "spec.eyebrow": "Specialties & Transparent Fees",
        "spec.title": "Select a specialty,<br><em>see exactly what's included.</em>",
        "spec.lead": "Switch departments below to view fees in 4 currencies and pre-select your consultation.",
        "spec.feeLabel": "Consultation fee",
        "spec.bookThis": "Book this specialty →",
        "team.eyebrow": "Clinical Team",
        "team.title": "Dedicated doctors <em>focused on you.</em>",
        "team.lead": "Tap a physician to attach your preference automatically to your appointment request.",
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
    { value: "general", num: "01", priceAoa: 15000, img: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1000&q=82", pt: { short: "Clínica Geral", status: "Vagas hoje", note: "Consulta completa", title: "Clínica Geral & Família", desc: "Check-up preventivo, diagnóstico atento, receitas e acompanhamento contínuo.", items: ["Avaliação clínica completa e sinais vitais", "Prescrição digital e pedido de exames", "Acompanhamento de resultados via WhatsApp"] }, en: { short: "General Care", status: "Slots today", note: "Full visit", title: "General & Family Care", desc: "Preventive checkups, attentive diagnosis, prescriptions, and ongoing family care.", items: ["Comprehensive clinical & vitals assessment", "Digital prescriptions & lab referrals", "Follow-up result review via WhatsApp"] } },
    { value: "pediatrics", num: "02", priceAoa: 18000, img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=1000&q=82", pt: { short: "Pediatria", status: "Atendimento suave", note: "Consulta pediátrica", title: "Pediatria Dedicada", desc: "Cuidado especializado para bebés, crianças e adolescentes num ambiente tranquilo.", items: ["Consultório acolhedor preparado para crianças", "Plano de crescimento e vacinação atualizado", "Apoio direto aos pais pós-consulta"] }, en: { short: "Pediatrics", status: "Gentle care", note: "Pediatric visit", title: "Dedicated Pediatrics", desc: "Specialized care for infants, children, and teens in a warm, calm setting.", items: ["Calm, child-friendly consultation room", "Growth tracking & immunization guidance", "Direct post-visit parent support"] } },
    { value: "cardiology", num: "03", priceAoa: 28000, img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1000&q=82", pt: { short: "Cardiologia", status: "ECG incluído", note: "Consulta + ECG", title: "Cardiologia Moderna", desc: "Avaliação do coração, controlo da pressão arterial e diagnóstico preciso no local.", items: ["Eletrocardiograma (ECG) realizado na hora", "Avaliação de hipertensão e risco cardiovascular", "Relatório médico pronto no mesmo dia"] }, en: { short: "Cardiology", status: "ECG included", note: "Visit + ECG", title: "Modern Cardiology", desc: "Heart health evaluation, blood pressure care, and accurate on-site ECG.", items: ["On-site 12-lead ECG included", "Hypertension & preventive heart screening", "Same-day clinical summary report"] } },
    { value: "lab", num: "04", priceAoa: 8000, isFrom: true, img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1000&q=82", pt: { short: "Laboratório", status: "Laudo em 24h", note: "Análises clínicas", title: "Laboratório Próprio", desc: "Exames de rotina e testes rápidos com envio seguro dos resultados em PDF.", items: ["Colheita rápida e sem filas de manhã", "Hemograma, perfil lipídico, glicemia e mais", "Envio confidencial em PDF pelo WhatsApp/Email"] }, en: { short: "24h Lab", status: "24h PDF reports", note: "Lab panels", title: "On-Site Laboratory", desc: "Routine blood panels and rapid tests with secure digital PDF delivery.", items: ["Fast morning sample collection, zero queues", "Full blood panels, lipids, glucose & rapid tests", "Confidential PDF report via WhatsApp/Email"] } },
];

const DOCTORS = [
    { name: "Dra. Helena Costa", spec: "general", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80", pt: { role: "Medicina Familiar", bio: "12 anos em medicina preventiva e check-ups executivos em Luanda e Lisboa." }, en: { role: "Family Medicine", bio: "12 years in preventive medicine and executive health checkups." } },
    { name: "Dr. Marcos Mendes", spec: "cardiology", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80", pt: { role: "Cardiologia Clínica", bio: "Diagnóstico cardiovascular, hipertensão e ecocardiografia de alta precisão." }, en: { role: "Clinical Cardiology", bio: "Cardiovascular diagnostics, hypertension care, and on-site ECG." } },
    { name: "Dra. Sofia Ferreira", spec: "pediatrics", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=80", pt: { role: "Pediatria & Neonatologia", bio: "Acompanhamento de desenvolvimento infantil e vacinação sem stress." }, en: { role: "Pediatrics & Child Care", bio: "Gentle child development care, wellness visits, and immunizations." } },
];

const params = new URLSearchParams(window.location.search);
let currentLang = params.get("lang") === "en" ? "en" : "pt";
let currentCur = CURRENCIES[params.get("cur")?.toUpperCase()] ? params.get("cur").toUpperCase() : "AOA";
let activeSpecVal = "general";
let pickedDoctor = "";
let hasInitializedLang = false;

function formatPrice(aoa, isFrom = false) { const c = CURRENCIES[currentCur]; return `${isFrom ? TRANSLATIONS[currentLang].fromPrefix : ""}${c.fmt(aoa * c.rate)}`; }
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg) { toastEl.textContent = msg; toastEl.classList.add("is-visible"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2400); }

const specTabsEl = document.getElementById("spec-tabs");
const specSelectEl = document.getElementById("c-spec");
const feeDisplayEl = document.getElementById("selected-fee-display");

function renderSpecTabs() {
    specTabsEl.innerHTML = SPECIALTIES.map((s) => `
        <button type="button" class="spec-tab-btn${s.value === activeSpecVal ? " is-active" : ""}" role="tab" aria-selected="${s.value === activeSpecVal}" data-val="${s.value}">
            <span>${s.num}</span>
            <strong>${s[currentLang].short}</strong>
            <em>${formatPrice(s.priceAoa, s.isFrom)}</em>
        </button>
    `).join("");
    specTabsEl.querySelectorAll(".spec-tab-btn").forEach((b) => b.addEventListener("click", () => syncSelectedSpec(b.dataset.val, false, true)));
}

function syncSelectedSpec(val, scrollToForm = false, animateStage = false) {
    activeSpecVal = val;
    specSelectEl.value = val;
    const s = SPECIALTIES.find((x) => x.value === val) || SPECIALTIES[0];
    const copy = s[currentLang];
    document.getElementById("spec-stage-img").src = s.img;
    document.getElementById("spec-stage-img").alt = copy.title;
    document.getElementById("spec-stage-status").textContent = copy.status;
    document.getElementById("spec-stage-note").textContent = copy.note;
    document.getElementById("spec-stage-title").textContent = copy.title;
    document.getElementById("spec-stage-desc").textContent = copy.desc;
    document.getElementById("spec-stage-price").textContent = formatPrice(s.priceAoa, s.isFrom);
    document.getElementById("spec-stage-list").innerHTML = copy.items.map((it) => `<li>${it}</li>`).join("");
    feeDisplayEl.textContent = `${copy.title} · ${formatPrice(s.priceAoa, s.isFrom)}`;
    renderSpecTabs();

    if (animateStage && window.gsap && !reducedMotion) {
        gsap.fromTo("#spec-stage-card .spec-stage-body > *", { y: 10, opacity: 0.3 }, { y: 0, opacity: 1, duration: 0.36, stagger: 0.04, ease: "power2.out", overwrite: "auto" });
    }
    if (scrollToForm) {
        revealTargetSection("#agendar");
        document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
    }
}
document.getElementById("spec-stage-cta").addEventListener("click", () => syncSelectedSpec(activeSpecVal, true, false));
specSelectEl.addEventListener("change", () => syncSelectedSpec(specSelectEl.value, false, false));

const doctorsGrid = document.getElementById("doctors-grid");
function renderDoctors() {
    doctorsGrid.innerHTML = DOCTORS.map((d) => `
        <button type="button" class="doctor-card${pickedDoctor === d.name ? " is-picked" : ""}" data-doc="${d.name}" data-spec="${d.spec}">
            <div class="doctor-photo"><img src="${d.img}" alt="${d.name}" loading="lazy"></div>
            <div class="doctor-info"><span class="doctor-role">${d[currentLang].role}</span><h3>${d.name}</h3><p>${d[currentLang].bio}</p></div>
        </button>
    `).join("");
    doctorsGrid.querySelectorAll(".doctor-card").forEach((c) => {
        c.addEventListener("click", () => {
            pickedDoctor = c.dataset.doc;
            document.getElementById("c-doctor").value = pickedDoctor;
            syncSelectedSpec(c.dataset.spec, false, false);
            renderDoctors();
            showToast(`${pickedDoctor} — ${TRANSLATIONS[currentLang].toastPicked}`);
        });
    });
}

const curDesktop = document.getElementById("currency-select");
const curMobile = document.getElementById("currency-select-mobile");
function setCurrency(cur) { if (!CURRENCIES[cur]) return; currentCur = cur; curDesktop.value = cur; curMobile.value = cur; syncSelectedSpec(activeSpecVal, false, false); }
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
    syncSelectedSpec(activeSpecVal, false, false);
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
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches && !reducedMotion;
const revealEls = Array.from(document.querySelectorAll(".reveal"));
function revealInView() {
    const threshold = window.innerHeight * 1.02;
    revealEls.forEach((el) => { if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= threshold) el.classList.add("is-visible"); });
}
function revealTargetSection(hash) {
    if (!hash || hash === "#") return;
    const t = document.querySelector(hash);
    if (t) {
        const limitY = t.getBoundingClientRect().top + window.scrollY + window.innerHeight;
        revealEls.forEach((el) => { if (el.getBoundingClientRect().top + window.scrollY <= limitY || t.contains(el)) el.classList.add("is-visible"); });
    }
    setTimeout(revealInView, 150);
}
window.addEventListener("scroll", () => {
    const st = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = max > 0 ? `${(st / max) * 100}%` : "0%";
    siteHeader.classList.toggle("is-scrolled", st > 24);
    revealInView();
}, { passive: true });
if ("IntersectionObserver" in window && !reducedMotion) {
    const obs = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } }), { threshold: 0.01, rootMargin: "0px 0px 40px 0px" });
    revealEls.forEach((el) => obs.observe(el));
} else { revealEls.forEach((el) => el.classList.add("is-visible")); }
window.addEventListener("hashchange", () => revealTargetSection(window.location.hash));

const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerClose = document.getElementById("drawer-close");
function openDrawer() { mobileDrawer.classList.add("is-open"); mobileDrawer.setAttribute("aria-hidden", "false"); drawerBackdrop.hidden = false; requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible")); menuToggle.setAttribute("aria-expanded", "true"); document.body.classList.add("drawer-open"); drawerClose.focus(); }
function closeDrawer() { mobileDrawer.classList.remove("is-open"); mobileDrawer.setAttribute("aria-hidden", "true"); drawerBackdrop.classList.remove("is-visible"); menuToggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("drawer-open"); setTimeout(() => { if (!mobileDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true; }, 240); }
menuToggle.addEventListener("click", openDrawer);
drawerClose.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.querySelectorAll("[data-drawer-close]").forEach((el) => {
    el.addEventListener("click", (e) => {
        const href = el.getAttribute("href");
        closeDrawer();
        if (href && href.startsWith("#")) {
            e.preventDefault();
            revealTargetSection(href);
            const target = document.querySelector(href);
            if (target) { history.replaceState(null, "", href); requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth" })); }
        }
    });
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) closeDrawer(); });
window.addEventListener("resize", () => { if (window.innerWidth > 1040 && mobileDrawer.classList.contains("is-open")) closeDrawer(); });

setCurrency(currentCur);
setLanguage(currentLang);

/* Calm GSAP + ScrollTrigger + Lenis Medical Motion */
(function initPrimeCareMotion() {
    if (reducedMotion || !window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);

    let lenis = null;
    if (window.Lenis && finePointer) {
        lenis = new Lenis({ duration: 1.0, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((t) => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
    }

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
        if (a.hasAttribute("data-drawer-close")) return;
        a.addEventListener("click", (e) => {
            const hash = a.getAttribute("href");
            if (hash === "#top" || hash === "#hero") {
                e.preventDefault();
                if (lenis) {
                    lenis.scrollTo(0, { duration: 0.75, force: true });
                    setTimeout(() => { if (window.scrollY > 60) window.scrollTo(0, 0); }, 850);
                } else {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }
                history.replaceState(null, "", "#hero");
                return;
            }
            const target = hash && hash !== "#" ? document.querySelector(hash) : null;
            if (target) {
                revealTargetSection(hash);
                if (lenis) { e.preventDefault(); lenis.scrollTo(target, { offset: -64, duration: 0.85 }); history.replaceState(null, "", hash); }
            }
        });
    });

    document.querySelectorAll("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count) || 0;
        const prefix = el.dataset.prefix || "";
        const suffix = el.dataset.suffix || "";
        const useSep = el.dataset.format === "sep";
        const obj = { n: 0 };
        ScrollTrigger.create({
            trigger: el,
            start: "top 92%",
            once: true,
            onEnter: () => gsap.to(obj, {
                n: end,
                duration: 1.15,
                ease: "power2.out",
                onUpdate: () => {
                    const rounded = Math.round(obj.n);
                    const str = useSep ? rounded.toLocaleString("pt-PT") : String(rounded);
                    el.textContent = `${prefix}${str}${suffix}`;
                },
            }),
        });
    });
})();
