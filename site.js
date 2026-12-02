const menu = document.querySelector(".menu");
const nav = document.querySelector(".main-nav");
if (menu && nav) {
  const closeMenu = () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open menu");
  };

  menu.addEventListener("click", () => {
    nav.classList.toggle("open");
    const isOpen = nav.classList.contains("open");
    menu.setAttribute("aria-expanded", String(isOpen));
    menu.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      closeMenu();
      menu.focus();
    }
  });
}

document
  .querySelectorAll("[data-year]")
  .forEach((el) => (el.textContent = new Date().getFullYear()));
//Animated counter
const proofCounters = document.querySelectorAll("[data-count-up]");
if (
  proofCounters.length &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const animateCounter = (counter) => {
    const finalText = counter.textContent.trim();
    const targets = finalText.match(/\d+/g)?.map(Number);
    if (!targets) return;

    const duration = 1400;
    const startedAt = performance.now();
    const update = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      let index = 0;
      counter.textContent = finalText.replace(/\d+/g, () =>
        String(Math.round(targets[index++] * easedProgress)),
      );

      if (progress < 1) requestAnimationFrame(update);
    };

    requestAnimationFrame(update);
  };

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          counterObserver.unobserve(entry.target);
          animateCounter(entry.target);
        });
      },
      { threshold: 0.5 },
    );
    proofCounters.forEach((counter) => counterObserver.observe(counter));
  } else {
    proofCounters.forEach(animateCounter);
  }
}

const pageRevealItems = document.querySelectorAll(
  [
    "main .page-hero .container > *",
    ".proof .proof-item",
    "main .section-head > *",
    "#technologies .technology-tabs",
    "#technologies .technology-card",
    "main .grid > .card",
    "main .service-item",
    "main .detail-row",
    "main .split > *",
    "main .story",
    ".logos > *",
    ".quote",
    ".cta-row > *",
    "#contact .contact-list",
    "#contact .form",
  ].join(","),
);
if (
  pageRevealItems.length &&
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const revealIndexes = new Map();
  pageRevealItems.forEach((item) => {
    const revealGroup =
      item.closest(
        ".technology-panel, .technology-explorer, .page-hero .container, .detail-row, .split, .story, .service-list, .grid, .logos, .section-head, .proof-row, .cta-row, .contact-list, .form, .footer-grid",
      ) || item.closest("main > section, .footer");
    const index = revealIndexes.get(revealGroup) || 0;
    revealIndexes.set(revealGroup, index + 1);
    item.classList.add("scroll-reveal");
    if (item.matches(".split > :first-child, .approach-layout > :first-child")) {
      item.classList.add("reveal-left");
    } else if (item.matches(".split > :last-child, .approach-layout > :last-child")) {
      item.classList.add("reveal-right");
    } else if (item.matches(".technology-card, .logo-card, .proof-item")) {
      item.classList.add("reveal-scale");
    }
    item.style.setProperty(
      "--scroll-reveal-delay",
      `${Math.min(index * 55, 440)}ms`,
    );
  });

  const pageRevealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -4% 0px" },
  );
  pageRevealItems.forEach((item) => pageRevealObserver.observe(item));
}

const siteHeader = document.querySelector(".site-header");
const prefersReducedMotionGlobal = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
);
{
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  progressBar.setAttribute("aria-hidden", "true");
  document.body.appendChild(progressBar);

  let scrollTicking = false;
  const updateScrollEffects = () => {
    scrollTicking = false;
    const scrollY = Math.max(
      window.scrollY || 0,
      document.documentElement.scrollTop || 0,
      document.body.scrollTop || 0,
    );
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollY > 16);
    }
    const docHeight = Math.max(
      document.documentElement.scrollHeight || 0,
      document.body.scrollHeight || 0,
    );
    const viewHeight =
      document.documentElement.clientHeight || window.innerHeight || 0;
    const maxScroll = docHeight - viewHeight;
    const ratio =
      maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;
    const value = ratio.toFixed(4);
    document.documentElement.style.setProperty("--scroll-progress", value);
    progressBar.style.transform = `scaleX(${value})`;
  };

  const scheduleScrollUpdate = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollEffects);
  };

  updateScrollEffects();
  window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
  document.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
  window.addEventListener("resize", scheduleScrollUpdate, { passive: true });
  window.addEventListener("load", updateScrollEffects);
}

