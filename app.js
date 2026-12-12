const app = document.querySelector("#app");
const modalRoot = document.querySelector("#modal-root");
const toastRoot = document.querySelector("#toast-root");

const state = {
  route: location.hash.slice(1) || "login",
  dark: localStorage.getItem("courseway-theme") === "dark",
  registered: new Set(["Data Structures", "Linear Algebra", "Academic Writing"]),
  search: "",
  department: "All departments",
};

const courses = [
  { title: "Operating Systems", code: "CS 301", credits: 3, department: "Computer Science", state: "Available", schedule: "Tue, Thu · 14:00–15:30", capacity: "60 capacity · 48 registered · 12 seats", description: "Explore processes, memory management, and the systems behind modern computing." },
  { title: "Data Structures", code: "CS 201", credits: 3, department: "Computer Science", state: "Registered", schedule: "Mon, Wed · 09:00–10:30", capacity: "40 capacity · 28 registered · 12 seats", description: "Build efficient solutions with lists, trees, graphs, and core algorithms." },
  { title: "Principles of Economics", code: "ECON 101", credits: 3, department: "Economics", state: "Full", schedule: "Mon, Wed · 11:00–12:30", capacity: "40 capacity · 40 registered · 0 seats", description: "Understand how markets, choices, and policy shape everyday life." },
  { title: "Human–Computer Interaction", code: "CS 305", credits: 3, department: "Computer Science", state: "Available", schedule: "Mon, Wed · 14:00–15:30", capacity: "35 capacity · 22 registered · 13 seats", description: "Design thoughtful, accessible digital experiences through research." },
  { title: "Linear Algebra", code: "MATH 204", credits: 3, department: "Mathematics", state: "Registered", schedule: "Tue, Thu · 11:00–12:30", capacity: "45 capacity · 31 registered · 14 seats", description: "Study matrices, vectors, and linear systems for real-world problem solving." },
  { title: "Academic Writing", code: "ENG 102", credits: 3, department: "English", state: "Registered", schedule: "Fri · 10:00–12:00", capacity: "30 capacity · 24 registered · 6 seats", description: "Develop strong research, argument, and academic writing skills." },
];

if (state.dark) document.body.classList.add("dark");

function navigate(route) {
  state.route = route;
  location.hash = route;
  closeModal();
  render();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", () => {
  state.route = location.hash.slice(1) || "login";
  render();
});

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
}

function loginView() {
  return `
    <main class="app-screen auth-layout">
      ${welcomePanel(false)}
      <section class="auth-form-wrap">
        <div class="portal-label">courseway / student portal</div>
        <h1 class="auth-title">Welcome back</h1>
        <p class="auth-subtitle">Sign in to manage your courses and schedule.</p>
        <form id="login-form" novalidate>
          <div class="field">
            <label for="email">University email</label>
            <input id="email" name="email" type="email" value="maya.bennett@university.edu" autocomplete="email" />
            <div class="field-error" id="email-error"></div>
          </div>
          <div class="field">
            <label for="password">Password</label>
            <input id="password" name="password" type="password" value="courseway2026" autocomplete="current-password" />
            <div class="field-error" id="password-error"></div>
          </div>
          <button type="button" class="forgot" id="forgot-button">Forgot password?</button>
          <button type="submit" class="btn btn-primary full">Log in</button>
        </form>
        <div class="auth-switch"><span>New to courseway?</span><a href="#create">Create account</a></div>
        <div class="auth-meta">Registration is open · November 2–20, 2026</div>
        <div class="auth-help">Need help? Contact student services.</div>
      </section>
    </main>`;
}

function welcomePanel(mobileCreate = false) {
  return `
    <aside class="welcome-panel">
      <div class="brand">courseway</div>
      <div class="welcome-kicker">YOUR NEXT CHAPTER</div>
      <h1 class="welcome-title">A clear path to your<br />next semester.</h1>
      <p class="welcome-copy">Explore your options. Build your schedule.<br />Move forward with confidence.</p>
      <div class="welcome-steps">
        ${step("01", "Find your courses", "Explore classes that fit your goals.")}
        ${step("02", "Make it yours", "Register and keep your week balanced.")}
        ${step("03", "Stay on track", "One place for your whole semester.")}
      </div>
      <div class="welcome-footer">STUDENT COURSE REGISTRATION / FALL 2026</div>
    </aside>`;
}

