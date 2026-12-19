/* Cheatsheets page: a gallery of one-page summaries, each opened as a
   multi-column sheet of coloured boxes that can be printed or saved as PDF. */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const SHEETS = window.CHEATSHEETS || [];
  const md = window.renderMarkdown;

  const EXAM = SHEETS.filter((s) => s.exam);
  const TOPIC = SHEETS.filter((s) => !s.exam);
  const weeksLabel = (s) => (s.weeks.length > 6 ? "weeks " + s.weeks[0] + "–" + s.weeks[s.weeks.length - 1] : (s.weeks.length > 1 ? "weeks " : "week ") + s.weeks.join(", "));
  const tile = (s) => `
      <button class="sheet-tile c-${esc(s.color)}" data-id="${esc(s.id)}">
        <span class="bar"></span>
        <span class="t">${esc(s.title)}</span>
        <span class="s">${esc(s.subtitle)}</span>
        <span class="m">${s.boxes.length} boxes · ${weeksLabel(s)}</span>
      </button>`;

  function gallery() {
    $("sheet-view").hidden = true;
    $("sheet-gallery").hidden = false;
    $("sheet-gallery").innerHTML =
      (EXAM.length ? `<div class="gal-head"><h3>Final exam revision</h3>
        <p>Cross-week summaries of everything from weeks 1–10. Start with the revision map, finish with the top mistakes.</p>
        <button class="btn primary" id="sheet-pack">Open all ${EXAM.length} as one printable pack</button></div>
        <div class="sheet-grid exam-grid">${EXAM.map(tile).join("")}</div>` : "") +
      `<div class="gal-head"><h3>Topic cheatsheets</h3><p>One topic per sheet.</p></div>
       <div class="sheet-grid">${TOPIC.map(tile).join("")}</div>`;
    const pack = $("sheet-pack");
    if (pack) pack.addEventListener("click", openPack);
  }

  const sheetBody = (s) => `
      <header class="sheet-head">
        <h2>${esc(s.title)}</h2>
        <p>${esc(s.subtitle)}</p>
      </header>
      <div class="sheet-cols">
        ${s.boxes.map((b) => `<section class="sbox"><h4>${esc(b.title)}</h4><div class="sbody">${md(b.md)}</div></section>`).join("")}
      </div>
      <p class="sheet-foot">Notre cahier de français · from weekend class notes (${weeksLabel(s)})</p>`;

  function openPack() {
    $("sheet-gallery").hidden = true;
    $("sheet-view").hidden = false;
    $("sheet-view").className = "sheet pack";
    $("sheet-view").innerHTML = `
      <div class="sheet-actions">
        <button class="btn ghost" id="sheet-back">← All cheatsheets</button>
        <button class="btn primary" id="sheet-print">Print / save the pack as PDF</button>
      </div>
      ${EXAM.map((s) => `<div class="pack-page c-${esc(s.color)}">${sheetBody(s)}</div>`).join("")}`;
    $("sheet-back").addEventListener("click", () => { history.replaceState(null, "", "#sheets"); gallery(); window.scrollTo({ top: 0 }); });
    $("sheet-print").addEventListener("click", () => window.print());
    history.replaceState(null, "", "#sheets/exam-pack");
    window.scrollTo({ top: 0 });
  }

  function open(id) {
    if (id === "exam-pack") return openPack();
    const s = SHEETS.find((x) => x.id === id);
    if (!s) return gallery();
    $("sheet-gallery").hidden = true;
    $("sheet-view").hidden = false;
    $("sheet-view").className = "sheet c-" + s.color;
    $("sheet-view").innerHTML = `
      <div class="sheet-actions">
        <button class="btn ghost" id="sheet-back">← All cheatsheets</button>
        <button class="btn primary" id="sheet-print">Print / save as PDF</button>
      </div>
      ${sheetBody(s)}`;
    $("sheet-back").addEventListener("click", () => { history.replaceState(null, "", "#sheets"); gallery(); window.scrollTo({ top: 0 }); });
    $("sheet-print").addEventListener("click", () => window.print());
    history.replaceState(null, "", "#sheets/" + s.id);
    window.scrollTo({ top: 0 });
  }

  $("sheet-gallery").addEventListener("click", (e) => {
    const b = e.target.closest(".sheet-tile");
    if (b) open(b.dataset.id);
  });

  const route = () => {
    const m = location.hash.match(/^#sheets\/(.+)$/);
    if (m) open(decodeURIComponent(m[1]));
    else if (location.hash === "#sheets") gallery();
  };
  gallery();
  route();
  window.addEventListener("hashchange", route);
})();