if (
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !prefersReducedMotionGlobal.matches
) {
  document
    .querySelectorAll(".card, .story, .technology-card")
    .forEach((surface) => {
      surface.addEventListener("pointermove", (event) => {
        const rect = surface.getBoundingClientRect();
        surface.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        surface.style.setProperty("--my", `${event.clientY - rect.top}px`);
      });
    });
}

document
  .querySelectorAll(".tech-mark")
  .forEach((mark) => mark.setAttribute("aria-hidden", "true"));

const projectButton = document.querySelector(".interactive-cta");
if (projectButton) {
  projectButton.addEventListener("pointermove", (event) => {
    const box = projectButton.getBoundingClientRect();
    projectButton.style.setProperty("--mx", `${event.clientX - box.left}px`);
    projectButton.style.setProperty("--my", `${event.clientY - box.top}px`);
  });
}

const opsCenter = document.querySelector("#opsCenter");
if (opsCenter) {
  const services = opsCenter.querySelectorAll(".ops-service");
  const dashboard = opsCenter.querySelector(".ops-dashboard");
  const title = document.querySelector("#opsTitle");
  const description = document.querySelector("#opsDescription");
  const kpi = document.querySelector("#opsKpi");
  const kpiLabel = document.querySelector("#opsKpiLabel");
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );
  let selected = opsCenter.querySelector(".ops-service.active");
  let visibleCapability = selected?.dataset.capability;
  let dashboardTransition;

  const telemetryProfiles = {
    monitoring: [
      ["Query latency", "42 ms", "↓ 18% optimized"],
      ["Database health", "Stable", "✓ Checks passed"],
      ["Active alerts", "0", "● Healthy"],
    ],
    architecture: [
      ["Data model", "Scalable", "✓ Workload aligned"],
      ["Capacity plan", "Defined", "✓ Growth ready"],
      ["Resilience", "Designed", "✓ Failure aware"],
    ],
    development: [
      ["SQL quality", "Reviewed", "✓ Maintainable patterns"],
      ["Pipeline checks", "Passed", "✓ Validation enabled"],
      ["Delivery state", "Ready", "● Production prepared"],
    ],
    optimization: [
      ["Baseline latency", "10.0 s", "● Before tuning"],
      ["Optimized latency", "4.0 s", "↓ Featured engagement"],
      ["Improvement", "Up to 60%", "✓ Highest-impact first"],
    ],
    administration: [
      ["Maintenance plan", "Active", "✓ Scheduled controls"],
      ["Access review", "Current", "✓ Least privilege"],
      ["Coverage", "24/7", "● Options available"],
    ],
    cloud: [
      ["Migration plan", "Ready", "✓ Rollback included"],
      ["Platform fit", "Cloud-ready", "✓ Right-sized design"],
      ["Team enablement", "Practical", "✓ Knowledge transferred"],
    ],
  };

  function showCapability(service, commit = false) {
    const capability = service.dataset.capability;
    if (capability === visibleCapability) {
      if (commit) selected = service;
      return;
    }

    visibleCapability = capability;
    services.forEach((item) =>
      item.classList.toggle("active", item === service),
    );
    title.textContent = service.dataset.title;
    description.textContent = service.dataset.description;
    kpi.textContent = service.dataset.kpi;
    kpiLabel.textContent = service.dataset.label;
    applyTelemetry(capability);
    updateActivityLine(capability);
    if (
      !prefersReducedMotion.matches &&
      typeof dashboard.animate === "function"
    ) {
      dashboardTransition?.cancel();
      dashboardTransition = dashboard.animate(
        [{ opacity: 0.86 }, { opacity: 1 }],
        {
          duration: 180,
          easing: "ease-out",
        },
      );
      dashboardTransition.onfinish = () => {
        dashboardTransition = undefined;
      };
    }
    if (commit) selected = service;
  }

  services.forEach((service) => {
    service.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "touch") return;
      showCapability(service);
    });
    service.addEventListener("focus", () => showCapability(service));
    service.addEventListener("click", () => showCapability(service, true));
  });
  opsCenter.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "touch") return;
    showCapability(selected);
  });
  opsCenter.addEventListener("focusout", (event) => {
    if (!opsCenter.contains(event.relatedTarget)) showCapability(selected);
  });

  const latencyCard = document.querySelector("#latencyCard");
  const metricOneLabel = document.querySelector("#metricOneLabel");
  const latencyValue = document.querySelector("#latencyValue");
  const latencyChange = document.querySelector("#latencyChange");
  const healthCard = document.querySelector("#healthCard");
  const metricTwoLabel = document.querySelector("#metricTwoLabel");
  const healthValue = document.querySelector("#healthValue");
  const healthChange = document.querySelector("#healthChange");
  const alertsCard = document.querySelector("#alertsCard");
  const metricThreeLabel = document.querySelector("#metricThreeLabel");
  const alertsValue = document.querySelector("#alertsValue");
  const alertsChange = document.querySelector("#alertsChange");
  const activityIcon = document.querySelector("#activityIcon");
  const activityCopy = document.querySelector("#activityCopy");
  const activityTitle = document.querySelector("#activityTitle");
  const activityDetail = document.querySelector("#activityDetail");
  const trainingTechList = document.querySelector("#trainingTechList");
  const activityTime = document.querySelector("#activityTime");

  function updateActivityLine(capability) {
    const isTraining = capability === "cloud";
    activityIcon.textContent = isTraining ? "✦" : "✓";
    activityCopy.hidden = isTraining;
    trainingTechList.hidden = !isTraining;
    activityTime.textContent = isTraining ? "HANDS-ON" : "NOW";
    if (!isTraining) {
      activityTitle.textContent = "Protection running";
      activityDetail.textContent =
        "Monitoring · performance · resilience · cloud readiness";
    }
  }

  function applyTelemetry(capability) {
    const profile = telemetryProfiles[capability];
    if (!profile) return;
    const fields = [
      [metricOneLabel, latencyValue, latencyChange],
      [metricTwoLabel, healthValue, healthChange],
      [metricThreeLabel, alertsValue, alertsChange],
    ];
    fields.forEach((field, index) => {
      field[0].textContent = profile[index][0];
      field[1].textContent = profile[index][1];
      field[2].textContent = profile[index][2];
    });
    [latencyCard, healthCard, alertsCard].forEach((card) => {
      card.classList.remove("is-resolving", "is-resolved");
    });
  }

  function animateNumber(duration, update) {
    const startedAt = performance.now();
    function frame(now) {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      update(eased);
      if (progress < 1) window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }

  function resolveCard(card) {
    card.classList.remove("is-resolving");
    card.classList.add("is-resolved");
  }

  function bootOperationsCenter() {
    if (prefersReducedMotion.matches || opsCenter.dataset.booted) return;
    opsCenter.dataset.booted = "true";
    opsCenter.classList.add("is-booting");
    kpi.textContent = "0.00%";
    latencyValue.textContent = "10.0 s";
    latencyChange.textContent = "▲ baseline latency";
    healthValue.textContent = "Assessing…";
    healthChange.textContent = "● analyzing signals";
    alertsValue.textContent = "3";
    alertsChange.textContent = "● Attention needed";
    [latencyCard, healthCard, alertsCard].forEach((card) =>
      card.classList.add("is-resolving"),
    );
    const monitoringIsVisible = () =>
      opsCenter.querySelector(".ops-service.active")?.dataset.capability ===
      "monitoring";

    window.setTimeout(() => {
      animateNumber(1250, (progress) => {
        if (!monitoringIsVisible()) return;
        kpi.textContent = `${(99.99 * progress).toFixed(2)}%`;
      });
    }, 1150);

    window.setTimeout(() => {
      animateNumber(1450, (progress) => {
        if (!monitoringIsVisible()) return;
        const milliseconds = Math.round(10000 - 9958 * progress);
        latencyValue.textContent =
          milliseconds >= 1000
            ? `${(milliseconds / 1000).toFixed(1)} s`
            : `${milliseconds} ms`;
        latencyChange.textContent = `↓ ${Math.round(18 * progress)}% optimized`;
      });
    }, 1450);

    window.setTimeout(() => {
      if (!monitoringIsVisible()) return;
      alertsValue.textContent = "2";
      alertsChange.textContent = "● Resolving signals";
    }, 1750);
    window.setTimeout(() => {
      if (!monitoringIsVisible()) return;
      alertsValue.textContent = "1";
    }, 2200);
    window.setTimeout(() => {
      if (!monitoringIsVisible()) return;
      alertsValue.textContent = "0";
      alertsChange.textContent = "● Healthy";
      resolveCard(alertsCard);
    }, 2700);
    window.setTimeout(() => {
      if (!monitoringIsVisible()) return;
      healthValue.textContent = "Stable";
      healthChange.textContent = "✓ Checks passed";
      resolveCard(healthCard);
    }, 2850);
    window.setTimeout(() => {
      if (monitoringIsVisible()) {
        latencyValue.textContent = "42 ms";
        latencyChange.textContent = "↓ 18% optimized";
        resolveCard(latencyCard);
      }
      opsCenter.classList.remove("is-booting");
    }, 3050);
  }

  if (latencyCard && healthCard && alertsCard) {
    const bootObserver = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        bootObserver.disconnect();
        bootOperationsCenter();
      },
      { threshold: 0.35 },
    );
    bootObserver.observe(opsCenter);
  }
}

