const WAITLIST_ENDPOINT = "https://formspree.io/f/maejanka";
const GEMINI_KEY_STORAGE = "cliphook_gemini_api_key";
const GEMINI_MODEL_STORAGE = "cliphook_gemini_model";
const DEFAULT_GEMINI_MODEL = "gemini-nano-banana-3";

const THEMES = [
  "theme-cinema-dark",
  "theme-minimal-white",
  "theme-neon-grad",
  "theme-warm-wood",
  "theme-magazine",
  "theme-glass"
];
const THEME_ALIAS = {
  "theme-musinsa": "theme-magazine",
  "theme-apple": "theme-glass",
  "theme-ohou": "theme-warm-wood",
  "theme-cine": "theme-cinema-dark",
  "theme-aurora": "theme-neon-grad",
  "theme-noir": "theme-cinema-dark"
};
const normalizeTheme = (t) => THEME_ALIAS[t] || (THEMES.includes(t) ? t : "theme-cinema-dark");
const BG_BY_THEME = {
  "theme-cinema-dark": "",
  "theme-minimal-white": "",
  "theme-neon-grad": "",
  "theme-warm-wood": "",
  "theme-magazine": "",
  "theme-glass": ""
};
const BGS = Object.values(BG_BY_THEME);

const PRESETS = [
  {
    id: "ai-team",
    badge: "AI",
    channel: "@CLIPHOOK",
    title: "혼자 일하는데 직원이 15명인 이유",
    theme: "theme-cinema-dark",
    bg: "",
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
    theme: "theme-neon-grad",
    bg: "",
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
    theme: "theme-warm-wood",
    bg: "",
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
let idx = 0, elapsed = 0, playing = true, last = performance.now(), customBg = false, uploadedBgSrc = "";
const sceneGenState = {};

const getGeminiKey = () => (localStorage.getItem(GEMINI_KEY_STORAGE) || "").trim();
const getGeminiModel = () => (localStorage.getItem(GEMINI_MODEL_STORAGE) || DEFAULT_GEMINI_MODEL).trim() || DEFAULT_GEMINI_MODEL;
const defaultScenePrompt = (s) => {
  const head = String(s?.headline || "").replace(/\*/g, "").replace(/\n/g, " ").trim();
  const title = String(state.title || "").trim();
  const topic = [title, head].filter(Boolean).join(" - ") || "editorial studio mood";
  return `${topic}. Vertical 9:16 editorial photography background, clean uncluttered center for typography, cinematic natural lighting, no text, no watermark.`;
};
const bgSrcForScene = (s) => (s && s.bgImage) ? s.bgImage : (customBg && uploadedBgSrc ? uploadedBgSrc : "");
const getOverlayAlpha = () => {
  const v = Number(state.overlay);
  return (Number.isFinite(v) ? Math.max(0, Math.min(90, v)) : 45) / 100;
};
const getSceneOverlayPct = (s) => {
  if (s && Number.isFinite(Number(s.overlay))) return Math.max(0, Math.min(90, Number(s.overlay)));
  return Number.isFinite(Number(state.overlay)) ? Math.max(0, Math.min(90, Number(state.overlay))) : 45;
};
/* 업로드/AI 이미지를 1080×1920 이하 JPEG로 줄여 JSON·자동저장 용량을 관리해요. */
function downscaleImageDataUrl(src, maxW = 1080, maxH = 1920) {
  return new Promise((resolve) => {
    const im = new Image();
    const timer = setTimeout(() => resolve(src), 4000);
    const done = (v) => { clearTimeout(timer); resolve(v); };
    im.onload = () => {
      try {
        const scale = Math.min(1, maxW / im.naturalWidth, maxH / im.naturalHeight);
        if (scale >= 1 && src.length < 900000) return done(src);
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(im.naturalWidth * scale));
        c.height = Math.max(1, Math.round(im.naturalHeight * scale));
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        done(c.toDataURL("image/jpeg", 0.85));
      } catch { done(src); }
    };
    im.onerror = () => done(src);
    im.src = src;
  });
}

/* 작업 자동저장: 새로고침해도 이어서 편집할 수 있어요. (이 브라우저에만 저장) */
const DRAFT_STORAGE = "cliphook_draft_v1";
let draftTimer = null;
function saveDraftSoon() {
  clearTimeout(draftTimer);
  draftTimer = setTimeout(() => {
    try {
      localStorage.setItem(DRAFT_STORAGE, JSON.stringify(state));
    } catch {
      // 이미지 때문에 용량이 넘치면 글자만이라도 저장해요.
      try {
        const slim = structuredClone(state);
        slim.scenes.forEach(s => { delete s.bgImage; });
        localStorage.setItem(DRAFT_STORAGE, JSON.stringify(slim));
      } catch {}
    }
  }, 600);
}

const lumaCache = new Map();
function measureImageLuma(src) {
  if (!src) return Promise.resolve(null);
  if (lumaCache.has(src)) return Promise.resolve(lumaCache.get(src));
  return new Promise((resolve) => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => {
      try {
        const cw = 32, ch = 56;
        const c = document.createElement("canvas");
        c.width = cw; c.height = ch;
        const g = c.getContext("2d");
        g.drawImage(im, 0, 0, cw, ch);
        const d = g.getImageData(0, Math.floor(ch * 0.25), cw, Math.floor(ch * 0.52)).data;
        let sum = 0, n = 0;
        for (let i = 0; i < d.length; i += 4) {
          sum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
          n++;
        }
        const luma = n ? sum / n : 120;
        lumaCache.set(src, luma);
        resolve(luma);
      } catch {
        resolve(null);
      }
    };
    im.onerror = () => resolve(null);
    im.src = src;
  });
}
function applyContrastMode(hasPhoto, rawLuma, alpha) {
  // Effective brightness after applying dark rgba(0,0,0,alpha) scrim
  const baseLuma = hasPhoto
    ? (rawLuma ?? 120)
    : (state.theme === "theme-minimal-white" ? 240 : 40);
  const effLuma = baseLuma * (1 - alpha);
  const isLight = effLuma > 145;
  phone.classList.toggle("auto-light-bg", isLight);
  phone.classList.toggle("auto-dark-bg", !isLight);
}
function applyOverlayStyle(hasPhoto, sceneObj = null) {
  const s = sceneObj || state.scenes[idx];
  const a = getSceneOverlayPct(s) / 100;
  const effAlpha = (state.theme === "theme-minimal-white" && !hasPhoto)
    ? 0
    : (hasPhoto ? a : Math.min(a, 0.35));
  phone.style.setProperty("--p-scrim-alpha", String(effAlpha));
  phone.classList.remove("photo-light-override");
  if (!hasPhoto) {
    applyContrastMode(false, null, effAlpha);
    return;
  }
  const src = bgSrcForScene(s);
  if (lumaCache.has(src)) {
    applyContrastMode(true, lumaCache.get(src), effAlpha);
  } else {
    measureImageLuma(src).then((luma) => {
      if (bgSrcForScene(state.scenes[idx]) === src) {
        applyContrastMode(true, luma, effAlpha);
      }
    });
  }
}

