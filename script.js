const SPECIALTIES = [
    {
        value: "Clínica Geral (15.000 Kz)",
        status: "Vagas hoje",
        title: "Clínica Geral & Família",
        desc: "Check-up preventivo, diagnóstico atento, receitas e acompanhamento contínuo.",
        price: "15.000 Kz",
        note: "Consulta completa",
        accent: "#0e8578",
        tint: "rgba(14, 133, 120, 0.14)",
        image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1200&q=82",
    },
    {
        value: "Pediatria (18.000 Kz)",
        status: "Atendimento suave",
        title: "Pediatria Dedicada",
        desc: "Cuidado especializado para bebés, crianças e adolescentes num ambiente tranquilo.",
        price: "18.000 Kz",
        note: "Consulta pediátrica",
        accent: "#2563eb",
        tint: "rgba(37, 99, 235, 0.14)",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=1200&q=82",
    },
    {
        value: "Cardiologia (28.000 Kz)",
        status: "ECG incluído",
        title: "Cardiologia Moderna",
        desc: "Avaliação do coração, controlo da pressão arterial e diagnóstico preciso no local.",
        price: "28.000 Kz",
        note: "Consulta + ECG",
        accent: "#b45353",
        tint: "rgba(180, 83, 83, 0.14)",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1200&q=82",
    },
    {
        value: "Análises Clínicas (desde 8.000 Kz)",
        status: "Laudo em 24h",
        title: "Laboratório Próprio",
        desc: "Exames de rotina e testes rápidos com envio seguro dos resultados em PDF.",
        price: "Desde 8.000 Kz",
        note: "Sem marcação demorada",
        accent: "#0f766e",
        tint: "rgba(15, 118, 110, 0.15)",
        image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=82",
    },
];

let activeStage = 0;
let imgSlot = "a";
const stageTabs = document.querySelectorAll(".stage-tab");

function setStage(idx) {
    activeStage = idx;
    const item = SPECIALTIES[idx];
    document.documentElement.style.setProperty("--stage-accent", item.accent);
    document.documentElement.style.setProperty("--stage-tint", item.tint);

    document.getElementById("stage-counter").textContent = `0${idx + 1} / 0${SPECIALTIES.length}`;
    document.getElementById("stage-status").textContent = item.status;
    document.getElementById("stage-title").textContent = item.title;
    document.getElementById("stage-desc").textContent = item.desc;
    document.getElementById("stage-price").textContent = item.price;
    document.getElementById("stage-note").textContent = item.note;

    const cur = imgSlot === "a" ? document.getElementById("stage-img-a") : document.getElementById("stage-img-b");
    const next = imgSlot === "a" ? document.getElementById("stage-img-b") : document.getElementById("stage-img-a");
    if (cur.src !== item.image) {
        next.src = item.image;
        next.alt = item.title;
        next.removeAttribute("aria-hidden");
        next.classList.add("is-active");
        cur.classList.remove("is-active");
        cur.setAttribute("aria-hidden", "true");
        imgSlot = imgSlot === "a" ? "b" : "a";
    }

    stageTabs.forEach((t, i) => {
        const on = i === idx;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
    });
}

stageTabs.forEach((btn) => btn.addEventListener("click", () => setStage(Number(btn.dataset.stage))));

document.getElementById("stage-select-btn").addEventListener("click", () => {
    document.getElementById("spec-select").value = SPECIALTIES[activeStage].value;
    document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll("[data-pick-spec]").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.getElementById("spec-select").value = btn.dataset.pickSpec;
        if (btn.dataset.pickDoc) {
            document.getElementById("doctor-select").value = btn.dataset.pickDoc;
        }
        document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
    });
});

const clinicForm = document.getElementById("clinic-form");
const feedback = document.getElementById("form-feedback");

clinicForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = clinicForm.elements.name.value.trim();
    const specialty = clinicForm.elements.specialty.value;
    const doctor = clinicForm.elements.doctor.value;
    const day = clinicForm.elements.day.value;
    const period = clinicForm.elements.period.value;
    const notes = clinicForm.elements.notes.value.trim();

    feedback.classList.remove("is-error");
    if (!name) {
        feedback.textContent = "Indica o nome do paciente para enviarmos o pedido de marcação.";
        feedback.classList.add("is-error");
        clinicForm.elements.name.focus();
        return;
    }

    const msg = [
        "Olá Clínica PrimeCare Luanda! Gostaria de marcar uma consulta:",
        "",
        `Paciente: ${name}`,
        `Especialidade: ${specialty}`,
        `Médico: ${doctor}`,
        `Preferência: ${day} — ${period}`,
        notes ? `Notas: ${notes}` : "",
    ].filter(Boolean).join("\n");

    feedback.textContent = "A abrir o WhatsApp com o pedido de marcação pronto...";
    window.open(`https://wa.me/244959863822?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerClose = document.getElementById("drawer-close");

function openDrawer() {
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    drawerBackdrop.hidden = false;
    requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible"));
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("drawer-open");
}

function closeDrawer() {
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    drawerBackdrop.classList.remove("is-visible");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-open");
    setTimeout(() => { if (!mobileDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true; }, 220);
}

menuToggle.addEventListener("click", openDrawer);
drawerClose.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.querySelectorAll("[data-drawer-close]").forEach((el) => el.addEventListener("click", closeDrawer));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) closeDrawer(); });

setStage(0);
