const WAITLIST_ENDPOINT = "https://formspree.io/f/maejanka";

const PRESETS = [
  {
    id: "ai-team",
    badge: "AI 자동화",
    channel: "@CLIPHOOK",
    title: "혼자 일하는데 직원이 15명인 이유",
    theme: "theme-musinsa",
    scenes: [
      { tag: "01 · HOOK", kicker: "TRIPLE HOOK", headline: "AI *하나씩* 쓰면\n진짜 느립니다", sub: "아직도 질문 하나씩 던지고 계신가요?", caption: "“아직도 AI한테 질문 하나씩 던지고 계신가요?”", sec: 4 },
      { tag: "02 · PROBLEM", kicker: "TIME LEAK", headline: "복붙만 하다가\n*하루가 끝*", sub: "글 창, 이미지 창, 개발 창… 새로 설명하는 시간이 아깝습니다.", caption: "“매번 복사·붙여넣기 하느라 내 시간은 다 날아갑니다.”", sec: 7 },
      { tag: "03 · TWIST", kicker: "TEAM SYSTEM", headline: "*15명 AI 직원*\n한 팀으로 구성", sub: "사업 해부·개발·글쓰기·마케터·3D를 역할별로 묶었습니다.", caption: "“역할별로 15명의 AI 직원을 한 폴더에 모았습니다.”", sec: 10 },
      { tag: "04 · DEMO", kicker: "ONE CLICK", headline: "목표 선택 →\n*팀 자동 조합*", sub: "프롬프트 한 번으로 사진·캡션·현지화까지 끝.", caption: "“목표 버튼 하나로 필요한 직원이 순서대로 움직입니다.”", sec: 11 },
      { tag: "05 · LOOP CTA", kicker: "NEXT EPISODE", headline: "혼자서도\n*풀 컴퍼니*", sub: "다음 편에선 실제 배포까지 보여드릴게요.", caption: "“다음 편에선 실제 배포까지 보여드릴게요. 아직도…”", sec: 10 }
    ]
  },
  {
    id: "bizkit-margin",
    badge: "소상공인",
    channel: "@BIZKIT.ALL",
    title: "많이 파는데 통장에 돈이 안 남는 이유",
    theme: "theme-apple",
    scenes: [
      { tag: "01 · HOOK", kicker: "MARGIN CHECK", headline: "매출은 오르는데\n왜 *남는 게* 없을까?", sub: "범인은 90% ‘수수료·포장비 빠진 계산’입니다.", caption: "“많이 팔았는데 통장이 비었다면 이걸 확인하세요.”", sec: 4 },
      { tag: "02 · COST", kicker: "REAL COST", headline: "재료비만 보면\n*무조건* 착각합니다", sub: "포장재·카드 수수료·플랫폼 수수료까지 넣어야 진짜 원가.", caption: "“포장비와 수수료를 빼고 계산하면 마진이 부풀려집니다.”", sec: 7 },
      { tag: "03 · EXAMPLE", kicker: "LIVE CALC", headline: "4,800원 팔면\n순이익 *2,482원*", sub: "원가·포장 44.8%, 수수료 3.5%를 뺀 실제 마진율 51.7%.", caption: "“4,800원짜리 하나 팔면 실제 순이익은 2,482원입니다.”", sec: 8 },
      { tag: "04 · ALERT", kicker: "PRO TIP", headline: "원가 오를 때마다\n*적자 품목* 표시", sub: "저장된 단가표에서 적자 메뉴를 바로 찾아내세요.", caption: "“재료비 오르는 날, 어떤 메뉴가 적자인지 바로 보이게.”", sec: 7 },
      { tag: "05 · CTA", kicker: "FREE TOOL", headline: "가입 없이\n*지금 바로* 계산", sub: "프로필 링크에서 9개 업종 모두 무료로 열어보세요.", caption: "“프로필 링크 BizKit All에서 확인하세요. 매출은…”", sec: 6 }
    ]
  },
  {
    id: "tips-list",
    badge: "정보 꿀팁",
    channel: "@TIP.FACTORY",
    title: "조회수 터지는 쇼츠 3초 공식",
    theme: "theme-ohou",
    scenes: [
      { tag: "01 · HOOK", kicker: "3SEC RULE", headline: "첫 3초 놓치면\n*끝까지* 안 봅니다", sub: "쇼츠 알고리즘은 초반 이탈률을 가장 먼저 봅니다.", caption: "“첫 3초 안에 시선을 못 잡으면 바로 넘어갑니다.”", sec: 4 },
      { tag: "02 · STEP 1", kicker: "LENGTH", headline: "억지로 60초보다\n*38~47초* 밀도", sub: "완청률을 높이려면 군더더기 문장부터 빼세요.", caption: "“60초 채우기보다 40초 안팎으로 밀도를 높이세요.”", sec: 6 },
      { tag: "03 · STEP 2", kicker: "TRIPLE HOOK", headline: "말 + *큰 자막*\n+ 첫 움직임", sub: "소리 꺼진 화면에서도 자막만으로 내용을 읽히게.", caption: "“말, 자막, 첫 프레임 움직임을 동시에 맞추세요.”", sec: 7 },
      { tag: "04 · STEP 3", kicker: "LOOP ENDING", headline: "끝 문장을 첫 줄로\n*자연스럽게* 연결", sub: "재시청 루프가 걸리면 추천 노출이 크게 유리해집니다.", caption: "“마지막 문장을 첫 문장과 이어지게 써보세요.”", sec: 7 },
      { tag: "05 · CTA", kicker: "SAVE IT", headline: "올리기 전에\n*딱 3번만* 체크", sub: "저장해 두고 다음 쇼츠 만들 때 꺼내 보세요.", caption: "“저장해 두고 대본 쓸 때 꺼내 보세요. 첫 3초…”", sec: 6 }
    ]
  }
];