function openSettingsView(focusInput = false) {
  document.querySelectorAll(".nav-tab").forEach(b => b.classList.toggle("active", b.dataset.view === "settings"));
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === "view-settings"));
  if (focusInput) {
    setTimeout(() => document.getElementById("gemini-key-input")?.focus(), 80);
  }
}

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
const sceneDots = document.getElementById("scene-dots");
const chInput = document.getElementById("ch-input");
const epInput = document.getElementById("ep-input");
const epTitleView = document.getElementById("ep-title-view");
const toastEl = document.getElementById("toast");
const jsonImport = document.getElementById("json-import");

function toast(msg, ms = 2200) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toastEl.classList.remove("show"), ms);
}
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const fmtH = s => esc(s).replace(/\*([^*]+)\*/g, '<span class="hl">$1</span>');
const totalMs = () => state.scenes.reduce((a, b) => a + Math.max(2, Number(b.sec) || 5) * 1000, 0);
const fileBase = () => String(state.title || "").trim().replace(/[\\/:*?"<>|]/g, "").replace(/\s+/g, "-").slice(0, 40) || state.id || "cliphook";

function updateEpTitle() {
  epTitleView.textContent = state.title || "제목 없음";
  document.title = state.title ? `${state.title} · ClipHook` : "ClipHook — 9:16 쇼츠 모션 스튜디오";
}

document.querySelectorAll(".nav-tab").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".nav-tab").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("view-" + btn.dataset.view).classList.add("active");
  };
});

function setTheme(theme, bg) {
  const norm = normalizeTheme(theme);
  state.theme = norm;
  phone.className = "phone " + norm + (playing ? " kenburns" : "");
  if (typeof bg === "string") state.bg = bg;
  const s = state.scenes[idx];
  const src = bgSrcForScene(s);
  if (src) { bgPhoto.hidden = false; bgPhoto.src = src; }
  else { bgPhoto.hidden = true; bgPhoto.removeAttribute("src"); }
  applyOverlayStyle(!!src);
  applySceneBgTransform(s);
  saveDraftSoon();
  document.querySelectorAll(".tchip").forEach(b => b.classList.toggle("active", b.dataset.theme === norm));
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
      updateEpTitle();
      renderPresets();
      renderEditors();
      applyScene(0);
    };
  });
}

function applySceneBgTransform(s) {
  const hasSceneBg = !!(s && s.bgImage);
  phone.classList.toggle("has-custom-scene-bg", hasSceneBg);
  if (hasSceneBg) {
    const sx = Number(s.bgX) || 0;
    const sy = Number(s.bgY) || 0;
    const sc = Math.max(1, Math.min(2.5, Number(s.bgScale) || 1));
    bgPhoto.style.transition = "none";
    bgPhoto.style.transform = `translate(${sx}%, ${sy}%) scale(${sc})`;
  } else {
    bgPhoto.style.transition = "";
    bgPhoto.style.transform = "";
  }
}

