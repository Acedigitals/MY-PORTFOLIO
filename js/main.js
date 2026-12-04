/* Change rendering or interaction behavior here. */
const WEB3FORMS_ACCESS_KEY = "b39dc2c2-4fb6-4929-bbca-32b2024342d1";
(() => {
  const data = window.portfolioData;
  const $ = (selector) => document.querySelector(selector);
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
  function renderScreenshot(screenshot, title, isCard = false) {
    const image = typeof screenshot === "string" ? { src: screenshot } : screenshot;
    const alt = image.alt || `${title}${isCard ? " project" : ""} screenshot`;
    return `<img${isCard ? ' class="project-cover-image"' : ""} src="${escapeHtml(image.src)}" width="${image.width || 576}" height="${image.height || 1280}" loading="lazy" alt="${escapeHtml(alt)}">`;
  }
  function renderProjectCover(project) {
    const cover = project.cover || (project.screenshots && project.screenshots[0]
      ? { type: "image", image: project.screenshots[0] }
      : { type: "editor" });
    const award = project.award ? `<span class="project-award-badge">${escapeHtml(project.award)}</span>` : "";
    if (cover.type === "image") {
      return `<div class="project-cover">${renderScreenshot(cover.image, project.title, true)}${award}</div>`;
    }
    if (cover.type === "terminal") {
      return `<div class="project-cover project-cover-terminal" role="img" aria-label="${escapeHtml(project.title)} terminal-style placeholder"><span class="cover-command"><span class="prompt">$</span> node --test</span><strong>${escapeHtml(cover.tests)}</strong><span>${escapeHtml(cover.stack)}</span>${award}</div>`;
    }
    return `<div class="project-cover project-cover-editor" role="img" aria-label="${escapeHtml(project.title)} code-editor-style placeholder"><div class="window-bar"><span></span><span></span><span></span><span class="window-label">sorting-visualizer.js</span></div><div class="cover-code-body"><span class="cover-line-number">01</span><strong>${escapeHtml(project.title)}</strong><span class="cursor" aria-hidden="true">_</span></div>${award}</div>`;
  }

  function progress(program) {
    const now = new Date();
    const start = new Date(`${program.start}T00:00:00`);
    const end = new Date(`${program.end}T23:59:59`);
    const total = end - start;
    const percent = total <= 0 ? 100 : Math.min(100, Math.max(0, Math.round(((now - start) / total) * 100)));
    const daysLeft = Math.max(0, Math.ceil((end - now) / 86400000));
    return { percent, daysLeft };
  }
  function renderTimeline() {
    const target = $("#timeline");
    if (!target) return;
    target.innerHTML = data.milestones.map((item) => `<article class="timeline-item"><span class="timeline-date">${escapeHtml(item.date)}</span><p>${escapeHtml(item.text)}</p></article>`).join("");
  }
  function renderProgress() {
    const target = $("#program-progress");
    if (!target) return;
    target.innerHTML = data.programs.map((program) => { const result = progress(program); return `<div class="progress-item"><div class="progress-label"><strong>${escapeHtml(program.name)}</strong><span>${result.percent}% complete, ${result.daysLeft} days left</span></div><div class="progress-track" role="progressbar" aria-label="${escapeHtml(program.name)} progress" aria-valuenow="${result.percent}" aria-valuemin="0" aria-valuemax="100"><span style="width:${result.percent}%"></span></div></div>`; }).join("");
  }
  function renderSkills() {
    const target = $("#skills-list");
    if (!target) return;
    target.innerHTML = data.skills.map((group) => `<section class="skill-group"><h3>${escapeHtml(group.group)}</h3><div class="skill-chips">${group.items.map((skill) => `<span>${escapeHtml(skill)}</span>`).join("")}</div></section>`).join("");
  }
  function renderLog() {
    const target = $("#learning-log");
    if (!target) return;
    const entries = [...data.learningLog].reverse();
    const visible = target.dataset.expanded === "true" ? entries : entries.slice(0, 5);
    target.innerHTML = visible.map((entry) => `<article class="log-entry"><time>${escapeHtml(entry.date)}</time><div><h3>${escapeHtml(entry.title)}</h3><p>${escapeHtml(entry.note)}</p></div></article>`).join("");
    const more = $("#log-more");
    if (more) { more.hidden = entries.length <= 5; more.textContent = target.dataset.expanded === "true" ? "Show less" : "Show more"; }
  }
  function renderProjects(filter = "All") {
    const target = $("#projects-grid");
    const filters = $("#project-filters");
    if (!target) return;
    if (!data.projects.length) {
      if (filters) filters.hidden = true;
      target.innerHTML = `<div class="slot-card"><strong>My first project is coming soon</strong><p>This space will feature a project I build during my learning journey.</p></div><div class="slot-card"><strong>Project space available</strong><p>New work will appear here as I continue learning and building.</p></div>`;
      return;
    }
    const statuses = ["All", ...new Set(data.projects.map((project) => project.status))];
    if (filters) {
      filters.hidden = data.projects.length < 3;
      filters.innerHTML = data.projects.length < 3 ? "" : statuses.map((status) => `<button class="filter-button${status === filter ? " active" : ""}" type="button" data-filter="${escapeHtml(status)}">${escapeHtml(status)}</button>`).join("");
    }
    const projects = filter === "All" ? data.projects : data.projects.filter((project) => project.status === filter);
    target.innerHTML = projects.map((project) => {
      return `<article class="project-card"><div class="project-card-top"><span class="status-badge">${escapeHtml(project.status)}</span><span class="project-index">${String(data.projects.indexOf(project) + 1).padStart(2, "0")}</span></div>${renderProjectCover(project)}<h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.summary)}</p><div class="tags">${project.tech.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div><div class="project-actions">${project.liveUrl ? `<a class="button button-primary" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Live demo</a>` : ""}${project.githubUrl ? `<a class="button button-secondary" href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>` : ""}</div><a class="case-link" href="project.html?id=${encodeURIComponent(project.id)}">Read case study <span aria-hidden="true">-&gt;</span></a></article>`;
    }).join("");
  }
  function renderSocial() {
    const target = $("#social-links");
    if (!target) return;
    target.innerHTML = `<a class="button button-secondary" href="${data.social.x}" target="_blank" rel="noopener noreferrer">X</a><a class="button button-secondary" href="${data.social.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a><a class="button button-secondary" href="${data.social.github}" target="_blank" rel="noopener noreferrer">GitHub</a>`;
  }
  function renderProjectPage() {
    const target = $("#project-content");
    if (!target) return;
    const id = new URLSearchParams(window.location.search).get("id");
    const project = data.projects.find((item) => item.id === id);
    if (!project) { target.innerHTML = `<div class="not-found content-card"><h1>Project not found</h1><p class="muted">That project case study does not exist yet.</p><a class="case-link" href="index.html#projects">Back to projects</a></div>`; return; }
    const projectUrl = `https://olawale-isreal-feranmi-portfolio-zeta.vercel.app/project.html?id=${encodeURIComponent(project.id)}`;
    document.title = `${project.title} | Olawale Isreal Feranmi`;
    document.querySelector('meta[name="description"]').setAttribute("content", project.summary);
    document.querySelector('link[rel="canonical"]').setAttribute("href", projectUrl);
    document.querySelector('meta[property="og:title"]').setAttribute("content", `${project.title} | Olawale Isreal Feranmi`);
    document.querySelector('meta[property="og:description"]').setAttribute("content", project.summary);
    document.querySelector('meta[property="og:url"]').setAttribute("content", projectUrl);
    document.querySelector('meta[name="twitter:title"]').setAttribute("content", `${project.title} | Olawale Isreal Feranmi`);
    document.querySelector('meta[name="twitter:description"]').setAttribute("content", project.summary);
    document.querySelector('meta[name="twitter:url"]').setAttribute("content", projectUrl);
    const sections = project.caseStudySections || [["Problem", "problem"], ["What I built", "built"], ["Key decisions", "decisions"], ["What I learned", "learned"], ["What I would do differently", "differently"]].map(([heading, key]) => ({ heading, body: project[key] }));
    target.innerHTML = `<article class="case-study"><div class="section-heading"><h1>Project case study</h1></div><div class="case-header"><span class="status-badge">${escapeHtml(project.status)}</span>${project.award ? ` <span class="status-badge">${escapeHtml(project.award)}</span>` : ""}<h1>${escapeHtml(project.title)}</h1><p class="case-summary">${escapeHtml(project.summary)}</p><div class="tags">${project.tech.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div><div class="button-row">${project.liveUrl ? `<a class="button button-primary" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Live demo</a>` : ""}${project.githubUrl ? `<a class="button button-secondary" href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>` : ""}</div></div><div class="case-sections">${sections.map((section) => `<section><h2>${escapeHtml(section.heading)}</h2><p>${escapeHtml(section.body)}</p></section>`).join("")}</div>${project.screenshots && project.screenshots.length ? `<section class="gallery"><h2>Screenshots</h2><div>${project.screenshots.map((image) => renderScreenshot(image, project.title)).join("")}</div></section>` : ""}</article>`;
  }
  function initializeTheme() {
    const preferenceQuery = window.matchMedia("(prefers-color-scheme: light)");
    let preference = "system";
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "system" || saved === "light" || saved === "dark") preference = saved;
    } catch {}
    const applyTheme = () => {
      const theme = preference === "system" ? (preferenceQuery.matches ? "light" : "dark") : preference;
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
      const meta = $('meta[name="theme-color"]');
      if (meta) meta.content = theme === "light" ? "#ffffff" : "#0b0f14";
      document.querySelectorAll("[data-theme-choice]").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.themeChoice === preference));
      });
    };
    document.querySelectorAll("[data-theme-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        preference = button.dataset.themeChoice;
        try {
          localStorage.setItem("theme", preference);
        } catch {}
        applyTheme();
      });
    });
    const updateSystemTheme = () => {
      if (preference === "system") applyTheme();
    };
    if (preferenceQuery.addEventListener) preferenceQuery.addEventListener("change", updateSystemTheme);
    else preferenceQuery.addListener(updateSystemTheme);
    applyTheme();
  }
  function initializeMenu() {
    const menu = $(".menu-toggle");
    const nav = $("#site-nav");
    if (!menu || !nav) return;
    const setOpen = (open, restoreFocus = false) => {
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
      if (!open && restoreFocus) window.setTimeout(() => menu.focus(), 0);
    };
    menu.addEventListener("click", () => setOpen(menu.getAttribute("aria-expanded") !== "true"));
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false, true)));
    document.addEventListener("pointerdown", (event) => {
      if (menu.getAttribute("aria-expanded") === "true" && !nav.contains(event.target) && !menu.contains(event.target)) setOpen(false, true);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
        setOpen(false, true);
      }
    });
    const mobileQuery = window.matchMedia("(max-width: 768px)");
    const closeOnDesktop = (event) => {
      if (!event.matches && menu.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        $(".logo").focus();
      }
    };
    if (mobileQuery.addEventListener) mobileQuery.addEventListener("change", closeOnDesktop);
    else mobileQuery.addListener(closeOnDesktop);
  }
  function initializeContactForm() {
    const form = $("#contact-form");
    if (!form) return;
    const message = $("#contact-message");
    const counter = $("#contact-message-count");
    const status = $("#contact-form-status");
    const fallback = $("#contact-form-fallback");
    const submitButton = form.querySelector('button[type="submit"]');
    const pageLoadedAt = performance.now();
    const fields = [...form.querySelectorAll("input[name], select[name], textarea[name]")].filter((field) => field.name !== "botcheck");
    const showError = (field, text) => {
      const error = $(`#${field.id}-error`);
      field.setAttribute("aria-invalid", String(Boolean(text)));
      if (error) error.textContent = text;
    };
    const fieldError = (field) => {
      if (field.required && !field.value.trim()) return "This field is required.";
      if (field.type === "email" && field.value && !field.validity.valid) return "Enter a valid email address.";
      if (field.name === "name" && field.value.length > 80) return "Name must be 80 characters or fewer.";
      if (field.name === "message" && field.value.trim().length < 10) return "Message must be at least 10 characters.";
      if (field.name === "message" && field.value.length > 1000) return "Message must be 1000 characters or fewer.";
      return "";
    };
    const validate = () => {
      let firstInvalid = null;
      fields.forEach((field) => {
        const error = fieldError(field);
        showError(field, error);
        if (error && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) firstInvalid.focus();
      return !firstInvalid;
    };
    message.addEventListener("input", () => {
      counter.textContent = `${message.value.length} / 1000`;
      if (message.getAttribute("aria-invalid") === "true") showError(message, fieldError(message));
    });
    fields.forEach((field) => field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") showError(field, fieldError(field));
    }));
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      status.textContent = "";
      fallback.hidden = true;
      if (!validate()) {
        status.textContent = "Please correct the highlighted fields.";
        return;
      }
      if (performance.now() - pageLoadedAt < 3000) {
        status.textContent = "Please wait a few seconds before sending your message.";
        return;
      }
      if (!navigator.onLine) {
        status.textContent = "You appear to be offline. Your message has not been sent.";
        fallback.hidden = false;
        return;
      }
      const originalLabel = submitButton.textContent;
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
      status.textContent = "Sending...";
      try {
        const formData = new FormData(form);
        const payload = {
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "New message from my portfolio",
          from_name: "Portfolio contact form",
          name: formData.get("name"),
          email: formData.get("email"),
          what_is_this_about: formData.get("what_is_this_about"),
          company: formData.get("company"),
          message: formData.get("message"),
          botcheck: formData.get("botcheck") || ""
        };
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.message || "The contact service could not accept your message.");
        form.reset();
        counter.textContent = "0 / 1000";
        fields.forEach((field) => showError(field, ""));
        status.textContent = "Thanks, your message has been sent. I'll reply soon.";
      } catch (error) {
        status.textContent = navigator.onLine
          ? `Sorry, your message could not be sent. ${error.message}`
          : "You appear to be offline. Your message has not been sent.";
        fallback.hidden = false;
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = originalLabel;
      }
    });
  }
  document.addEventListener("DOMContentLoaded", () => {
    initializeTheme();
    initializeMenu();
    initializeContactForm();
    renderTimeline(); renderProgress(); renderSkills(); renderLog(); renderProjects(); renderSocial(); renderProjectPage();
    const year = $("#current-year"); if (year) year.textContent = new Date().getFullYear();
    const more = $("#log-more"); if (more) more.addEventListener("click", () => { const log = $("#learning-log"); log.dataset.expanded = log.dataset.expanded !== "true"; renderLog(); });
    const filters = $("#project-filters"); if (filters) filters.addEventListener("click", (event) => { if (event.target.matches("[data-filter]")) renderProjects(event.target.dataset.filter); });
  });
})();