let state = structuredClone(PRESETS[0]);
let idx = 0, elapsed = 0, playing = true, last = performance.now();

const phone = document.getElementById("phone");
const stage = document.getElementById("stage");
const bar = document.getElementById("bar");
const tagEl = document.getElementById("tag");
const wmEl = document.getElementById("wm");
const kickerEl = document.getElementById("kicker");
const headlineEl = document.getElementById("headline");
const visualSlotEl = document.getElementById("visual-slot");
const subEl = document.getElementById("sub");
const bgPhotoEl = document.getElementById("bg-photo");
const bgUploadEl = document.getElementById("bg-upload");
const bgClearEl = document.getElementById("bg-clear");
const captionEl = document.getElementById("caption");
const playBtn = document.getElementById("play-btn");
const totalTimeEl = document.getElementById("total-time");
const presetRow = document.getElementById("preset-row");
const sceneList = document.getElementById("scene-list");
const chInput = document.getElementById("ch-input");
const epInput = document.getElementById("ep-input");
const toastEl = document.getElementById("toast");

function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toastEl.classList.remove("show"), 2000);
}
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const fmtH = s => esc(s).replace(/\*([^*]+)\*/g, '<span class="hl">$1</span>');
const totalMs = () => state.scenes.reduce((a, b) => a + Math.max(2, Number(b.sec) || 5) * 1000, 0);

// Top navigation
document.querySelectorAll(".nav-tab").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".nav-tab").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("view-" + btn.dataset.view).classList.add("active");
  };
});

function setTheme(theme) {
  state.theme = theme;
  const keepPhoto = phone.classList.contains("has-photo");
  phone.className = "phone " + theme + (keepPhoto ? " has-photo" : "");
  document.querySelectorAll(".tchip[data-theme]").forEach(b => b.classList.toggle("active", b.dataset.theme === theme));
}

function renderPresets() {
  presetRow.innerHTML = PRESETS.map(p => `
    <button class="preset-btn ${p.id === state.id ? "active" : ""}" data-p="${p.id}" type="button">
      <small>${p.badge}</small>
      <strong>${p.title}</strong>
    </button>
  `).join("");
  presetRow.querySelectorAll("[data-p]").forEach(btn => {
    btn.onclick = () => {
      state = structuredClone(PRESETS.find(p => p.id === btn.dataset.p));
      idx = 0; elapsed = 0;
      setTheme(state.theme);
      chInput.value = state.channel;
      epInput.value = state.title;
      wmEl.textContent = state.channel;
      renderPresets();
      renderEditors();
      applyScene(0);
    };
  });
}

