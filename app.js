(function () {
  const KEY = "plq-v1";
  const TYPE = { term: "용어", desc: "서술", cmp: "비교", code: "코드/계산" };
  const app = document.getElementById("app");
  const store = load();
  const ui = Object.assign(
    { tab: "sum", sumCh: null, chs: null, minStar: 2, mode: "all" },
    store.ui || {}
  );
  let session = null;

  const ALL = [];
  CHAPTERS.forEach((ch) => ch.cards.forEach((c) => ALL.push(Object.assign({ ch: ch.id }, c))));
  if (!ui.chs) ui.chs = CHAPTERS.map((c) => c.id);
  if (!ui.sumCh) ui.sumCh = CHAPTERS[0] && CHAPTERS[0].id;

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || { cards: {} }; }
    catch (e) { return { cards: {} }; }
  }
  function save() { store.ui = ui; localStorage.setItem(KEY, JSON.stringify(store)); }
  function st(id) { return store.cards[id] || (store.cards[id] = { box: 0, seen: 0, wrong: 0 }); }
  function stars(n) { return "★".repeat(n) + "☆".repeat(3 - n); }
  function chName(id) { const c = CHAPTERS.find((x) => x.id === id); return c ? c.short : id; }
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  document.querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => { ui.tab = b.dataset.tab; save(); render(); }));

  function render() {
    document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("on", b.dataset.tab === ui.tab));
    if (ui.tab === "sum") renderSum();
    else if (ui.tab === "quiz") session ? renderCard() : renderSetup();
    else renderStat();
    window.scrollTo(0, 0);
  }

  // ---------- 요약 ----------
  function renderSum() {
    const ch = CHAPTERS.find((c) => c.id === ui.sumCh) || CHAPTERS[0];
    app.innerHTML =
      `<div class="panel noprint row">` +
      CHAPTERS.map((c) => `<button class="btn ${c.id === ch.id ? "primary" : ""}" data-ch="${c.id}">${c.short}</button>`).join("") +
      `<span style="flex:1"></span><button class="btn" id="go">이 장 카드 풀기 →</button><button class="btn" id="pr">인쇄/PDF</button></div>` +
      `<div class="panel sum"><h2>${ch.title}</h2><p class="muted">읽는 시간 ${ch.readMin}분 · <span class="s3">★★★</span> = 거의 무조건 출제, ★★ = 나올 가능성 높음</p>${ch.summary}</div>`;
    app.querySelectorAll("[data-ch]").forEach((b) => b.addEventListener("click", () => { ui.sumCh = b.dataset.ch; save(); render(); }));
    app.querySelector("#go").addEventListener("click", () => { ui.chs = [ch.id]; ui.tab = "quiz"; session = null; save(); render(); });
    app.querySelector("#pr").addEventListener("click", () => window.print());
  }

  // ---------- 카드 설정 ----------
  function pool() {
    return ALL.filter((c) => {
      if (!ui.chs.includes(c.ch) || c.star < ui.minStar) return false;
      const s = store.cards[c.id];
      if (ui.mode === "wrong") return s && (s.box === 0 && s.seen > 0);
      if (ui.mode === "new") return !s || s.seen === 0;
      if (ui.mode === "exam") return !!c.exam;
      if (ui.mode === "weak") return !s || s.box < 3;
      return true;
    });
  }
  function renderSetup() {
    const n = pool().length;
    app.innerHTML = `
      <div class="panel">
        <b>범위</b>
        <div class="row">${CHAPTERS.map((c) => `<label class="chk"><input type="checkbox" value="${c.id}" ${ui.chs.includes(c.id) ? "checked" : ""}>${c.short}</label>`).join("")}</div>
        <div class="row">
          <b>중요도</b>
          <select id="star"><option value="3">★★★만</option><option value="2">★★ 이상</option><option value="1">전부</option></select>
          <b>모드</b>
          <select id="mode">
            <option value="all">전체</option>
            <option value="weak">아직 못 외운 것 (박스 0~2)</option>
            <option value="wrong">마지막에 틀린 것만</option>
            <option value="new">안 본 것만</option>
            <option value="exam">21년 기출만</option>
          </select>
        </div>
        <div class="row"><button class="btn primary" id="start" ${n ? "" : "disabled"}>시작 (${n}장)</button>
        <span class="muted">Space/Enter: 뒤집기 · ← 또는 X: 틀림 · → 또는 O: 맞음</span></div>
      </div>
      <div class="panel muted">사용법: 질문을 보고 <b>머릿속으로(또는 입으로) 답한 뒤</b> 뒤집어서 키워드가 다 들어갔으면 O. 틀린 카드는 몇 장 뒤에 다시 나와요. 맞을 때마다 박스가 0→4로 올라가고, 박스가 낮은 카드부터 출제돼요.</div>`;
    app.querySelector("#star").value = ui.minStar;
    app.querySelector("#mode").value = ui.mode;
    app.querySelectorAll("input[type=checkbox]").forEach((cb) => cb.addEventListener("change", () => {
      ui.chs = [...app.querySelectorAll("input[type=checkbox]:checked")].map((x) => x.value); save(); renderSetup();
    }));
    app.querySelector("#star").addEventListener("change", (e) => { ui.minStar = +e.target.value; save(); renderSetup(); });
    app.querySelector("#mode").addEventListener("change", (e) => { ui.mode = e.target.value; save(); renderSetup(); });
    app.querySelector("#start").addEventListener("click", start);
  }
  function start() {
    const p = pool();
    const byBox = {};
    p.forEach((c) => { const b = st(c.id).box; (byBox[b] = byBox[b] || []).push(c); });
    const q = [];
    Object.keys(byBox).sort((a, b) => a - b).forEach((b) => q.push(...shuffle(byBox[b])));
    session = { q, i: 0, flipped: false, ok: 0, no: 0, total: q.length, wrongIds: new Set() };
    render();
  }

  // ---------- 카드 ----------
  function renderCard() {
    const s = session;
    if (s.i >= s.q.length) return renderDone();
    const c = s.q[s.i];
    const done = s.ok + s.no;
    app.innerHTML = `
      <div class="row noprint"><span class="muted">맞음 ${s.ok} · 틀림 ${s.no} · 남은 카드 ${s.q.length - s.i}</span><span style="flex:1"></span><button class="btn" id="quit">그만하기</button></div>
      <div class="bar"><div style="width:${Math.min(100, (done / Math.max(s.total, 1)) * 100)}%"></div></div>
      <div class="panel card" id="card">
        <div class="meta">
          <span class="badge">${chName(c.ch)}</span><span class="badge">${TYPE[c.type] || c.type}</span>
          <span class="badge star">${stars(c.star)}</span>${c.exam ? `<span class="badge exam">21기출</span>` : ""}
          <span class="badge">박스 ${st(c.id).box}</span>
        </div>
        <div class="q">${c.q}</div>
        ${s.flipped ? `<div class="a">${c.kw ? `<div class="kw">${c.kw.map((k) => `<span>${k}</span>`).join("")}</div>` : ""}${c.a}</div>` : `<div class="hint">클릭하거나 Space를 눌러 정답 보기</div>`}
      </div>
      ${s.flipped ? `<div class="judge"><button class="x" id="bx">✗ 틀림 (←)</button><button class="o" id="bo">○ 맞음 (→)</button></div>` : ""}`;
    app.querySelector("#quit").addEventListener("click", () => { session = null; render(); });
    const card = app.querySelector("#card");
    card.addEventListener("click", (e) => { if (!s.flipped && !e.target.closest(".a")) { s.flipped = true; renderCard(); } });
    if (s.flipped) {
      app.querySelector("#bx").addEventListener("click", () => judge(false));
      app.querySelector("#bo").addEventListener("click", () => judge(true));
      let sx = null, sy = 0;
      card.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
      card.addEventListener("touchend", (e) => {
        if (sx === null) return;
        const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
        sx = null;
        if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) judge(dx > 0);
      });
    }
  }
  function judge(ok) {
    const s = session, c = s.q[s.i], r = st(c.id);
    r.seen++; r.last = Date.now();
    if (ok) { r.box = Math.min(4, r.box + 1); s.ok++; }
    else {
      r.box = 0; r.wrong++; s.no++; s.wrongIds.add(c.id);
      s.q.splice(Math.min(s.q.length, s.i + 5), 0, c);
    }
    save();
    s.i++; s.flipped = false;
    renderCard();
  }
  function renderDone() {
    const s = session;
    app.innerHTML = `<div class="panel"><h2>끝! 🎉</h2><p>맞음 ${s.ok} · 틀림 ${s.no} (처음 ${s.total}장)</p>
      <p class="muted">이번에 한 번이라도 틀린 카드: ${s.wrongIds.size}장</p>
      <div class="row"><button class="btn primary" id="again">틀렸던 카드만 다시</button><button class="btn" id="back">설정으로</button></div></div>`;
    app.querySelector("#back").addEventListener("click", () => { session = null; render(); });
    app.querySelector("#again").addEventListener("click", () => {
      const q = shuffle(ALL.filter((c) => s.wrongIds.has(c.id)));
      if (!q.length) { session = null; return render(); }
      session = { q, i: 0, flipped: false, ok: 0, no: 0, total: q.length, wrongIds: new Set() };
      render();
    });
  }

  // ---------- 통계 ----------
  function renderStat() {
    const rows = CHAPTERS.map((ch) => {
      const cs = ch.cards, n = cs.length;
      const seen = cs.filter((c) => store.cards[c.id] && store.cards[c.id].seen).length;
      const good = cs.filter((c) => store.cards[c.id] && store.cards[c.id].box >= 3).length;
      const s3 = cs.filter((c) => c.star === 3), g3 = s3.filter((c) => store.cards[c.id] && store.cards[c.id].box >= 3).length;
      return `<tr><td>${ch.short}</td><td class="num">${n}</td><td class="num">${seen}</td><td class="num">${good}</td><td class="num">${g3}/${s3.length}</td></tr>`;
    }).join("");
    const hard = ALL.filter((c) => store.cards[c.id] && store.cards[c.id].wrong > 0)
      .sort((a, b) => store.cards[b.id].wrong - store.cards[a.id].wrong).slice(0, 15);
    app.innerHTML = `<div class="panel stats"><b>진행 상황</b>
      <table><tr><th>장</th><th>카드</th><th>본 카드</th><th>외운 카드(박스3+)</th><th>★★★ 외움</th></tr>${rows}</table></div>
      <div class="panel"><b>자주 틀리는 카드</b>${hard.length ? `<ul>${hard.map((c) => `<li>[${chName(c.ch)}] ${c.q.replace(/<[^>]+>/g, " ").slice(0, 70)} <span class="muted">(${store.cards[c.id].wrong}회)</span></li>`).join("")}</ul>` : `<p class="muted">아직 없음</p>`}</div>
      <div class="panel noprint"><button class="btn" id="reset">기록 초기화</button></div>`;
    app.querySelector("#reset").addEventListener("click", () => {
      if (confirm("모든 학습 기록을 지울까요?")) { store.cards = {}; save(); render(); }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (ui.tab !== "quiz" || !session || session.i >= session.q.length) return;
    if (e.target.tagName === "SELECT" || e.target.tagName === "INPUT") return;
    const k = e.key.toLowerCase();
    if (!session.flipped && (k === " " || k === "enter")) { e.preventDefault(); session.flipped = true; renderCard(); }
    else if (session.flipped && (k === "arrowleft" || k === "x" || k === "1")) { e.preventDefault(); judge(false); }
    else if (session.flipped && (k === "arrowright" || k === "o" || k === "2")) { e.preventDefault(); judge(true); }
  });

  render();
})();
