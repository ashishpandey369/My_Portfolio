// To add a screenshot to any project later, place the file in assets/projects/
// and set image: "assets/projects/your-file.png" on that project entry.

const PROJECTS = [
  {
    name: "DocSky",
    category: "mobile-ai",
    visibility: "Public",
    featured: true,
    description:
      "All-in-one Android document management application backed by Google Drive and Firebase Cloud Firestore for Personal, Official (AICTE), and Organisation workspaces.",
    tags: ["Flutter", "Dart", "Google Drive API", "Firebase"],
    url: "https://github.com/ashishpandey369/DocSky",
    image: null,
  },
  {
    name: "Pocket Node",
    category: "embedded-iot",
    visibility: "Private",
    featured: true,
    description:
      "Portable power-bank and off-grid communication device combining LoRa, Wi-Fi, and mesh-based connectivity for areas without conventional cellular coverage.",
    tags: ["LoRa", "Mesh Network", "Wi-Fi", "Hardware"],
    url: null,
    image: null,
  },
  {
    name: "UAV Energy Harvesting",
    category: "embedded-iot",
    visibility: "Public",
    featured: true,
    description:
      "Energy harvesting system for UAVs that captures changing magnetic flux from high-voltage AC transmission lines via a mutual-induction pickup coil.",
    tags: ["C++", "Embedded", "Power Electronics", "UAV"],
    url: "https://github.com/ashishpandey369/UAV_Energy_harvesting",
    image: null,
  },
  {
    name: "ESP32 Thermal Imaging",
    category: "embedded-iot",
    visibility: "Public",
    featured: true,
    description:
      "Live thermal imaging camera built with ESP32 and MLX90640 sensor featuring real-time thermal visualization, temperature measurement, and USB/Wi-Fi telemetry.",
    tags: ["ESP32", "Python", "MLX90640", "Wi-Fi"],
    url: "https://github.com/ashishpandey369/ESP32_Thermal_Imaging",
    image: null,
  },
  {
    name: "Tensile Tester (ESP32)",
    category: "embedded-iot",
    visibility: "Public",
    featured: true,
    description:
      "Industrial ESP32-based Tensile Testing Machine developed for Design Roots Company to measure and evaluate tensile force during material testing.",
    tags: ["ESP32", "C++", "Load Cell", "Industrial"],
    url: "https://github.com/ashishpandey369/tesile-tester-usingesp32",
    image: null,
  },
  {
    name: "PCB-DegradeDSP",
    category: "research-tools",
    visibility: "Public",
    featured: true,
    description:
      "Digital signal processing framework for early detection of progressive PCB degradation using multi-domain signal analysis.",
    tags: ["MATLAB", "DSP", "Signal Analysis", "Research"],
    url: "https://github.com/ashishpandey369/PCB-DegradeDSP",
    image: null,
  },
  {
    name: "Campus Navigation",
    category: "web-client",
    visibility: "Public",
    featured: false,
    description:
      "Interactive campus navigation guide helping freshers and visitors locate departments, hostels, canteens, and everyday campus facilities.",
    tags: ["JavaScript", "HTML/CSS", "Routing"],
    url: "https://github.com/ashishpandey369/campus-nagigation",
    image: null,
  },
  {
    name: "IR Universal Remote",
    category: "embedded-iot",
    visibility: "Public",
    featured: false,
    description:
      "Customizable infrared universal remote control system built with ESP32 and a companion Android app to control multiple IR-enabled appliances.",
    tags: ["ESP32", "Kotlin", "IR", "Android"],
    url: "https://github.com/ashishpandey369/IR-Universal-Remote",
    image: null,
  },
  {
    name: "Project JARVIS",
    category: "mobile-ai",
    visibility: "Public",
    featured: false,
    description:
      "Personal AI assistant with real-time voice interaction, floating desktop HUD, persistent memory, PC automation, and optional cloud integration.",
    tags: ["AI Assistant", "Voice", "Automation"],
    url: "https://github.com/ashishpandey369/Project-JARVIS",
    image: null,
  },
  {
    name: "Cosmic 3D Prints",
    category: "web-client",
    visibility: "Public",
    featured: false,
    description:
      "Web estimator supporting STL, 3MF, and OBJ drag-and-drop upload, interactive 3D mesh preview, X/Y/Z dimensions, volume calculation, and dynamic pricing.",
    tags: ["JavaScript", "3D Viewer", "STL/3MF/OBJ"],
    url: "https://github.com/ashishpandey369/Cosmic-3D-Prints",
    image: null,
  },
  {
    name: "ESP32 Universal Controller",
    category: "embedded-iot",
    visibility: "Private",
    featured: false,
    description:
      "Proprietary central controller platform for managing and provisioning ESP32 devices over local networks.",
    tags: ["JavaScript", "ESP32", "IoT Platform"],
    url: null,
    image: null,
  },
  {
    name: "Staff Tracking System",
    category: "web-client",
    visibility: "Public",
    featured: false,
    description:
      "Client-requested staff tracking and attendance management system engineered for operational visibility.",
    tags: ["C++", "Client Project", "Tracking"],
    url: "https://github.com/ashishpandey369/staff-tracking-system",
    image: null,
  },
  {
    name: "Client Web Payment",
    category: "web-client",
    visibility: "Private",
    featured: false,
    description:
      "Full-stack client web application featuring a public storefront and secure Razorpay payment gateway integration.",
    tags: ["JavaScript", "Full-Stack", "Razorpay"],
    url: null,
    image: null,
  },
  {
    name: "Gifty Hamper Sample",
    category: "web-client",
    visibility: "Public",
    featured: false,
    description:
      "Responsive e-commerce frontend with custom product catalog designed for WooCommerce and Razorpay checkout integration.",
    tags: ["JavaScript", "E-Commerce", "Frontend"],
    url: "https://github.com/ashishpandey369/gifty-hamper-sample",
    image: null,
  },
  {
    name: "Scheduler App",
    category: "mobile-ai",
    visibility: "Google Play",
    featured: false,
    description:
      "Personal countdown timer and daily routine management mobile app built to track long-term goals and everyday habits.",
    tags: ["Flutter", "Dart", "Productivity", "Google Play"],
    url: null,
    playUrl: "https://play.google.com/store/apps/details?id=com.ashish.schedule",
    image: null,
  },
  {
    name: "Bhagvad GPT (BhagavadGPT)",
    category: "mobile-ai",
    visibility: "Google Play",
    featured: false,
    description:
      "Conversational spiritual and educational guidance application built with TypeScript, live on the Google Play Store.",
    tags: ["TypeScript", "AI", "Google Play"],
    url: "https://github.com/ashishpandey369/BhagavadGPT",
    playUrl: "https://play.google.com/store/apps/details?id=com.ashish.bhagvadgpt",
    image: null,
  },
  {
    name: "BhagavadGPT Google Play Docs",
    category: "web-client",
    visibility: "Public",
    featured: false,
    description:
      "Official static documentation and policy pages hosted for BhagavadGPT's Google Play release.",
    tags: ["HTML", "Documentation", "Google Play"],
    url: "https://github.com/ashishpandey369/bhagvadgpt-googleplay-docs",
    image: null,
  },
  {
    name: "ESP8266 Alarm Clock",
    category: "embedded-iot",
    visibility: "Public",
    featured: false,
    description:
      "ESP8266 ESP-12F digital alarm clock with TM1637 display, Wi-Fi NTP time synchronization, push-button controls, buzzer alarm, and battery operation.",
    tags: ["ESP8266", "C++", "NTP", "Hardware"],
    url: "https://github.com/ashishpandey369/ESP8266_Alarm_Clock",
    image: null,
  },
  {
    name: "Linear Motion Tester",
    category: "embedded-iot",
    visibility: "Public",
    featured: false,
    description:
      "Embedded firmware and control system for automated linear motion testing and actuation checks.",
    tags: ["C++", "Embedded", "Motion Control"],
    url: "https://github.com/ashishpandey369/linear-motion-tester",
    image: null,
  },
  {
    name: "All-in-One Component Testing",
    category: "embedded-iot",
    visibility: "Public",
    featured: false,
    description:
      "Multi-component bench diagnostic firmware for verifying electronic sensors, actuators, and modules.",
    tags: ["C++", "Hardware Diagnostics", "Embedded"],
    url: "https://github.com/ashishpandey369/all_in_one_testing",
    image: null,
  },
  {
    name: "ESP32 LED Blink Central Test",
    category: "embedded-iot",
    visibility: "Public",
    featured: false,
    description:
      "Verification test node built for validating centralized ESP32 Universal Controller device management.",
    tags: ["ESP32", "IoT Testing"],
    url: "https://github.com/ashishpandey369/ESP32-LED-Blink-Central-Test",
    image: null,
  },
  {
    name: "Software Library",
    category: "research-tools",
    visibility: "Public",
    featured: false,
    description:
      "Central repository organizing Windows engineering tools, CNC utilities, hardware drivers, and system installers.",
    tags: ["PowerShell", "Engineering Tools", "CNC"],
    url: "https://github.com/ashishpandey369/Software-Library",
    image: null,
  },
  {
    name: "OneClick Shutdown",
    category: "research-tools",
    visibility: "Public",
    featured: false,
    description:
      "Windows automation utility that cleanly closes running applications, clears temporary files, logs activity, and executes a cancellable shutdown.",
    tags: ["PowerShell", "Windows", "Automation"],
    url: "https://github.com/ashishpandey369/OneClick-Shutdown",
    image: null,
  },
  {
    name: "WindowsCarePro",
    category: "research-tools",
    visibility: "Public",
    featured: false,
    description:
      "PowerShell-based Windows system maintenance, cleanup, and diagnostic utility.",
    tags: ["PowerShell", "Diagnostics", "Windows"],
    url: "https://github.com/ashishpandey369/WindowsCarePro",
    image: null,
  },
  {
    name: "LaptopInspectorPro",
    category: "research-tools",
    visibility: "Public",
    featured: false,
    description:
      "Automated hardware and system health inspection script for Windows laptops.",
    tags: ["PowerShell", "Hardware Inspection"],
    url: "https://github.com/ashishpandey369/LaptopInspectorPro",
    image: null,
  },
];

