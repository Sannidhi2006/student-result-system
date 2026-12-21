/* =========================================================
   BMSIT&M Student Academic Portal — app.js
   ========================================================= */

/* ── PARTICLE BACKGROUND ──────────────────────────────────── */
function initParticles() {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  window.addEventListener("resize", () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });

  const PARTICLE_COUNT = 55;
  const particles = [];

  const colors = [
    "rgba(229,192,93,",    // gold
    "rgba(99,102,241,",    // purple
    "rgba(6,182,212,",     // cyan
    "rgba(248,250,252,",   // white
  ];

  class Particle {
    constructor() { this.reset(true); }

    reset(init = false) {
      this.x    = Math.random() * W;
      this.y    = init ? Math.random() * H : H + 10;
      this.r    = Math.random() * 1.5 + 0.4;
      this.vy   = -(Math.random() * 0.3 + 0.1);
      this.vx   = (Math.random() - 0.5) * 0.15;
      this.life = 0;
      this.maxLife = Math.random() * 220 + 120;
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    draw() {
      const progress = this.life / this.maxLife;
      const alpha = progress < 0.2
        ? progress / 0.2
        : progress > 0.8
          ? (1 - progress) / 0.2
          : 1;

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color + (alpha * 0.7) + ")";
      ctx.fill();
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.life++;
      if (this.life >= this.maxLife || this.y < -10) this.reset();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p) => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }
  loop();
}

/* ── TOAST NOTIFICATION ───────────────────────────────────── */
function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;

  const icons = {
    success: `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`,
    error:   `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`,
    info:    `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
  };

  toast.innerHTML = `
    ${icons[type] || icons.info}
    <div class="toast-message">${message}</div>
    <button class="toast-close" aria-label="Close">&times;</button>
  `;
  container.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add("show"));

  const remove = () => {
    toast.classList.remove("show");
    setTimeout(() => toast.parentNode && toast.parentNode.removeChild(toast), 320);
  };
  toast.querySelector(".toast-close").addEventListener("click", remove);
  setTimeout(remove, 4800);
}

/* ── ANIMATED COUNTER ─────────────────────────────────────── */
function animateCounter(id, target, isFloat = false, suffix = "") {
  const el = document.getElementById(id);
  if (!el) return;
  const duration = 950;
  const fps = 60;
  const frames = Math.round(duration / (1000 / fps));
  let frame = 0;
  const timer = setInterval(() => {
    frame++;
    const ease = 1 - Math.pow(1 - frame / frames, 3);
    el.innerText = isFloat
      ? (ease * target).toFixed(2) + suffix
      : Math.round(ease * target) + suffix;
    if (frame >= frames) {
      clearInterval(timer);
      el.innerText = isFloat ? target.toFixed(2) + suffix : target + suffix;
    }
  }, 1000 / fps);
}

/* ── GPA RING UPDATE ──────────────────────────────────────── */
function updateGpaRing(gpa) {
  const ring = document.getElementById("gpaRing");
  if (!ring) return;

  const circumference = 2 * Math.PI * 36; // r=36 → ≈ 226.2
  const fill = (gpa / 10) * circumference;

  ring.className = "gpa-ring-progress";
  if      (gpa >= 9)  ring.classList.add("excellent");
  else if (gpa >= 7)  ring.classList.add("good");
  else if (gpa >= 5)  ring.classList.add("average");
  else                ring.classList.add("poor");

  // Animate after a tick so CSS transition fires
  requestAnimationFrame(() => {
    ring.style.strokeDasharray = `${fill} ${circumference}`;
  });
}

/* ── GRADE → GRADE POINT (VTU CBCS) ──────────────────────── */
function gradeToPoint(grade) {
  const map = { "O": 10, "A+": 10, "A": 9, "B+": 8, "B": 8, "C": 7, "D": 6, "E": 5 };
  return map[(grade || "").toUpperCase()] || 0;
}

/* ── GRADE → CSS CLASS ────────────────────────────────────── */
function gradeToCss(grade) {
  const g = (grade || "").toUpperCase();
  if (g === "O" || g === "A+") return "grade-Ap";
  if (g === "A")               return "grade-A";
  if (g === "B+" || g === "B") return "grade-B";
  if (g === "C")               return "grade-C";
  if (g === "D" || g === "E")  return "grade-D";
  return "grade-F";
}

/* ── MARKS BAR ────────────────────────────────────────────── */
function marksBar(marks) {
  const pct = Math.min(100, marks);
  const cls = pct >= 70 ? "high" : pct >= 40 ? "mid" : "low";
  return `
    <div class="marks-bar-wrap">
      <span class="marks-score">${marks}</span>
      <div class="marks-bar-track">
        <div class="marks-bar-fill ${cls}" data-pct="${pct}" style="width:0%;"></div>
      </div>
    </div>`;
}

/* ── RENDER TABLE ─────────────────────────────────────────── */
function renderTable(results) {
  const tbody = document.getElementById("resultTable");
  if (!tbody) return;

  if (!results || results.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" class="empty-state-cell">
          <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          <p class="empty-title">No Matching Results</p>
          <p class="empty-subtitle">No courses match your search. Try a different course code or name.</p>
        </td>
      </tr>`;
    return;
  }

  let html = "";
  results.forEach((r) => {
    const marks  = Number(r.marks_obtained);
    const isPass = marks >= 40;
    const status = isPass ? "PASS" : "FAIL";
    const date   = r.result_date
      ? new Date(r.result_date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
      : "—";

    html += `
      <tr>
        <td><span class="course-code-badge">${r.course_code}</span></td>
        <td><div class="course-title">${r.course_name}</div></td>
        <td style="text-align:center;font-weight:700;color:var(--accent-gold-light);">${r.credits || 4}</td>
        <td>${marksBar(marks)}</td>
        <td style="text-align:center;"></td>
        <td style="text-align:center;"><span class="grade-pill ${gradeToCss(r.grade)}">${r.grade || "—"}</span></td>
        <td style="text-align:center;">
          <span class="status-pill ${isPass ? "pass" : "fail"}">
            <span class="status-indicator-dot"></span>${status}
          </span>
        </td>
        <td style="text-align:right;font-family:'Space Mono',monospace;font-size:0.82rem;color:var(--text-muted);">${date}</td>
      </tr>`;
  });

  tbody.innerHTML = html;

  // Animate progress bars after paint
  requestAnimationFrame(() => {
    document.querySelectorAll(".marks-bar-fill").forEach((bar) => {
      bar.style.width = bar.dataset.pct + "%";
    });
  });
}