const technologyTabs = document.querySelectorAll("[data-tech-tab]");
const technologyPanels = document.querySelectorAll("[data-tech-panel]");

if (technologyTabs.length && technologyPanels.length) {
  function activateTechnologyTab(tab, moveFocus = false) {
    const category = tab.dataset.techTab;
    technologyTabs.forEach((item) => {
      const isActive = item === tab;
      item.setAttribute("aria-selected", String(isActive));
      item.tabIndex = isActive ? 0 : -1;
    });
    technologyPanels.forEach((panel) => {
      panel.hidden = panel.dataset.techPanel !== category;
    });
    if (moveFocus) tab.focus();
  }

  technologyTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTechnologyTab(tab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex = null;
      if (event.key === "ArrowRight")
        nextIndex = (index + 1) % technologyTabs.length;
      if (event.key === "ArrowLeft")
        nextIndex = (index - 1 + technologyTabs.length) % technologyTabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = technologyTabs.length - 1;
      if (nextIndex === null) return;
      event.preventDefault();
      activateTechnologyTab(technologyTabs[nextIndex], true);
    });
  });

  document.querySelectorAll("[data-open-tech]").forEach((link) => {
    link.addEventListener("click", () => {
      const target = [...technologyTabs].find(
        (tab) => tab.dataset.techTab === link.dataset.openTech,
      );
      if (target) activateTechnologyTab(target);
    });
  });
}

