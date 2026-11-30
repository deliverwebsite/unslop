// The hero's one motion: the unread counter drops from 148 to 0 while the brief writes its four lines, each line
// taking away the messages it covers, so the visitor understands four lines replace the whole thread.
// Runs once when the panel is on screen; holds while the pointer is over it; reduced motion shows the end state.
const panel = document.querySelector(".panel");
const lines = [...panel.querySelectorAll(".brief li")];
const count = panel.querySelector(".count");
const label = panel.querySelector(".count-label");
const total = Number(count.textContent);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

const finish = () => {
  count.textContent = "0";
  label.textContent = `unread. ${lines.length} lines read instead.`;
};

// Counts from one value to another over `ms`, easing out, using requestAnimationFrame.
function countTo(from, to, ms) {
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min(1, (now - start) / ms);
    count.textContent = String(Math.round(from + (to - from) * (1 - (1 - t) ** 3)));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

if (reduced) {
  finish();
} else {
  panel.classList.add("is-writing");
  let next = 0;
  let left = total;
  let paused = false;
  let timer = null;

  const step = () => {
    if (paused) return;
    const line = lines[next];
    if (!line) return finish();
    const covered = Number(line.dataset.covers);
    line.classList.add("is-written");
    countTo(left, left - covered, 700);
    left -= covered;
    next += 1;
    timer = setTimeout(step, 1300);
  };

  panel.addEventListener("mouseenter", () => (paused = true));
  panel.addEventListener("mouseleave", () => {
    paused = false;
    clearTimeout(timer);
    timer = setTimeout(step, 600);
  });

  // Start when the panel is visible; stop while it is off screen.
  new IntersectionObserver(([entry]) => {
    clearTimeout(timer);
    if (entry.isIntersecting) timer = setTimeout(step, 600);
  }).observe(panel);
}
