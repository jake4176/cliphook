const WAITLIST_ENDPOINT = "https://formspree.io/f/maejanka";

const PRESETS = [
  {
    id: "ai-team",
    badge: "AI",
    channel: "@CLIPHOOK",
    title: "혼자 일하는데 직원이 15명인 이유",
    theme: "theme-musinsa",
    bg: "bg_musinsa_mono.jpg",
    scenes: [
      { tag: "01", kicker: "TRIPLE HOOK", headline: "AI *하나씩* 쓰면\n진짜 느립니다", sub: "아직도 질문 하나씩 던지고 계신가요?", caption: "“아직도 AI한테 질문 하나씩 던지고 계신가요?”", sec: 4 },
      { tag: "02", kicker: "TIME LEAK", headline: "복붙만 하다가\n*하루가 끝*", sub: "글 창, 이미지 창, 개발 창… 새로 설명하는 시간이 아깝습니다.", caption: "“매번 복사·붙여넣기 하느라 내 시간은 다 날아갑니다.”", sec: 7 },
      { tag: "03", kicker: "SYSTEM", headline: "*15명 AI 직원*\n한 팀으로 구성", sub: "사업 해부·개발·글쓰기·마케터·3D를 역할별로 묶었습니다.", caption: "“역할별로 15명의 AI 직원을 한 폴더에 모았습니다.”", sec: 10 },
      { tag: "04", kicker: "ONE CLICK", headline: "목표 선택 →\n*팀 자동 조합*", sub: "프롬프트 한 번으로 사진·캡션·현지화까지 끝.", caption: "“목표 버튼 하나로 필요한 직원이 순서대로 움직입니다.”", sec: 11 },
      { tag: "05", kicker: "NEXT", headline: "혼자서도\n*풀 컴퍼니*", sub: "다음 편에선 실제 배포까지 보여드릴게요.", caption: "“다음 편에선 실제 배포까지 보여드릴게요. 아직도…”", sec: 10 }
    ]
  },
  {
    id: "bizkit-margin",
    badge: "BIZ",
    channel: "@BIZKIT.ALL",
    title: "많이 파는데 통장에 돈이 안 남는 이유",
    theme: "theme-apple",
    bg: "bg_apple_glass.jpg",
    scenes: [
      { tag: "01", kicker: "MARGIN CHECK", headline: "매출은 오르는데\n왜 *남는 게* 없을까?", sub: "범인은 90% 수수료·포장비 빠진 계산입니다.", caption: "“많이 팔았는데 통장이 비었다면 이걸 확인하세요.”", sec: 4 },
      { tag: "02", kicker: "REAL COST", headline: "재료비만 보면\n*무조건* 착각합니다", sub: "포장재·카드 수수료·플랫폼 수수료까지 진짜 원가.", caption: "“포장비와 수수료를 빼고 계산하면 마진이 부풀려집니다.”", sec: 7 },
      { tag: "03", kicker: "EXAMPLE", headline: "4,800원 팔면\n순이익 *2,482원*", sub: "원가·포장 44.8%, 수수료 3.5%를 뺀 실제 마진율 51.7%.", caption: "“4,800원짜리 하나 팔면 실제 순이익은 2,482원입니다.”", sec: 8 },
      { tag: "04", kicker: "ALERT", headline: "원가 오를 때마다\n*적자 품목* 표시", sub: "저장된 단가표에서 적자 메뉴를 바로 찾아내세요.", caption: "“재료비 오르는 날, 어떤 메뉴가 적자인지 바로 보이게.”", sec: 7 },
      { tag: "05", kicker: "FREE TOOL", headline: "가입 없이\n*지금 바로* 계산", sub: "프로필 링크에서 9개 업종 모두 무료로 열어보세요.", caption: "“프로필 링크 BizKit All에서 확인하세요.”", sec: 6 }
    ]
  },
  {
    id: "tips-list",
    badge: "LIFE",
    channel: "@HOME.NOTE",
    title: "조명이 공간 분위기를 바꾸는 이유",
    theme: "theme-ohou",
    bg: "bg_editorial_arch.jpg",
    scenes: [
      { tag: "01", kicker: "LIGHTING", headline: "가구보다 먼저\n*빛의 결*을 바꾸세요", sub: "같은 공간도 색온도 하나로 인상이 달라집니다.", caption: "“집 분위기를 바꾸고 싶다면 빛부터 확인하세요.”", sec: 4 },
      { tag: "02", kicker: "3000K", headline: "저녁엔 따뜻한\n*3000K* 전구색", sub: "벽면을 스치는 간접광이 눈의 피로를 덜어줍니다.", caption: "“저녁에 쉬는 거실과 침실은 3000K가 편안합니다.”", sec: 7 },
      { tag: "03", kicker: "4000K", headline: "주방과 드레스룸은\n*4000K* 중백색", sub: "음식 색과 옷 색이 가장 자연스럽게 보이는 구간.", caption: "“주방과 드레스룸은 깔끔한 4000K가 잘 맞아요.”", sec: 7 },
      { tag: "04", kicker: "TIP", headline: "메인등 끄고\n*간접등만* 켜보세요", sub: "낮은 조도와 그림자 대비가 호텔 무드를 만듭니다.", caption: "“밤엔 메인등을 끄고 간접조명만 남겨보세요.”", sec: 7 },
      { tag: "05", kicker: "SAVE", headline: "공간별 색온도\n*저장해 두고* 쓰세요", sub: "전구 바꿀 때 고민 시간을 확 줄여줍니다.", caption: "“저장해 두고 전구 고를 때 꺼내 보세요.”", sec: 6 }
    ]
  }
];