function renderEditors() {
  totalTimeEl.textContent = `${Math.round(totalMs() / 1000)}s`;

  sceneDots.innerHTML = state.scenes.map((s, i) =>
    `<button class="jbtn ${i === idx ? "active" : ""}" data-j="${i}" type="button">${String(i + 1).padStart(2, "0")}</button>`
  ).join("");
  sceneDots.querySelectorAll(".jbtn").forEach(b => b.onclick = () => jumpTo(Number(b.dataset.j)));

  // 지금 편집 중인 씬만 펼치고, 나머지는 한 줄로 접어요.
  sceneList.innerHTML = state.scenes.map((s, i) => {
    const srcLabel = s.bgImage ? (s.bgSource === "ai" ? "AI 생성" : "업로드 사진") : (customBg ? "전체 업로드" : "기본 테마");
    const srcCls = s.bgImage ? (s.bgSource === "ai" ? "ai" : "upload") : "";
    if (i !== idx) {
      const peek = esc(String(s.headline || "").replace(/\n/g, " ").replace(/\*/g, "").slice(0, 20));
      return `
        <div class="scene-box">
          <button class="scene-box-head" type="button" data-jump="${i}" aria-expanded="false">
            <span>SCENE ${s.tag}</span>
            <span class="sb-peek">${srcLabel} · ${s.sec}초 · ${peek}</span>
          </button>
        </div>`;
    }
    const scPct = Math.round((Math.max(1, Math.min(2.5, Number(s.bgScale) || 1))) * 100);
    const ovPct = getSceneOverlayPct(s);
    const hasOvOverride = Number.isFinite(Number(s.overlay));
    return `
      <div class="scene-box open">
        <button class="scene-box-head" type="button" data-jump="${i}" aria-expanded="true">
          <span>SCENE ${s.tag} 편집 중</span>
          <span class="sb-peek">${s.sec}초</span>
        </button>
        <label class="field">초
          <input type="number" min="2" max="20" value="${s.sec}" data-f="sec" data-i="${i}" style="width:70px" />
        </label>
        <label class="field">헤드라인 (*강조* · / 줄바꿈)
          <input type="text" value="${esc(s.headline.replace(/\n/g," / "))}" data-f="headline" data-i="${i}" placeholder="헤드라인" />
        </label>
        <label class="field">보조 문구
          <input type="text" value="${esc(s.sub)}" data-f="sub" data-i="${i}" placeholder="보조 문구" />
        </label>
        <label class="field">하단 자막
          <input type="text" value="${esc(s.caption)}" data-f="caption" data-i="${i}" placeholder="하단 자막" />
        </label>
        <div class="scene-ai-box">
          <div class="bg-source-row">
            <span>현재 씬 배경</span>
            <span class="bg-src-badge ${srcCls}">${srcLabel}</span>
          </div>
          <div class="scene-ai-actions">
            <label class="ghost-btn file-btn">사진 업로드
              <input type="file" accept="image/*" data-upload-scene="${i}" hidden />
            </label>
          ${s.bgImage ? `<button class="ghost-btn" type="button" data-clear-bg="${i}">배경 제거</button>` : ""}
          </div>
          <div class="bg-adjust-box">
            <div class="bg-adjust-row">
              <span>이 씬 오버레이 강도</span>
              <input type="range" min="0" max="90" step="5" value="${ovPct}" data-overlay-scene="${i}" />
              <span id="scene-ov-val">${ovPct}%</span>
            </div>
            ${hasOvOverride ? `<div class="bg-adjust-row"><span class="bg-drag-hint">씬별 개별 설정 중</span><button class="ghost-btn" type="button" data-reset-ov="${i}" style="padding:2px 8px;font-size:11px">전체 값으로</button></div>` : ""}
          </div>
          ${s.bgImage ? `
            <div class="bg-adjust-box">
              <div class="bg-adjust-row">
                <span>확대/축소</span>
                <input type="range" min="100" max="250" step="5" value="${scPct}" data-scale-scene="${i}" />
                <span id="bg-scale-val">${scPct}%</span>
              </div>
              <div class="bg-adjust-row">
                <span class="bg-drag-hint">미리보기 화면을 드래그해 위치 조정</span>
                <button class="ghost-btn" type="button" data-reset-pos="${i}" style="padding:3px 8px;font-size:11px">위치 초기화</button>
              </div>
            </div>
          ` : ""}
          <label class="field">AI 배경 프롬프트 (9:16)
            <textarea rows="2" data-f="imgPrompt" data-i="${i}" placeholder="이미지 생성 프롬프트">${esc(s.imgPrompt || defaultScenePrompt(s))}</textarea>
          </label>
          <div class="scene-ai-actions">
            <button class="solid-btn btn-ai-gen" type="button" data-gen="${i}" ${sceneGenState[i]?.loading ? "disabled" : ""}>
              ${sceneGenState[i]?.loading ? '<span class="spinner"></span> 생성 중...' : (s.bgSource === "ai" && s.bgImage ? "다시 생성" : "AI 이미지 생성")}
            </button>
          </div>
          ${sceneGenState[i]?.loading ? '<div class="scene-ai-status">Gemini로 9:16 배경 이미지를 생성하고 있어요...</div>' : ""}
          ${sceneGenState[i]?.err ? `<div class="scene-ai-err">${esc(sceneGenState[i].err)}</div>` : ""}
        </div>
      </div>`;
  }).join("");

  sceneList.querySelectorAll("[data-jump]").forEach(btn => {
    btn.onclick = () => jumpTo(Number(btn.dataset.jump));
  });
  sceneList.querySelectorAll("[data-gen]").forEach(btn => {
    btn.onclick = () => generateSceneImage(Number(btn.dataset.gen));
  });
  sceneList.querySelectorAll("[data-upload-scene]").forEach(inp => {
    inp.onchange = (ev) => {
      const f = ev.target.files?.[0];
      const i = Number(inp.dataset.uploadScene);
      if (!f || !state.scenes[i]) return;
      const reader = new FileReader();
      reader.onload = async () => {
        state.scenes[i].bgImage = await downscaleImageDataUrl(reader.result);
        state.scenes[i].bgSource = "upload";
        state.scenes[i].bgX = 0;
        state.scenes[i].bgY = 0;
        state.scenes[i].bgScale = 1;
        delete sceneGenState[i];
        applyScene(i, true);
        renderEditors();
        toast(`씬 ${state.scenes[i].tag}에 내 사진을 넣었어요. 미리보기를 드래그해 위치를 조절하세요.`);
      };
      reader.readAsDataURL(f);
      ev.target.value = "";
    };
  });
  sceneList.querySelectorAll("[data-overlay-scene]").forEach(inp => {
    inp.oninput = () => {
      const i = Number(inp.dataset.overlayScene);
      const v = Math.max(0, Math.min(90, Number(inp.value) || 0));
      state.scenes[i].overlay = v;
      const lbl = document.getElementById("scene-ov-val");
      if (lbl) lbl.textContent = `${v}%`;
      if (i === idx) applyOverlayStyle(!!bgSrcForScene(state.scenes[i]), state.scenes[i]);
    };
  });
  sceneList.querySelectorAll("[data-reset-ov]").forEach(btn => {
    btn.onclick = () => {
      const i = Number(btn.dataset.resetOv);
      delete state.scenes[i].overlay;
      if (i === idx) applyOverlayStyle(!!bgSrcForScene(state.scenes[i]), state.scenes[i]);
      renderEditors();
    };
  });
  sceneList.querySelectorAll("[data-scale-scene]").forEach(inp => {
    inp.oninput = () => {
      const i = Number(inp.dataset.scaleScene);
      const v = Math.max(100, Math.min(250, Number(inp.value) || 100));
      state.scenes[i].bgScale = v / 100;
      const lbl = document.getElementById("bg-scale-val");
      if (lbl) lbl.textContent = `${v}%`;
      if (i === idx) applySceneBgTransform(state.scenes[i]);
    };
  });
  sceneList.querySelectorAll("[data-reset-pos]").forEach(btn => {
    btn.onclick = () => {
      const i = Number(btn.dataset.resetPos);
      state.scenes[i].bgX = 0;
      state.scenes[i].bgY = 0;
      state.scenes[i].bgScale = 1;
      applySceneBgTransform(state.scenes[i]);
      renderEditors();
    };
  });
  sceneList.querySelectorAll("[data-clear-bg]").forEach(btn => {
    btn.onclick = () => {
      const i = Number(btn.dataset.clearBg);
      delete state.scenes[i].bgImage;
      delete state.scenes[i].bgSource;
      delete state.scenes[i].bgX;
      delete state.scenes[i].bgY;
      delete state.scenes[i].bgScale;
      delete sceneGenState[i];
      applyScene(i, true);
      renderEditors();
      toast("이 씬의 배경을 제거했어요.");
    };
  });

  sceneList.querySelectorAll("input[data-f], textarea[data-f]").forEach(inp => {
    inp.oninput = () => {
      const i = Number(inp.dataset.i);
      const f = inp.dataset.f;
      let v = inp.value;
      if (f === "headline") v = v.replace(/\s*\/\s*/g, "\n");
      if (f === "sec") v = Math.max(2, Math.min(20, Number(v) || 5));
      state.scenes[i][f] = v;
      if (f === "sec") totalTimeEl.textContent = `${Math.round(totalMs() / 1000)}s`;
      saveDraftSoon();
      if (i === idx && f !== "imgPrompt") applyScene(idx, true);
    };
  });
  saveDraftSoon();
}