/* =========================================================
   MAIN — DOMContentLoaded
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {

  // Boot particles on every page
  initParticles();

  /* ── LOGIN PAGE ─────────────────────────────────────────── */
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const usn  = document.getElementById("usn").value.trim().toUpperCase();
      const dept = document.getElementById("dept").value.trim().toUpperCase();
      const sem  = parseInt(document.getElementById("sem").value.trim(), 10);
      const btn  = document.getElementById("submitBtn");

      if (!usn || !dept || isNaN(sem) || sem < 1 || sem > 8) {
        showToast("Please fill in all fields correctly.", "error");
        return;
      }

      // Loading state
      const originalBtnHTML = btn.innerHTML;
      btn.disabled = true;
      btn.style.opacity = "0.75";
      btn.innerHTML = `
        <span>Verifying…</span>
        <svg class="spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <path d="M21 12a9 9 0 1 1-6.219-8.56"></path>
        </svg>`;

      const restoreBtn = () => {
        btn.disabled = false;
        btn.style.opacity = "1";
        btn.innerHTML = originalBtnHTML;
      };

      fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usn, department: dept, semester: sem }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (!data.success) {
            showToast("Invalid credentials. Check USN, Department & Semester.", "error");
            restoreBtn();
            return;
          }

          localStorage.setItem("student_token", data.token);localStorage.setItem("student_id",   data.student_id);
          localStorage.setItem("student_name", data.name || "Student");
          localStorage.setItem("student_usn",  usn);
          localStorage.setItem("student_dept", dept);
          localStorage.setItem("student_sem",  sem);

          showToast("Authentication successful! Redirecting…", "success");
          setTimeout(() => { window.location.href = "dashboard.html"; }, 700);
        })
        .catch((err) => {
          console.error(err);
          showToast("Cannot reach the server. Is the backend running?", "error");
          restoreBtn();
        });
    });
  }

  /* ── DASHBOARD PAGE ─────────────────────────────────────── */
  const resultTable = document.getElementById("resultTable");
  if (!resultTable) return;

  const student_token = localStorage.getItem("student_token");