let state = structuredClone(PRESETS[0]);
let idx = 0, elapsed = 0, playing = true, last = performance.now(), customBg = false;

const phone = document.getElementById("phone");
const bgPhoto = document.getElementById("bg-photo");
const stage = document.getElementById("stage");
const bar = document.getElementById("bar");
const tagEl = document.getElementById("tag");
const wmEl = document.getElementById("wm");
const kickerEl = document.getElementById("kicker");
const headlineEl = document.getElementById("headline");
const subEl = document.getElementById("sub");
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

document.querySelectorAll(".nav-tab").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".nav-tab").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("view-" + btn.dataset.view).classList.add("active");
  };
});

function setTheme(theme, bg) {
  state.theme = theme;
  phone.className = "phone " + theme + (playing ? " kenburns" : "");
  if (bg && !customBg) {
    state.bg = bg;
    bgPhoto.src = bg;
  }
  document.querySelectorAll(".tchip").forEach(b => b.classList.toggle("active", b.dataset.theme === theme));
}

function renderPresets() {
  presetRow.innerHTML = PRESETS.map(p => `
    <button class="preset-btn ${p.id === state.id ? "active" : ""}" data-p="${p.id}" type="button">
      <strong>${p.title}</strong>
      <small>${p.badge}</small>
    </button>
  `).join("");
  presetRow.querySelectorAll("[data-p]").forEach(btn => {
    btn.onclick = () => {
      customBg = false;
      state = structuredClone(PRESETS.find(p => p.id === btn.dataset.p));
      idx = 0; elapsed = 0;
      setTheme(state.theme, state.bg);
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
  totalTimeEl.textContent = `${Math.round(totalMs() / 1000)}s`;
  sceneList.innerHTML = state.scenes.map((s, i) => `
    <div class="scene-box">
      <div class="scene-box-head">
        <span>SCENE ${s.tag}</span>
        <label style="flex-direction:row;align-items:center;gap:5px">
          초 <input type="number" min="2" max="20" value="${s.sec}" data-f="sec" data-i="${i}" style="width:52px;padding:3px 6px" />
        </label>
      </div>
      <input type="text" value="${esc(s.headline.replace(/\n/g," / "))}" data-f="headline" data-i="${i}" placeholder="헤드라인 (*강조* / 줄바꿈)" />
      <input type="text" value="${esc(s.sub)}" data-f="sub" data-i="${i}" placeholder="보조 문구" />
      <input type="text" value="${esc(s.caption)}" data-f="caption" data-i="${i}" placeholder="하단 자막" />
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
        totalTimeEl.textContent = `${Math.round(totalMs() / 1000)}s`;
      }
      state.scenes[i][f] = v;
      if (i === idx) applyScene(idx, true);
    };
  });
}

function applyScene(i, instant = false) {
  idx = i;
  const s = state.scenes[i];
  wmEl.textContent = state.channel;
  const update = () => {
    tagEl.textContent = s.tag;
    kickerEl.textContent = s.kicker;
    headlineEl.innerHTML = fmtH(s.headline);
    subEl.textContent = s.sub;
    captionEl.textContent = s.caption;
    stage.classList.add("in");
    phone.classList.remove("kenburns");
    void phone.offsetWidth;
    if (playing) phone.classList.add("kenburns");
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

document.querySelectorAll(".tchip").forEach(b => b.onclick = () => {
  customBg = false;
  setTheme(b.dataset.theme, b.dataset.bg);
});
document.getElementById("bg-upload").addEventListener("change", (ev) => {
  const f = ev.target.files?.[0];
  if (!f) return;
  const reader = new FileReader();
  reader.onload = () => {
    customBg = true;
    bgPhoto.src = reader.result;
    toast("Custom background loaded.");
  };
  reader.readAsDataURL(f);
});
document.querySelectorAll(".jbtn").forEach(b => b.onclick = () => jumpTo(Number(b.dataset.j)));
chInput.oninput = () => { state.channel = chInput.value; wmEl.textContent = state.channel; };
epInput.oninput = () => { state.title = epInput.value; };
playBtn.onclick = () => { playing = !playing; playBtn.textContent = playing ? "Pause" : "Play"; };
document.getElementById("restart-btn").onclick = () => { jumpTo(0); playing = true; playBtn.textContent = "Pause"; };

document.getElementById("btn-export-json").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }));
  a.download = `${state.id || "cliphook-episode"}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast("episode.json saved.");
};

document.getElementById("btn-copy-prompt").onclick = async () => {
  const prompt = `ClipHook 9:16 쇼츠 모션 스튜디오용 새 대본을 작성해 줘.\n주제: "${state.title}"\n형식: 5개 씬(훅→문제→반전→핵심→루프 엔딩), 총 35~42초, 강조 단어는 *별표* 처리해서 JSON으로 줘.`;
  try { await navigator.clipboard.writeText(prompt); toast("Prompt copied."); }
  catch { toast("Clipboard blocked."); }
};

document.querySelectorAll("[data-plan]").forEach(btn => {
  btn.onclick = () => {
    if (btn.dataset.plan === "Free") { document.querySelector('[data-view="studio"]').click(); return; }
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
    msg.textContent = r.ok ? "얼리버드 신청이 접수되었습니다." : "전송 실패. 잠시 후 다시 시도해 주세요.";
    if (r.ok) { document.getElementById("wl-contact").value = ""; document.getElementById("wl-topic").value = ""; toast("Submitted."); }
  } catch {
    msg.hidden = false;
    msg.textContent = "네트워크 오류";
  }
};

chInput.value = state.channel;
epInput.value = state.title;
setTheme(state.theme, state.bg);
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