function applyScene(i, instant = false) {
  idx = i;
  const s = state.scenes[i];
  wmEl.textContent = state.channel;
  const targetBg = bgSrcForScene(s);
  if (targetBg) {
    bgPhoto.hidden = false;
    if (bgPhoto.getAttribute("src") !== targetBg) bgPhoto.src = targetBg;
  } else {
    bgPhoto.hidden = true;
    bgPhoto.removeAttribute("src");
  }
  applyOverlayStyle(!!targetBg);
  applySceneBgTransform(s);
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
  // 씬을 직접 골라 편집할 때는 자동 재생을 멈춰요. (편집 중에 화면이 넘어가지 않게)
  if (playing) { playing = false; playBtn.textContent = "재생"; }
  applyScene(i);
  renderEditors();
}

document.querySelectorAll(".tchip").forEach(b => b.onclick = () => {
  setTheme(b.dataset.theme);
});
const overlayRange = document.getElementById("overlay-range");
const overlayVal = document.getElementById("overlay-val");
if (overlayRange) {
  overlayRange.oninput = () => {
    const v = Math.max(0, Math.min(90, Number(overlayRange.value) || 0));
    state.overlay = v;
    if (overlayVal) overlayVal.textContent = `${v}%`;
    applyOverlayStyle(!!bgSrcForScene(state.scenes[idx]));
  };
}
// Drag-to-pan per-scene background directly on the 9:16 preview
let dragCtx = null;
phone.addEventListener("pointerdown", (ev) => {
  const s = state.scenes[idx];
  if (!s || !s.bgImage) return;
  dragCtx = {
    startX: ev.clientX,
    startY: ev.clientY,
    origX: Number(s.bgX) || 0,
    origY: Number(s.bgY) || 0,
    w: phone.clientWidth || 340,
    h: phone.clientHeight || 604
  };
  phone.classList.add("dragging");
  phone.setPointerCapture?.(ev.pointerId);
});
phone.addEventListener("pointermove", (ev) => {
  if (!dragCtx) return;
  const s = state.scenes[idx];
  if (!s) return;
  const dx = ((ev.clientX - dragCtx.startX) / dragCtx.w) * 100;
  const dy = ((ev.clientY - dragCtx.startY) / dragCtx.h) * 100;
  s.bgX = Math.max(-50, Math.min(50, dragCtx.origX + dx));
  s.bgY = Math.max(-50, Math.min(50, dragCtx.origY + dy));
  applySceneBgTransform(s);
});
const endDrag = () => {
  if (!dragCtx) return;
  dragCtx = null;
  phone.classList.remove("dragging");
};
phone.addEventListener("pointerup", endDrag);
phone.addEventListener("pointercancel", endDrag);

document.getElementById("bg-upload").addEventListener("change", (ev) => {
  const f = ev.target.files?.[0];
  if (!f) return;
  const reader = new FileReader();
  reader.onload = async () => {
    customBg = true;
    uploadedBgSrc = await downscaleImageDataUrl(reader.result);
    applyScene(idx, true);
    renderEditors();
    toast("전체 기본 배경 사진을 바꿨어요. (개별 씬 사진이 없는 씬에 적용됩니다)");
  };
  reader.readAsDataURL(f);
  ev.target.value = "";
});
chInput.oninput = () => { state.channel = chInput.value; wmEl.textContent = state.channel; saveDraftSoon(); };
epInput.oninput = () => { state.title = epInput.value; updateEpTitle(); saveDraftSoon(); };
playBtn.onclick = () => { playing = !playing; playBtn.textContent = playing ? "일시정지" : "재생"; };
document.getElementById("restart-btn").onclick = () => { jumpTo(0); playing = true; playBtn.textContent = "일시정지"; };

document.getElementById("btn-export-json").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }));
  a.download = `${fileBase()}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast("에피소드 JSON을 저장했어요.");
};

document.getElementById("btn-copy-prompt").onclick = async () => {
  const prompt =
`ClipHook 9:16 쇼츠 대본을 JSON 하나로만 답해 줘. 설명 문장 없이 JSON만.
주제: "${state.title || ""}"
씬 5개(훅 → 문제 → 반전 → 핵심 → 루프 엔딩), 총 35~42초. 강조할 단어는 *별표*로 감싸고, 줄바꿈은 \\n으로 넣어 줘.

아래 형식 그대로 만들어 줘:
{"channel":"@CLIPHOOK","title":"에피소드 제목","theme":"theme-musinsa","bg":"bg_musinsa_mono.jpg","scenes":[{"tag":"01","kicker":"HOOK","headline":"첫 줄\\n*강조* 단어","sub":"보조 문구","caption":"하단 자막","sec":4},{"tag":"02","kicker":"","headline":"","sub":"","caption":"","sec":7},{"tag":"03","kicker":"","headline":"","sub":"","caption":"","sec":8},{"tag":"04","kicker":"","headline":"","sub":"","caption":"","sec":7},{"tag":"05","kicker":"","headline":"","sub":"","caption":"","sec":6}]}