const helpType = document.querySelector("#helpType");
const technologyField = document.querySelector("#technologyField");
const formTechOptions = document.querySelector("#formTechOptions");
const selectedTechnologies = document.querySelector("#selectedTechnologies");
const technologyHint = document.querySelector("#technologyHint");
const technologyError = document.querySelector("#technologyError");
const projectForm = document.querySelector("form.form");

if (helpType && technologyField && formTechOptions && selectedTechnologies) {
  const technologyChoices = {
    database: [
      "SQL Server",
      "Azure SQL",
      "Oracle Database",
      "PostgreSQL",
      "MySQL",
      "Firebird",
      "MongoDB",
      "Apache Cassandra",
      "DataStax Cassandra",
      "Firebase",
    ],
    etl: ["SSIS", "Azure Data Factory", "Talend", "Databricks", "Python"],
    reporting: ["SSRS", "Power BI", "Power BI Paginated Reports"],
    cloud: [
      "Azure SQL Managed Instance",
      "Azure Synapse",
      "Azure Databricks",
      "Amazon Web Services",
      "Google Cloud Platform",
      "BigQuery",
      "Snowflake",
    ],
    performance: [
      "SQL Server",
      "Azure SQL",
      "Oracle Database",
      "PostgreSQL",
      "MySQL",
      "Firebird",
      "MongoDB",
      "Apache Cassandra",
      "DataStax Cassandra",
      "Firebase",
    ],
    monitoring: [
      "SQL Server",
      "Azure SQL",
      "Oracle Database",
      "PostgreSQL",
      "MySQL",
      "Firebird",
      "MongoDB",
      "Apache Cassandra",
      "DataStax Cassandra",
      "Firebase",
    ],
    training: [
      "SQL Server",
      "PostgreSQL",
      "MySQL",
      "SSIS",
      "Azure Data Factory",
      "Power BI",
      "Azure",
      "GCP",
      "Databricks",
      "Python",
      "SSRS",
      "Snowflake",
    ],
    unsure: [],
  };
  const otherChoice = "Other / Not sure";
  let chosen = new Set();

  function syncTechnologyValue() {
    selectedTechnologies.value = [...chosen].join(", ");
    technologyError.textContent = "";
  }

  function renderTechnologyChoices() {
    chosen = new Set();
    selectedTechnologies.value = "";
    formTechOptions.replaceChildren();
    const category = helpType.value;
    technologyField.disabled = !category;
    technologyHint.textContent = category
      ? "Select one or more technologies."
      : "Choose an area first. You can select more than one technology.";
    if (!category) return;

    [...technologyChoices[category], otherChoice].forEach((technology) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "form-tech-option";
      button.textContent = technology;
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {
        if (chosen.has(technology)) chosen.delete(technology);
        else chosen.add(technology);
        button.setAttribute("aria-pressed", String(chosen.has(technology)));
        syncTechnologyValue();
      });
      formTechOptions.append(button);
    });
  }

  helpType.addEventListener("change", renderTechnologyChoices);
  projectForm?.addEventListener("submit", (event) => {
    if (chosen.size) return;
    event.preventDefault();
    technologyError.textContent = "Select at least one technology.";
    formTechOptions.querySelector("button")?.focus();
  });
}