// ── Project Card Rendering ───────────────────────────────────────────────────
function createProjectCard(project) {
  const article = document.createElement("article");
  article.className = "project-card";

  if (project.image) {
    const media = document.createElement("div");
    media.className = "project-media";
    const img = document.createElement("img");
    img.src = project.image;
    img.alt = `${project.name} preview`;
    img.loading = "lazy";
    media.appendChild(img);
    article.appendChild(media);
  }

  const top = document.createElement("div");
  top.className = "project-top";

  const title = document.createElement("h3");
  title.className = "project-title";
  title.textContent = project.name;

  const badge = document.createElement("span");
  badge.className =
    project.visibility === "Private"
      ? "visibility-badge is-private"
      : "visibility-badge";
  badge.textContent = project.visibility;

  top.append(title, badge);

  const desc = document.createElement("p");
  desc.className = "project-desc";
  desc.textContent = project.description;

  const footer = document.createElement("div");
  footer.className = "project-footer";

  const tagList = document.createElement("ul");
  tagList.className = "tag-list";
  for (const tag of project.tags) {
    const li = document.createElement("li");
    li.className = "tag";
    li.textContent = tag;
    tagList.appendChild(li);
  }
  footer.appendChild(tagList);

  if (project.playUrl || project.url) {
    const linksWrap = document.createElement("div");
    linksWrap.className = "project-links";

    if (project.playUrl) {
      const playLink = document.createElement("a");
      playLink.className = "project-link";
      playLink.href = project.playUrl;
      playLink.target = "_blank";
      playLink.rel = "noopener noreferrer";
      playLink.textContent = "Google Play";
      linksWrap.appendChild(playLink);
    }

    if (project.url) {
      const link = document.createElement("a");
      link.className = "project-link";
      link.href = project.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "View Repository";
      linksWrap.appendChild(link);
    }

    footer.appendChild(linksWrap);
  } else {
    const note = document.createElement("span");
    note.className = "project-note";
    note.textContent = "Proprietary / Private";
    footer.appendChild(note);
  }

  article.append(top, desc, footer);
  return article;
}