theme은 theme-cinema-dark, theme-minimal-white, theme-neon-grad, theme-warm-wood, theme-magazine, theme-glass 중 하나로.
완성한 JSON은 ClipHook의 [JSON 불러오기]에 넣으면 바로 적용돼.`;
  try { await navigator.clipboard.writeText(prompt); toast("대본 프롬프트를 복사했어요. AI에 붙여넣고 돌려받은 JSON을 [JSON 불러오기]로 넣어 주세요.", 4000); }
  catch { toast("클립보드가 막혀 있어요. 직접 복사해 주세요."); }
};

/* ---------- JSON 불러오기 ---------- */
function loadEpisode(raw) {
  if (!raw || typeof raw !== "object") throw new Error("invalid");
  const rawScenes = Array.isArray(raw.scenes) ? raw.scenes.filter(s => s && typeof s === "object") : [];
  if (!rawScenes.length) throw new Error("no scenes");
  const scenes = rawScenes.slice(0, 8).map((s, i) => ({
    tag: String(s.tag ?? String(i + 1).padStart(2, "0")).slice(0, 4),
    kicker: String(s.kicker ?? "").slice(0, 40),
    headline: String(s.headline ?? "").slice(0, 120),
    sub: String(s.sub ?? "").slice(0, 160),
    caption: String(s.caption ?? "").slice(0, 160),
    sec: Math.min(20, Math.max(2, Number(s.sec) || 5)),
    ...(typeof s.imgPrompt === "string" && s.imgPrompt.trim() ? { imgPrompt: s.imgPrompt } : {}),
    ...(typeof s.bgImage === "string" && s.bgImage.trim() ? { bgImage: s.bgImage } : {}),
    ...(s.bgSource === "ai" || s.bgSource === "upload" ? { bgSource: s.bgSource } : {}),
    ...(Number.isFinite(Number(s.bgX)) ? { bgX: Number(s.bgX) } : {}),
    ...(Number.isFinite(Number(s.bgY)) ? { bgY: Number(s.bgY) } : {}),
    ...(Number.isFinite(Number(s.bgScale)) ? { bgScale: Number(s.bgScale) } : {}),
    ...(Number.isFinite(Number(s.overlay)) ? { overlay: Math.max(0, Math.min(90, Number(s.overlay))) } : {})
  }));
  const theme = normalizeTheme(raw.theme || state.theme);
  const bg = typeof raw.bg === "string" ? raw.bg : "";
  state = {
    id: typeof raw.id === "string" ? raw.id : "imported",
    badge: typeof raw.badge === "string" ? raw.badge : "JSON",
    channel: String(raw.channel || "@CLIPHOOK").slice(0, 30),
    title: String(raw.title || "불러온 에피소드").slice(0, 60),
    theme, bg,
    overlay: Number.isFinite(Number(raw.overlay)) ? Math.max(0, Math.min(90, Number(raw.overlay))) : 45,
    scenes
  };
  if (overlayRange) overlayRange.value = String(state.overlay);
  if (overlayVal) overlayVal.textContent = `${state.overlay}%`;
  customBg = false;
  idx = 0; elapsed = 0;
  setTheme(state.theme, state.bg);
  chInput.value = state.channel;
  epInput.value = state.title;
  wmEl.textContent = state.channel;
  updateEpTitle();
  renderPresets();
  renderEditors();
  applyScene(0);
}

function parseLooseJson(text) {
  let clean = String(text || "").replace(/^\uFEFF/, "").trim();
  const fence = clean.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) clean = fence[1].trim();
  try { return JSON.parse(clean); } catch {}
  const firstBrace = clean.indexOf("{");
  const lastBrace = clean.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return JSON.parse(clean.slice(firstBrace, lastBrace + 1));
  }
  return JSON.parse(clean);
}

const importModal = document.getElementById("import-modal");
const importErr = document.getElementById("import-err");
const jsonPaste = document.getElementById("json-paste");
const openImportModal = () => {
  importErr.hidden = true;
  importModal.hidden = false;
  setTimeout(() => jsonPaste.focus(), 50);
};
const closeImportModal = () => { importModal.hidden = true; };

document.getElementById("btn-import-json").onclick = openImportModal;
document.getElementById("btn-close-import").onclick = closeImportModal;
document.getElementById("btn-cancel-import").onclick = closeImportModal;
importModal.addEventListener("click", (ev) => {
  if (ev.target === importModal) closeImportModal();
});

document.getElementById("btn-apply-import").onclick = () => {
  const rawText = jsonPaste.value.trim();
  if (!rawText) {
    importErr.hidden = false;
    importErr.textContent = "JSON 내용을 붙여넣거나 .json 파일을 선택해 주세요.";
    return;
  }
  try {
    loadEpisode(parseLooseJson(rawText));
    jsonPaste.value = "";
    closeImportModal();
    toast(`에피소드 "${state.title}" 을(를) 불러왔어요.`, 3000);
  } catch (e) {
    importErr.hidden = false;
    importErr.textContent = e.message === "no scenes"
      ? "scenes 배열이 비어 있거나 없습니다. 프롬프트 형식을 확인해 주세요."
      : "JSON을 읽지 못했어요. 중괄호 { }와 따옴표가 맞는지 확인해 주세요.";
  }
};

jsonImport.addEventListener("change", async (ev) => {
  const f = ev.target.files?.[0];
  if (!f) return;
  try {
    const text = await f.text();
    jsonPaste.value = text;
    loadEpisode(parseLooseJson(text));
    jsonPaste.value = "";
    closeImportModal();
    toast(`에피소드 "${state.title}" 을(를) 불러왔어요.`, 3000);
  } catch (e) {
    importErr.hidden = false;
    importErr.textContent = e.message === "no scenes"
      ? "scenes 배열이 비어 있거나 없습니다."
      : "JSON 파일을 읽지 못했어요. ClipHook에서 내보낸 형식인지 확인해 주세요.";
  } finally {
    ev.target.value = "";
  }
});

/* ---------- 1080×1920 WebM 영상 내보내기 ---------- */
function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, align) {
  ctx.textAlign = align;
  const paragraphs = String(text).split("\n");
  let curY = y;
  for (const para of paragraphs) {
    const words = para.split(" ");
    let line = "";
    for (const w of words) {
      const test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, curY);
        line = w;
        curY += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) {
      ctx.fillText(line, x, curY);
      curY += lineHeight;
    }
  }
  return curY;
}

// *강조* 를 미리보기와 똑같이 그리기 위한 토큰 나누기
function richUnits(text) {
  const parts = String(text).split("*");
  const units = [];
  parts.forEach((part, i) => {
    if (!part) return;
    const hl = i % 2 === 1;
    for (const bit of part.split(/(\n|[ \t]+)/)) {
      if (!bit) continue;
      if (bit === "\n") units.push({ type: "br" });
      else if (/^[ \t]+$/.test(bit)) units.push({ type: "space", t: " ", hl });
      else units.push({ type: "word", t: bit, hl });
    }
  });
  return units;
}

function richLines(ctx, units, maxWidth) {
  const lines = [];
  let line = [], w = 0;
  const flush = () => {
    while (line.length && line[line.length - 1].type === "space") line.pop();
    if (line.length) lines.push(line);
    line = []; w = 0;
  };
  for (const u of units) {
    if (u.type === "br") { flush(); continue; }
    if (u.type === "space") { if (line.length) { line.push(u); w += ctx.measureText(" ").width; } continue; }
    const uw = ctx.measureText(u.t).width;
    if (line.length && w + uw > maxWidth) flush();
    line.push(u); w += uw;
  }
  flush();
  return lines;
}

function drawRich(ctx, text, x, y, maxWidth, lineHeight, align, style) {
  const lines = richLines(ctx, richUnits(text), maxWidth);
  let curY = y;
  for (const line of lines) {
    let lineW = 0;
    for (const u of line) lineW += ctx.measureText(u.t).width;
    let cx = align === "center" ? x - lineW / 2 : align === "right" ? x - lineW : x;
    ctx.textAlign = "left";
    for (const u of line) {
      const uw = ctx.measureText(u.t).width;
      if (u.type === "word" && u.hl && style.hlBg) {
        const pad = style.hlPad || 0;
        ctx.fillStyle = style.hlBg;
        ctx.fillRect(cx - pad, curY - style.size * 0.88, uw + pad * 2, style.size * 1.08);
        // Red/colored highlight box text is always white
        ctx.fillStyle = style.hlBg.toLowerCase() === "#ff4d4f" ? "#ffffff" : style.hlColor;
      } else {
        ctx.fillStyle = u.hl ? style.hlColor : style.color;
      }
      ctx.fillText(u.t, cx, curY);
      cx += uw;
    }
    curY += lineHeight;
  }
  return curY;
}

let exporting = false, cancelRequested = false;

document.getElementById("btn-export-video").onclick = () => {
  if (exporting) { cancelRequested = true; return; }
  exportVideo();
};
document.getElementById("btn-export-video-2").onclick = () => {
  if (exporting) { cancelRequested = true; return; }
  exportVideo();
};

async function generateSceneImage(i) {
  const apiKey = getGeminiKey();
  if (!apiKey) {
    toast("설정에서 Gemini API 키를 입력하세요", 3500);
    openSettingsView(true);
    return;
  }
  const s = state.scenes[i];
  if (!s) return;
  const prompt = (s.imgPrompt || defaultScenePrompt(s)).trim();
  const model = getGeminiModel();
  sceneGenState[i] = { loading: true, err: "" };
  renderEditors();

  try {
    // 키는 URL이 아닌 헤더로 보내요. (주소창·로그에 키가 남지 않게)
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseModalities: ["IMAGE"],
          imageConfig: { aspectRatio: "9:16" }
        }
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data?.error?.message || `요청 실패 (HTTP ${res.status})`);
    }
    const parts = data?.candidates?.[0]?.content?.parts || [];
    const imgPart = parts.find(p => p?.inlineData?.data || p?.inline_data?.data);
    if (!imgPart) {
      const txt = parts.find(p => p?.text)?.text;
      throw new Error(txt ? `이미지 대신 텍스트 응답: ${String(txt).slice(0, 120)}` : "응답에 이미지 데이터가 없습니다. 모델 ID 또는 프롬프트를 확인해 주세요.");
    }
    const inline = imgPart.inlineData || imgPart.inline_data;
    const mime = inline.mimeType || inline.mime_type || "image/png";
    s.bgImage = await downscaleImageDataUrl(`data:${mime};base64,${inline.data}`);
    s.bgSource = "ai";
    s.bgX = 0;
    s.bgY = 0;
    s.bgScale = 1;
    s.imgPrompt = prompt;
    sceneGenState[i] = { loading: false, err: "" };
    if (i === idx) applyScene(i, true);
    renderEditors();
    toast(`씬 ${s.tag} 배경 이미지를 생성했어요!`);
  } catch (err) {
    sceneGenState[i] = { loading: false, err: `생성 실패: ${err.message || err}` };
    renderEditors();
    toast("이미지 생성에 실패했어요. 에러 메시지를 확인해 주세요.", 3500);
  }
}

// Settings UI wiring (localStorage only, never sent to any server except Google Gemini API)
const geminiKeyInput = document.getElementById("gemini-key-input");
const geminiModelInput = document.getElementById("gemini-model-input");
const geminiKeyStatus = document.getElementById("gemini-key-status");
const geminiMsg = document.getElementById("gemini-msg");
function refreshGeminiStatus() {
  const hasKey = !!getGeminiKey();
  geminiKeyStatus.textContent = hasKey ? "저장됨 (localStorage)" : "미설정";
  geminiKeyStatus.classList.toggle("ok", hasKey);
  geminiKeyInput.value = getGeminiKey();
  geminiModelInput.value = getGeminiModel();
}
document.getElementById("btn-save-gemini").onclick = () => {
  const k = geminiKeyInput.value.trim();
  const m = geminiModelInput.value.trim() || DEFAULT_GEMINI_MODEL;
  if (!k) {
    geminiMsg.hidden = false;
    geminiMsg.textContent = "API 키를 입력해 주세요.";
    return;
  }
  localStorage.setItem(GEMINI_KEY_STORAGE, k);
  localStorage.setItem(GEMINI_MODEL_STORAGE, m);
  refreshGeminiStatus();
  geminiMsg.hidden = false;
  geminiMsg.textContent = "이 브라우저(localStorage)에 저장했습니다.";
  toast("Gemini API 키를 저장했어요.");
};
document.getElementById("btn-clear-gemini").onclick = () => {
  localStorage.removeItem(GEMINI_KEY_STORAGE);
  refreshGeminiStatus();
  geminiMsg.hidden = false;
  geminiMsg.textContent = "저장된 API 키를 삭제했습니다.";
  toast("Gemini API 키를 삭제했어요.");
};
refreshGeminiStatus();

document.addEventListener("visibilitychange", () => {
  if (exporting && document.hidden) toast("탭을 벗어나면 녹화가 끊길 수 있어요. 화면을 켜 둬 주세요.", 4000);
});

async function exportVideo() {
  if (exporting) return;
  if (typeof MediaRecorder === "undefined") {
    toast("이 브라우저는 영상 내보내기를 지원하지 않아요. Chrome·Edge에서 해 주세요.", 3500);
    return;
  }
  exporting = true;
  cancelRequested = false;
  const btn1 = document.getElementById("btn-export-video");
  const btn2 = document.getElementById("btn-export-video-2");
  const orig1 = btn1.textContent, orig2 = btn2.textContent;
  btn1.classList.add("busy"); btn2.classList.add("busy");

  const W = 1080, H = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");

  // Preload default & per-scene backdrop images
  const loadImg = (src) => new Promise((resolve) => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => resolve(im);
    im.onerror = () => resolve(im);
    im.src = src;
  });
  const imgMap = new Map();
  const uniqueSrcs = [...new Set([
    bgPhoto.currentSrc || bgPhoto.src,
    ...state.scenes.map(s => bgSrcForScene(s))
  ].filter(Boolean))];
  await Promise.all(uniqueSrcs.map(async (src) => {
    imgMap.set(src, await loadImg(src));
  }));
  const fallbackImg = imgMap.get(bgPhoto.currentSrc || bgPhoto.src) || new Image();
  // 씬별 배경 밝기를 재서 내보낸 영상에서도 글자 색을 자동으로 맞춰요.
  const lumaMap = new Map();
  await Promise.all(uniqueSrcs.map(async (src) => { lumaMap.set(src, await measureImageLuma(src)); }));

  // 미리보기와 같은 글자 크기·굵기·정렬을 그대로 가져와요.
  const k = W / (phone.clientWidth || 340);
  const csP = getComputedStyle(phone);
  const accent = csP.getPropertyValue("--p-accent").trim() || "#ffffff";
  const hlBg = csP.getPropertyValue("--p-hl-bg").trim();
  const hlColor = hlBg ? (csP.getPropertyValue("--p-hl-color").trim() || "#000000") : accent;
  const hlPad = hlBg ? (parseFloat(csP.getPropertyValue("--p-hl-pad")) || 6) * k : 0;
  const isCenter = csP.getPropertyValue("--p-align").trim() === "center";

  const metricOf = (el) => {
    const c = getComputedStyle(el);
    const fs = parseFloat(c.fontSize) || 16;
    const lh = parseFloat(c.lineHeight);
    return { size: fs * k, lh: (isFinite(lh) ? lh : fs * 1.25) * k, font: c.fontFamily, weight: c.fontWeight };
  };
  const mK = metricOf(kickerEl), mT = metricOf(headlineEl), mS = metricOf(subEl), mC = metricOf(captionEl);

  const mime = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"].find(m => MediaRecorder.isTypeSupported(m)) || "";
  const stream = canvas.captureStream(30);
  const rec = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 6_000_000 } : undefined);
  const chunks = [];
  rec.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };

  const done = new Promise((resolve) => { rec.onstop = resolve; });
  const totalSec = Math.min(totalMs() / 1000, 60);
  rec.start();
  toast(`내보내기를 시작했어요. 약 ${Math.round(totalSec)}초 걸려요. 끝날 때까지 이 화면을 켜 두세요.`, 5000);

  const startWall = performance.now();
  const drawFrame = () => {
    if (cancelRequested) { try { rec.stop(); } catch {} return; }

    const tSec = Math.min((performance.now() - startWall) / 1000, totalSec);
    let acc = 0, sIdx = 0, localT = 0;
    for (let i = 0; i < state.scenes.length; i++) {
      const d = Math.max(2, Number(state.scenes[i].sec) || 5);
      if (tSec < acc + d || i === state.scenes.length - 1) {
        sIdx = i; localT = Math.max(0, tSec - acc); break;
      }
      acc += d;
    }
    const sc = state.scenes[sIdx];
    const pct = Math.min(100, Math.round((tSec / totalSec) * 100));
    btn1.textContent = `내보내는 중 ${pct}%`;
    btn2.textContent = `취소 (${pct}%)`;

    // Background art gradient (rich layered theme background)
    const drawThemeBackdrop = () => {
      const g = ctx.createLinearGradient(0, 0, W * 0.4, H);
      if (state.theme === "theme-minimal-white") {
        g.addColorStop(0, "#fafaf8"); g.addColorStop(0.55, "#f0efe9"); g.addColorStop(1, "#e7e5dd");
      } else if (state.theme === "theme-neon-grad") {
        g.addColorStop(0, "#120826"); g.addColorStop(0.55, "#0d1638"); g.addColorStop(1, "#070b1f");
      } else if (state.theme === "theme-warm-wood") {
        g.addColorStop(0, "#6e4f37"); g.addColorStop(0.52, "#4b3424"); g.addColorStop(1, "#2c1e14");
      } else if (state.theme === "theme-magazine") {
        g.addColorStop(0, "#161515"); g.addColorStop(0.55, "#1d1b1a"); g.addColorStop(1, "#0e0e0f");
      } else if (state.theme === "theme-glass") {
        g.addColorStop(0, "#0f172a"); g.addColorStop(0.52, "#172554"); g.addColorStop(1, "#0c1222");
      } else {
        g.addColorStop(0, "#0b0d12"); g.addColorStop(0.52, "#161820"); g.addColorStop(1, "#0a0a0c");
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    };
    drawThemeBackdrop();

    // Scene photo or AI image if set
    const scSrc = bgSrcForScene(sc);
    const img = scSrc ? imgMap.get(scSrc) : null;
    if (img && img.naturalWidth > 0) {
      const hasCustom = !!sc.bgImage;
      const zoom = hasCustom
        ? Math.max(1, Math.min(2.5, Number(sc.bgScale) || 1))
        : (1.03 + Math.min(localT / 8, 1) * 0.08);
      const offX = hasCustom ? ((Number(sc.bgX) || 0) / 100) * W : 0;
      const offY = hasCustom ? ((Number(sc.bgY) || 0) / 100) * H : 0;
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = W / H;
      let dw, dh;
      if (ir > cr) { dh = H * zoom; dw = dh * ir; }
      else { dw = W * zoom; dh = dw / ir; }
      ctx.drawImage(img, (W - dw) / 2 + offX, (H - dh) / 2 + offY, dw, dh);
    }

    // Dynamic overlay scrim matching per-scene slider (or global default)
    const hasPhotoNow = !!(img && img.naturalWidth > 0);
    const sceneOv = getSceneOverlayPct(sc) / 100;
    const scrimAlpha = state.theme === "theme-minimal-white" && !hasPhotoNow
      ? 0
      : (hasPhotoNow ? sceneOv : Math.min(sceneOv, 0.35));
    ctx.fillStyle = `rgba(0,0,0,${scrimAlpha})`;
    ctx.fillRect(0, 0, W, H);

    // 미리보기와 같은 자동 대비: 밝은 배경이면 어두운 글자
    const baseLuma = hasPhotoNow ? (lumaMap.get(scSrc) ?? 120) : (state.theme === "theme-minimal-white" ? 240 : 40);
    const isLightBg = baseLuma * (1 - scrimAlpha) > 145;
    const ink = isLightBg ? "#111113" : "#ffffff";
    const inkSub = isLightBg ? "rgba(17,17,19,0.88)" : "rgba(255,255,255,0.92)";
    const accentNow = isLightBg && state.theme !== "theme-magazine" ? "#111113" : accent;
    ctx.shadowColor = isLightBg ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.65)";
    ctx.shadowBlur = isLightBg ? 18 : 26;
    ctx.shadowOffsetY = 4;

    // Top progress bar
    ctx.fillStyle = isLightBg ? "rgba(17,17,19,0.22)" : "rgba(255,255,255,0.28)";
    ctx.fillRect(72, 68, W - 144, 6);
    ctx.fillStyle = accentNow;
    ctx.fillRect(72, 68, (W - 144) * (tSec / totalSec), 6);

    // Scene badge & watermark
    ctx.font = `700 ${Math.round(mK.size)}px ${mK.font}`;
    ctx.fillStyle = ink;
    ctx.textAlign = "left";
    ctx.fillText(sc.tag, 72, 132);
    ctx.textAlign = "right";
    ctx.fillStyle = inkSub;
    ctx.fillText(state.channel, W - 72, 132);

    // Center typography fade-in
    const alpha = Math.min(1, localT / 0.45);
    const dy = (1 - alpha) * 32;
    ctx.save();
    ctx.globalAlpha = alpha;
    const tx = isCenter ? W / 2 : 72;
    const align = isCenter ? "center" : "left";

    ctx.fillStyle = accentNow;
    ctx.font = `700 ${mK.size}px ${mK.font}`;
    ctx.textAlign = align;
    const kickY = 752 + dy;
    ctx.fillText(sc.kicker || "", tx, kickY);

    const headY = kickY + mK.size * 0.8 + mT.size * 0.9;
    ctx.font = `${mT.weight} ${mT.size}px ${mT.font}`;
    const endY = drawRich(ctx, sc.headline || "", tx, headY, W - 144, mT.lh, align, {
      size: mT.size, color: ink, hlColor: isLightBg && !hlBg ? "#111113" : hlColor, hlBg: hlBg || null, hlPad
    });

    // Accent rule
    const ruleY = endY + 10;
    ctx.fillStyle = accentNow;
    ctx.fillRect(isCenter ? W / 2 - 58 : 72, ruleY, 116, 6);

    // Subtitle
    ctx.fillStyle = inkSub;
    ctx.font = `${mS.weight} ${mS.size}px ${mS.font}`;
    drawWrappedText(ctx, sc.sub || "", tx, ruleY + 26 + mS.size, W - 180, mS.lh, align);
    ctx.restore();

    // Bottom glass caption bar
    const capY = H - 250, capH = 152;
    ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    ctx.fillStyle = isLightBg ? "rgba(255,255,255,0.95)" : "rgba(10,10,12,0.92)";
    ctx.strokeStyle = isLightBg ? "rgba(17,17,19,0.24)" : "rgba(255,255,255,0.24)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(72, capY, W - 144, capH, 22);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = isLightBg ? "#111113" : "#f8fafc";
    ctx.font = `${mC.weight} ${mC.size}px ${mC.font}`;
    drawWrappedText(ctx, sc.caption || "", W / 2, capY + 26 + mC.size, W - 210, mC.lh, "center");

    // Free 워터마크 (Pro에서 제거 예정 — 요금제 안내와 일치)
    ctx.font = `700 30px ${mK.font}`;
    ctx.textAlign = "right";
    ctx.fillStyle = isLightBg ? "rgba(17,17,19,0.55)" : "rgba(255,255,255,0.55)";
    ctx.fillText("Made with ClipHook", W - 72, H - 42);

    if (tSec < totalSec) {
      requestAnimationFrame(drawFrame);
    } else {
      rec.stop();
    }
  };
  requestAnimationFrame(drawFrame);

  await done;

  btn1.classList.remove("busy"); btn2.classList.remove("busy");
  btn1.textContent = orig1;
  btn2.textContent = orig2;
  exporting = false;

  if (cancelRequested) {
    cancelRequested = false;
    toast("내보내기를 취소했어요.");
    return;
  }

  const blob = new Blob(chunks, { type: mime || "video/webm" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${fileBase()}-1080x1920.webm`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast("1080×1920 영상(.webm)을 내려받았어요. 워터마크 없는 렌더는 Pro에서 준비 중이에요.", 3500);
}