if (!student_token) {
  window.location.href = "index.html";
  return;
}

  // Populate profile banner
  const name = localStorage.getItem("student_name") || "Student";
  const usn  = localStorage.getItem("student_usn")  || "—";
  const dept = localStorage.getItem("student_dept")  || "—";
  const sem  = localStorage.getItem("student_sem")   || "—";

  const setEl = (id, txt) => { const el = document.getElementById(id); if (el) el.innerText = txt; };

  setEl("studentName", name);
  setEl("studentUSN",  usn);
  setEl("studentDept", dept);
  setEl("studentSem",  `Semester ${sem}`);

  const avatar = document.getElementById("studentAvatar");
  if (avatar) avatar.innerText = name.charAt(0).toUpperCase();

  // Live search
  let allResults = [];

  const searchInput = document.getElementById("courseSearch");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase().trim();
      renderTable(
        q ? allResults.filter(r =>
          r.course_code.toLowerCase().includes(q) ||
          r.course_name.toLowerCase().includes(q)
        ) : allResults
      );
    });
  }

  // Fetch results
  fetch("/student-result", {
  headers: {
    Authorization: `Bearer ${localStorage.getItem("student_token")}`
  }
})
    .then((res) => res.json())
    .then((data) => {
      if (!data.data || data.data.length === 0) {
        resultTable.innerHTML = `
          <tr>
            <td colspan="8" class="empty-state-cell">
              <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <p class="empty-title">No Results Published Yet</p>
              <p class="empty-subtitle">Results for this semester have not been declared by the examination branch.</p>
            </td>
          </tr>`;
        return;
      }

      allResults = data.data;

      let totalMarks   = 0;
      let passed       = 0;
      let failed       = 0;
      let totalCredits = 0;
      let earnedPoints = 0;
      let creditsEarned = 0;

      allResults.forEach((r) => {
        const marks   = Number(r.marks_obtained);
        const credits = Number(r.credits) || 4;
        const gp      = gradeToPoint(r.grade);

        totalMarks   += marks;
        totalCredits += credits;
        earnedPoints += gp * credits;
        if (marks >= 40) { passed++; creditsEarned += credits; }
        else              { failed++; }
      });

      const n          = allResults.length;
      const percentage = n > 0 ? (totalMarks / (n * 100)) * 100 : 0;
      const gpa        = totalCredits > 0 ? earnedPoints / totalCredits : 0;
      const overallPass = failed === 0;

      // Animate KPI counters
      animateCounter("totalSubjects",  n,          false);
      animateCounter("passedSubjects", passed,     false);
      animateCounter("failedSubjects", failed,     false);
      animateCounter("gpa",            gpa,        true);
      animateCounter("percentage",     percentage, true, "%");

      // GPA ring animation
      setTimeout(() => updateGpaRing(gpa), 200);

      // Render table
      renderTable(allResults);

      // Show summary strip
      const summary = document.getElementById("resultSummaryCard");
      if (summary) {
        summary.style.display = "flex";
        setEl("totalMarksDisplay",  totalMarks);
        setEl("maxMarksDisplay",    n * 100);
        setEl("totalCreditsDisplay", totalCredits);
        setEl("creditsEarnedDisplay", creditsEarned);

        const badge = document.getElementById("overallResultBadge");
        if (badge) {
          badge.textContent = overallPass ? "RESULT: PASS" : "RESULT: FAIL";
          badge.className   = `overall-result-badge ${overallPass ? "pass" : "fail"}`;
        }
      }

      showToast("Academic record loaded successfully.", "info");
    })
    .catch((err) => {
      console.error(err);
      showToast("Error loading results. Is the backend online?", "error");
    });

  /* ── LOGOUT ─────────────────────────────────────────────── */
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.clear();
      showToast("Signing out…", "info");
      setTimeout(() => { window.location.href = "index.html"; }, 400);
    });
  }

  /* ── PRINT ──────────────────────────────────────────────── */
  const downloadBtn = document.getElementById("downloadBtn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      showToast("Preparing official grade card for print…", "info");
      setTimeout(() => window.print(), 350);
    });
  }
});
/* ============================================================
   PRINT GRADE CARD
   ============================================================ */

