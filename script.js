// 訓練用デモ：カウントダウン（実害なし / 支払い誘導なし）
const totalSeconds = 1 * 60 * 60 + 23 * 60 + 59; // 01:23:59
let remaining = totalSeconds;

const timerEl = document.getElementById("timer");
const barEl = document.getElementById("bar");

function pad2(n) {
  return String(n).padStart(2, "0");
}

function render() {
  const h = Math.floor(remaining / 3600);
  const m = Math.floor((remaining % 3600) / 60);
  const s = remaining % 60;

  timerEl.textContent = `${pad2(h)}:${pad2(m)}:${pad2(s)}`;

  const pct = (remaining / totalSeconds) * 100;
  barEl.style.width = `${pct}%`;
}

render();

const tick = setInterval(() => {
  remaining = Math.max(0, remaining - 1);
  render();
  if (remaining === 0) clearInterval(tick);
}, 1000);

// Escで閉じる（デモ）
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelector(".laptop").style.display = "none";
  }
  // Fで全画面切替（任意）
  if (e.key.toLowerCase() === "f") {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }
});