const aiBriefTrigger = document.querySelector(".ai-brief-trigger");
const aiDrawer = document.querySelector("#nilanAiDrawer");
const aiOverlay = document.querySelector(".ai-drawer-overlay");

if (aiBriefTrigger && aiDrawer && aiOverlay) {
  const closeControls = document.querySelectorAll("[data-ai-close]");
  const typingIndicator = aiDrawer.querySelector("#aiTyping");
  const summary = aiDrawer.querySelector("#aiSummary");
  const guidedContent = aiDrawer.querySelector("#aiGuidedContent");
  const topicButtons = aiDrawer.querySelectorAll("[data-ai-topic]");
  const recommendation = aiDrawer.querySelector("#aiRecommendation");
  const responseTitle = aiDrawer.querySelector("#aiResponseTitle");
  const responseText = aiDrawer.querySelector("#aiResponseText");
  const responseService = aiDrawer.querySelector("#aiResponseService");
  const contactLink = aiDrawer.querySelector(".ai-contact");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let lastFocus = null;
  let typeTimer = null;
  let closeTimer = null;
  let focusTimer = null;

  const introduction =
    "Nilan DataBytes is a hands-on database engineering partner. We help businesses architect, develop, monitor, administer, tune and modernize business-critical database environments, with practical training and knowledge transfer when teams need it.";

  const answers = {
    performance: {
      title: "Make slow systems responsive again",
      text: "We baseline the workload, analyze execution plans, identify expensive queries, and review indexes and configuration. You receive a prioritized optimization plan focused on measurable bottlenecks.",
      service: "Recommended service: Database Performance Audit",
    },
    monitoring: {
      title: "Detect problems before users feel them",
      text: "We design practical monitoring around availability, workload health, backups, capacity and actionable alerts—then establish reporting and response routines your team can trust.",
      service: "Recommended service: Proactive Database Monitoring",
    },
    administration: {
      title: "Add dependable DBA depth",
      text: "We support routine maintenance, backup and recovery, access controls, patching, capacity planning and incident response for teams that need experienced operational coverage.",
      service: "Recommended service: Managed DBA Services",
    },
    migration: {
      title: "Move with a tested, low-risk plan",
      text: "We assess dependencies, rehearse the migration, design cutover and rollback paths, validate data and workloads, and optimize the new environment after the move.",
      service: "Recommended service: Cloud Migration & Modernization",
    },
    development: {
      title: "Build data solutions that stay maintainable",
      text: "We design schemas, SQL, stored procedures and ETL pipelines with validation, observability and documentation built in—not added after production problems appear.",
      service: "Recommended service: Database & ETL Engineering",
    },
    training: {
      title: "Turn database knowledge into team capability",
      text: "We deliver practical, role-based training for SQL, database operations, ETL and cloud platforms, tailored to the scenarios and systems your team actually works with.",
      service: "Recommended service: Database & Cloud Training",
    },
  };

  function finishIntroduction() {
    typingIndicator.classList.add("is-done");
    guidedContent.hidden = false;
  }

  function typeIntroduction() {
    window.clearTimeout(typeTimer);
    summary.textContent = "";
    typingIndicator.classList.remove("is-done");
    guidedContent.hidden = true;
    recommendation.hidden = true;
    topicButtons.forEach((button) => button.classList.remove("is-active"));

    if (reducedMotion.matches) {
      summary.textContent = introduction;
      finishIntroduction();
      return;
    }

    let index = 0;
    typeTimer = window.setTimeout(function typeNextCharacter() {
      summary.textContent += introduction[index];
      index += 1;
      if (index < introduction.length) {
        typeTimer = window.setTimeout(typeNextCharacter, 7);
      } else {
        finishIntroduction();
      }
    }, 350);
  }

  function openDrawer() {
    window.clearTimeout(closeTimer);
    window.clearTimeout(focusTimer);
    lastFocus = document.activeElement;
    aiOverlay.hidden = false;
    aiDrawer.inert = false;
    aiDrawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("ai-open");
    typeIntroduction();
    window.requestAnimationFrame(() => {
      aiOverlay.classList.add("is-open");
      aiDrawer.classList.add("is-open");
      focusTimer = window.setTimeout(
        () => aiDrawer.querySelector(".ai-close")?.focus({ preventScroll: true }),
        reducedMotion.matches ? 0 : 430,
      );
    });
  }

  function closeDrawer(restoreFocus = true) {
    window.clearTimeout(typeTimer);
    window.clearTimeout(focusTimer);
    aiOverlay.classList.remove("is-open");
    aiDrawer.classList.remove("is-open");
    aiDrawer.setAttribute("aria-hidden", "true");
    aiDrawer.inert = true;
    document.body.classList.remove("ai-open");
    closeTimer = window.setTimeout(
      () => {
        aiOverlay.hidden = true;
      },
      reducedMotion.matches ? 0 : 360,
    );
    if (restoreFocus && lastFocus instanceof HTMLElement) lastFocus.focus();
  }

  function showRecommendation(button) {
    const answer = answers[button.dataset.aiTopic];
    if (!answer) return;
    topicButtons.forEach((item) =>
      item.classList.toggle("is-active", item === button),
    );
    responseTitle.textContent = answer.title;
    responseText.textContent = answer.text;
    responseService.textContent = answer.service;
    recommendation.hidden = false;
    recommendation.scrollIntoView({
      behavior: reducedMotion.matches ? "auto" : "smooth",
      block: "nearest",
    });
  }

  aiBriefTrigger.addEventListener("click", openDrawer);
  closeControls.forEach((control) =>
    control.addEventListener("click", () => closeDrawer()),
  );
  topicButtons.forEach((button) =>
    button.addEventListener("click", () => showRecommendation(button)),
  );
  contactLink.addEventListener("click", () => closeDrawer(false));

  document.addEventListener("keydown", (event) => {
    if (!aiDrawer.classList.contains("is-open")) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeDrawer();
      return;
    }
    if (event.key !== "Tab") return;

    const focusable = [
      ...aiDrawer.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      ),
    ].filter((element) => element.offsetParent !== null);
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

// dark theme / light theme 
const themeToggle = document.querySelector(".theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');
if (themeToggle) {
  const root = document.documentElement;

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    if (themeMeta) {
      themeMeta.setAttribute(
        "content",
        theme === "dark" ? "#101518" : "#f4f6f7",
      );
    }
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
    );
  };

  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.classList.add("theme-switching");
    applyTheme(next);
    void root.offsetHeight;
    window.requestAnimationFrame(() => {
      root.classList.remove("theme-switching");
    });
    try {
      localStorage.setItem("nilan-theme", next);
    } catch (e) {}
  });
}