function renderFeatured() {
  const container = document.getElementById("featured-grid");
  if (!container) return;
  const featured = PROJECTS.filter((p) => p.featured);
  container.replaceChildren(...featured.map(createProjectCard));
}

function setupDirectory() {
  const grid = document.getElementById("projects-grid");
  const countEl = document.getElementById("projects-count");
  const searchInput = document.getElementById("project-search");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  if (!grid || !countEl || !searchInput) return;

  let activeCategory = "all";
  let query = "";

  function update() {
    const q = query.trim().toLowerCase();
    const filtered = PROJECTS.filter((p) => {
      const catMatch =
        activeCategory === "all" || p.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = `${p.name} ${p.description} ${p.tags.join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });

    countEl.textContent = `Showing ${filtered.length} of ${PROJECTS.length} projects`;

    if (filtered.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "No matching projects found. Try another keyword or category.";
      grid.replaceChildren(empty);
      return;
    }

    grid.replaceChildren(...filtered.map(createProjectCard));
  }

  for (const btn of filterButtons) {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category || "all";
      for (const b of filterButtons) {
        b.setAttribute("aria-pressed", String(b === btn));
      }
      update();
    });
  }

  searchInput.addEventListener("input", () => {
    query = searchInput.value;
    update();
  });

  update();
}

// ── Two-State Color Scheme Toggle (Modern Web Guidance pattern) ──────────────
function setupThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (!toggleBtn || !meta) return;

  const systemMedia = window.matchMedia("(prefers-color-scheme: dark)");

  function getRenderedScheme() {
    const content = meta.content;
    if (content === "dark" || content === "light") return content;
    return systemMedia.matches ? "dark" : "light";
  }

  function syncLabel() {
    const rendered = getRenderedScheme();
    toggleBtn.setAttribute(
      "aria-label",
      rendered === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
  }

  toggleBtn.addEventListener("click", () => {
    const target = getRenderedScheme() === "dark" ? "light" : "dark";
    const systemScheme = systemMedia.matches ? "dark" : "light";

    if (target === systemScheme) {
      try {
        localStorage.removeItem("color-scheme");
      } catch (_) {}
      meta.content = "light dark";
    } else {
      try {
        localStorage.setItem("color-scheme", target);
      } catch (_) {}
      meta.content = target;
    }
    syncLabel();
  });

  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme") {
      meta.content = e.newValue ?? "light dark";
      syncLabel();
    }
  });

  systemMedia.addEventListener("change", syncLabel);
  syncLabel();
}

// ── Auto-detect device class & pointer capability ───────────────────────────
function setupDeviceDetection() {
  const root = document.documentElement;
  const coarseMedia = window.matchMedia("(pointer: coarse)");

  function update() {
    const w = window.innerWidth;
    root.dataset.device =
      w <= 640 ? "mobile" : w <= 1024 ? "tablet" : "desktop";
    root.dataset.input = coarseMedia.matches ? "touch" : "pointer";
  }

  window.addEventListener("resize", update, { passive: true });
  coarseMedia.addEventListener("change", update);
  update();
}

// ── Mobile navigation drawer toggle ──────────────────────────────────────────
function setupMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu"
    );
    nav.classList.toggle("is-open", open);
  }

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  for (const link of nav.querySelectorAll("a")) {
    link.addEventListener("click", () => setOpen(false));
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", (e) => {
    if (
      toggle.getAttribute("aria-expanded") === "true" &&
      !nav.contains(e.target) &&
      !toggle.contains(e.target)
    ) {
      setOpen(false);
    }
  });

  window.addEventListener(
    "resize",
    () => {
      if (window.innerWidth > 768) setOpen(false);
    },
    { passive: true }
  );
}

document.addEventListener("DOMContentLoaded", () => {
  setupDeviceDetection();
  setupMobileNav();
  renderFeatured();
  setupDirectory();
  setupThemeToggle();
});