function step(number, title, copy) {
  return `<div class="welcome-step"><div class="step-number">${number}</div><div><div class="step-title">${title}</div><div class="step-copy">${copy}</div></div></div>`;
}

function createView() {
  return `
    <main class="app-screen auth-layout create-layout">
      ${welcomePanel(true)}
      <section class="auth-form-wrap">
        <div class="portal-label">courseway / student portal</div>
        <h1 class="auth-title">Create your account</h1>
        <p class="auth-subtitle">Start planning your next semester.</p>
        <form id="create-form" novalidate>
          ${inputField("Full name", "full-name", "text", "Maya Bennett", "", "Name")}
          ${inputField("University email", "create-email", "email", "maya.bennett@university.edu", "", "Email")}
          ${inputField("Student ID", "student-id", "text", "20240128", "", "Student ID")}
          ${inputField("Password", "create-password", "password", "••••••••••••", "", "Password")}
          ${inputField("Confirm password", "confirm-password", "password", "••••••••••••", "", "Confirm password")}
        </form>
        <div class="form-hint">Use 8+ characters, including a number.</div>
        <p class="terms">By continuing, you agree to the student portal terms.</p>
        <button type="button" class="btn btn-primary full" id="create-button">Create account</button>
        <div class="auth-switch"><span>Already have an account?</span><a href="#login">Log in</a></div>
        <div class="auth-help">Need help? Contact student services.</div>
      </section>
    </main>`;
}

function inputField(label, id, type, value, placeholder = "", errorName = "") {
  return `<div class="field"><label for="${id}">${label}</label><input id="${id}" name="${id}" type="${type}" value="${value}" placeholder="${placeholder}" /><div class="field-error" id="${id}-error"></div></div>`;
}

function topbar(active) {
  return `
    <header class="topbar">
      <div class="topbar-inner">
        <a class="brand small" href="#dashboard" style="text-decoration:none">courseway</a>
        <nav class="nav-links" aria-label="Primary">
          ${navLink("dashboard", "Dashboard", active)}
          ${navLink("catalog", "Browse courses", active)}
          ${navLink("courses", "My courses", active)}
          ${navLink("schedule", "My schedule", active)}
        </nav>
        <div class="topbar-actions">
          <button class="theme-toggle" type="button" data-action="theme" aria-label="Toggle dark mode">${state.dark ? "☾" : "☀"}</button>
          <div class="profile"><strong>Maya Bennett</strong><span>ID 20240128</span></div>
        </div>
        <button class="mobile-menu-button" type="button" data-action="drawer" aria-label="Open navigation">☰</button>
      </div>
    </header>`;
}

function navLink(route, label, active) {
  return `<a class="nav-link${active === route ? " active" : ""}" href="#${route}" data-route="${route}">${label}</a>`;
}

function dashboardView() {
  const featured = [courses[0], courses[3]];
  return `
    <main class="portal-shell">
      ${topbar("dashboard")}
      <div class="page">
        <section class="hero">
          <div class="hero-copy"><span class="eyebrow">FALL 2026 / REGISTRATION OPEN</span><h1>Welcome back, Maya.</h1><p>Your next semester is taking shape.</p></div>
          <a class="btn btn-primary" href="#catalog">Browse courses</a>
        </section>
        <section class="stats">
          ${statCard("Available courses", "24", "Across 6 departments")}
          ${statCard("Enrolled courses", String(state.registered.size), "Your semester, in progress")}
          ${statCard("Registered credits", String(state.registered.size * 3), "Recommended load: 12–18")}
          ${statCard("Registration closes", "Nov 20", "11 days left to plan")}
        </section>
        <section class="dashboard-grid">
          <div>
            <div class="section-heading"><h2>Find your next course</h2><a href="#catalog">View all courses →</a></div>
            <div class="course-grid">${featured.map(courseCard).join("")}</div>
          </div>
          <div class="side-stack">
            <a class="preview-card" href="#schedule" style="text-decoration:none">
              <h3>My schedule</h3><div class="date">MONDAY, NOV 09</div>
              <div class="next-class"><span>09:00–10:30 · CS 201</span><strong>Data Structures</strong></div>
            </a>
            <div class="preview-card">
              <h3>My courses</h3><div class="course-lines">${["CS 201 · Data Structures", "MATH 204 · Linear Algebra", "ENG 102 · Academic Writing"].map(x => `<div>${x}</div>`).join("")}</div>
              <a class="text-link" href="#courses" style="display:block;margin-top:18px">View enrollments →</a>
            </div>
          </div>
        </section>
      </div>
    </main>`;
}

