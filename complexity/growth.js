import { models } from "./model.js";

// Each axis is logarithmic so small and large contest constraints share a plot.
export function drawGrowth(canvas, { n, cases, seconds, rate }) {
  const context = canvas.getContext("2d");
  const width = canvas.clientWidth;
  if (!width) return;
  const scale = window.devicePixelRatio || 1;
  canvas.width = width * scale;
  canvas.height = 168 * scale;
  context.scale(scale, scale);
  const budget = Math.log10(seconds * rate * 1e6);
  const maxLog = Math.max(12, budget + 2);
  const x = value => 37 + (width - 47) * Math.log10(value / 2) / Math.log10(5e8);
  const y = log => 144 - 132 * log / maxLog;
  const colors = ["#627581", "#007969", "#4661aa", "#93569c", "#ad5421", "#903946", "#483b73", "#cd7100"];
  context.font = "11px system-ui";
  context.lineWidth = 1;
  context.textAlign = "right";
  for (let power = 0; power <= maxLog; power += 3) {
    context.fillStyle = "#576963";
    context.fillText(power ? "1e" + power : "1", 32, y(power) + 4);
    context.fillStyle = "#e1e8e6";
    context.fillRect(37, y(power), width - 47, 1);
  }
  context.textAlign = "center";
  for (const value of [2, 100, 1e4, 1e6, 1e8]) {
    context.fillStyle = "#576963";
    context.fillText(value < 1000 ? value : "1e" + Math.log10(value), x(value), 161);
  }
  context.save();
  context.beginPath();
  context.rect(37, 10, width - 47, 135);
  context.clip();
  for (const [index, [, , growth]] of models.entries()) {
    context.beginPath();
    context.strokeStyle = colors[index];
    context.lineWidth = 2;
    for (let i = 0; i <= 300; i++) {
      const value = 2 * (5e8 ** (i / 300));
      const work = growth(value) + Math.log10(cases);
      context.lineTo(x(value), y(work));
      if (work > maxLog) break;
    }
    context.stroke();
  }
  context.restore();
  context.fillStyle = "#163b32";
  context.fillRect(x(n), 10, 1.5, 135);
  context.setLineDash([4, 3]);
  context.strokeStyle = "#163b32";
  context.beginPath();
  context.moveTo(37, y(budget));
  context.lineTo(width - 10, y(budget));
  context.stroke();
  canvas.parentElement.querySelectorAll(".sim-row strong").forEach((label, i) => {
    label.style.borderLeft = "3px solid " + colors[i];
    label.style.paddingLeft = "5px";
  });
}