/* ---------- 요금제 · 대기열 ---------- */
document.querySelectorAll("[data-plan]").forEach(btn => {
  btn.onclick = () => {
    if (btn.dataset.plan === "Free") { document.querySelector('[data-view="studio"]').click(); return; }
    document.getElementById("wl-plan").value = btn.dataset.plan;
    document.getElementById("wl-box").scrollIntoView({ behavior: "smooth" });
    document.getElementById("wl-contact").focus();
  };
});

document.getElementById("wl-submit").onclick = async () => {
  const plan = document.getElementById("wl-plan").value.trim() || "Pro";
  const contact = document.getElementById("wl-contact").value.trim();
  const topic = document.getElementById("wl-topic").value.trim();
  const consent = document.getElementById("wl-consent").checked;
  if (!contact) return toast("이메일 또는 연락처를 입력해 주세요.");
  if (!consent) return toast("개인정보 수집·이용 동의에 체크해 주세요.");
  const msg = document.getElementById("wl-msg");
  try {
    const r = await fetch(WAITLIST_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ product: "ClipHook", plan, contact, topic, consent: true, at: new Date().toISOString() })
    });
    msg.hidden = false;
    msg.textContent = r.ok ? "얼리버드 신청이 접수되었습니다." : "전송 실패. 잠시 후 다시 시도해 주세요.";
    if (r.ok) {
      document.getElementById("wl-contact").value = "";
      document.getElementById("wl-topic").value = "";
      document.getElementById("wl-consent").checked = false;
      toast("신청 완료!");
    }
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
updateEpTitle();
// 지난 작업 자동 복원
try {
  const draft = localStorage.getItem(DRAFT_STORAGE);
  if (draft) {
    const parsed = JSON.parse(draft);
    if (parsed && Array.isArray(parsed.scenes) && parsed.scenes.length) {
      loadEpisode(parsed);
      toast("지난 작업을 복원했어요. 새로 시작하려면 대본 프리셋을 고르세요.", 3500);
    }
  }
} catch {}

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