function statCard(label, value, helper) {
  return `<article class="stat-card"><span>${label}</span><strong>${value}</strong><small>${helper}</small></article>`;
}

function courseCard(course) {
  const registered = state.registered.has(course.title);
  const status = registered ? "Registered" : course.state;
  const statusClass = status.toLowerCase();
  const label = status === "Registered" ? "View enrollment" : status === "Full" ? "Course full" : "Register course";
  const buttonClass = status === "Registered" ? "btn-secondary" : status === "Full" ? "btn-disabled" : "btn-primary";
  return `
    <article class="course-card" data-course="${escapeHtml(course.title)}">
      <span class="badge ${statusClass}">${status}</span>
      <div class="course-code">${course.code} · ${course.credits} CREDITS</div>
      <h3>${course.title}</h3>
      <p class="description">${course.description}</p>
      <div class="schedule">${course.schedule}</div>
      <p class="capacity">${course.capacity}</p>
      <button type="button" class="btn ${buttonClass} full" data-course-action="${escapeHtml(course.title)}">${label}</button>
    </article>`;
}

function catalogView() {
  const query = state.search.trim().toLowerCase();
  let filtered = courses.filter(course => {
    const matchesSearch = !query || `${course.title} ${course.code} ${course.department}`.toLowerCase().includes(query);
    const matchesDepartment = state.department === "All departments" || course.department === state.department;
    return matchesSearch && matchesDepartment;
  });
  const count = filtered.length;
  return `
    <main class="portal-shell">
      ${topbar("catalog")}
      <div class="page">
        <header class="catalog-header"><span class="eyebrow">COURSE CATALOG / FALL 2026</span><h1>Browse courses</h1><p>Find the right courses for your next chapter.</p></header>
        <div class="catalog-controls">
          <div class="search-wrap"><input class="search-input" id="course-search" value="${escapeHtml(state.search)}" placeholder="Search by course name or code" /></div>
          <select class="department-select" id="department-select" aria-label="Department">
            ${["All departments", "Computer Science", "Economics", "Mathematics", "English"].map(x => `<option${state.department === x ? " selected" : ""}>${x}</option>`).join("")}
          </select>
        </div>
        <div class="catalog-meta"><span>${count * 4} courses · ${count === 0 ? "0" : "6"} departments</span><strong>${state.registered.size} enrolled · ${state.registered.size * 3} credits</strong></div>
        ${count ? `<div class="course-grid catalog-grid">${filtered.map(courseCard).join("")}</div><button class="btn btn-secondary load-more" type="button" id="load-more">Load 18 more courses</button>` : `<div class="info-card" style="text-align:center"><h2>No courses found</h2><p>Try another search or department.</p><button class="btn btn-secondary" type="button" id="clear-search">Clear filters</button></div>`}
      </div>
    </main>`;
}

