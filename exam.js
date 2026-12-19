/* Exam prep page: the oral exam (VIVA) with model answers, a timer, a random
   question picker and read-aloud, plus the syllabus checklist. */
(function () {
  "use strict";

  const E = window.EXAM;
  const root = document.getElementById("exam-page");
  if (!E || !root) return;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const bold = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const VERBS = window.VERBS || [];
  const SHEETS = window.CHEATSHEETS || [];
  const WEEKS = window.NOTES || [];
  const store = {
    get(k, d) { try { const v = localStorage.getItem("cahier:" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("cahier:" + k, JSON.stringify(v)); } catch (e) { /* storage off */ } }
  };

  /* ---------- read aloud (the browser's own French voice) ---------- */
  const canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  let frVoice = null;
  const pickVoice = () => {
    const vs = canSpeak ? speechSynthesis.getVoices() : [];
    frVoice = vs.find((v) => /^fr[-_]FR/i.test(v.lang)) || vs.find((v) => /^fr/i.test(v.lang)) || null;
  };
  if (canSpeak) { pickVoice(); speechSynthesis.addEventListener("voiceschanged", pickVoice); }
  function say(text, slow) {
    if (!canSpeak) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/[()]/g, ""));
    u.lang = "fr-FR";
    if (frVoice) u.voice = frVoice;
    u.rate = slow ? 0.7 : 0.9;
    speechSynthesis.speak(u);
  }
  const spk = (text) => canSpeak ? `<button type="button" class="spk" data-say="${esc(text)}" title="Listen" aria-label="Listen">🔊</button>` : "";

  /* ---------- page ---------- */
  const total = E.parts.reduce((n, p) => n + p.points, 0);
  const sheetLink = (id) => {
    const s = SHEETS.find((x) => x.id === id);
    return s ? `<a class="chip" href="#sheets/${esc(id)}">🗂️ ${esc(s.title)}</a>` : "";
  };
  const weekLink = (n) => WEEKS.some((w) => w.id === n) ? `<a class="chip" href="#notes/${n}">📒 Week ${n}</a>` : "";
  const verbByInf = (inf) => VERBS.find((v) => v.inf === inf);
  const subj = (v, i) => (i === 0 && v.elide ? "j'" : ["je ", "tu ", "il / elle ", "nous ", "vous ", "ils / elles "][i]);
  const spoken = (v, i) => (i === 0 && v.elide ? "j'" : ["je ", "tu ", "il ", "nous ", "vous ", "ils "][i]) + v.forms[i].split("|")[0];

  function render() {
    root.innerHTML = `
      <h2>Exam prep: the oral exam (VIVA)</h2>
      <p class="lead">Everything for the oral exam in one place: what the teacher will ask, model answers to adapt, a timer, and the syllabus checklist. ${canSpeak ? "Tap 🔊 to hear any line in French, then repeat it out loud." : ""}</p>
      <p class="muted">Model answers use an example student, <b>Arjun</b>. Swap in your own name, city, job and family.</p>

      <nav class="exam-nav">
        <a href="#exam" data-jump="ex-parts">The 3 parts</a>
        <a href="#exam" data-jump="ex-reading">1 · Reading</a>
        <a href="#exam" data-jump="ex-mono">2 · Monologue</a>
        <a href="#exam" data-jump="ex-dia">3 · Dialogues</a>
        <a href="#exam" data-jump="ex-q">Questions</a>
        <a href="#exam" data-jump="ex-verbs">Verbs out loud</a>
        <a href="#exam" data-jump="ex-syl">Syllabus checklist</a>
      </nav>

      <section id="ex-parts">
        <h3>${total} points, 3 parts</h3>
        <div class="points-bar">${E.parts.map((p, i) => `<div class="seg-${i}" style="flex:${p.points}"><b>${esc(p.name)}</b><span>${p.points} pts</span></div>`).join("")}</div>
        <div class="part-cards">${E.parts.map((p, i) => `<div class="part-card seg-${i}"><p class="t">${i + 1}. ${esc(p.name)} <span>${esc(p.en)} · ${p.points} points</span></p><p>${esc(p.text)}</p></div>`).join("")}</div>
        <div class="box"><span class="tag">Also</span>The teacher will ask you to conjugate <strong>2 or 3 verbs</strong> out loud with good pronunciation. See <a href="#exam" data-jump="ex-verbs">Verbs out loud</a>.</div>
      </section>

      <section id="ex-reading">
        <h3>1 · Lecture: reading aloud <span class="pts">5 points</span></h3>
        <ul class="tips">${E.reading.tips.map((t) => `<li>${bold(t)}</li>`).join("")}</ul>
        <p class="label">Practise: listen, then read it yourself</p>
        <ul class="say-list">${E.reading.sentences.map((s) => `<li>${spk(s)}<span>${esc(s)}</span></li>`).join("")}</ul>
      </section>

      <section id="ex-mono">
        <h3>2 · Monologue <span class="pts">7.5 points</span></h3>
        <p>The teacher picks <b>one</b> of these 5 topics. Prepare all five. Aim for 8 to 10 short, correct sentences rather than long ones.</p>
        <div class="draw">
          <button class="btn primary" id="mono-draw">🎲 Draw a topic</button>
          <div class="timer"><span id="mono-time">2:00</span>
            <div class="seg" id="mono-len"><button data-s="60">1 min</button><button data-s="120" class="on">2 min</button><button data-s="180">3 min</button></div>
            <button class="btn ghost small" id="mono-start">Start timer</button>
          </div>
        </div>
        <p class="drawn" id="mono-drawn" hidden></p>
        ${E.monologues.map((m, i) => `
          <details class="xcard" id="mono-${i}">
            <summary><span class="n">${i + 1}</span><span class="fr">${esc(m.fr)}</span><span class="en">${esc(m.en)}</span></summary>
            <div class="xbody">
              <p class="label">Model answer ${spk(m.model.join(" "))}</p>
              <ol class="model">${m.model.map((l) => `<li>${esc(l)} ${spk(l)}</li>`).join("")}</ol>
              <p class="label">Building blocks</p>
              <ul class="phr">${m.phrases.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
              ${m.tip ? `<div class="box"><span class="tag">Tip</span>${esc(m.tip)}</div>` : ""}
              ${m.fr.startsWith("Décrivez") ? sheetLink("prepositions") : ""}
            </div>
          </details>`).join("")}
        <div class="box watch"><span class="tag">Keep in mind</span>Topic 3 is <strong>Racontez votre journée !</strong> (tell me about your day). Rencontrer means "to meet".</div>
      </section>

      <section id="ex-dia">
        <h3>3 · Dialogues <span class="pts">7.5 points</span></h3>
        <p>The teacher plays the other person. Practise your lines: switch on <b>Hide my lines</b>, say your line out loud, then tap it to check.</p>
        <label class="check"><input type="checkbox" id="dia-hide"> Hide my lines</label>
        ${E.dialogues.map((d, i) => `
          <details class="xcard">
            <summary><span class="n">${i + 1}</span><span class="fr">${esc(d.fr)}</span><span class="en">${esc(d.en)} · ${esc(d.lesson)}</span></summary>
            <div class="xbody">
              <div class="dialogue">${d.lines.map(([who, fr, en]) => `
                <div class="line ${who === "V" ? "me" : "them"}">
                  <span class="who">${who === "V" ? "Vous" : "L'autre"}</span>
                  <div class="bubble"><span class="frl">${esc(fr)}</span> ${spk(fr)}<span class="enl">${esc(en)}</span></div>
                </div>`).join("")}</div>
              ${d.phrases ? `<p class="label">Key phrases</p><ul class="phr">${d.phrases.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
            </div>
          </details>`).join("")}
      </section>

      <section id="ex-q">
        <h3>Questions the teacher may ask</h3>
        <div class="asker">
          <button class="btn primary" id="q-ask">🎲 Ask me a question</button>
          <div class="asked" id="q-asked" hidden>
            <p class="question"><span id="q-text"></span> <button type="button" class="spk" id="q-say" title="Listen" ${canSpeak ? "" : "hidden"}>🔊</button></p>
            <p class="muted" id="q-en"></p>
            <button class="btn ghost small" id="q-show">Show a model answer</button>
            <div class="answer" id="q-ans" hidden><p id="q-a"></p><p class="muted" id="q-tip"></p></div>
          </div>
        </div>
        <div class="qlist">${E.questions.map((q) => `
          <details class="qcard">
            <summary>${esc(q.q)} ${spk(q.q)}<span class="en">${esc(q.en)}</span></summary>
            <p class="a">${esc(q.a)} ${spk(q.a)}</p>
            <p class="muted">${esc(q.tip)}</p>
          </details>`).join("")}</div>
        <p class="label">The alphabet ${canSpeak ? "(tap a letter)" : ""}</p>
        <div class="abc">${E.alphabet.map(([l, s]) => `<button type="button" class="letter" data-say="${esc(s)}"><b>${l}</b><span>${esc(s)}</span></button>`).join("")}</div>
      </section>

      <section id="ex-verbs">
        <h3>Verbs to conjugate out loud</h3>
        <p>Say the whole table with the pronouns, clearly and with the liaisons (nous‿<b>z</b>avons, vous‿<b>z</b>êtes, ils‿<b>z</b>ont). ★ = marked as most likely.</p>
        <div class="row">
          <button class="btn primary" id="v-pick">🎲 Give me a verb</button>
          <button class="btn ghost" id="v-drill">Type them in the Verb drill</button>
        </div>
        <div class="verb-chips">${E.verbs.map((v) => `<button type="button" class="vchip${v.star ? " star" : ""}" data-inf="${esc(v.inf)}">${v.star ? "★ " : ""}${esc(v.inf)}</button>`).join("")}</div>
        <div id="v-table"></div>
        <p class="label">And the 4 regular patterns</p>
        <div class="verb-chips">${E.verbGroups.map((g) => `<a class="vchip" href="#sheets/${esc(g.sheet)}">${esc(g.label)} · ${esc(g.example)}</a>`).join("")}</div>
        <div class="box watch"><span class="tag">Keep in mind</span>The verb "to see" is <strong>voir</strong> (je vois, nous voyons, ils voient). It isn't in the notes yet, so its forms are below and on the Conjugations page.</div>
      </section>

      <section id="ex-syl">
        <h3>Syllabus checklist: French First Junior</h3>
        <p>The full syllabus (Festival 1, lessons 0 to 12), matched to these notes. Tick each topic once you've revised it; your ticks stay in this browser.</p>
        <div class="syl-head">
          <div class="progress"><div class="bar" id="syl-bar"></div></div>
          <p class="muted" id="syl-count"></p>
          <p class="legend-row"><span class="st done">In the notes</span><span class="st part">Partly</span><span class="st todo">Not in class yet</span></p>
        </div>
        <ul class="syl">${E.syllabus.map((s) => `
          <li class="syl-item">
            <label class="check"><input type="checkbox" data-syl="${esc(s.id)}"></label>
            <div>
              <p class="t">${esc(s.title)} <span class="st ${s.status}">${{ done: "In the notes", part: "Partly", todo: "Not in class yet" }[s.status]}</span></p>
              ${s.note ? `<p class="muted">${esc(s.note)}</p>` : ""}
              <p class="links">${(s.weeks || []).map(weekLink).join("")}${(s.sheets || []).map(sheetLink).join("")}${s.verbs ? `<button type="button" class="chip" data-drill="${esc(s.id)}">🎯 Practise these verbs</button>` : ""}</p>
            </div>
          </li>`).join("")}</ul>
      </section>

      <div class="note-actions"><button class="btn ghost" onclick="window.print()">Print this page</button></div>`;
  }

  /* ---------- verb table ---------- */
  function showVerb(inf) {
    const v = verbByInf(inf);
    const box = document.getElementById("v-table");
    root.querySelectorAll(".vchip[data-inf]").forEach((c) => c.classList.toggle("on", c.dataset.inf === inf));
    if (!v) { box.innerHTML = ""; return; }
    const all = v.forms.map((_, i) => spoken(v, i)).join(", ");
    box.innerHTML = `<div class="vtable">
      <p class="t"><b>${esc(v.inf)}</b> · ${esc(v.en)} ${spk(all)}</p>
      <div class="tablewrap"><table><tbody>${v.forms.map((f, i) =>
        `<tr><td>${esc(subj(v, i) + f.replace("|", " / "))}</td><td class="s">${spk(spoken(v, i))}</td></tr>`).join("")}</tbody></table></div>
      <p class="muted"><a href="#conj" data-conj="${esc(v.inf)}">Pronunciation help in English, हिंदी or తెలుగు →</a></p>
    </div>`;
  }

  /* ---------- timer ---------- */
  let len = 120, left = 120, tick = null;
  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  function stopTimer(reset) {
    clearInterval(tick); tick = null;
    document.getElementById("mono-start").textContent = "Start timer";
    if (reset) { left = len; document.getElementById("mono-time").textContent = fmt(left); }
  }
  function startTimer() {
    if (tick) { stopTimer(true); return; }
    left = len;
    const t = document.getElementById("mono-time");
    t.classList.remove("over");
    t.textContent = fmt(left);
    document.getElementById("mono-start").textContent = "Stop";
    tick = setInterval(() => {
      left--;
      t.textContent = left > 0 ? fmt(left) : "Temps écoulé !";
      if (left <= 0) { t.classList.add("over"); stopTimer(false); }
    }, 1000);
  }

  /* ---------- events ---------- */
  render();
  let lastQ = -1, lastTopic = -1, lastVerb = "";
  const rand = (n, not) => { let i; do { i = Math.floor(Math.random() * n); } while (n > 1 && i === not); return i; };

  root.addEventListener("click", (e) => {
    const sp = e.target.closest("[data-say]");
    if (sp) { e.preventDefault(); e.stopPropagation(); say(sp.dataset.say, sp.classList.contains("letter")); return; }
    const j = e.target.closest("[data-jump]");
    if (j) { e.preventDefault(); document.getElementById(j.dataset.jump).scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    const c = e.target.closest("[data-conj]");
    if (c) {
      e.preventDefault();
      location.hash = "#conj";
      const s = document.getElementById("conj-search");
      if (s) { s.value = c.dataset.conj; s.dispatchEvent(new Event("input")); }
      return;
    }
    const d = e.target.closest("[data-drill]");
    if (d && window.drillVerbs) {
      const s = E.syllabus.find((x) => x.id === d.dataset.drill);
      window.drillVerbs(s.verbs, s.title.replace(/\s*\(.*$/, "").replace(/:.*$/, ""));
      return;
    }
    const vc = e.target.closest(".vchip[data-inf]");
    if (vc) { lastVerb = vc.dataset.inf; showVerb(lastVerb); return; }
    const mine = e.target.closest(".line.me .bubble");
    if (mine) mine.classList.toggle("peek");
  });

  document.getElementById("mono-draw").addEventListener("click", () => {
    lastTopic = rand(E.monologues.length, lastTopic);
    const m = E.monologues[lastTopic];
    const p = document.getElementById("mono-drawn");
    p.hidden = false;
    p.innerHTML = `Your topic: <b>${esc(m.fr)}</b> <span class="muted">(${esc(m.en)})</span> ${spk(m.fr)}`;
    root.querySelectorAll("details.xcard[id^='mono-']").forEach((x) => { x.open = false; });
    stopTimer(true);
    startTimer();
  });
  document.getElementById("mono-start").addEventListener("click", startTimer);
  document.getElementById("mono-len").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    len = +b.dataset.s;
    document.querySelectorAll("#mono-len button").forEach((x) => x.classList.toggle("on", x === b));
    stopTimer(true);
  });

  document.getElementById("dia-hide").addEventListener("change", (e) => {
    root.classList.toggle("hide-mine", e.target.checked);
    root.querySelectorAll(".bubble.peek").forEach((b) => b.classList.remove("peek"));
  });

  document.getElementById("q-ask").addEventListener("click", () => {
    lastQ = rand(E.questions.length, lastQ);
    const q = E.questions[lastQ];
    document.getElementById("q-asked").hidden = false;
    document.getElementById("q-text").textContent = q.q;
    document.getElementById("q-en").textContent = q.en;
    document.getElementById("q-a").textContent = q.a;
    document.getElementById("q-tip").textContent = q.tip;
    document.getElementById("q-ans").hidden = true;
    say(q.q);
  });
  document.getElementById("q-say").addEventListener("click", () => say(document.getElementById("q-text").textContent));
  document.getElementById("q-show").addEventListener("click", () => { document.getElementById("q-ans").hidden = false; });

  document.getElementById("v-pick").addEventListener("click", () => {
    const list = E.verbs.map((v) => v.inf).filter((x) => x !== lastVerb);
    lastVerb = list[Math.floor(Math.random() * list.length)];
    showVerb(lastVerb);
  });
  document.getElementById("v-drill").addEventListener("click", () => {
    if (window.drillVerbs) window.drillVerbs(E.verbs.map((v) => v.inf), "VIVA verbs");
  });

  /* syllabus ticks */
  const ticks = store.get("syllabus", {});
  const boxes = root.querySelectorAll("[data-syl]");
  const count = () => {
    const n = [...boxes].filter((b) => b.checked).length;
    document.getElementById("syl-count").textContent = `${n} of ${boxes.length} topics revised`;
    document.getElementById("syl-bar").style.width = Math.round((n / boxes.length) * 100) + "%";
  };
  boxes.forEach((b) => {
    b.checked = !!ticks[b.dataset.syl];
    b.addEventListener("change", () => { ticks[b.dataset.syl] = b.checked; store.set("syllabus", ticks); count(); });
  });
  count();
})();