const gradeCardPrintButton = document.getElementById("downloadBtn");
if (gradeCardPrintButton) {
  gradeCardPrintButton.addEventListener("click", function () {

    // Student details
    const name = document.getElementById("studentName")?.textContent || "---";
    const usn = document.getElementById("studentUSN")?.textContent || "---";
    const dept = document.getElementById("studentDept")?.textContent || "---";
    const semester = document.getElementById("studentSem")?.textContent || "---";

    document.getElementById("printName").textContent = name;
    document.getElementById("printUSN").textContent = usn;
    document.getElementById("printDepartment").textContent = dept;
    document.getElementById("printSemester").textContent = semester;

    document.getElementById("printAvatar").textContent =
        name.trim().charAt(0).toUpperCase();


    // Summary information
    document.getElementById("printTotalCourses").textContent =
        document.getElementById("totalSubjects")?.textContent || "0";

    document.getElementById("printPassed").textContent =
        document.getElementById("passedSubjects")?.textContent || "0";

    document.getElementById("printBacklogs").textContent =
        document.getElementById("failedSubjects")?.textContent || "0";

    document.getElementById("printSGPA").textContent =
        document.getElementById("gpa")?.textContent || "0.00";

    document.getElementById("printPercentage").textContent =
        document.getElementById("percentage")?.textContent || "0.00%";


    // Marks summary
    document.getElementById("printTotalMarks").textContent =
        document.getElementById("totalMarksDisplay")?.textContent || "0";

    document.getElementById("printMaxMarks").textContent =
        document.getElementById("maxMarksDisplay")?.textContent || "0";

    document.getElementById("printTotalCredits").textContent =
        document.getElementById("totalCreditsDisplay")?.textContent || "0";

    document.getElementById("printCreditsEarned").textContent =
        document.getElementById("creditsEarnedDisplay")?.textContent || "0";

    document.getElementById("printResult").textContent =
        document.getElementById("overallResultBadge")?.textContent || "PASS";


    /* ========================================================
       COPY COURSE DATA
       ======================================================== */

    const sourceRows =
        document.querySelectorAll("#resultTable tr");

    const printTable =
        document.getElementById("printCourseTable");

    printTable.innerHTML = "";


    sourceRows.forEach(row => {

        const cells = row.querySelectorAll("td");

        if (cells.length < 4) {
            return;
        }


        const courseCode =
            cells[0]?.innerText.trim() || "";

        const courseName =
            cells[1]?.innerText.trim() || "";

        const credits =
            cells[2]?.innerText.trim() || "";

        const marks =
            cells[3]?.innerText.trim() || "";

        const grade =
            cells[5]?.innerText.trim() || "";


        /* Grade point */

        let gradePoint = "0";

        switch (grade.toUpperCase()) {

            case "O":
                gradePoint = "10";
                break;

            case "A+":
                gradePoint = "9";
                break;

            case "A":
                gradePoint = "8";
                break;

            case "B+":
                gradePoint = "7";
                break;

            case "B":
                gradePoint = "7";
                break;

            case "C":
                gradePoint = "6";
                break;

            case "P":
                gradePoint = "5";
                break;

            case "F":
                gradePoint = "0";
                break;
        }


        const newRow =
            document.createElement("tr");


        newRow.innerHTML = `
            <td>${courseCode}</td>
            <td>${courseName}</td>
            <td>${credits}</td>
            <td>${marks}</td>
            <td>${grade}</td>
            <td>${gradePoint}</td>
        `;


        printTable.appendChild(newRow);

    });


    /* Open print dialog */

    setTimeout(() => {
        window.print();
    }, 300);

  });
}