function courseDetailView() {
  const title = "Operating Systems";
  const registered = state.registered.has(title);
  return `
    <main class="portal-shell">
      ${topbar("catalog")}
      <div class="page">
        <header class="detail-header">
          <button type="button" class="back-link" id="back-browse">← Back to browse</button>
          <span class="eyebrow" style="color:var(--blue)">COMPUTER SCIENCE / CS 301</span>
          <h1>Operating Systems</h1>
          <p>3 credits · Undergraduate · Fall 2026</p>
        </header>
        <div class="detail-grid">
          <div>
            <section class="info-card"><h2>About this course</h2><p>Explore how modern operating systems manage hardware and software resources. Learn the principles behind processes, threads, memory, file systems, and concurrent applications.</p><h2 style="margin-top:54px">What you’ll learn</h2><ul><li>Process scheduling and synchronization</li><li>Memory management and virtual memory</li><li>File systems and persistent storage</li><li>Practical concurrency and system design</li></ul></section>
            <section class="info-card"><h2>Schedule & location</h2><h3>Tuesday & Thursday</h3><p>14:00–15:30 · Science Building, Room 204</p><p>Instructor: Dr. Alex Morgan</p></section>
          </div>
          <aside class="info-card registration-card">
            <span class="badge ${registered ? "registered" : ""}">${registered ? "Registered" : "Available"}</span>
            <h2>${registered ? "You’re in. Make room for more." : "Make room for what’s next."}</h2>
            <div class="capacity-row"><div><strong>60</strong><span>Capacity</span></div><div><strong>${registered ? 49 : 48}</strong><span>Registered</span></div><div><strong>${registered ? 11 : 12}</strong><span>Seats left</span></div></div>
            <p class="prerequisite">Prerequisite: CS 201 (completed)</p>
            <button type="button" class="btn ${registered ? "btn-secondary" : "btn-primary"} full" data-detail-register="${title}">${registered ? "Drop course" : "Register course"}</button>
            <p class="conflict-note">No schedule conflicts with your courses.</p>
          </aside>
        </div>
      </div>
    </main>`;
}

function coursesView() {
  const enrolled = ["Data Structures", "Linear Algebra", "Academic Writing"];
  const tableRows = [
    ["CS 201", "Data Structures", "Mon, Wed · 09:00–10:30", "3 credits"],
    ["MATH 204", "Linear Algebra", "Tue, Thu · 11:00–12:30", "3 credits"],
    ["ENG 102", "Academic Writing", "Fri · 10:00–12:00", "3 credits"],
  ].filter(row => state.registered.has(row[1]));
  return `
    <main class="portal-shell">
      ${topbar("courses")}
      <div class="page">
        <header class="catalog-header"><span class="eyebrow">YOUR SEMESTER / FALL 2026</span><h1>My courses</h1><p>A little structure. A lot of possibility.</p></header>
        <section class="summary-card"><h2>${tableRows.length} enrolled courses</h2><p>${tableRows.length * 3} credits · Registration open until November 20</p></section>
        ${tableRows.length ? `<div class="courses-table">
          <div class="course-row header"><span>CODE</span><span>COURSE</span><span>SCHEDULE</span><span>CREDITS</span><span>STATUS</span><span></span></div>
          ${tableRows.map(row => `<div class="course-row"><strong>${row[0]}</strong><strong>${row[1]}</strong><span>${row[2]}</span><span>${row[3]}</span><span class="badge registered">Registered</span><button type="button" class="btn btn-secondary" data-drop="${row[1]}">Drop</button></div>`).join("")}
        </div>` : `<div class="info-card" style="text-align:center"><h2>No enrolled courses</h2><p>You haven’t registered for any courses this semester.</p><a class="btn btn-primary" href="#catalog">Browse courses</a></div>`}
        <div class="my-courses-note"><span>Changes to enrollment are reflected in your weekly schedule.</span><a class="btn btn-primary" href="#schedule">View schedule</a></div>
      </div>
    </main>`;
}

function scheduleView() {
  const active = state.registered;
  const monday = active.has("Data Structures") ? classBlock("CS 201", "Data Structures", "09:00–10:30") : "";
  const wed = monday;
  const tue = active.has("Linear Algebra") ? classBlock("MATH 204", "Linear Algebra", "11:00–12:30") : "";
  const thu = tue;
  const fri = active.has("Academic Writing") ? classBlock("ENG 102", "Academic Writing", "10:00–12:00") : "";
  return `
    <main class="portal-shell">
      ${topbar("schedule")}
      <div class="page">
        <header class="catalog-header"><span class="eyebrow">YOUR WEEK / FALL 2026</span><h1>My schedule</h1><p>A balanced week starts with a clear view.</p></header>
        <div class="week-nav"><button type="button" id="week-prev" aria-label="Previous week">‹</button><strong id="week-label">November 09–13, 2026</strong><button type="button" id="week-next" aria-label="Next week">›</button></div>
        ${active.size ? `
          <div class="timetable">
            <div class="time-column"><div class="time-slot"></div>${["08:00","09:00","10:00","11:00","12:00","13:00"].map(x => `<div class="time-slot">${x}</div>`).join("")}</div>
            ${dayColumn("MON", monday, "top:100px")} ${dayColumn("TUE", tue, "top:300px")} ${dayColumn("WED", wed, "top:100px")} ${dayColumn("THU", thu, "top:300px")} ${dayColumn("FRI", fri, "top:200px")}
          </div>
          <div class="mobile-week">
            ${mobileDay("MONDAY / NOV 09", monday)}${mobileDay("TUESDAY / NOV 10", tue)}${mobileDay("WEDNESDAY / NOV 11", wed)}${mobileDay("THURSDAY / NOV 12", thu)}${mobileDay("FRIDAY / NOV 13", fri)}
          </div>
          <div class="legend">${["CS 201 · Data Structures", "MATH 204 · Linear Algebra", "ENG 102 · Academic Writing"].map(x => `<span>${x}</span>`).join("")}</div>` : `<div class="info-card" style="text-align:center"><h2>No schedule</h2><p>Your weekly timetable will appear after you register for courses.</p><a class="btn btn-primary" href="#catalog">Browse courses</a></div>`}
      </div>
    </main>`;
}

