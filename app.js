(function () {
  "use strict";
  const Qs = window.QUESTIONS;
  const TOPICS = window.TOPICS;
  const byId = Object.fromEntries(Qs.map((q) => [q.id, q]));
  const $app = document.getElementById("app");

  /* ---------------------------- tiện ích ---------------------------- */
  const LS = {
    get(k, d) { try { const v = localStorage.getItem("dpt." + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("dpt." + k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } },
    del(k) { try { localStorage.removeItem("dpt." + k); } catch (e) { /* bỏ qua */ } },
  };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmtTime = (s) => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; const p = (n) => String(n).padStart(2, "0"); return (h ? h + ":" : "") + p(m) + ":" + p(x); };
  const fmtDate = (t) => new Date(t).toLocaleString("vi-VN", { hour12: false, day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
  const pctOf = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const letter = (i) => String.fromCharCode(65 + i);

  function norm(s) {
    return String(s).toLowerCase().replace(/(\d),(\d)/g, "$1.$2").replace(/đ/g, "d").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9.\-]/g, "").replace(/\.+$/, "");
  }
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  function textOk(q, a) {
    const x = norm(a);
    if (!x) return false;
    return q.accept.some((acc) => {
      const y = norm(acc);
      if (x === y) return true;
      return y.length >= 14 && 1 - lev(x, y) / Math.max(x.length, y.length) >= 0.85; // cho phép sai chính tả nhẹ với đáp án dài
    });
  }

  /* ----------------------------- chấm điểm ----------------------------- */
  function isAnswered(q, a) {
    if (a == null) return false;
    switch (q.type) {
      case "single": return typeof a === "number";
      case "multi": return Array.isArray(a) && a.length > 0;
      case "text": return String(a).trim() !== "";
      case "match": return Array.isArray(a) && a.some((v) => v != null);
    }
    return false;
  }
  function grade(q, a) {
    if (!isAnswered(q, a)) return false;
    switch (q.type) {
      case "single": return a === q.ans[0];
      case "multi": { const x = [...a].sort((p, r) => p - r), y = [...q.ans].sort((p, r) => p - r); return x.length === y.length && x.every((v, i) => v === y[i]); }
      case "text": return textOk(q, a);
      case "match": return q.ans.every((v, i) => a[i] === v);
    }
    return false;
  }

  /* ------------------------------- trạng thái ------------------------------- */
  let stats = LS.get("stats", {});
  let flags = new Set(LS.get("flags", []));
  let history = LS.get("history", []);
  const sttOf = Object.fromEntries(Qs.map((q, i) => [q.id, i + 1])); // số thứ tự câu theo đúng thứ tự trong tài liệu
  let cfg = Object.assign({ scope: "all", count: 0, from: 1, to: Qs.length, shuffleQ: true, shuffleO: true, practice: false, derived: true, timer: true }, LS.get("cfg", {}));
  cfg.count = 0; // số câu không nhớ giữa các lần mở
  let session = LS.get("session", null);
  let view = "home";
  let filter = "wrong";
  let study = { q: "", topic: "all", flagged: false, hide: false };

  const saveSession = () => LS.set("session", session);
  const saveStats = () => { LS.set("stats", stats); LS.set("history", history.slice(-200)); };
  const saveFlags = () => LS.set("flags", [...flags]);
  const R = () => session.rounds[session.rounds.length - 1];
  const isDone = (s) => { if (!s || !s.rounds.length) return false; const r = s.rounds[s.rounds.length - 1]; return r.submitted && r.qids.every((id) => r.results[id]); };

  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2200);
  }
  function modal(title, body, btns) {
    return new Promise((res) => {
      const bg = document.createElement("div");
      bg.className = "modal-bg";
      bg.innerHTML = `<div class="card modal"><h3>${title}</h3><p>${body}</p><div class="row" style="justify-content:flex-end;margin-top:16px">${btns.map((b, i) => `<button class="btn ${b.cls || ""}" data-i="${i}">${b.label}</button>`).join("")}</div></div>`;
      bg.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-i]");
        if (b) { bg.remove(); res(btns[+b.dataset.i].value); } else if (e.target === bg) { bg.remove(); res(null); }
      });
      document.body.appendChild(bg);
    });
  }

  /* ----------------------------- tạo phiên / vòng ----------------------------- */
  function poolFor(scope, derived) {
    let p = Qs.filter((q) => derived || !q.d);
    switch (scope) {
      case "mm": return p.filter((q) => q.topic === TOPICS[0]);
      case "td": return p.filter((q) => q.topic === TOPICS[1]);
      case "flag": return p.filter((q) => flags.has(q.id));
      case "range": { const a = Math.min(cfg.from, cfg.to), b = Math.max(cfg.from, cfg.to); return p.filter((q) => sttOf[q.id] >= a && sttOf[q.id] <= b); }
      case "weak": return p.filter((q) => { const s = stats[q.id]; return s && s.w > 0 && (s.last === false || s.w > s.r); });
      case "new": return p.filter((q) => !stats[q.id]);
      default: return p;
    }
  }
  function startSession(qids, c) {
    session = { id: Date.now(), created: Date.now(), cfg: { shuffleQ: c.shuffleQ, shuffleO: c.shuffleO, practice: c.practice, timer: c.timer }, rounds: [] };
    newRound(qids);
  }
  function newRound(qids) {
    const c = session.cfg;
    const ids = c.shuffleQ ? shuffle(qids) : qids.slice();
    const orders = {};
    ids.forEach((id) => {
      const q = byId[id];
      const base = q.type === "match" ? q.right.map((_, i) => i) : q.type === "text" ? null : q.opts.map((_, i) => i);
      if (base) orders[id] = c.shuffleO ? shuffle(base) : base;
    });
    session.rounds.push({ n: session.rounds.length + 1, qids: ids, orders, answers: {}, checked: {}, cur: 0, elapsed: 0, submitted: false, results: {}, overrides: {} });
    saveSession();
    view = "quiz";
    render();
  }
  function submitRound() {
    const r = R();
    r.qids.forEach((id) => { r.results[id] = grade(byId[id], r.answers[id]); });
    r.submitted = true;
    r.submittedAt = Date.now();
    r.qids.forEach((id) => {
      const s = stats[id] || { r: 0, w: 0, last: null };
      if (r.results[id]) s.r++; else s.w++;
      s.last = r.results[id];
      stats[id] = s;
    });
    history.push({ t: Date.now(), round: r.n, total: r.qids.length, correct: r.qids.filter((id) => r.results[id]).length });
    saveStats(); saveSession();
    const wrong = r.qids.filter((id) => !r.results[id]).length;
    filter = wrong ? "wrong" : "all";
    view = "result";
    render();
  }

  /* ------------------------------ hiển thị đáp án ------------------------------ */
  // a === undefined -> chế độ xem đáp án (không có đáp án của người dùng)
  function answerView(q, a, order) {
    const mine = a !== undefined;
    if (q.type === "single" || q.type === "multi") {
      const chosen = !mine || a == null ? [] : q.type === "single" ? [a] : a;
      const ord = order || q.opts.map((_, i) => i);
      let sum = "";
      if (mine && q.type === "multi" && chosen.length) {
        const miss = q.ans.filter((i) => !chosen.includes(i)).length, extra = chosen.filter((i) => !q.ans.includes(i)).length;
        if (miss || extra) sum = `<div class="small" style="margin-bottom:8px"><b>Câu nhiều đáp án phải chọn ĐỦ và ĐÚNG:</b> bạn ${miss ? `bỏ sót ${miss} đáp án` : ""}${miss && extra ? " và " : ""}${extra ? `chọn thừa ${extra} đáp án` : ""}.</div>`;
      }
      return sum + `<div class="ans-opts">${ord.map((i) => {
        const isR = q.ans.includes(i), isC = chosen.includes(i);
        const cls = isR ? "right" : isC ? "wrong" : "";
        const mk = isR ? "✓" : isC ? "✗" : "";
        const multi = q.type === "multi";
        const tag = isC && isR ? "Bạn chọn · đúng" : isC ? (multi ? "Bạn chọn thừa" : "Bạn đã chọn") : isR ? (multi && chosen.length ? "Bạn bỏ sót" : "Đáp án đúng") : "";
        return `<div class="ao ${cls}"><span class="mk">${mk}</span><span>${esc(q.opts[i])}</span>${tag ? `<span class="tag">${tag}</span>` : ""}</div>`;
      }).join("")}</div>`;
    }
    if (q.type === "text") {
      const ok = mine && grade(q, a);
      const extra = q.accept.length > 1 ? `<div class="small muted" style="margin-top:4px">Cũng chấp nhận: ${q.accept.slice(1).map(esc).join(" · ")}</div>` : "";
      return `<div class="kv">${mine ? `<div class="you ${ok ? "good" : ""}"><b class="lbl">Bạn đã nhập</b>${isAnswered(q, a) ? esc(a) : "<i>(bỏ trống)</i>"}</div>` : ""}<div class="right"><b class="lbl">Đáp án đúng</b>${esc(q.accept[0])}${extra}</div></div>`;
    }
    if (q.type === "match") {
      return `<table class="mt-table">${q.left.map((l, i) => {
        const my = mine && a ? a[i] : null;
        const ok = mine && my === q.ans[i];
        const cls = !mine ? "right" : ok ? "right" : "wrong";
        let cell;
        if (!mine) cell = `<b>→</b> ${esc(q.right[q.ans[i]])}`;
        else if (ok) cell = `<b>✓</b> ${esc(q.right[my])}`;
        else cell = `<div><b>✗ Bạn chọn:</b> ${my == null ? "<i>(bỏ trống)</i>" : esc(q.right[my])}</div><div style="margin-top:4px"><b>✓ Đúng:</b> ${esc(q.right[q.ans[i]])}</div>`;
        return `<tr class="${cls}"><td>${esc(l)}</td><td>${cell}</td></tr>`;
      }).join("")}</table>`;
    }
    return "";
  }
  function noteHtml(q) {
    let h = "";
    if (q.d) h += `<div class="note">⚠️ <b>Đáp án do mình tự suy ra</b> — file gốc không đánh dấu đáp án cho câu này. Hãy kiểm tra lại với giáo trình/giảng viên.${q.note ? "<br>" + esc(q.note) : ""}</div>`;
    else if (q.note) h += `<div class="note">ℹ️ ${esc(q.note)}</div>`;
    return h;
  }
  const typeHint = { single: "Chọn 1 đáp án", multi: "Chọn tất cả đáp án đúng", text: "Điền đáp án", match: "Nối mỗi mục bên trái với đáp án phù hợp" };

  /* ------------------------------- TRANG CHỦ ------------------------------- */
  function renderHome() {
    const total = Qs.length;
    const attempted = Object.keys(stats).length;
    const tr = Object.values(stats).reduce((a, s) => a + s.r, 0), tw = Object.values(stats).reduce((a, s) => a + s.w, 0);
    const ra = Math.min(cfg.from, cfg.to), rb = Math.max(cfg.from, cfg.to);
    const chips = [];
    for (let s = 1; s <= Qs.length; s += 20) chips.push([s, Math.min(s + 19, Qs.length)]);
    const scopes = [
      ["all", "Tất cả câu hỏi"],
      ["range", `Theo số thứ tự: câu ${ra} → ${rb}`],
      ["mm", "Chủ đề: " + TOPICS[0]],
      ["td", "Chủ đề: " + TOPICS[1]],
      ["weak", "Câu hay sai / vừa làm sai"],
      ["new", "Câu chưa làm lần nào"],
      ["flag", "★ Câu đã đánh dấu"],
    ];
    const pool = poolFor(cfg.scope, cfg.derived);
    const resume = session && !isDone(session);
    let resumeHtml = "";
    if (resume) {
      const r = R();
      const answered = r.qids.filter((id) => isAnswered(byId[id], r.answers[id])).length;
      resumeHtml = `<div class="card resume row between"><div><b>Bạn có bài đang làm dở</b><div class="small muted">Vòng ${r.n} · ${r.submitted ? "đang xem kết quả (còn " + r.qids.filter((id) => !r.results[id]).length + " câu sai)" : `đã trả lời ${answered}/${r.qids.length} câu`}</div></div><div class="row"><button class="btn primary" data-action="resume">Tiếp tục</button><button class="btn" data-action="discard">Bỏ bài này</button></div></div>`;
    }
    const toggles = [
      ["shuffleQ", "Xáo trộn thứ tự câu hỏi", ""],
      ["shuffleO", "Xáo trộn thứ tự đáp án", "Tránh học vẹt theo vị trí A/B/C/D"],
      ["practice", "Chế độ luyện tập", "Có nút “Kiểm tra” để xem đúng/sai ngay từng câu. Tắt = như thi thật, chỉ xem kết quả khi nộp bài"],
      ["derived", "Gồm cả câu đáp án do mình tự suy ra", "File gốc không đánh dấu đáp án cho " + Qs.filter((q) => q.d).length + " câu — mình tự suy ra"],
      ["timer", "Hiện đồng hồ", ""],
    ];
    $app.innerHTML = `<div class="stack">
      <section class="hero"><h1>Ôn tập DPT</h1><p>Làm hết một lượt → xem câu đúng/sai → làm lại riêng các câu sai, lặp lại cho đến khi đúng hết.</p>
        <div class="kpis"><div class="kpi"><b>${total}</b><span>câu hỏi</span></div><div class="kpi"><b>${attempted}</b><span>câu đã từng làm</span></div><div class="kpi"><b>${tr + tw ? pctOf(tr, tr + tw) + "%" : "–"}</b><span>tỉ lệ đúng tích lũy</span></div><div class="kpi"><b>${flags.size}</b><span>câu đánh dấu ★</span></div></div></section>
      ${resumeHtml}
      <div class="grid2">
        <section class="card"><div class="field-title">1. Chọn phạm vi ôn</div><div class="radio-list">${scopes.map(([k, label]) => { const c = poolFor(k, cfg.derived).length; return `<label class="choice ${cfg.scope === k ? "on" : ""} ${c ? "" : "disabled"}"><input type="radio" name="scope" value="${k}" ${cfg.scope === k ? "checked" : ""} ${c ? "" : "disabled"}><span class="lbl">${label}</span><span class="count">${c} câu</span></label>`; }).join("")}</div>
          <div class="range-box"><div class="field-title">Ôn theo số thứ tự câu (1 – ${Qs.length})</div>
            <div class="row"><span>Từ câu</span><input id="rfrom" class="num" type="number" min="1" max="${Qs.length}" value="${cfg.from}"><span>đến câu</span><input id="rto" class="num" type="number" min="1" max="${Qs.length}" value="${cfg.to}"></div>
            <div class="row chips" style="margin-top:10px">${chips.map(([a, b]) => `<button class="tab sm ${cfg.scope === "range" && ra === a && rb === b ? "on" : ""}" data-action="range-chip" data-a="${a}" data-b="${b}">${a}–${b}</button>`).join("")}<button class="tab sm ${cfg.scope === "range" && ra === 1 && rb === Qs.length ? "on" : ""}" data-action="range-chip" data-a="1" data-b="${Qs.length}">Tất cả</button></div>
            <div class="small muted" style="margin-top:6px">Số thứ tự hiển thị ở góc mỗi câu (thẻ “STT”) và ở trang “Xem câu hỏi”, theo đúng thứ tự trong tài liệu.</div></div>
          <div class="row" style="margin-top:14px"><label for="cnt" class="field-title" style="margin:0">Số câu</label><input id="cnt" class="num" type="number" min="0" max="${pool.length}" value="${cfg.count || ""}" placeholder="tất cả"><span class="small muted">để trống = làm hết ${pool.length} câu; nhập số nhỏ hơn để bốc ngẫu nhiên</span></div></section>
        <section class="card"><div class="field-title">2. Tùy chọn</div><div class="toggle-list">${toggles.map(([k, t, d]) => `<label class="choice ${cfg[k] ? "on" : ""}"><input type="checkbox" data-cfg="${k}" ${cfg[k] ? "checked" : ""}><span>${t}${d ? `<small>${d}</small>` : ""}</span></label>`).join("")}</div></section>
      </div>
      <div class="row"><button class="btn primary big" data-action="start" ${pool.length ? "" : "disabled"}>▶ Bắt đầu làm bài (${cfg.count && cfg.count < pool.length ? cfg.count : pool.length} câu)</button><button class="btn" data-action="study">📖 Xem lại toàn bộ câu hỏi &amp; đáp án</button></div>
    </div>`;
  }

  // cập nhật trang chủ tại chỗ (không vẽ lại, để không mất cú click vào nút Bắt đầu)
  function refreshStart() {
    const pool = poolFor(cfg.scope, cfg.derived).length;
    const b = document.querySelector('[data-action="start"]');
    if (b) { b.disabled = !pool; b.textContent = `▶ Bắt đầu làm bài (${cfg.count && cfg.count < pool ? cfg.count : pool} câu)`; }
    document.querySelectorAll('input[name="scope"]').forEach((r) => { r.checked = r.value === cfg.scope; r.closest(".choice").classList.toggle("on", r.checked); });
    const rc = document.querySelector('input[name="scope"][value="range"]');
    if (rc) {
      const ch = rc.closest(".choice"), a = Math.min(cfg.from, cfg.to), z = Math.max(cfg.from, cfg.to);
      ch.querySelector(".lbl").textContent = `Theo số thứ tự: câu ${a} → ${z}`;
      ch.querySelector(".count").textContent = poolFor("range", cfg.derived).length + " câu";
      rc.disabled = false; ch.classList.remove("disabled");
    }
    document.querySelectorAll(".chips .tab").forEach((t) => t.classList.toggle("on", cfg.scope === "range" && +t.dataset.a === Math.min(cfg.from, cfg.to) && +t.dataset.b === Math.max(cfg.from, cfg.to)));
    const ci = document.getElementById("cnt"); if (ci) ci.max = pool;
  }

  /* --------------------------------- LÀM BÀI --------------------------------- */
  function inputHtml(q, r, a, locked) {
    const order = r.orders[q.id];
    const dis = locked ? "disabled" : "";
    if (q.type === "single" || q.type === "multi") {
      const multi = q.type === "multi";
      const chosen = a == null ? [] : multi ? a : [a];
      return `<div class="opts">${order.map((i, pos) => `<label class="opt ${chosen.includes(i) ? "sel" : ""} ${locked ? "locked" : ""}"><input type="${multi ? "checkbox" : "radio"}" name="o" value="${i}" ${chosen.includes(i) ? "checked" : ""} ${dis}><span class="key">${pos < 9 ? pos + 1 : ""}</span><span>${esc(q.opts[i])}</span></label>`).join("")}</div>`;
    }
    if (q.type === "text") return `<input id="ti" class="text-in" type="text" autocomplete="off" spellcheck="false" placeholder="Nhập đáp án…" value="${esc(a || "")}" ${dis}>`;
    if (q.type === "match") {
      const cur = a || [];
      return `<div class="match">${q.left.map((l, i) => `<div class="match-row"><div>${esc(l)}</div><select class="sel-in" data-mi="${i}" ${dis}><option value="">— chọn đáp án —</option>${order.map((ri) => `<option value="${ri}" ${cur[i] === ri ? "selected" : ""}>${esc(q.right[ri])}</option>`).join("")}</select></div>`).join("")}</div>`;
    }
    return "";
  }
  function navHtml(r) {
    const practice = session.cfg.practice;
    return r.qids.map((id, i) => {
      const q = byId[id];
      let cls = isAnswered(q, r.answers[id]) ? "done" : "";
      if (practice && r.checked[id]) cls = grade(q, r.answers[id]) ? "okc" : "badc";
      return `<button class="nb ${cls} ${i === r.cur ? "cur" : ""} ${flags.has(id) ? "flag" : ""}" data-action="goto" data-i="${i}" title="Câu ${i + 1}">${i + 1}</button>`;
    }).join("");
  }
  function renderQuiz() {
    const r = R();
    const total = r.qids.length;
    const q = byId[r.qids[r.cur]];
    const a = r.answers[q.id];
    const practice = session.cfg.practice;
    const locked = practice && r.checked[q.id];
    const answered = r.qids.filter((id) => isAnswered(byId[id], r.answers[id])).length;
    const isRetry = r.n > 1;
    let fb = "";
    if (locked) {
      const ok = grade(q, a);
      fb = `<div class="fb ${ok ? "ok" : "bad"}"><b>${ok ? "✅ Chính xác!" : isAnswered(q, a) ? "❌ Chưa đúng" : "⚠️ Bạn chưa trả lời"}</b><div style="margin-top:10px">${answerView(q, a, r.orders[q.id])}</div>${noteHtml(q)}</div>`;
    }
    $app.innerHTML = `<div class="quiz">
      <section class="card">
        <div class="qhead"><div class="row"><span class="pill">Câu ${r.cur + 1}/${total}</span>${isRetry ? `<span class="pill warn">Vòng ${r.n} · làm lại câu sai</span>` : ""}<span class="pill gray">STT ${sttOf[q.id]}</span><span class="pill gray">${esc(q.topic)}</span></div>
          <button class="star ${flags.has(q.id) ? "on" : ""}" data-action="flag" title="Đánh dấu để ôn lại (phím F)">${flags.has(q.id) ? "★" : "☆"}</button></div>
        <div class="bar"><i style="width:${pctOf(answered, total)}%"></i></div>
        <div class="qtext" style="margin-top:16px">${esc(q.q)}</div>
        ${q.img ? `<img class="qimg" src="${esc(q.img)}" alt="Hình minh họa cho câu hỏi" onerror="imgFail(this)">` : ""}
        <div class="hint">${typeHint[q.type]}</div>
        <div id="inputs">${inputHtml(q, r, a, locked)}</div>
        <div id="fb">${fb}</div>
        <div class="qfoot"><button class="btn" data-action="prev" ${r.cur === 0 ? "disabled" : ""}>← Câu trước</button>
          <div class="row">${practice && !locked ? `<button class="btn" data-action="check">Kiểm tra câu này</button>` : ""}${r.cur < total - 1 ? `<button class="btn primary" data-action="next">Câu sau →</button>` : `<button class="btn primary" data-action="submit">Nộp bài ✔</button>`}</div></div>
      </section>
      <aside class="card nav-card">
        <div class="row between"><b>Danh sách câu</b>${session.cfg.timer ? `<span class="timer" id="timer">⏱ ${fmtTime(r.elapsed)}</span>` : ""}</div>
        <div class="small muted" id="prog">Đã trả lời ${answered}/${total}</div>
        <div class="nav-grid" id="navgrid">${navHtml(r)}</div>
        <div class="legend"><span><i class="dot d"></i>đã làm</span><span><i class="dot"></i>chưa làm</span><span style="color:#f59e0b">★ đánh dấu</span></div>
        <button class="btn primary" style="width:100%;margin-top:14px" data-action="submit">Nộp bài</button>
      </aside></div>`;
    saveSession();
  }
  function refreshQuizMarks() {
    const r = R(); const total = r.qids.length;
    const answered = r.qids.filter((id) => isAnswered(byId[id], r.answers[id])).length;
    const ng = document.getElementById("navgrid"); if (ng) ng.innerHTML = navHtml(r);
    const pg = document.getElementById("prog"); if (pg) pg.textContent = `Đã trả lời ${answered}/${total}`;
    const bar = document.querySelector(".bar > i"); if (bar) bar.style.width = pctOf(answered, total) + "%";
    document.querySelectorAll("#inputs .opt").forEach((l) => l.classList.toggle("sel", l.querySelector("input").checked));
    saveSession();
  }
  function go(i) {
    const r = R();
    r.cur = Math.max(0, Math.min(r.qids.length - 1, i));
    renderQuiz();
    window.scrollTo({ top: 0 });
  }
  async function trySubmit() {
    const r = R();
    const blank = r.qids.filter((id) => !isAnswered(byId[id], r.answers[id])).length;
    if (blank) {
      const ok = await modal("Nộp bài?", `Bạn còn <b>${blank}</b> câu chưa trả lời (sẽ tính là sai). Vẫn nộp bài?`, [{ label: "Làm tiếp", value: false }, { label: "Nộp bài", cls: "primary", value: true }]);
      if (!ok) return;
    }
    submitRound();
  }

  /* ---------------------------------- KẾT QUẢ ---------------------------------- */
  const statusOf = (r, id) => (r.results[id] ? "ok" : isAnswered(byId[id], r.answers[id]) ? "bad" : "blank");
  function roundsTable() {
    const rows = session.rounds.filter((x) => x.submitted).map((x) => {
      const ok = x.qids.filter((id) => x.results[id]).length;
      return `<tr><td>Vòng ${x.n}</td><td>${x.qids.length}</td><td style="color:var(--ok);font-weight:700">${ok}</td><td style="color:var(--bad);font-weight:700">${x.qids.length - ok}</td><td>${pctOf(ok, x.qids.length)}%</td><td>${fmtTime(x.elapsed)}</td></tr>`;
    }).join("");
    return `<table class="rounds"><thead><tr><th>Lượt</th><th>Số câu</th><th>Đúng</th><th>Sai</th><th>Tỉ lệ</th><th>Thời gian</th></tr></thead><tbody>${rows}</tbody></table>`;
  }
  function renderResult() {
    const r = R();
    const total = r.qids.length;
    const st = r.qids.map((id) => statusOf(r, id));
    const okN = st.filter((s) => s === "ok").length, badN = st.filter((s) => s === "bad").length, blankN = st.filter((s) => s === "blank").length;
    const wrongAll = badN + blankN;
    const pct = pctOf(okN, total);
    const color = pct >= 80 ? "var(--ok)" : pct >= 50 ? "var(--primary)" : "var(--bad)";
    const done = wrongAll === 0;
    const first = session.rounds[0];
    const firstOk = first.qids.filter((id) => first.results[id]).length;
    let head;
    if (done) {
      head = `<div class="celebrate"><div class="emoji">🎉</div><h2>${session.rounds.length === 1 ? "Tuyệt vời! Đúng toàn bộ ngay lượt đầu" : "Hoàn thành! Bạn đã làm đúng tất cả"}</h2><p class="muted">${session.rounds.length === 1 ? "" : `Sau ${session.rounds.length} vòng, ${first.qids.length} câu đã đúng hết (lượt đầu đúng ${firstOk}/${first.qids.length}).`}</p>
        <div class="row" style="justify-content:center;margin-top:12px"><button class="btn primary" data-action="restart-all">↻ Làm lại từ đầu (cùng bộ câu)</button><button class="btn" data-action="home">Về trang chủ</button></div></div>`;
    } else {
      head = `<div class="card row between" style="border-color:var(--bad-line)"><div><b style="font-size:1.1rem">Còn ${wrongAll} câu chưa đúng</b><div class="small muted">${blankN ? `Gồm ${badN} câu sai và ${blankN} câu bỏ trống. ` : ""}Làm lại riêng các câu này để chốt kiến thức.</div></div><button class="btn primary big" data-action="retry">🔁 Làm lại ${wrongAll} câu sai</button></div>`;
    }
    const tabs = [["all", "Tất cả", total], ["wrong", "Sai", badN], ["ok", "Đúng", okN]];
    if (blankN) tabs.push(["blank", "Bỏ trống", blankN]);
    const ids = r.qids.filter((id) => filter === "all" || (filter === "wrong" ? statusOf(r, id) === "bad" : statusOf(r, id) === filter));
    const cards = ids.map((id) => {
      const q = byId[id]; const s = statusOf(r, id); const idx = r.qids.indexOf(id) + 1;
      const hist = session.rounds.filter((x) => x.submitted && x.qids.includes(id)).map((x) => { const t = statusOf(x, id); return `<span class="pill ${t === "ok" ? "ok" : t === "bad" ? "bad" : "warn"}">Vòng ${x.n}: ${t === "ok" ? "✓ đúng" : t === "bad" ? "✗ sai" : "bỏ trống"}</span>`; }).join("");
      const canOverride = q.type === "text" && s === "bad";
      return `<article class="card rcard ${s}"><div class="qhead"><div class="row"><span class="pill gray">#${idx}</span><span class="pill">STT ${sttOf[id]}</span><span class="pill ${s === "ok" ? "ok" : s === "bad" ? "bad" : "warn"}">${s === "ok" ? "✓ Đúng" : s === "bad" ? "✗ Sai" : "Bỏ trống"}</span><span class="pill gray">${esc(q.label)}</span><span class="pill gray">${esc(q.topic)}</span>${r.overrides[id] ? `<span class="pill">tự chấm đúng</span>` : ""}</div><button class="star ${flags.has(id) ? "on" : ""}" data-action="flag-id" data-id="${id}" title="Đánh dấu để ôn lại">${flags.has(id) ? "★" : "☆"}</button></div>
        <div class="qtext">${esc(q.q)}</div>${q.img ? `<img class="qimg" src="${esc(q.img)}" alt="" onerror="imgFail(this)">` : ""}
        ${answerView(q, r.answers[id] === undefined ? null : r.answers[id], r.orders[id])}${noteHtml(q)}
        ${canOverride ? `<div style="margin-top:10px"><button class="btn sm" data-action="override" data-id="${id}">Mình trả lời đúng ý — tính là đúng</button></div>` : ""}
        ${hist ? `<div class="attempts">${hist}</div>` : ""}</article>`;
    }).join("");
    $app.innerHTML = `<div class="stack">
      <section class="card"><div class="score"><div class="ring" style="--p:${pct};--c:${color}"><div><span><b>${okN}/${total}</b><small>${pct}% đúng</small></span></div></div>
        <div class="stack grow"><h2>Kết quả — Vòng ${r.n}</h2><div class="stats3"><div class="stat ok"><b>${okN}</b>Đúng</div><div class="stat bad"><b>${badN}</b>Sai</div>${blankN ? `<div class="stat"><b>${blankN}</b>Bỏ trống</div>` : ""}<div class="stat"><b>${fmtTime(r.elapsed)}</b>Thời gian</div></div></div></div>
        ${session.rounds.filter((x) => x.submitted).length > 1 ? `<div style="margin-top:14px">${roundsTable()}</div>` : ""}</section>
      ${head}
      <div class="tabs">${tabs.map(([k, l, c]) => `<button class="tab ${filter === k ? "on" : ""}" data-action="filter" data-k="${k}">${l} (${c})</button>`).join("")}</div>
      ${cards || `<div class="card empty">Không có câu nào trong mục này.</div>`}
    </div>`;
  }

  /* -------------------------------- XEM CÂU HỎI -------------------------------- */
  function renderStudy() {
    const kw = norm(study.q);
    const list = Qs.filter((q) => (study.topic === "all" || q.topic === study.topic) && (!study.flagged || flags.has(q.id)) && (!kw || norm(q.q + " " + (q.opts || []).join(" ") + " " + (q.accept || []).join(" ")).includes(kw)));
    $app.innerHTML = `<div class="stack"><div class="row"><h2 style="margin-right:auto">Toàn bộ câu hỏi &amp; đáp án <span class="muted small">(${list.length}/${Qs.length})</span></h2></div>
      <div class="card row"><input class="search" id="sq" placeholder="🔍 Tìm câu hỏi / đáp án…" value="${esc(study.q)}">
        <select class="sel-in" id="stopic" style="width:auto"><option value="all">Mọi chủ đề</option>${TOPICS.map((t) => `<option ${study.topic === t ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>
        <label class="choice ${study.flagged ? "on" : ""}"><input type="checkbox" id="sflag" ${study.flagged ? "checked" : ""}>★ Chỉ câu đánh dấu</label>
        <label class="choice ${study.hide ? "on" : ""}"><input type="checkbox" id="shide" ${study.hide ? "checked" : ""}>Che đáp án (bấm để hiện)</label></div>
      ${list.map((q, i) => `<article class="card rcard"><div class="qhead"><div class="row"><span class="pill">STT ${sttOf[q.id]}</span><span class="pill gray">${esc(q.label)}</span><span class="pill gray">${esc(q.topic)}</span>${q.d ? `<span class="pill warn">đáp án tự suy ra</span>` : ""}</div><button class="star ${flags.has(q.id) ? "on" : ""}" data-action="flag-id" data-id="${q.id}">${flags.has(q.id) ? "★" : "☆"}</button></div>
        <div class="qtext">${esc(q.q)}</div>${q.img ? `<img class="qimg" src="${esc(q.img)}" alt="" onerror="imgFail(this)">` : ""}
        <div class="${study.hide ? "cover" : ""}" ${study.hide ? 'data-action="reveal" title="Bấm để hiện đáp án"' : ""}>${answerView(q, undefined)}${noteHtml(q)}</div></article>`).join("") || `<div class="card empty">Không tìm thấy câu nào.</div>`}
    </div>`;
  }

  /* ---------------------------------- THỐNG KÊ ---------------------------------- */
  function renderStats() {
    const ids = Object.keys(stats).filter((id) => byId[id]);
    const tr = ids.reduce((a, id) => a + stats[id].r, 0), tw = ids.reduce((a, id) => a + stats[id].w, 0);
    const weak = ids.filter((id) => stats[id].w > 0).sort((a, b) => (stats[b].w - stats[b].r) - (stats[a].w - stats[a].r) || stats[b].w - stats[a].w).slice(0, 20);
    const hist = history.slice(-12).reverse();
    $app.innerHTML = `<div class="stack"><h2>Thống kê của bạn</h2>
      <div class="card"><div class="stats3"><div class="stat"><b>${ids.length}/${Qs.length}</b>câu đã làm</div><div class="stat ok"><b>${tr}</b>lượt đúng</div><div class="stat bad"><b>${tw}</b>lượt sai</div><div class="stat"><b>${tr + tw ? pctOf(tr, tr + tw) + "%" : "–"}</b>tỉ lệ đúng</div><div class="stat"><b>${Qs.filter((q) => !stats[q.id]).length}</b>chưa làm</div></div></div>
      <div class="card"><div class="row between"><h3>Câu hay sai nhất</h3>${weak.length ? `<button class="btn primary sm" data-action="practice-weak">Ôn các câu hay sai</button>` : ""}</div>
        ${weak.length ? `<table class="t" style="margin-top:8px"><thead><tr><th>Câu</th><th>Nội dung</th><th>Đúng</th><th>Sai</th></tr></thead><tbody>${weak.map((id) => `<tr><td>${esc(byId[id].label)}</td><td>${esc(byId[id].q.length > 90 ? byId[id].q.slice(0, 90) + "…" : byId[id].q)}</td><td style="color:var(--ok);font-weight:700">${stats[id].r}</td><td style="color:var(--bad);font-weight:700">${stats[id].w}</td></tr>`).join("")}</tbody></table>` : `<p class="muted">Chưa có dữ liệu — hãy làm một lượt trước.</p>`}</div>
      <div class="card"><h3>Lịch sử các lượt gần đây</h3>${hist.length ? `<table class="t" style="margin-top:8px"><thead><tr><th>Thời gian</th><th>Vòng</th><th>Đúng / Tổng</th><th>Tỉ lệ</th></tr></thead><tbody>${hist.map((h) => `<tr><td>${fmtDate(h.t)}</td><td>${h.round}</td><td>${h.correct}/${h.total}</td><td>${pctOf(h.correct, h.total)}%</td></tr>`).join("")}</tbody></table>` : `<p class="muted">Chưa có lượt nào.</p>`}</div>
      <div class="card"><h3>Dữ liệu</h3><p class="muted small">Tiến độ được lưu ngay trong trình duyệt này (localStorage). Bạn có thể xuất ra file để sao lưu hoặc chuyển sang máy khác.</p>
        <div class="row"><button class="btn" data-action="export">⬇ Xuất tiến độ</button><button class="btn" data-action="import">⬆ Nhập tiến độ</button><input type="file" id="impf" accept="application/json" hidden><button class="btn danger" data-action="reset">Xóa toàn bộ dữ liệu</button></div></div>
    </div>`;
  }

  /* ----------------------------------- render ----------------------------------- */
  function render() {
    ({ home: renderHome, quiz: renderQuiz, result: renderResult, study: renderStudy, stats: renderStats })[view]();
  }
  function show(v) { view = v; render(); window.scrollTo({ top: 0 }); }

  /* ----------------------------------- sự kiện ----------------------------------- */
  const actions = {
    home() { show("home"); },
    study() { show("study"); },
    stats() { show("stats"); },
    theme() { const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = t; LS.set("theme", t); },
    start() {
      const pool = poolFor(cfg.scope, cfg.derived);
      if (!pool.length) return toast("Phạm vi này chưa có câu nào.");
      let ids = pool.map((q) => q.id);
      if (cfg.count > 0 && cfg.count < ids.length) {
        const keep = new Set(shuffle(ids).slice(0, cfg.count));
        ids = ids.filter((id) => keep.has(id)); // giữ thứ tự gốc; nếu bật xáo trộn thì newRound sẽ xáo sau
      }
      startSession(ids, cfg);
    },
    resume() { const r = R(); show(r.submitted ? "result" : "quiz"); },
    async discard() { const ok = await modal("Bỏ bài đang làm?", "Tiến độ của bài này sẽ bị xóa (thống kê các lượt đã nộp vẫn được giữ).", [{ label: "Hủy", value: false }, { label: "Bỏ bài", cls: "danger", value: true }]); if (ok) { session = null; LS.del("session"); render(); } },
    goto(el) { go(+el.dataset.i); },
    prev() { go(R().cur - 1); },
    next() { go(R().cur + 1); },
    flag() { const id = R().qids[R().cur]; flags.has(id) ? flags.delete(id) : flags.add(id); saveFlags(); const b = document.querySelector(".qhead .star"); b.classList.toggle("on", flags.has(id)); b.textContent = flags.has(id) ? "★" : "☆"; refreshQuizMarks(); },
    "flag-id"(el) { const id = el.dataset.id; flags.has(id) ? flags.delete(id) : flags.add(id); saveFlags(); el.classList.toggle("on", flags.has(id)); el.textContent = flags.has(id) ? "★" : "☆"; },
    check() { const r = R(); const id = r.qids[r.cur]; r.checked[id] = true; renderQuiz(); },
    submit() { trySubmit(); },
    filter(el) { filter = el.dataset.k; renderResult(); },
    retry() { const r = R(); const ids = r.qids.filter((id) => !r.results[id]); if (ids.length) newRound(ids); },
    "restart-all"() { const ids = session.rounds[0].qids; startSession(ids, Object.assign({}, cfg, session.cfg)); },
    override(el) {
      const r = R(); const id = el.dataset.id;
      if (r.results[id]) return;
      r.results[id] = true; r.overrides[id] = true;
      const s = stats[id]; if (s) { s.w = Math.max(0, s.w - 1); s.r++; s.last = true; }
      const h = history[history.length - 1]; if (h && h.round === r.n) h.correct++;
      saveStats(); saveSession(); toast("Đã tính câu này là đúng."); renderResult();
    },
    reveal(el) { el.classList.remove("cover"); el.removeAttribute("data-action"); },
    "range-chip"(el) { cfg.from = +el.dataset.a; cfg.to = +el.dataset.b; cfg.scope = "range"; LS.set("cfg", cfg); renderHome(); },
    "practice-weak"() { cfg.scope = "weak"; cfg.count = 0; LS.set("cfg", cfg); actions.start(); },
    export() {
      const blob = new Blob([JSON.stringify({ v: 1, stats, flags: [...flags], history }, null, 2)], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "dpt-quiz-progress.json"; a.click(); URL.revokeObjectURL(a.href);
    },
    import() { document.getElementById("impf").click(); },
    async reset() {
      const ok = await modal("Xóa toàn bộ dữ liệu?", "Thống kê, câu đánh dấu, lịch sử và bài đang làm sẽ bị xóa. Không thể hoàn tác.", [{ label: "Hủy", value: false }, { label: "Xóa hết", cls: "danger", value: true }]);
      if (!ok) return;
      stats = {}; flags = new Set(); history = []; session = null;
      ["stats", "flags", "history", "session"].forEach((k) => LS.del(k));
      toast("Đã xóa dữ liệu."); renderStats();
    },
  };

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-action]");
    if (!el) return;
    const fn = actions[el.dataset.action];
    if (fn) { if (el.tagName === "A") e.preventDefault(); fn(el); }
  });

  document.addEventListener("change", (e) => {
    const t = e.target;
    if (view === "home") {
      if (t.name === "scope") { cfg.scope = t.value; LS.set("cfg", cfg); renderHome(); }
      else if (t.dataset.cfg) { cfg[t.dataset.cfg] = t.checked; LS.set("cfg", cfg); renderHome(); }
      else if (t.id === "cnt") { cfg.count = Math.max(0, parseInt(t.value, 10) || 0); LS.set("cfg", cfg); refreshStart(); }
      else if (t.id === "rfrom" || t.id === "rto") {
        const N = Qs.length, clamp = (v, d) => Math.min(N, Math.max(1, parseInt(v, 10) || d));
        cfg.from = clamp(document.getElementById("rfrom").value, 1);
        cfg.to = clamp(document.getElementById("rto").value, N);
        if (cfg.from > cfg.to) [cfg.from, cfg.to] = [cfg.to, cfg.from];
        document.getElementById("rfrom").value = cfg.from; document.getElementById("rto").value = cfg.to;
        cfg.scope = "range"; LS.set("cfg", cfg); refreshStart();
      }
    } else if (view === "quiz") {
      const r = R(); const id = r.qids[r.cur]; const q = byId[id];
      if (t.name === "o") {
        if (q.type === "single") r.answers[id] = +t.value;
        else r.answers[id] = [...document.querySelectorAll('#inputs input[name="o"]:checked')].map((x) => +x.value);
        refreshQuizMarks();
      } else if (t.dataset.mi !== undefined) {
        const arr = r.answers[id] || q.left.map(() => null);
        arr[+t.dataset.mi] = t.value === "" ? null : +t.value;
        r.answers[id] = arr; refreshQuizMarks();
      }
    } else if (view === "study") {
      if (t.id === "stopic") { study.topic = t.value; renderStudy(); }
      else if (t.id === "sflag") { study.flagged = t.checked; renderStudy(); }
      else if (t.id === "shide") { study.hide = t.checked; renderStudy(); }
    } else if (view === "stats" && t.id === "impf") {
      const f = t.files[0]; if (!f) return;
      f.text().then((txt) => {
        try {
          const d = JSON.parse(txt);
          if (!d || typeof d.stats !== "object") throw new Error("sai định dạng");
          stats = d.stats; flags = new Set(d.flags || []); history = d.history || [];
          saveStats(); saveFlags(); toast("Đã nhập tiến độ."); renderStats();
        } catch (err) { toast("File không hợp lệ."); }
      });
    }
  });

  document.addEventListener("input", (e) => {
    const t = e.target;
    if (view === "quiz" && t.id === "ti") { const r = R(); r.answers[r.qids[r.cur]] = t.value; refreshQuizMarks(); }
    else if (view === "study" && t.id === "sq") {
      study.q = t.value; const pos = t.selectionStart; renderStudy();
      const n = document.getElementById("sq"); n.focus(); n.setSelectionRange(pos, pos);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (view !== "quiz" || e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = e.target.tagName;
    if (tag === "INPUT" && e.target.type === "text" && e.key === "Enter") { e.preventDefault(); const r = R(); if (r.cur < r.qids.length - 1) go(r.cur + 1); return; }
    if (tag === "TEXTAREA" || (tag === "INPUT" && e.target.type === "text") || tag === "SELECT") return;
    const r = R();
    if (e.key === "ArrowRight") go(r.cur + 1);
    else if (e.key === "ArrowLeft") go(r.cur - 1);
    else if (e.key === "f" || e.key === "F") actions.flag();
    else if (/^[1-9]$/.test(e.key)) { const inp = document.querySelectorAll('#inputs input[name="o"]')[+e.key - 1]; if (inp && !inp.disabled) inp.click(); }
  });

  /* ----------------------------- đồng hồ & khởi động ----------------------------- */
  setInterval(() => {
    if (view !== "quiz" || document.hidden || !session) return;
    const r = R(); if (r.submitted) return;
    r.elapsed++;
    const t = document.getElementById("timer"); if (t) t.textContent = "⏱ " + fmtTime(r.elapsed);
    if (r.elapsed % 10 === 0) saveSession();
  }, 1000);
  window.addEventListener("beforeunload", () => { if (session) saveSession(); });

  document.documentElement.dataset.theme = LS.get("theme", window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  // bỏ qua phiên cũ nếu có id câu hỏi không còn tồn tại
  if (session && session.rounds.some((r) => r.qids.some((id) => !byId[id]))) { session = null; LS.del("session"); }
  // tải trước toàn bộ hình để lúc làm bài hiện ngay, không bị trống
  Qs.forEach((q) => { if (q.img) new Image().src = q.img; });
  window.imgFail = (el) => { el.outerHTML = `<div class="note">Không tải được hình (${esc(el.getAttribute("src"))}). Thử tải lại trang (Ctrl+F5).</div>`; };
  render();
  window.__dpt = { Qs, grade, isAnswered, norm, textOk };
})();
