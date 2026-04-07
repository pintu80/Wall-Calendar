
// ─── DATA ──────────────────────────────────────
const MONTHS = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];
  
  const MONTH_SCENES = [
    "🏔️","🌸","🌷","🌿","🌺","🏖️","☀️","🌊","🍂","🍁","❄️","🎄"
  ];
  
  const MONTH_BADGES = [
    "Winter","Spring","Spring","Spring","Summer","Summer",
    "Summer","Summer","Autumn","Autumn","Winter","Winter"
  ];
  
  const MONTH_GRADIENTS = [
    "linear-gradient(135deg, #1a1a2e 0%, #16213e 45%, #0f3460 75%, #533483 100%)",
    "linear-gradient(135deg, #2d6a4f 0%, #40916c 55%, #95d5b2 100%)",
    "linear-gradient(135deg, #f77f00 0%, #fcbf49 55%, #eae2b7 100%)",
    "linear-gradient(135deg, #118ab2 0%, #06d6a0 55%, #caffbf 100%)",
    "linear-gradient(135deg, #6a0572 0%, #ab83a1 55%, #ffcad4 100%)",
    "linear-gradient(135deg, #0077b6 0%, #00b4d8 55%, #90e0ef 100%)",
    "linear-gradient(135deg, #d62828 0%, #f77f00 55%, #fcbf49 100%)",
    "linear-gradient(135deg, #264653 0%, #2a9d8f 55%, #e9c46a 100%)",
    "linear-gradient(135deg, #774936 0%, #c9ada7 55%, #f2e9e4 100%)",
    "linear-gradient(135deg, #6d2d2d 0%, #c44d2f 55%, #f4a261 100%)",
    "linear-gradient(135deg, #023e8a 0%, #0077b6 55%, #90e0ef 100%)",
    "linear-gradient(135deg, #1b263b 0%, #415a77 55%, #e0fbfc 100%)"
  ];
  
  const SHAPE_COLORS = [
    ["#7b68ee","#4169e1"],["#ff69b4","#da70d6"],["#ffa500","#ff6347"],
    ["#00ced1","#3cb371"],["#da70d6","#ff69b4"],["#87ceeb","#00bfff"],
    ["#ffd700","#ff8c00"],["#20b2aa","#ffd700"],["#cd853f","#daa520"],
    ["#ff6347","#ff8c00"],["#add8e6","#87ceeb"],["#b0c4de","#e0e8f0"]
  ];
  
  const HOLIDAYS = {
    "1-1":  "New Year's Day",
    "1-26": "Republic Day",
    "3-8":  "Women's Day",
    "4-14": "Ambedkar Jayanti",
    "8-15": "Independence Day",
    "10-2": "Gandhi Jayanti",
    "11-1": "All Saints Day",
    "12-25":"Christmas Day"
  };
  
  const DAY_LABELS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  
  // ─── STATE ─────────────────────────────────────
  const today   = new Date();
  let curYear   = today.getFullYear();
  let curMonth  = today.getMonth();
  let rangeStart = null;   // "YYYY-M-D" string
  let rangeEnd   = null;
  let notes      = {};     // { "YYYY-M-D": "text" }
  let activeDay  = null;
  let isDark     = false;
  
  // ─── HELPERS ───────────────────────────────────
  function dateKey(year, month, day) {
    return `${year}-${month + 1}-${day}`;
  }
  
  function parseKey(key) {
    const [y, m, d] = key.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  
  function formatKey(key) {
    const [y, m, d] = key.split("-");
    return `${d}/${m}/${y}`;
  }
  
  function getDaysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
  }
  
  function getFirstDay(year, month) {
    return new Date(year, month, 1).getDay();
  }
  
  // ─── DOM REFERENCES ────────────────────────────
  const heroBg     = document.getElementById("heroBg");
  const heroScene  = document.getElementById("heroScene");
  const heroShapes = document.getElementById("heroShapes");
  const heroYr     = document.getElementById("heroYr");
  const heroMonth  = document.getElementById("heroMonth");
  const heroBadge  = document.getElementById("heroBadge");
  const spiralsCon = document.getElementById("spirals");
  const dayHeaders = document.getElementById("dayHeaders");
  const daysGrid   = document.getElementById("daysGrid");
  const noteArea   = document.getElementById("noteArea");
  const snList     = document.getElementById("snList");
  const rangeBar   = document.getElementById("rangeBar");
  const gridSec    = document.querySelector(".grid-sec");
  const themeBtn   = document.getElementById("themeBtn");
  
  // ─── BUILD SPIRALS ─────────────────────────────
  function buildSpirals() {
    spiralsCon.innerHTML = "";
    for (let i = 0; i < 14; i++) {
      const s = document.createElement("div");
      s.className = "spiral";
      spiralsCon.appendChild(s);
    }
  }
  
  // ─── HERO SECTION ──────────────────────────────
  function updateHero() {
    heroBg.style.background = MONTH_GRADIENTS[curMonth];
    heroScene.textContent   = MONTH_SCENES[curMonth];
    heroYr.textContent      = curYear;
    heroMonth.textContent   = MONTHS[curMonth];
    heroBadge.textContent   = MONTH_BADGES[curMonth];
  
    // Floating background shapes
    heroShapes.innerHTML = "";
    const colors = SHAPE_COLORS[curMonth];
    for (let i = 0; i < 5; i++) {
      const el = document.createElement("div");
      el.className = "hero-shape";
      const size = 40 + Math.random() * 80;
      el.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${Math.random() * 90}%;
        top: ${60 + Math.random() * 40}%;
        background: ${colors[i % colors.length]};
        animation-duration: ${6 + Math.random() * 8}s;
        animation-delay: ${-Math.random() * 6}s;
      `;
      heroShapes.appendChild(el);
    }
  }
  
  // ─── DAY HEADERS ───────────────────────────────
  function buildDayHeaders() {
    dayHeaders.innerHTML = "";
    DAY_LABELS.forEach(d => {
      const el = document.createElement("div");
      el.className = "day-header";
      el.textContent = d;
      dayHeaders.appendChild(el);
    });
  }
  
  // ─── DAYS GRID ─────────────────────────────────
  function buildGrid() {
    daysGrid.innerHTML = "";
    const dim   = getDaysInMonth(curYear, curMonth);
    const fd    = getFirstDay(curYear, curMonth);
    const total = Math.ceil((fd + dim) / 7) * 7;
  
    for (let i = 0; i < total; i++) {
      const day = i - fd + 1;
      const cell = document.createElement("div");
  
      if (day < 1 || day > dim) {
        cell.className = "day-cell empty";
        daysGrid.appendChild(cell);
        continue;
      }
  
      const key     = dateKey(curYear, curMonth, day);
      const hkey    = `${curMonth + 1}-${day}`;
      const holiday = HOLIDAYS[hkey];
      const dayOfWeek = (fd + day - 1) % 7;
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
  
      const isToday = (
        day === today.getDate() &&
        curMonth === today.getMonth() &&
        curYear === today.getFullYear()
      );
  
      const isRS = key === rangeStart;
      const isRE = key === rangeEnd;
      let inRange = false;
  
      if (rangeStart && rangeEnd && !isRS && !isRE) {
        const d = new Date(curYear, curMonth, day);
        const s = parseKey(rangeStart);
        const e = parseKey(rangeEnd);
        if (d > s && d < e) inRange = true;
      }
  
      let cls = "day-cell";
      if (isWeekend)  cls += " weekend";
      if (isToday)    cls += " today";
      if (isRS)       cls += " range-start";
      if (isRE)       cls += " range-end";
      if (inRange)    cls += " in-range";
      if (notes[key]) cls += " has-note";
      if (holiday)    cls += " holiday";
  
      cell.className   = cls;
      cell.textContent = day;
      cell.dataset.key = key;
      cell.dataset.day = day;
  
      if (holiday) {
        const dot = document.createElement("span");
        dot.className   = "holiday-dot";
        dot.textContent = "◆";
        cell.appendChild(dot);
  
        const tip = document.createElement("div");
        tip.className   = "holiday-tip";
        tip.textContent = holiday;
        cell.appendChild(tip);
      }
  
      cell.addEventListener("click", () => handleDayClick(day, key));
      daysGrid.appendChild(cell);
    }
  }
  
  // ─── DAY CLICK HANDLER ─────────────────────────
  function handleDayClick(day, key) {
    if (!rangeStart || (rangeStart && rangeEnd)) {
      rangeStart = key;
      rangeEnd   = null;
    } else {
      const s = parseKey(rangeStart);
      const c = new Date(curYear, curMonth, day);
      if (c < s) {
        rangeEnd   = rangeStart;
        rangeStart = key;
      } else {
        rangeEnd = key;
      }
    }
  
    activeDay = key;
    render();
  
    // Auto-focus textarea after render
    setTimeout(() => {
      const ta = document.getElementById("noteTextarea");
      if (ta) ta.focus();
    }, 80);
  }
  
  // ─── NOTES PANEL ───────────────────────────────
  function renderNotes() {
    noteArea.innerHTML = "";
  
    if (activeDay) {
      const label = document.createElement("div");
      label.className   = "note-day-label";
      label.textContent = formatKey(activeDay);
      noteArea.appendChild(label);
  
      const ta = document.createElement("textarea");
      ta.className   = "note-textarea";
      ta.id          = "noteTextarea";
      ta.placeholder = "Write your note here…";
      ta.value       = notes[activeDay] || "";
      noteArea.appendChild(ta);
  
      const btn = document.createElement("button");
      btn.className   = "note-save-btn";
      btn.textContent = "Save Note";
      btn.addEventListener("click", () => {
        const val = ta.value.trim();
        if (val) {
          notes[activeDay] = val;
        } else {
          delete notes[activeDay];
        }
        render();
      });
      noteArea.appendChild(btn);
    } else {
      const ph = document.createElement("p");
      ph.className   = "note-placeholder";
      ph.textContent = "Click any date to add a note, or tap two dates to select a range.";
      noteArea.appendChild(ph);
    }
  
    // Saved notes for current month
    snList.innerHTML = "";
    const monthNotes = Object.entries(notes)
      .filter(([k, v]) => v && k.startsWith(`${curYear}-${curMonth + 1}-`))
      .sort((a, b) => {
        const da = parseInt(a[0].split("-")[2]);
        const db = parseInt(b[0].split("-")[2]);
        return da - db;
      });
  
    monthNotes.forEach(([key, val]) => {
      const item = document.createElement("div");
      item.className = "saved-note-item";
  
      const dateEl = document.createElement("div");
      dateEl.className   = "saved-note-date";
      dateEl.textContent = formatKey(key);
      item.appendChild(dateEl);
  
      const text = document.createElement("div");
      text.textContent = val.length > 60 ? val.slice(0, 60) + "…" : val;
      item.appendChild(text);
  
      item.addEventListener("click", () => {
        activeDay = key;
        render();
        setTimeout(() => {
          const ta = document.getElementById("noteTextarea");
          if (ta) ta.focus();
        }, 80);
      });
  
      snList.appendChild(item);
    });
  }
  
  // ─── RANGE BAR ─────────────────────────────────
  function renderRangeBar() {
    if (rangeStart && rangeEnd) {
      const diff = Math.round(
        (parseKey(rangeEnd) - parseKey(rangeStart)) / 86400000
      );
      rangeBar.innerHTML = `
        📅 <strong>${formatKey(rangeStart)}</strong>
        &rarr;
        <strong>${formatKey(rangeEnd)}</strong>
        &nbsp;·&nbsp; ${diff} day${diff !== 1 ? "s" : ""} selected
        <span class="range-clear" id="rangeClear" title="Clear selection">✕</span>
      `;
      rangeBar.classList.add("visible");
      document.getElementById("rangeClear").addEventListener("click", () => {
        rangeStart = null;
        rangeEnd   = null;
        render();
      });
    } else {
      rangeBar.classList.remove("visible");
      rangeBar.innerHTML = "";
    }
  }
  
  // ─── MONTH NAVIGATION ──────────────────────────
  function changeMonth(dir, animClass) {
    gridSec.classList.add(animClass);
    setTimeout(() => {
      curMonth += dir;
      if (curMonth > 11) { curMonth = 0; curYear++; }
      if (curMonth < 0)  { curMonth = 11; curYear--; }
      rangeStart = null;
      rangeEnd   = null;
      activeDay  = null;
      gridSec.classList.remove(animClass);
      render();
    }, 220);
  }
  
  // ─── THEME TOGGLE ──────────────────────────────
  function toggleTheme() {
    isDark = !isDark;
    document.body.classList.toggle("dark", isDark);
    themeBtn.textContent = isDark ? "☀️" : "🌙";
  }
  
  // ─── MASTER RENDER ─────────────────────────────
  function render() {
    updateHero();
    buildGrid();
    renderNotes();
    renderRangeBar();
  }
  
  // ─── EVENT LISTENERS ───────────────────────────
  document.getElementById("prevBtn").addEventListener("click", () => {
    changeMonth(-1, "animating-prev");
  });
  
  document.getElementById("nextBtn").addEventListener("click", () => {
    changeMonth(1, "animating");
  });
  
  document.getElementById("todayBtn").addEventListener("click", () => {
    curYear  = today.getFullYear();
    curMonth = today.getMonth();
    rangeStart = null;
    rangeEnd   = null;
    activeDay  = null;
    render();
  });
  
  themeBtn.addEventListener("click", toggleTheme);
  
  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft")  changeMonth(-1, "animating-prev");
    if (e.key === "ArrowRight") changeMonth(1, "animating");
  });
  
  // ─── INIT ──────────────────────────────────────
  buildSpirals();
  buildDayHeaders();
  render();