function dayColumn(label, content, style) {
  return `<div class="day-column"><div class="day-head">${label}</div>${content ? content.replace('class="class-block"', `class="class-block" style="${style}"`) : ""}</div>`;
}
function classBlock(code, title, time) {
  return `<div class="class-block"><span>${code}</span><strong>${title}</strong><span>${time}</span></div>`;
}
function mobileDay(label, content) {
  return `<section class="week-day"><h3>${label}</h3>${content || "<p style='color:var(--muted)'>No classes</p>"}</section>`;
}

function showModal(title, copy, confirmLabel, onConfirm, destructive = false) {
  modalRoot.innerHTML = `<div class="modal-backdrop" role="presentation"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><h2 id="modal-title">${title}</h2><p>${copy}</p><div class="modal-actions"><button type="button" class="btn btn-secondary" id="modal-cancel">Cancel</button><button type="button" class="btn ${destructive ? "btn-destructive" : "btn-primary"}" id="modal-confirm">${confirmLabel}</button></div></section></div>`;
  modalRoot.querySelector("#modal-cancel").addEventListener("click", closeModal);
  modalRoot.querySelector("#modal-confirm").addEventListener("click", () => { closeModal(); onConfirm(); });
}

function closeModal() { modalRoot.innerHTML = ""; }

function showToast(message, error = false) {
  toastRoot.innerHTML = `<div class="toast${error ? " error" : ""}">${escapeHtml(message)}</div>`;
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => { toastRoot.innerHTML = ""; }, 3200);
}

function openDrawer() {
  const active = state.route;
  modalRoot.innerHTML = `<div class="drawer-backdrop"><aside class="drawer"><div class="drawer-header"><div class="brand small">courseway</div><button type="button" id="drawer-close">×</button></div><nav class="drawer-links">${navLink("dashboard", "Dashboard", active)}${navLink("catalog", "Browse courses", active)}${navLink("courses", "My courses", active)}${navLink("schedule", "My schedule", active)}<button type="button" class="btn btn-secondary" data-action="theme" style="margin-top:24px">${state.dark ? "Light mode" : "Dark mode"}</button></nav></aside></div>`;
  modalRoot.querySelector("#drawer-close").addEventListener("click", closeModal);
  modalRoot.querySelectorAll(".drawer-links a").forEach(link => link.addEventListener("click", closeModal));
  modalRoot.querySelector('[data-action="theme"]')?.addEventListener("click", toggleTheme);
}

function toggleTheme() {
  state.dark = !state.dark;
  document.body.classList.toggle("dark", state.dark);
  localStorage.setItem("courseway-theme", state.dark ? "dark" : "light");
  closeModal();
  render();
}