function renderEditors() {
  totalTimeEl.textContent = `총 ${Math.round(totalMs() / 1000)}초 · ${state.scenes.length}개 씬`;
  sceneList.innerHTML = state.scenes.map((s, i) => `
    <div class="scene-box">
      <div class="scene-box-head">
        <span>${s.tag}</span>
        <label style="flex-direction:row;align-items:center;gap:6px">
          초 <input type="number" min="2" max="20" value="${s.sec}" data-f="sec" data-i="${i}" style="width:60px;padding:4px 8px" />
        </label>
      </div>
      <div class="row-2">
        <label>상단 라벨
          <input type="text" value="${esc(s.kicker)}" data-f="kicker" data-i="${i}" />
        </label>
        <label>헤드라인 (*강조* · / 줄바꿈)
          <input type="text" value="${esc(s.headline.replace(/\n/g," / "))}" data-f="headline" data-i="${i}" />
        </label>
      </div>
      <div class="row-2">
        <label>보조 설명
          <input type="text" value="${esc(s.sub)}" data-f="sub" data-i="${i}" />
        </label>
        <label>하단 자막 (내레이션)
          <input type="text" value="${esc(s.caption)}" data-f="caption" data-i="${i}" />
        </label>
      </div>
    </div>
  `).join("");

  sceneList.querySelectorAll("input").forEach(inp => {
    inp.oninput = () => {
      const i = Number(inp.dataset.i);
      const f = inp.dataset.f;
      let v = inp.value;
      if (f === "headline") v = v.replace(/\s*\/\s*/g, "\n");
      if (f === "sec") {
        v = Math.max(2, Math.min(20, Number(v) || 5));
        totalTimeEl.textContent = `총 ${Math.round(totalMs() / 1000)}초 · ${state.scenes.length}개 씬`;
      }
      state.scenes[i][f] = v;
      if (i === idx) applyScene(idx, true);
    };
  });
}

function buildVisual(i) {
  if (i === 0) {
    return `<div class="v-stack">
      <div class="v-pill"><span>01 · 원가 계산기</span><b>따로</b></div>
      <div class="v-pill"><span>02 · 엑셀 견적서</span><b>따로</b></div>
      <div class="v-pill"><span>03 · 체크리스트 메모</span><b>따로</b></div>
    </div>`;
  }
  if (i === 1) {
    return `<div class="v-meter">
      <div class="v-meter-top"><strong>-42%</strong><span>반복 작업 시간 손실</span></div>
      <div class="v-bar"><i style="width:58%;background:#9ca3af"></i><i style="width:42%;background:#f04452"></i></div>
    </div>`;
  }
  if (i === 2) {
    return `<div class="v-grid">
      <div class="v-tile on">베이커리</div><div class="v-tile on">전기·조명</div><div class="v-tile">음식점</div>
      <div class="v-tile on">쇼핑몰</div><div class="v-tile">뷰티</div><div class="v-tile">학원</div>
      <div class="v-tile">청소</div><div class="v-tile">정비</div><div class="v-tile">부동산</div>
    </div>`;
  }
  if (i === 3) {
    return `<div class="v-meter">
      <div class="v-meter-top"><strong>2,482원</strong><span>마진율 51.7%</span></div>
      <div class="v-bar"><i style="width:44.8%;background:#cbd5e1"></i><i style="width:3.5%;background:#f59e0b"></i><i style="width:51.7%;background:var(--p-accent)"></i></div>
    </div>`;
  }
  return `<div class="v-cta">프로필 링크에서 무료로 열기 →</div>`;
}

function applyScene(i, instant = false) {
  idx = i;
  const s = state.scenes[i];
  wmEl.textContent = state.channel;
  const update = () => {
    tagEl.textContent = s.tag;
    kickerEl.textContent = s.kicker;
    headlineEl.innerHTML = fmtH(s.headline);
    visualSlotEl.innerHTML = buildVisual(i);
    subEl.textContent = s.sub;
    captionEl.textContent = s.caption;
    stage.classList.add("in");
  };
  if (instant) update();
  else {
    stage.classList.remove("in");
    setTimeout(update, 55);
  }
  document.querySelectorAll(".jbtn").forEach((b, k) => b.classList.toggle("active", k === i));
}

function jumpTo(i) {
  elapsed = state.scenes.slice(0, i).reduce((a, b) => a + Math.max(2, Number(b.sec) || 5) * 1000, 0);
  applyScene(i);
}

