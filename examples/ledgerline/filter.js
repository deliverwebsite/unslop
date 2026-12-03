// Choosing an age on the bar filters the table to that age; choosing it again shows everything. No animation: in a
// tool people use every day, the answer should simply be there.
const segments = [...document.querySelectorAll(".seg")];
const rows = [...document.querySelectorAll(".ledger tbody tr")];
const status = document.querySelector(".status");

function show(bucket) {
  for (const seg of segments) seg.setAttribute("aria-pressed", String(seg.dataset.bucket === bucket));
  const visible = rows.filter((row) => !bucket || row.dataset.bucket === bucket);
  for (const row of rows) row.hidden = !visible.includes(row);
  if (!bucket) {
    status.textContent = `Showing all ${rows.length} invoices. Choose an age to filter.`;
    return;
  }
  const label = segments.find((seg) => seg.dataset.bucket === bucket).querySelector(".name").textContent;
  status.textContent = `${label}: ${visible.length} invoice${visible.length === 1 ? "" : "s"}. Choose it again to show all.`;
}

for (const seg of segments) {
  seg.addEventListener("click", () => show(seg.getAttribute("aria-pressed") === "true" ? null : seg.dataset.bucket));
}