function attachInteractions() {
  document.querySelector("#login-form")?.addEventListener("submit", event => {
    event.preventDefault();
    const email = document.querySelector("#email");
    const password = document.querySelector("#password");
    let valid = true;
    if (!email.value.includes("@")) { email.classList.add("invalid"); document.querySelector("#email-error").textContent = "Enter a valid university email."; valid = false; }
    else { email.classList.remove("invalid"); document.querySelector("#email-error").textContent = ""; }
    if (password.value.length < 8) { password.classList.add("invalid"); document.querySelector("#password-error").textContent = "Password must be at least 8 characters."; valid = false; }
    else { password.classList.remove("invalid"); document.querySelector("#password-error").textContent = ""; }
    if (valid) navigate("dashboard");
  });
  document.querySelector("#forgot-button")?.addEventListener("click", () => showToast("Password reset instructions will be sent to your university email."));
  document.querySelector("#create-button")?.addEventListener("click", () => {
    const password = document.querySelector("#create-password");
    const confirm = document.querySelector("#confirm-password");
    const email = document.querySelector("#create-email");
    let valid = true;
    if (!email.value.includes("@")) { email.classList.add("invalid"); document.querySelector("#create-email-error").textContent = "Enter a valid university email."; valid = false; }
    if (password.value.length < 8 || !/\d/.test(password.value)) { password.classList.add("invalid"); document.querySelector("#create-password-error").textContent = "Use 8+ characters, including a number."; valid = false; }
    if (confirm.value !== password.value) { confirm.classList.add("invalid"); document.querySelector("#confirm-password-error").textContent = "Passwords do not match."; valid = false; }
    if (valid) navigate("dashboard");
  });
  document.querySelector('[data-action="theme"]')?.addEventListener("click", toggleTheme);
  document.querySelector('[data-action="drawer"]')?.addEventListener("click", openDrawer);
  document.querySelector("#course-search")?.addEventListener("input", event => { state.search = event.target.value; renderPreservingFocus("course-search"); });
  document.querySelector("#department-select")?.addEventListener("change", event => { state.department = event.target.value; render(); });
  document.querySelector("#clear-search")?.addEventListener("click", () => { state.search = ""; state.department = "All departments"; render(); });
  document.querySelector("#load-more")?.addEventListener("click", () => showToast("All available courses are already shown."));
  document.querySelector("#back-browse")?.addEventListener("click", () => navigate("catalog"));
  document.querySelectorAll("[data-course-action]").forEach(button => button.addEventListener("click", () => {
    const title = button.dataset.courseAction;
    if (title === "Operating Systems") navigate("detail");
    else if (state.registered.has(title)) navigate("courses");
    else showModal(`Register for ${title}?`, "This course will be added to your fall 2026 schedule.", "Register course", () => { state.registered.add(title); showToast(`${title} has been registered.`); render(); });
  }));
  document.querySelector("[data-detail-register]")?.addEventListener("click", event => {
    const title = event.currentTarget.dataset.detailRegister;
    if (state.registered.has(title)) showModal(`Drop ${title}?`, "You’ll lose this seat and the course will be removed from your schedule.", "Drop course", () => { state.registered.delete(title); showToast(`${title} was dropped.`); render(); }, true);
    else showModal(`Register for ${title}?`, "This course will be added to your fall 2026 schedule.", "Register course", () => { state.registered.add(title); showToast(`${title} has been registered.`); render(); });
  });
  document.querySelectorAll("[data-drop]").forEach(button => button.addEventListener("click", () => {
    const title = button.dataset.drop;
    showModal(`Drop ${title}?`, "You’ll lose this seat and the course will be removed from your schedule.", "Drop course", () => { state.registered.delete(title); showToast(`${title} was dropped.`); render(); }, true);
  }));
  document.querySelector("#week-prev")?.addEventListener("click", () => { document.querySelector("#week-label").textContent = "November 02–06, 2026"; });
  document.querySelector("#week-next")?.addEventListener("click", () => { document.querySelector("#week-label").textContent = "November 16–20, 2026"; });
}

function renderPreservingFocus(id) {
  const active = document.activeElement;
  const start = active?.selectionStart;
  render();
  const input = document.querySelector(`#${id}`);
  input?.focus();
  if (input && typeof start === "number") input.setSelectionRange(start, start);
}

function render() {
  if (state.route === "login") app.innerHTML = loginView();
  else if (state.route === "create") app.innerHTML = createView();
  else if (state.route === "dashboard") app.innerHTML = dashboardView();
  else if (state.route === "catalog") app.innerHTML = catalogView();
  else if (state.route === "detail") app.innerHTML = courseDetailView();
  else if (state.route === "courses") app.innerHTML = coursesView();
  else if (state.route === "schedule") app.innerHTML = scheduleView();
  else app.innerHTML = dashboardView();
  attachInteractions();
}

render();