document.querySelectorAll(".tchip[data-theme]").forEach(b => b.onclick = () => setTheme(b.dataset.theme));
bgUploadEl.addEventListener("change", () => {
  const f = bgUploadEl.files?.[0];
  if (!f) return;
  const reader = new FileReader();
  reader.onload = () => {
    bgPhotoEl.src = reader.result;
    bgPhotoEl.hidden = false;
    phone.classList.add("has-photo");
    bgClearEl.hidden = false;
    toast("배경 사진을 적용했어요.");
  };
  reader.readAsDataURL(f);
});
bgClearEl.addEventListener("click", () => {
  bgPhotoEl.src = "";
  bgPhotoEl.hidden = true;
  phone.classList.remove("has-photo");
  bgClearEl.hidden = true;
  bgUploadEl.value = "";
});
document.querySelectorAll(".jbtn").forEach(b => b.onclick = () => jumpTo(Number(b.dataset.j)));
chInput.oninput = () => { state.channel = chInput.value; wmEl.textContent = state.channel; };
epInput.oninput = () => { state.title = epInput.value; };
playBtn.onclick = () => { playing = !playing; playBtn.textContent = playing ? "일시정지" : "재생"; };
document.getElementById("restart-btn").onclick = () => { jumpTo(0); playing = true; playBtn.textContent = "일시정지"; };

document.getElementById("btn-export-json").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }));
  a.download = `${state.id || "cliphook-episode"}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast("episode.json을 저장했어요.");
};

document.getElementById("btn-copy-prompt").onclick = async () => {
  const prompt = `ClipHook 9:16 쇼츠 모션 스튜디오용 새 대본을 작성해 줘.\n주제: "${state.title}"\n형식: 5개 씬(훅→문제→반전→핵심→루프 엔딩), 총 35~42초, 강조 단어는 *별표* 처리해서 JSON으로 줘.`;
  try { await navigator.clipboard.writeText(prompt); toast("AI 대본 프롬프트를 복사했어요."); }
  catch { toast("복사 권한을 확인해 주세요."); }
};

// Pricing waitlist (connected to Formspree)
document.querySelectorAll("[data-plan]").forEach(btn => {
  btn.onclick = () => {
    if (btn.dataset.plan === "Free") {
      document.querySelector('[data-view="studio"]').click();
      return;
    }
    document.getElementById("wl-plan").value = btn.dataset.plan;
    document.getElementById("wl-box").scrollIntoView({ behavior: "smooth" });
    document.getElementById("wl-contact").focus();
  };
});

document.getElementById("wl-submit").onclick = async () => {
  const plan = document.getElementById("wl-plan").value.trim();
  const contact = document.getElementById("wl-contact").value.trim();
  const topic = document.getElementById("wl-topic").value.trim();
  if (!contact) return toast("이메일 또는 연락처를 입력해 주세요.");
  const msg = document.getElementById("wl-msg");
  try {
    const r = await fetch(WAITLIST_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ product: "ClipHook", plan, contact, topic, at: new Date().toISOString() })
    });
    msg.hidden = false;
    msg.textContent = r.ok ? "얼리버드 신청이 접수되었습니다. 감사합니다." : "전송 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.";
    if (r.ok) {
      document.getElementById("wl-contact").value = "";
      document.getElementById("wl-topic").value = "";
      toast("신청이 접수되었어요.");
    }
  } catch {
    msg.hidden = false;
    msg.textContent = "네트워크 상태를 확인해 주세요.";
  }
};

chInput.value = state.channel;
epInput.value = state.title;
setTheme(state.theme);
renderPresets();
renderEditors();
applyScene(0);

function tick(now) {
  const dt = Math.min(now - last, 100);
  last = now;
  const tot = totalMs();
  if (playing) {
    elapsed = (elapsed + dt) % tot;
    let acc = 0, nextIdx = 0;
    for (let i = 0; i < state.scenes.length; i++) {
      acc += Math.max(2, Number(state.scenes[i].sec) || 5) * 1000;
      if (elapsed < acc) { nextIdx = i; break; }
    }
    if (nextIdx !== idx) applyScene(nextIdx);
  }
  bar.style.width = ((elapsed / tot) * 100).toFixed(1) + "%";
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
