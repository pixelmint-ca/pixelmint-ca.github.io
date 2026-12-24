// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = !mobileMenu.hidden;
    mobileMenu.hidden = isOpen;
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Dynamic copyright year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Pre-select package when clicking a package CTA
const packageSelect = document.getElementById("packageSelect");
document.querySelectorAll("[data-select-plan]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const plan = btn.getAttribute("data-select-plan");
    if (packageSelect && plan) {
      packageSelect.value = plan;
    }
  });
});

// Sample Blueprint Tabs
const blueprints = {
  cafe: {
    badge: "Business Growth Package",
    title: "Queen West Artisan Bakery & Café",
    summary:
      "Built to turn morning Google Maps searches into foot traffic and catering orders, featuring a mobile-scannable menu, daily bake hours, and one-tap WhatsApp pre-orders.",
    demoUrl: "demos/cafe.html",
    pages: "6 Pages",
    time: "7 Business Days",
    goal: "Walk-ins & Catering",
    items: [
      "Home with fresh pastry hero, today's hours & Google Maps directions",
      "Mobile-friendly Digital Menu with dietary tags & seasonal specials",
      "Custom Cake & Office Catering inquiry form",
      "Our Story & Local Ingredients page",
      "Google Reviews highlight & Instagram photo strip",
      "Click-to-Call & WhatsApp Order button pinned on mobile"
    ]
  },
  clinic: {
    badge: "Custom / Catalog Package",
    title: "Northline Dental & Wellness Clinic",
    summary:
      "Designed to build instant patient trust with clear treatment guides, practitioner bios, insurance info, and friction-free appointment requests.",
    demoUrl: "demos/clinic.html",
    pages: "10 Pages",
    time: "9 Business Days",
    goal: "New Patient Bookings",
    items: [
      "Clean, reassuring Home with emergency & new-patient callouts",
      "Structured Treatment & Services directory with plain-English FAQs",
      "Meet the Team doctor & hygienist credentials page",
      "Insurance & Direct Billing information strip",
      "Online Appointment Request form with preferred time slots",
      "Parking, transit & interactive Google Maps location guide"
    ]
  },
  trades: {
    badge: "Starter Presence Package",
    title: "GTA Pro Plumbing & Heating",
    summary:
      "Fast, no-nonsense mobile site built for homeowners who need a reliable local technician right now — featuring instant click-to-call and service-area clarity.",
    demoUrl: "demos/trades.html",
    pages: "3 Pages",
    time: "5 Business Days",
    goal: "Phone Calls & Quotes",
    items: [
      "High-contrast Home with 24/7 Click-to-Call & WhatsApp Quote buttons",
      "Core Services list with transparent upfront estimate messaging",
      "Before-and-After project gallery & verified homeowner reviews",
      "Toronto & GTA service-area neighbourhood coverage map",
      "Quick photo-friendly quote request form"
    ]
  },
  career: {
    badge: "Career & Recruitment Website",
    title: "Personal Career & Resume Portfolio",
    summary:
      "A sharp personal brand hub that helps Canadian job seekers and consultants stand out to hiring managers within the first 10 seconds.",
    demoUrl: "demos/career.html",
    pages: "3–4 Pages",
    time: "5 Business Days",
    goal: "Interviews & Leads",
    items: [
      "Executive headline, core strengths & one-click downloadable PDF CV",
      "Visual project case studies with measurable outcomes",
      "Skills, tools, certifications & education timeline",
      "Direct LinkedIn, email & recruiter contact links",
      "Clean mobile view ready for QR codes on printed resumes"
    ]
  }
};

const bpBadge = document.getElementById("bpBadge");
const bpTitle = document.getElementById("bpTitle");
const bpSummary = document.getElementById("bpSummary");
const bpPages = document.getElementById("bpPages");
const bpTime = document.getElementById("bpTime");
const bpGoal = document.getElementById("bpGoal");
const bpList = document.getElementById("bpList");
const bpDemoLink = document.getElementById("bpDemoLink");

document.querySelectorAll(".tab-btn").forEach((tab) => {
  tab.addEventListener("click", () => {
    const key = tab.getAttribute("data-tab");
    const data = blueprints[key];
    if (!data) return;

    document.querySelectorAll(".tab-btn").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    bpBadge.textContent = data.badge;
    bpTitle.textContent = data.title;
    bpSummary.textContent = data.summary;
    if (bpDemoLink && data.demoUrl) {
      bpDemoLink.setAttribute("href", data.demoUrl);
    }
    bpPages.textContent = data.pages;
    bpTime.textContent = data.time;
    bpGoal.textContent = data.goal;
    bpList.innerHTML = data.items.map((item) => `<li>${item}</li>`).join("");
  });
});

// Netlify Forms AJAX submission with graceful local fallback
const quoteForm = document.getElementById("quoteForm");
const formStatus = document.getElementById("formStatus");

if (quoteForm && formStatus) {
  quoteForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(quoteForm);
    const encoded = new URLSearchParams(formData).toString();

    formStatus.textContent = "Sending your request...";

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encoded
      });

      if (response.ok) {
        formStatus.textContent =
          "Thanks! Your quote request has been received. We'll follow up shortly.";
        quoteForm.reset();
      } else {
        throw new Error("Non-OK response");
      }
    } catch {
      formStatus.textContent =
        "Thanks! Your inquiry is ready — for the fastest response, tap WhatsApp Quote to message us directly.";
    }
  });
}
