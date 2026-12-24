let startTime = 0;
let elapsedTime = 0;
let timer = null;
let running = false;

const clock = document.getElementById("clock");
const today = document.getElementById("today");
const timeDisplay = document.getElementById("time");
const distanceDisplay = document.getElementById("distance");
const metersDisplay = document.getElementById("meters");
const speedInput = document.getElementById("speed");
const statusDisplay = document.getElementById("status");

function formatTime(seconds) {
  seconds = Math.floor(seconds);
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

// Đồng hồ thực tế
function updateClock() {
  const now = new Date();

  clock.textContent = now.toLocaleTimeString("vi-VN", {
    hour12: false,
  });

  today.textContent = now.toLocaleDateString("vi-VN");
}

// Tính toán hành trình
function updateDisplay() {
  const seconds = elapsedTime / 1000;
  const speed = Number(speedInput.value);

  const safeSpeed = Number.isFinite(speed) && speed >= 0 ? speed : 0;

  const distance = (safeSpeed * seconds) / 3600;

  timeDisplay.textContent = formatTime(seconds);
  distanceDisplay.textContent = distance.toFixed(3) + " km";

  metersDisplay.textContent = (distance * 1000).toFixed(1) + " mét";

  document.getElementById("calculation").textContent =
    `S = ${safeSpeed} × ${seconds.toFixed(1)} / 3600 = ${distance.toFixed(3)} km`;
}

// Cập nhật dữ liệu
function tick() {
  elapsedTime = performance.now() - startTime;
  updateDisplay();
}

// Bắt đầu
function start() {
  if (running) return;

  const speed = Number(speedInput.value);

  if (!Number.isFinite(speed) || speed < 0 || speed > 1000) {
    alert("Vui lòng nhập vận tốc từ 0 đến 1000 km/h.");
    return;
  }

  running = true;
  startTime = performance.now() - elapsedTime;

  timer = setInterval(tick, 100);

  statusDisplay.textContent = "Đang di chuyển";
  document.getElementById("startBtn").disabled = true;
  document.getElementById("pauseBtn").disabled = false;
  speedInput.disabled = true;
}

// Tạm dừng
function pause() {
  if (!running) return;

  tick();
  clearInterval(timer);
  running = false;

  statusDisplay.textContent = "Đã tạm dừng";
  document.getElementById("startBtn").disabled = false;
  document.getElementById("pauseBtn").disabled = true;
  speedInput.disabled = false;
}

// Đặt lại
function reset() {
  clearInterval(timer);

  elapsedTime = 0;
  startTime = 0;
  running = false;

  updateDisplay();

  statusDisplay.textContent = "Chưa bắt đầu";
  document.getElementById("startBtn").disabled = false;
  document.getElementById("pauseBtn").disabled = true;
  speedInput.disabled = false;
}

document.getElementById("startBtn").addEventListener("click", start);
document.getElementById("pauseBtn").addEventListener("click", pause);
document.getElementById("resetBtn").addEventListener("click", reset);

speedInput.addEventListener("input", updateDisplay);

updateClock();
updateDisplay();
setInterval(updateClock, 1000);
