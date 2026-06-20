// Tap switcher
function switchTab(tab) {
  document.querySelectorAll(".tab").forEach((t, i) => {
    t.classList.toggle(
      "active",
      (i === 0 && tab === "countdown") || (i === 1 && tab === "stopwatch"),
    );
  });
  document
    .getElementById("countdown")
    .classList.toggle("active", tab === "countdown");
  document
    .getElementById("stopwatch")
    .classList.toggle("active", tab === "stopwatch");
}

// countdown timer
let cdInterval = null;
let cdTotal = 0;
let cdRemaining = 0;
let cdRunning = false;

function cdGetInput() {
  const h = parseInt(document.getElementById("cd-h").value) || 0;
  const m = parseInt(document.getElementById("cd-m").value) || 0;
  const s = parseInt(document.getElementById("cd-s").value) || 0;
  return h * 3600 + m * 60 + s;
}

function cdFormat(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
}

function cdStart() {
  const btn = document.getElementById("cd-start-btn");

  // first time hitting the start
  if (!cdRunning && cdRemaining === 0) {
    cdTotal = cdGetInput();
    if (cdTotal === 0) return;
    cdRemaining = cdTotal;
    document.getElementById("cd-time").textContent = cdFormat(cdRemaining);
  }
  // if already running u can pause it
  if (cdRunning) {
    clearInterval(cdInterval);
    cdRunning = false;
    btn.textContent = "Resume";
    btn.className = "";
    return;
  }
  // start resume
  cdRunning = true;
  btn.textContent = "pause";
  btn.className = "pause";

  cdInterval = setInterval(() => {
    cdRemaining--;
    const timeEl = document.getElementById("cd-time");
    const bar = document.getElementById("cd-bar");
    const pct = (cdRemaining / cdTotal) * 100;

    timeEl.textContent = cdFormat(cdRemaining);
    bar.style.width = pct + "%";

    // Turn to red when under 20%
    if (pct <= 20) {
      timeEl.classList.add("danger");
      bar.classList.add("danger");
    } else {
      timeEl.classList.remove("danger");
      bar.classList.remove("danger");
    }

    // done
    if (cdRemaining <= 0) {
      clearInterval(cdInterval);
      cdRunning = false;
      cdRemaining = 0;
      timeEl.textContent = "00:00:00";
      bar.style.width = "0%";
      btn.textContent = "Start";
      btn.className = "Primary";
      document.getElementById("cd-done").textContent = "Time's up";
    }
  }, 1000);
}

function cdReset() {
  clearInterval(cdInterval);
  cdRunning = false;
  cdRemaining = 0;

  document.getElementById("cd-time").textContent = "00:00:00";
  document.getElementById("cd-done").textContent = "";
  document.getElementById("cd-bar").style.width = "100%";
  document.getElementById("cd-bar").classList.remove("danger");
  document.getElementById("cd-time").classList.remove("danger");

  const btn = document.getElementById("cd-start-btn");
  btn.textContent = "Start";
  btn.className = "primary";
}

// stopwatch
let swInterval = null;
let swMs = 0;
let swRunning = false;
let swLaps = [];
let swLapStart = 0;

function swFormat(ms) {
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 6000);
  const s = Math.floor((ms % 60000) / 1000);
  const msec = ms % 1000;
  return {
    hms: [h, m, s].map((v) => String(v).padStart(2, "0")).join(":"),
    ms: "." + String(msec).padStart(3, "0"),
  };
}

function swRender() {
  const f = swFormat(swMs);
  document.getElementById("sw-time").textContent = f.hms;
  document.getElementById("sw-ms").textContent = f.ms;
}
function swStartPause() {
  const btn = document.getElementById("sw-start-btn");

  if (swRunning) {
    clearInterval(swInterval);
    swRunning = false;
    btn.textContent = "Resume";
    btn.className = "";
    document.getElementById("sw-lap-btn").disabled = true;
  } else {
    const startTime = Date.now() - swMs;
    if (swLapStart === 0) swLapStart = Date.now();

    swRunning = true;
    btn.textContent = "Pause";
    btn.className = "pause";
    document.getElementById("sw-lap-btn").disabled = false;
    document.getElementById("sw-reset-btn").disabled = false;

    swInterval = setInterval(() => {
      swMs = Date.now() - startTime;
      swRender();
    }, 50);
  }
}

function swLap() {
  const lapTime = swMs - swLapStart;

  swLaps.push(lapTime);
  swLapStart = swMs;
  renderLaps();
}
function renderLaps() {
  const container = document.getElementById("sw-laps");

  if (swLaps.length === 0) {
    container.innerHTML = "";
    return;
  }

  const fastest = Math.min(...swLaps);
  const slowest = Math.max(...swLaps);

  let html = '<div class="laps-title">Laps</div>';

  // Show laps newest first
  [...swLaps].reverse().forEach((lapTime, ri) => {
    const i = swLaps.length - 1 - ri;
    const f = swFormat(lapTime);
    let cls = "";
    if (swLaps.length > 1) {
      if (lapTime === fastest) cls = "fastest";
      else if (lapTime === slowest) cls = "slowest";
    }
    html += `
      <div class="lap-item ${cls}">
        <span>Lap ${i + 1}</span>
        <span>${f.hms}${f.ms}</span>
      </div>
    `;
  });

  container.innerHTML = html;
}

function swReset() {
  clearInterval(swInterval);
  swRunning = false;
  swMs = 0;
  swLaps = [];
  swLapStart = 0;
  swRender();
  renderLaps();

  const btn = document.getElementById("sw-start-btn");
  btn.textContent = "Start";
  btn.className = "primary";
  document.getElementById("sw-lap-btn").disabled = true;
  document.getElementById("sw-reset-btn").disabled = true;
}