// Mark intro as seen when navigating via logo or visiting subpages so logo clicks never repeat it
const markIntroSeen = () => {
  try {
    sessionStorage.setItem("nilan-intro-seen", "1");
  } catch (e) {}
};
document.querySelectorAll(".brand").forEach((brandLink) => {
  brandLink.addEventListener("click", markIntroSeen);
});

// Opening page logo splash with glassmorphism backdrop -> smoothly docks back into header logo on scroll
const introSplash = document.querySelector("#introSplash");
if (introSplash) {
  const root = document.documentElement;
  const splashLogo = introSplash.querySelector(".intro-splash-logo");
  const headerLogo = document.querySelector(".site-header .brand img");
  let dismissed = false;
  let autoTimer = null;

  const cleanupIntro = () => {
    window.clearTimeout(autoTimer);
    markIntroSeen();
    root.classList.remove("intro-active", "intro-docking");
    introSplash.hidden = true;
    window.removeEventListener("scroll", onScrollDismiss);
    window.removeEventListener("wheel", onWheelDismiss);
    window.removeEventListener("touchmove", onTouchDismiss);
    window.removeEventListener("keydown", onKeyDismiss);
    introSplash.removeEventListener("click", dismissIntro);
  };

  function dismissIntro() {
    if (dismissed) return;
    dismissed = true;
    window.clearTimeout(autoTimer);

    if (
      prefersReducedMotionGlobal.matches ||
      !splashLogo ||
      !headerLogo ||
      typeof splashLogo.animate !== "function"
    ) {
      cleanupIntro();
      return;
    }

    const fromRect = splashLogo.getBoundingClientRect();
    const toRect = headerLogo.getBoundingClientRect();
    const dx =
      toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
    const dy =
      toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);
    const scale = fromRect.width > 0 ? toRect.width / fromRect.width : 0.5;

    root.classList.add("intro-docking");
    introSplash.classList.add("is-docking");

    const logoAnim = splashLogo.animate(
      [
        { transform: "translate3d(0, 0, 0) scale(1)" },
        { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})` },
      ],
      {
        duration: 620,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      },
    );

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      cleanupIntro();
    };
    logoAnim.onfinish = finish;
    window.setTimeout(finish, 700);
  }

  function onScrollDismiss() {
    const y = Math.max(
      window.scrollY || 0,
      document.documentElement.scrollTop || 0,
      document.body.scrollTop || 0,
    );
    if (y > 4) dismissIntro();
  }

  function onWheelDismiss(event) {
    if (event.deltaY > 0) dismissIntro();
  }

  let touchStartY = null;
  introSplash.addEventListener(
    "touchstart",
    (event) => {
      touchStartY = event.touches?.[0]?.clientY ?? null;
    },
    { passive: true },
  );

  function onTouchDismiss(event) {
    const currentY = event.touches?.[0]?.clientY;
    if (
      touchStartY !== null &&
      typeof currentY === "number" &&
      touchStartY - currentY > 8
    ) {
      dismissIntro();
    }
  }

  function onKeyDismiss(event) {
    if (
      ["ArrowDown", "PageDown", " ", "Enter", "Escape"].includes(event.key)
    ) {
      dismissIntro();
    }
  }

  const initialScroll = Math.max(
    window.scrollY || 0,
    document.documentElement.scrollTop || 0,
    document.body.scrollTop || 0,
  );

  if (
    !root.classList.contains("intro-active") ||
    initialScroll > 12 ||
    window.location.hash
  ) {
    cleanupIntro();
  } else {
    markIntroSeen();
    window.addEventListener("scroll", onScrollDismiss, { passive: true });
    window.addEventListener("wheel", onWheelDismiss, { passive: true });
    window.addEventListener("touchmove", onTouchDismiss, { passive: true });
    window.addEventListener("keydown", onKeyDismiss);
    introSplash.addEventListener("click", dismissIntro);
    autoTimer = window.setTimeout(dismissIntro, 900);
  }
} else {
  markIntroSeen();
}
