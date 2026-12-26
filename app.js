/* ---------- i18n: 한국어 / English ---------- */
const LANG_STORAGE = "cliphook_lang";
const I18N = {
  ko: {
    doc_title: "ClipHook — 9:16 쇼츠 모션 스튜디오",
    meta_desc: "실사 에디토리얼 배경과 타이포그래피로 9:16 쇼츠·릴스 모션을 만드는 무료 웹 스튜디오. 대본만 넣으면 1080×1920 영상으로 바로 내보내요.",
    subtitle: "9:16 모션 스튜디오", nav_label: "화면 전환",
    nav_studio: "편집기", nav_pricing: "요금제", nav_settings: "설정",
    undo: "↩ 취소", undo_title: "실행취소 (Ctrl+Z)", redo: "↪ 다시", redo_title: "다시실행 (Ctrl+Y)",
    help: "사용법", import_json: "JSON 불러오기", export_json: "JSON 내보내기",
    copy_prompt: "프롬프트 복사", export_video: "영상 내보내기",
    cloud_save: "클라우드 저장", cloud_load: "클라우드 불러오기",
    login: "로그인", logout: "로그아웃",
    play: "재생", pause: "일시정지", restart: "처음으로",
    bg_theme: "배경 · 테마", bg_theme_hint: "스타일 전체 적용", caption_style_word: "자막 스타일",
    theme_cinema: "시네마틱 다크", theme_cinema_sub: "어두운 톤 · 골드", theme_cinema_mini: "시네마",
    theme_minimal: "미니멀 화이트", theme_minimal_sub: "밝은 톤 · 블랙", theme_minimal_mini: "미니멀",
    theme_neon: "네온 그라데이션", theme_neon_sub: "보라-파랑 · 힙", theme_neon_mini: "네온",
    theme_wood: "웜 우드", theme_wood_sub: "베이지 · 브라운", theme_wood_mini: "웜 우드",
    theme_mag: "매거진", theme_mag_sub: "큰 타이포 · 여백",
    theme_glass: "글래스", theme_glass_sub: "유리 질감 · 블러", theme_glass_mini: "글래스",
    overlay_label: "배경 어둡기 (오버레이 강도)",
    upload_bg: "+ 전체 기본 배경 사진 올리기",
    caption_group: "자막 스타일", caption_group_hint: "숏폼 자막 프리셋",
    trans_group: "씬 전환 · 음악 · 내보내기",
    bgm_upload: "+ BGM 음악 파일 올리기 (mp3)", bgm_volume: "BGM 볼륨", bgm_remove: "BGM 제거",
    export_res: "내보내기 해상도", res_fast: "720×1280 (빠름)", res_default: "1080×1920 (기본)", res_4k: "2160×3840 4K · Pro",
    templates: "템플릿 갤러리", templates_hint: "원클릭 샘플",
    handle_title: "핸들 · 에피소드 제목", handle_ph: "@핸들", ep_title_ph: "에피소드 제목",
    scene_edit: "씬 편집", scene_edit_hint: "(*강조* · / 줄바꿈)",
    add_scene: "+ 씬 추가 (최대 8개)",
    pricing_eyebrow: "요금제",
    pricing_h1: "편집 프로그램 없이,<br/>감각적인 9:16 쇼츠를 매주.",
    price_free: "₩0", price_free_per: "/ 평생",
    price_pro: "₩14,900", price_team: "₩49,000", price_per_month: "/ 월",
    free_f1: "6개 에디토리얼 실사 배경 & 테마", free_f2: "5개 씬 실시간 편집 · 미리보기",
    free_f3: "1080×1920 영상 내보내기 (워터마크 포함 · WebM)", free_f4: "내 사진 배경 · JSON 저장·불러오기",
    free_f5: "내 Gemini API 키로 AI 배경 생성 (키 비용은 본인 부담)",
    pro_f1: "워터마크 없는 1080×1920 · 4K 영상 렌더", pro_f2: "Pro 전용 템플릿·자막 스타일 전체",
    pro_f3: "브랜드 로고 · 폰트 프리셋 저장", pro_f4: "무제한 에피소드 클라우드 보관",
    team_f1: "고객사별 브랜드 키트 무제한", team_f2: "팀 공유 · 승인 워크플로", team_f3: "API · 자동 배치 렌더링",
    back_editor: "편집기로 돌아가기", join_waitlist: "대기열 신청", contact_us: "문의하기",
    subscribe_paddle: "Paddle로 구독하기",
    pricing_note: "Pro·Team은 준비 중이에요. 지금은 결제 기능이 없고, 대기열 신청만 받고 있습니다.",
    pricing_note_paddle: "해외 결제는 Paddle로 안전하게 처리돼요. 로그인한 계정에 플랜과 AI 크레딧이 반영됩니다.",
    paddle_login_needed: "결제 전에 먼저 로그인해 주세요. 로그인한 계정에 플랜이 반영돼요.",
    paddle_not_ready: "Paddle 결제 연결이 아직 준비 중이에요. 대기열에 신청해 주세요.",
    paddle_failed: "결제창을 열지 못했어요. 잠시 후 다시 시도해 주세요.",
    paddle_done: "결제가 완료됐어요. 플랜 반영까지 잠시 걸릴 수 있어요.",
    wl_title: "얼리버드 대기열 신청", wl_contact_ph: "이메일 또는 연락처 (필수)", wl_topic_ph: "채널 주제 (예: 조명/패션/카페)",
    wl_consent: "입력한 연락처는 ClipHook 얼리버드 대기열 안내에만 사용되고, 다른 곳에 공유하지 않아요. 원하시면 언제든 수신을 해지할 수 있습니다. (필수)",
    wl_submit: "대기열 신청하기",
    settings_eyebrow: "설정 · AI 이미지 생성",
    settings_h1: "내 Gemini API 키로<br/>씬별 9:16 배경을 만드세요.",
    gemini_key: "Gemini API 키", key_unset: "미설정", key_saved: "저장됨 (localStorage)",
    settings_desc: "입력한 API 키는 <strong>이 브라우저의 localStorage에만 저장</strong>되며, ClipHook 서버 등 외부로 전송되지 않습니다. 이미지 생성 시 브라우저에서 Google Gemini API로 직접 요청합니다.",
    api_key_label: "API 키", model_label: "이미지 모델 ID",
    key_save: "키 저장", key_delete: "키 삭제", key_issue: "Google AI Studio에서 키 발급 ↗",
    import_title: "JSON 대본 불러오기", close: "닫기",
    import_desc: "AI가 준 JSON을 그대로 붙여넣으세요. (<code>```json</code> 코드블록이 붙어 있어도 자동으로 읽어옵니다)",
    import_file: "+ .json 파일로 불러오기", cancel: "취소", apply: "적용하기",
    onboard_title: "ClipHook, 1분이면 첫 영상",
    onboard_1: "<strong>템플릿 고르기</strong> — 오른쪽 갤러리에서 주제별 샘플을 눌러 바로 시작하세요.",
    onboard_2: "<strong>글자만 바꾸기</strong> — 씬 헤드라인·자막을 고치면 미리보기가 바로 바뀝니다. 사진 업로드나 AI 배경도 씬마다 넣을 수 있어요.",
    onboard_3: "<strong>내보내기</strong> — 자막 스타일·전환·BGM을 고르고 영상 내보내기를 누르세요. 무료는 워터마크가 붙습니다.",
    onboard_keys: "단축키: Space 재생/일시정지 · ←/→ 씬 이동 · Ctrl+Z 실행취소 · Ctrl+S JSON 저장",
    onboard_sample: "샘플로 시작", onboard_start: "바로 편집하기",
    auth_title: "ClipHook 로그인",
    auth_desc: "로그인하면 에피소드를 클라우드에 저장하고, Pro 플랜·AI 크레딧이 계정에 반영돼요. 로그인 없이도 무료 편집은 그대로 쓸 수 있어요.",
    auth_google: "Google로 계속하기", auth_or_email: "또는 이메일로 로그인",
    email: "이메일", password: "비밀번호", password_ph: "6자 이상", signup: "회원가입",
    cloud_title: "클라우드 에피소드", cloud_desc: "저장된 에피소드를 눌러 불러오세요.",
    untitled: "제목 없음", imported_title: "불러온 에피소드",
    cat_all: "전체", cat_other: "기타", cat_ai: "AI·자동화", cat_biz: "소상공인", cat_info: "정보", cat_sell: "판매",
    scenes_unit: "{n}씬", sec_unit: "{n}초", no_template_cat: "이 카테고리 템플릿이 없어요.",
    pro_template_locked: "이 템플릿은 Pro 전용이에요. 대기열에 신청해 주세요.",
    template_loaded: "템플릿 \"{title}\" 을(를) 불러왔어요. 글자만 바꾸면 완성돼요.",
    pro_feature: "Pro에서 열리는 기능이에요. 대기열에 신청해 주세요.",
    src_ai: "AI 생성", src_upload: "업로드 사진", src_global: "전체 업로드", src_theme: "기본 테마",
    scene_editing: "SCENE {tag} 편집 중", field_sec: "초",
    field_headline: "헤드라인 (*강조* · / 줄바꿈)", ph_headline: "헤드라인",
    field_sub: "보조 문구", field_caption: "하단 자막",
    dup: "복제", move_up: "↑ 위로", move_down: "↓ 아래로", del: "삭제",
    cur_bg: "현재 씬 배경", photo_upload: "사진 업로드", bg_remove: "배경 제거",
    scene_overlay: "이 씬 오버레이 강도", scene_overlay_custom: "씬별 개별 설정 중", overlay_global: "전체 값으로",
    zoom_label: "확대/축소", drag_hint: "미리보기 화면을 드래그해 위치 조정", pos_reset: "위치 초기화",
    ai_prompt_label: "AI 배경 프롬프트 (9:16)", ai_prompt_ph: "이미지 생성 프롬프트",
    generating: "생성 중...", regen: "다시 생성", ai_generate: "AI 이미지 생성",
    generating_status: "Gemini로 9:16 배경 이미지를 생성하고 있어요...",
    scene_max: "씬은 최대 8개까지예요.", scene_dup_done: "씬을 복제했어요.",
    scene_min: "씬은 최소 2개 필요해요.", scene_del_done: "씬을 삭제했어요. Ctrl+Z로 되돌릴 수 있어요.",
    photo_added: "씬 {tag}에 내 사진을 넣었어요. 미리보기를 드래그해 위치를 조절하세요.",
    bg_removed: "이 씬의 배경을 제거했어요.",
    global_bg_changed: "전체 기본 배경 사진을 바꿨어요. (개별 씬 사진이 없는 씬에 적용됩니다)",
    json_saved: "에피소드 JSON을 저장했어요.",
    prompt_copied: "대본 프롬프트를 복사했어요. AI에 붙여넣고 돌려받은 JSON을 [JSON 불러오기]로 넣어 주세요.",
    clipboard_blocked: "클립보드가 막혀 있어요. 직접 복사해 주세요.",
    import_empty: "JSON 내용을 붙여넣거나 .json 파일을 선택해 주세요.",
    episode_loaded: "에피소드 \"{title}\" 을(를) 불러왔어요.",
    import_no_scenes: "scenes 배열이 비어 있거나 없습니다. 프롬프트 형식을 확인해 주세요.",
    import_bad_json: "JSON을 읽지 못했어요. 중괄호 { }와 따옴표가 맞는지 확인해 주세요.",
    import_no_scenes_file: "scenes 배열이 비어 있거나 없습니다.",
    import_bad_file: "JSON 파일을 읽지 못했어요. ClipHook에서 내보낸 형식인지 확인해 주세요.",
    undo_done: "실행취소했어요.", redo_done: "다시 실행했어요.",
    gemini_key_needed: "설정에서 Gemini API 키를 입력하세요",
    req_failed: "요청 실패 (HTTP {status})",
    gen_text_resp: "이미지 대신 텍스트 응답: {text}",
    gen_no_image: "응답에 이미지 데이터가 없습니다. 모델 ID 또는 프롬프트를 확인해 주세요.",
    gen_done: "씬 {tag} 배경 이미지를 생성했어요!",
    gen_failed: "생성 실패: {msg}",
    gen_failed_toast: "이미지 생성에 실패했어요. 에러 메시지를 확인해 주세요.",
    key_enter: "API 키를 입력해 주세요.",
    key_saved_msg: "이 브라우저(localStorage)에 저장했습니다.",
    key_saved_toast: "Gemini API 키를 저장했어요.",
    key_deleted_msg: "저장된 API 키를 삭제했습니다.",
    key_deleted_toast: "Gemini API 키를 삭제했어요.",
    export_tab_warn: "탭을 벗어나면 녹화가 끊길 수 있어요. 화면을 켜 둬 주세요.",
    export_unsupported: "이 브라우저는 영상 내보내기를 지원하지 않아요. Chrome·Edge에서 해 주세요.",
    export_started: "내보내기를 시작했어요. 약 {sec}초 걸려요. 끝날 때까지 이 화면을 켜 두세요.",
    exporting_pct: "내보내는 중 {pct}%", cancel_pct: "취소 ({pct}%)",
    export_cancelled: "내보내기를 취소했어요.",
    export_done: "{w}×{h} 영상(.webm)을 내려받았어요.",
    export_done_free: " 워터마크 없는 렌더는 Pro에서 준비 중이에요.",
    wl_contact_needed: "이메일 또는 연락처를 입력해 주세요.",
    wl_consent_needed: "개인정보 수집·이용 동의에 체크해 주세요.",
    wl_done: "얼리버드 신청이 접수되었습니다.", wl_failed: "전송 실패. 잠시 후 다시 시도해 주세요.",
    wl_done_toast: "신청 완료!", network_error: "네트워크 오류",
    draft_restored: "지난 작업을 복원했어요. 새로 시작하려면 대본 프리셋을 고르세요.",
    cap_style_locked: "이 자막 스타일은 Pro 전용이에요.",
    cap_style_set: "자막 스타일: {name}",
    transition_suffix: " 전환", transition_locked: "이 전환 효과는 Pro 전용이에요.",
    transition_set: "씬 전환: {name}",
    export_4k_locked: "4K 내보내기는 Pro 전용이에요.",
    export_res_set: "내보내기 해상도 {w}×{h}",
    bgm_added: "BGM을 넣었어요. 영상 내보내기 때 함께 녹음됩니다. (음원 권리는 직접 확인하세요)",
    bgm_removed: "BGM을 제거했어요.",
    new_scene_headline: "새 씬\n*헤드라인*", new_scene_sub: "보조 문구를 입력하세요.", new_scene_caption: "“하단 자막을 입력하세요.”",
    scene_added: "씬을 추가했어요.",
    ai_credits: "AI 크레딧 {n}", pro_open: "Pro 기능이 열려 있어요", free_plan: "Free 플랜이에요",
    auth_bad_cred: "이메일 또는 비밀번호가 맞지 않아요.",
    auth_exists: "이미 가입된 이메일이에요. 로그인해 주세요.",
    auth_pw_short: "비밀번호는 6자 이상으로 입력해 주세요.",
    auth_confirm: "이메일 인증이 필요해요. 받은 메일의 링크를 눌러 주세요.",
    auth_error: "로그인 중 문제가 생겼어요.",
    auth_module_fail: "로그인 모듈을 불러오지 못했어요. 새로고침해 주세요.",
    auth_enter: "이메일과 비밀번호를 입력해 주세요.",
    signup_done: "가입하고 로그인했어요.",
    signup_confirm: "가입했어요. 이메일로 온 인증 링크를 누른 뒤 로그인해 주세요.",
    login_done: "로그인했어요.", logout_done: "로그아웃했어요.",
    cloud_login_save: "로그인 후 클라우드에 저장할 수 있어요.",
    cloud_saved: "클라우드에 저장했어요.", cloud_save_failed: "클라우드 저장 실패: {msg}",
    cloud_login_load: "로그인 후 클라우드에서 불러올 수 있어요.",
    cloud_loading: "불러오는 중…", cloud_load_failed: "불러오기 실패: {msg}",
    cloud_empty: "저장된 에피소드가 없어요. 먼저 [클라우드 저장]을 눌러 보세요.",
    cloud_loaded: "클라우드 에피소드를 불러왔어요.",
    cloud_bad_format: "에피소드 형식이 맞지 않아 불러오지 못했어요.",
    date_locale: "ko-KR"
  },
  en: {
    doc_title: "ClipHook — 9:16 Shorts Motion Studio",
    meta_desc: "A free web studio for 9:16 Shorts and Reels motion graphics with editorial backgrounds and typography. Add your script and export a 1080×1920 video right away.",
    subtitle: "9:16 Motion Studio", nav_label: "Switch view",
    nav_studio: "Editor", nav_pricing: "Pricing", nav_settings: "Settings",
    undo: "↩ Undo", undo_title: "Undo (Ctrl+Z)", redo: "↪ Redo", redo_title: "Redo (Ctrl+Y)",
    help: "How to use", import_json: "Import JSON", export_json: "Export JSON",
    copy_prompt: "Copy prompt", export_video: "Export video",
    cloud_save: "Save to cloud", cloud_load: "Load from cloud",
    login: "Log in", logout: "Log out",
    play: "Play", pause: "Pause", restart: "Restart",
    bg_theme: "Background · Theme", bg_theme_hint: "Applies to the whole style", caption_style_word: "Caption style",
    theme_cinema: "Cinematic Dark", theme_cinema_sub: "Dark tone · Gold", theme_cinema_mini: "Cinema",
    theme_minimal: "Minimal White", theme_minimal_sub: "Bright tone · Black", theme_minimal_mini: "Minimal",
    theme_neon: "Neon Gradient", theme_neon_sub: "Purple-blue · Hip", theme_neon_mini: "Neon",
    theme_wood: "Warm Wood", theme_wood_sub: "Beige · Brown", theme_wood_mini: "Warm Wood",
    theme_mag: "Magazine", theme_mag_sub: "Big type · Whitespace",
    theme_glass: "Glass", theme_glass_sub: "Glass texture · Blur", theme_glass_mini: "Glass",
    overlay_label: "Background darkness (overlay)",
    upload_bg: "+ Upload a default background photo",
    caption_group: "Caption style", caption_group_hint: "Short-form caption presets",
    trans_group: "Transitions · Music · Export",
    bgm_upload: "+ Upload BGM music file (mp3)", bgm_volume: "BGM volume", bgm_remove: "Remove BGM",
    export_res: "Export resolution", res_fast: "720×1280 (fast)", res_default: "1080×1920 (default)", res_4k: "2160×3840 4K · Pro",
    templates: "Template gallery", templates_hint: "One-click samples",
    handle_title: "Handle · Episode title", handle_ph: "@handle", ep_title_ph: "Episode title",
    scene_edit: "Edit scenes", scene_edit_hint: "(*highlight* · / line break)",
    add_scene: "+ Add scene (max 8)",
    pricing_eyebrow: "Pricing",
    pricing_h1: "Weekly 9:16 Shorts<br/>without editing software.",
    price_free: "$0", price_free_per: "/ forever",
    price_pro: "$9.99", price_team: "$34.99", price_per_month: "/ mo",
    free_f1: "6 editorial photo backgrounds & themes", free_f2: "Edit 5 scenes live with preview",
    free_f3: "1080×1920 video export (with watermark · WebM)", free_f4: "Your own photo backgrounds · JSON save/load",
    free_f5: "AI backgrounds with your own Gemini API key (you pay for key usage)",
    pro_f1: "Watermark-free 1080×1920 · 4K video renders", pro_f2: "All Pro templates & caption styles",
    pro_f3: "Save brand logo · font presets", pro_f4: "Unlimited cloud episode storage",
    team_f1: "Unlimited brand kits per client", team_f2: "Team sharing · approval workflow", team_f3: "API · automated batch rendering",
    back_editor: "Back to editor", join_waitlist: "Join waitlist", contact_us: "Contact us",
    subscribe_paddle: "Subscribe with Paddle",
    pricing_note: "Pro and Team are coming soon. Payments aren't open yet — join the waitlist for now.",
    pricing_note_paddle: "International payments are processed securely by Paddle. Your plan and AI credits are applied to your signed-in account.",
    paddle_login_needed: "Please log in before checkout so your plan is applied to your account.",
    paddle_not_ready: "Paddle checkout isn't ready yet. Please join the waitlist.",
    paddle_failed: "Couldn't open checkout. Please try again shortly.",
    paddle_done: "Payment complete. Your plan may take a moment to activate.",
    wl_title: "Join the early-bird waitlist", wl_contact_ph: "Email or contact (required)", wl_topic_ph: "Channel topic (e.g. lighting/fashion/café)",
    wl_consent: "Your contact info is used only for ClipHook early-bird waitlist updates and is never shared. You can unsubscribe at any time. (required)",
    wl_submit: "Join the waitlist",
    settings_eyebrow: "Settings · AI image generation",
    settings_h1: "Create 9:16 scene backgrounds<br/>with your Gemini API key.",
    gemini_key: "Gemini API key", key_unset: "Not set", key_saved: "Saved (localStorage)",
    settings_desc: "Your API key is stored <strong>only in this browser's localStorage</strong> and is never sent to ClipHook servers or anywhere else. Image requests go directly from your browser to the Google Gemini API.",
    api_key_label: "API key", model_label: "Image model ID",
    key_save: "Save key", key_delete: "Delete key", key_issue: "Get a key at Google AI Studio ↗",
    import_title: "Import a JSON script", close: "Close",
    import_desc: "Paste the JSON your AI gave you. (A <code>```json</code> code block is read automatically.)",
    import_file: "+ Load from a .json file", cancel: "Cancel", apply: "Apply",
    onboard_title: "Your first ClipHook video in 1 minute",
    onboard_1: "<strong>Pick a template</strong> — tap a topic sample in the gallery on the right to start instantly.",
    onboard_2: "<strong>Just change the words</strong> — edit scene headlines and captions and the preview updates live. Add a photo or AI background per scene.",
    onboard_3: "<strong>Export</strong> — choose a caption style, transition and BGM, then export your video. The free plan includes a watermark.",
    onboard_keys: "Shortcuts: Space play/pause · ←/→ scenes · Ctrl+Z undo · Ctrl+S save JSON",
    onboard_sample: "Start with a sample", onboard_start: "Start editing",
    auth_title: "Log in to ClipHook",
    auth_desc: "Log in to save episodes to the cloud and sync your Pro plan and AI credits. Free editing works without an account.",
    auth_google: "Continue with Google", auth_or_email: "Or sign in with email",
    email: "Email", password: "Password", password_ph: "6+ characters", signup: "Sign up",
    cloud_title: "Cloud episodes", cloud_desc: "Tap a saved episode to load it.",
    untitled: "Untitled", imported_title: "Imported episode",
    cat_all: "All", cat_other: "Other", cat_ai: "AI · Automation", cat_biz: "Small business", cat_info: "Tips", cat_sell: "Selling",
    scenes_unit: "{n} scenes", sec_unit: "{n}s", no_template_cat: "No templates in this category.",
    pro_template_locked: "This template is Pro-only. Join the waitlist.",
    template_loaded: "Loaded template \"{title}\". Just change the words and you're done.",
    pro_feature: "This is a Pro feature. Join the waitlist.",
    src_ai: "AI generated", src_upload: "Uploaded photo", src_global: "Global upload", src_theme: "Default theme",
    scene_editing: "SCENE {tag} editing", field_sec: "Sec",
    field_headline: "Headline (*highlight* · / line break)", ph_headline: "Headline",
    field_sub: "Subtext", field_caption: "Bottom caption",
    dup: "Duplicate", move_up: "↑ Up", move_down: "↓ Down", del: "Delete",
    cur_bg: "Current scene background", photo_upload: "Upload photo", bg_remove: "Remove background",
    scene_overlay: "Overlay for this scene", scene_overlay_custom: "Custom for this scene", overlay_global: "Use global",
    zoom_label: "Zoom", drag_hint: "Drag the preview to reposition", pos_reset: "Reset position",
    ai_prompt_label: "AI background prompt (9:16)", ai_prompt_ph: "Image generation prompt",
    generating: "Generating...", regen: "Regenerate", ai_generate: "Generate AI image",
    generating_status: "Generating a 9:16 background with Gemini...",
    scene_max: "You can have up to 8 scenes.", scene_dup_done: "Scene duplicated.",
    scene_min: "You need at least 2 scenes.", scene_del_done: "Scene deleted. Press Ctrl+Z to undo.",
    photo_added: "Added your photo to scene {tag}. Drag the preview to reposition it.",
    bg_removed: "Removed this scene's background.",
    global_bg_changed: "Changed the default background photo. (Applies to scenes without their own photo.)",
    json_saved: "Saved the episode JSON.",
    prompt_copied: "Copied the script prompt. Paste it into your AI, then import the JSON it returns.",
    clipboard_blocked: "Clipboard is blocked. Please copy it manually.",
    import_empty: "Paste JSON or choose a .json file.",
    episode_loaded: "Loaded episode \"{title}\".",
    import_no_scenes: "The scenes array is empty or missing. Check the prompt format.",
    import_bad_json: "Couldn't read the JSON. Check the braces { } and quotes.",
    import_no_scenes_file: "The scenes array is empty or missing.",
    import_bad_file: "Couldn't read the JSON file. Make sure it's in ClipHook format.",
    undo_done: "Undone.", redo_done: "Redone.",
    gemini_key_needed: "Enter your Gemini API key in Settings",
    req_failed: "Request failed (HTTP {status})",
    gen_text_resp: "Got text instead of an image: {text}",
    gen_no_image: "No image data in the response. Check the model ID or prompt.",
    gen_done: "Generated the background for scene {tag}!",
    gen_failed: "Generation failed: {msg}",
    gen_failed_toast: "Image generation failed. Check the error message.",
    key_enter: "Please enter your API key.",
    key_saved_msg: "Saved in this browser (localStorage).",
    key_saved_toast: "Saved your Gemini API key.",
    key_deleted_msg: "Deleted the saved API key.",
    key_deleted_toast: "Deleted your Gemini API key.",
    export_tab_warn: "Leaving this tab may interrupt recording. Keep the screen on.",
    export_unsupported: "This browser doesn't support video export. Please use Chrome or Edge.",
    export_started: "Export started. It takes about {sec}s. Keep this screen on until it finishes.",
    exporting_pct: "Exporting {pct}%", cancel_pct: "Cancel ({pct}%)",
    export_cancelled: "Export cancelled.",
    export_done: "Downloaded the {w}×{h} video (.webm).",
    export_done_free: " Watermark-free renders are coming with Pro.",
    wl_contact_needed: "Please enter your email or contact info.",
    wl_consent_needed: "Please check the privacy consent box.",
    wl_done: "You're on the early-bird waitlist.", wl_failed: "Send failed. Please try again shortly.",
    wl_done_toast: "You're in!", network_error: "Network error",
    draft_restored: "Restored your last work. Pick a template to start fresh.",
    cap_style_locked: "This caption style is Pro-only.",
    cap_style_set: "Caption style: {name}",
    transition_suffix: " transition", transition_locked: "This transition is Pro-only.",
    transition_set: "Transition: {name}",
    export_4k_locked: "4K export is Pro-only.",
    export_res_set: "Export resolution {w}×{h}",
    bgm_added: "BGM added. It will be recorded into your exported video. (Check music rights yourself.)",
    bgm_removed: "BGM removed.",
    new_scene_headline: "New scene\n*Headline*", new_scene_sub: "Enter subtext here.", new_scene_caption: "“Enter the bottom caption.”",
    scene_added: "Scene added.",
    ai_credits: "AI credits {n}", pro_open: "Pro features are unlocked", free_plan: "Free plan",
    auth_bad_cred: "Email or password doesn't match.",
    auth_exists: "This email is already registered. Please log in.",
    auth_pw_short: "Password must be at least 6 characters.",
    auth_confirm: "Email confirmation needed. Tap the link in your inbox.",
    auth_error: "Something went wrong while logging in.",
    auth_module_fail: "Couldn't load the login module. Please refresh.",
    auth_enter: "Please enter your email and password.",
    signup_done: "Signed up and logged in.",
    signup_confirm: "Signed up. Tap the confirmation link in your email, then log in.",
    login_done: "Logged in.", logout_done: "Logged out.",
    cloud_login_save: "Log in to save to the cloud.",
    cloud_saved: "Saved to the cloud.", cloud_save_failed: "Cloud save failed: {msg}",
    cloud_login_load: "Log in to load from the cloud.",
    cloud_loading: "Loading…", cloud_load_failed: "Load failed: {msg}",
    cloud_empty: "No saved episodes yet. Tap [Save to cloud] first.",
    cloud_loaded: "Loaded the cloud episode.",
    cloud_bad_format: "That episode's format isn't valid, so it couldn't be loaded.",
    date_locale: "en-US"
  }
};
let lang = (() => {
  const saved = localStorage.getItem(LANG_STORAGE);
  if (saved === "ko" || saved === "en") return saved;
  const nav = (navigator.language || "").toLowerCase();
  return nav.startsWith("ko") ? "ko" : "en";
})();
const t = (key, vars) => {
  let s = (I18N[lang] && I18N[lang][key]) ?? I18N.ko[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
};
const CAT_KEYS = { "전체": "cat_all", "기타": "cat_other", "AI·자동화": "cat_ai", "소상공인": "cat_biz", "정보": "cat_info", "판매": "cat_sell" };
const catLabel = (cat) => t(CAT_KEYS[cat] || "cat_other");
/* 정적 HTML 문자열: [선택자, 사전 키, 방식(text|html|placeholder|title|aria)] */
const STATIC_I18N = [
  [".sub-title", "subtitle"], [".mode-switch", "nav_label", "aria"],
  ['[data-view="studio"]', "nav_studio"], ['[data-view="pricing"]', "nav_pricing"], ['[data-view="settings"]', "nav_settings"],
  ["#btn-undo", "undo"], ["#btn-undo", "undo_title", "title"],
  ["#btn-redo", "redo"], ["#btn-redo", "redo_title", "title"],
  ["#btn-help", "help"], ["#btn-import-json", "import_json"], ["#btn-export-json", "export_json"],
  ["#btn-copy-prompt", "copy_prompt"], ["#btn-export-video", "export_video"], ["#btn-export-video-2", "export_video"],
  ["#btn-cloud-save", "cloud_save"], ["#btn-cloud-load", "cloud_load"],
  ["#restart-btn", "restart"],
  [".inspector .insp-group:nth-child(1) .insp-label", "bg_theme", "firstText"],
  [".inspector .insp-group:nth-child(1) .hint", "bg_theme_hint"],
  [".mt-cap", "caption_style_word", "all"],
  ['[data-theme="theme-cinema-dark"] .tchip-meta strong', "theme_cinema"],
  ['[data-theme="theme-cinema-dark"] .tchip-meta small', "theme_cinema_sub"],
  ['[data-theme="theme-cinema-dark"] .mt-mid b', "theme_cinema_mini"],
  ['[data-theme="theme-minimal-white"] .tchip-meta strong', "theme_minimal"],
  ['[data-theme="theme-minimal-white"] .tchip-meta small', "theme_minimal_sub"],
  ['[data-theme="theme-minimal-white"] .mt-mid b', "theme_minimal_mini"],
  ['[data-theme="theme-neon-grad"] .tchip-meta strong', "theme_neon"],
  ['[data-theme="theme-neon-grad"] .tchip-meta small', "theme_neon_sub"],
  ['[data-theme="theme-neon-grad"] .mt-mid b', "theme_neon_mini"],
  ['[data-theme="theme-warm-wood"] .tchip-meta strong', "theme_wood"],
  ['[data-theme="theme-warm-wood"] .tchip-meta small', "theme_wood_sub"],
  ['[data-theme="theme-warm-wood"] .mt-mid b', "theme_wood_mini"],
  ['[data-theme="theme-magazine"] .tchip-meta strong', "theme_mag"],
  ['[data-theme="theme-magazine"] .tchip-meta small', "theme_mag_sub"],
  ['[data-theme="theme-glass"] .tchip-meta strong', "theme_glass"],
  ['[data-theme="theme-glass"] .tchip-meta small', "theme_glass_sub"],
  ['[data-theme="theme-glass"] .mt-mid b', "theme_glass_mini"],
  [".overlay-ctrl .bg-adjust-row span", "overlay_label"],
  [".upload-bar span", "upload_bg"],
  [".inspector .insp-group:nth-child(2) .insp-label", "caption_group", "firstText"],
  [".inspector .insp-group:nth-child(2) .hint", "caption_group_hint"],
  [".inspector .insp-group:nth-child(3) .insp-label", "trans_group"],
  ["#bgm-ctrl .bg-adjust-row span", "bgm_volume"],
  ["#bgm-remove", "bgm_remove"],
  ['label.field-lbl:has(#export-res) > span', "export_res"],
  ['#export-res option[value="720"]', "res_fast"],
  ['#export-res option[value="1080"]', "res_default"],
  ['#export-res option[value="2160"]', "res_4k"],
  [".inspector .insp-group:nth-child(4) .insp-label", "templates", "firstText"],
  [".inspector .insp-group:nth-child(4) .hint", "templates_hint"],
  [".inspector .insp-group:nth-child(5) .insp-label", "handle_title"],
  ["#ch-input", "handle_ph", "placeholder"], ["#ch-input", "handle_title", "aria"],
  ["#ep-input", "ep_title_ph", "placeholder"], ["#ep-input", "ep_title_ph", "aria"],
  [".inspector .insp-group:nth-child(6) .insp-label", "scene_edit", "firstText"],
  [".inspector .insp-group:nth-child(6) .hint", "scene_edit_hint"],
  ["#btn-add-scene", "add_scene"],
  ["#view-pricing .p-eyebrow", "pricing_eyebrow"],
  ["#view-pricing .p-intro h1", "pricing_h1", "html"],
  [".price-grid .p-card:nth-child(1) .p-num strong", "price_free"],
  [".price-grid .p-card:nth-child(1) .p-num span", "price_free_per"],
  [".price-grid .p-card:nth-child(2) .p-num strong", "price_pro"],
  [".price-grid .p-card:nth-child(2) .p-num span", "price_per_month"],
  [".price-grid .p-card:nth-child(3) .p-num strong", "price_team"],
  [".price-grid .p-card:nth-child(3) .p-num span", "price_per_month"],
  [".price-grid .p-card:nth-child(1) li:nth-child(1)", "free_f1"],
  [".price-grid .p-card:nth-child(1) li:nth-child(2)", "free_f2"],
  [".price-grid .p-card:nth-child(1) li:nth-child(3)", "free_f3"],
  [".price-grid .p-card:nth-child(1) li:nth-child(4)", "free_f4"],
  [".price-grid .p-card:nth-child(1) li:nth-child(5)", "free_f5"],
  [".price-grid .p-card:nth-child(2) li:nth-child(1)", "pro_f1"],
  [".price-grid .p-card:nth-child(2) li:nth-child(2)", "pro_f2"],
  [".price-grid .p-card:nth-child(2) li:nth-child(3)", "pro_f3"],
  [".price-grid .p-card:nth-child(2) li:nth-child(4)", "pro_f4"],
  [".price-grid .p-card:nth-child(3) li:nth-child(1)", "team_f1"],
  [".price-grid .p-card:nth-child(3) li:nth-child(2)", "team_f2"],
  [".price-grid .p-card:nth-child(3) li:nth-child(3)", "team_f3"],
  ['[data-plan="Free"]', "back_editor"], ['[data-plan="Pro"]', "join_waitlist"], ['[data-plan="Team"]', "contact_us"],
  [".p-note", "pricing_note"],
  ["#wl-box h3", "wl_title"],
  ["#wl-contact", "wl_contact_ph", "placeholder"], ["#wl-contact", "wl_contact_ph", "aria"],
  ["#wl-topic", "wl_topic_ph", "placeholder"], ["#wl-topic", "wl_topic_ph", "aria"],
  [".consent span", "wl_consent"], ["#wl-submit", "wl_submit"],
  ["#view-settings .p-eyebrow", "settings_eyebrow"],
  ["#view-settings .p-intro h1", "settings_h1", "html"],
  [".settings-head h3", "gemini_key"],
  [".settings-desc", "settings_desc", "html"],
  ['label.field-lbl:has(#gemini-key-input) > span', "api_key_label"],
  ['label.field-lbl:has(#gemini-model-input) > span', "model_label"],
  ["#btn-save-gemini", "key_save"], ["#btn-clear-gemini", "key_delete"],
  [".settings-actions .link-btn", "key_issue"],
  ["#import-title", "import_title"], ["#btn-close-import", "close", "aria"],
  ["#import-modal .modal-desc", "import_desc", "html"],
  ["#import-modal .file-btn", "import_file", "firstText"],
  ["#btn-cancel-import", "cancel"], ["#btn-apply-import", "apply"],
  ["#onboard-title", "onboard_title"], ["#btn-close-onboard", "close", "aria"],
  [".onboard-steps li:nth-child(1)", "onboard_1", "html"],
  [".onboard-steps li:nth-child(2)", "onboard_2", "html"],
  [".onboard-steps li:nth-child(3)", "onboard_3", "html"],
  ["#onboard-modal .modal-desc", "onboard_keys"],
  ["#btn-onboard-sample", "onboard_sample"], ["#btn-onboard-start", "onboard_start"],
  ["#auth-title", "auth_title"], ["#btn-close-auth", "close", "aria"],
  ["#auth-modal .modal-desc", "auth_desc"],
  ["#btn-auth-google-label", "auth_google"],
  ["#auth-divider-text", "auth_or_email"],
  ['label.field-lbl:has(#auth-email) > span', "email"],
  ['label.field-lbl:has(#auth-password) > span', "password"],
  ["#auth-password", "password_ph", "placeholder"],
  ["#btn-auth-signup", "signup"], ["#btn-auth-signin", "login"],
  ["#cloud-title", "cloud_title"], ["#btn-close-cloud", "close", "aria"],
  ["#cloud-modal .modal-desc", "cloud_desc"]
];
function applyI18n() {
  document.documentElement.lang = lang;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", t("meta_desc"));
  for (const [sel, key, mode] of STATIC_I18N) {
    const els = mode === "all" ? document.querySelectorAll(sel) : [document.querySelector(sel)];
    els.forEach(el => {
      if (!el) return;
      const val = t(key);
      if (mode === "html") el.innerHTML = val;
      else if (mode === "placeholder") el.placeholder = val;
      else if (mode === "title") el.title = val;
      else if (mode === "aria") el.setAttribute("aria-label", val);
      else if (mode === "firstText") {
        const node = [...el.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
        if (node) node.textContent = val + " ";
        else el.textContent = val;
      } else el.textContent = val;
    });
  }
  document.querySelectorAll("[data-lang-btn]").forEach(b => {
    b.classList.toggle("active", b.dataset.langBtn === lang);
    b.setAttribute("aria-pressed", String(b.dataset.langBtn === lang));
  });
  if (typeof refreshBillingUI === "function") refreshBillingUI();
  const bgmLabel = document.getElementById("bgm-label");
  if (bgmLabel && bgmLabel.textContent.trim().startsWith("+")) bgmLabel.textContent = t("bgm_upload");
}
function setLang(next) {
  if (next !== "ko" && next !== "en") return;
  const prevLang = lang;
  lang = next;
  localStorage.setItem(LANG_STORAGE, lang);

  // If currently showing an unmodified built-in preset, switch its text to the selected language too
  const basePreset = typeof PRESETS !== "undefined" ? PRESETS.find(p => p.id === state.id) : null;
  if (basePreset && prevLang !== lang) {
    const prevTitle = prevLang === "en" && PRESETS_EN[basePreset.id] ? PRESETS_EN[basePreset.id].title : basePreset.title;
    if (state.title === prevTitle) {
      const target = localizedPreset(basePreset);
      state.title = target.title;
      state.scenes = state.scenes.map((s, i) => {
        const ts = target.scenes[i];
        return ts ? { ...s, tag: ts.tag, kicker: ts.kicker, headline: ts.headline, sub: ts.sub, caption: ts.caption, sec: ts.sec } : s;
      });
      if (chInput) chInput.value = state.channel;
      if (epInput) epInput.value = state.title;
      applyScene(idx, true);
    }
  }

  applyI18n();
  renderPresets();
  renderEditors();
  renderStyleChips();
  refreshAuthUI();
  refreshGeminiStatus();
  updateEpTitle();
  const pb = document.getElementById("play-btn");
  if (pb) pb.textContent = playing ? t("pause") : t("play");
}
document.querySelectorAll("[data-lang-btn]").forEach(b => {
  b.onclick = () => setLang(b.dataset.langBtn);
});


const WAITLIST_ENDPOINT = "https://formspree.io/f/maejanka";
/* ---------- 결제 설정 (Paddle 해외 / 토스 국내) ----------
   paddleClientToken: Paddle 대시보드 > Developer tools > Authentication의
   클라이언트 토큰(live_... 공개 값)을 넣으면 체크아웃이 열립니다.
   비어 있으면 결제 버튼은 대기열 신청으로 폴백합니다. */
const BILLING_CONFIG = {
  paddleClientToken: "live_c64b7b39d6c66087c0410aa1fad",
  paddleEnvironment: "production", // 테스트 시 "sandbox"
  paddlePrices: {
    Pro: "pri_01mapjb5726nj07hjx0j9mt0rx",   // $9.99/월
    Team: "pri_01mapjg9awthr1tkdjy2j46hb2"   // $34.99/월
  },
  paddleProducts: {
    Pro: "pro_01mapj7kvw4d41mew4mncnjxd7",
    Team: "pro_01mapjdrpt20eva1fc26ckb38x"
  },
  tossClientKey: "" // 국내 결제용 공개 클라이언트 키 (test_ck_/live_ck_)
};
let paddleInitialized = false;
function paddleReady() {
  return Boolean(BILLING_CONFIG.paddleClientToken && window.Paddle && window.Paddle.Checkout);
}
function initPaddle() {
  if (!paddleReady()) return false;
  if (paddleInitialized) return true;
  try {
    if (BILLING_CONFIG.paddleEnvironment === "sandbox" && window.Paddle.Environment) {
      window.Paddle.Environment.set("sandbox");
    }
    window.Paddle.Initialize({
      token: BILLING_CONFIG.paddleClientToken,
      eventCallback: (ev) => {
        if (ev && ev.name === "checkout.completed") toast(t("paddle_done"), 5000);
      }
    });
    paddleInitialized = true;
    return true;
  } catch { return false; }
}
function refreshBillingUI() {
  const ready = paddleReady();
  document.querySelectorAll('[data-plan="Pro"], [data-plan="Team"]').forEach(btn => {
    btn.textContent = ready ? t("subscribe_paddle") : t("join_waitlist");
  });
  const note = document.querySelector(".p-note");
  if (note) note.textContent = ready ? t("pricing_note_paddle") : t("pricing_note");
}
/* 토큰이 있으면 Paddle 체크아웃을 열고 true, 없으면 false(대기열 폴백).
   플랜 반영을 위해 로그인 계정의 user_id를 customData로 넘깁니다. */
function openPaddleCheckout(plan) {
  const priceId = BILLING_CONFIG.paddlePrices[plan];
  if (!priceId || !initPaddle()) return false;
  if (!currentUser) {
    toast(t("paddle_login_needed"), 4000);
    const modal = document.getElementById("auth-modal");
    if (modal) modal.hidden = false;
    return true;
  }
  try {
    window.Paddle.Checkout.open({
      items: [{ priceId, quantity: 1 }],
      customer: currentUser.email ? { email: currentUser.email } : undefined,
      customData: { user_id: currentUser.id, plan: plan.toLowerCase() },
      settings: {
        displayMode: "overlay",
        locale: lang === "ko" ? "ko" : "en",
        successUrl: window.location.href
      }
    });
  } catch {
    toast(t("paddle_failed"), 4000);
  }
  return true;
}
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
    badge: "AI", cat: "AI·자동화",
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
    badge: "BIZ", cat: "소상공인",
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
    badge: "LIFE", cat: "정보",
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
  ,{
    id: "cafe-promo", badge: "SHOP", cat: "소상공인", channel: "@CAFE.NOTE", title: "단골이 늘어나는 카페 릴스 공식",
    theme: "theme-warm-wood", bg: "",
    scenes: [
      { tag: "01", kicker: "HOOK", headline: "이 카페, 왜\n*줄 서서* 먹을까?", sub: "첫 3초에 궁금증을 만드는 게 전부입니다.", caption: "“왜 줄 서서 먹는지, 30초만 보세요.”", sec: 4 },
      { tag: "02", kicker: "MENU", headline: "시그니처는\n*하나만* 밀기", sub: "메뉴가 많으면 기억에 남는 게 없습니다.", caption: "“대표 메뉴 하나를 반복해서 보여주세요.”", sec: 6 },
      { tag: "03", kicker: "PROCESS", headline: "만드는 과정을\n*그대로* 찍기", sub: "손이 움직이는 장면이 신뢰를 만듭니다.", caption: "“완성품보다 과정이 더 잘 팔립니다.”", sec: 7 },
      { tag: "04", kicker: "REVIEW", headline: "손님 한마디가\n*광고 열 개*보다 셉니다", sub: "짧은 후기를 자막으로 크게 얹으세요.", caption: "“후기는 꾸미지 말고 그대로 올리세요.”", sec: 6 },
      { tag: "05", kicker: "CTA", headline: "오늘 영업\n*저장*하고 오세요", sub: "위치와 영업시간은 마지막에 또렷하게.", caption: "“저장해 두고 주말에 오세요.”", sec: 5 }
    ]
  },
  {
    id: "product-hook", badge: "SELL", cat: "판매", pro: true, channel: "@SHOP.PICK", title: "3초 안에 팔리는 상품 소개법",
    theme: "theme-magazine", bg: "",
    scenes: [
      { tag: "01", kicker: "HOOK", headline: "아직도 이거\n*손으로* 하세요?", sub: "불편함을 먼저 찌르는 게 훅입니다.", caption: "“아직도 손으로 하고 계세요?”", sec: 4 },
      { tag: "02", kicker: "PROBLEM", headline: "시간은 가고\n*결과는* 그대로", sub: "문제 장면을 보여주면 내 얘기가 됩니다.", caption: "“매일 반복되는 그 불편함, 아시죠.”", sec: 6 },
      { tag: "03", kicker: "SOLUTION", headline: "버튼 하나로\n*10초*면 끝", sub: "해결 장면은 짧고 크게 보여주세요.", caption: "“버튼 하나면 10초 만에 끝납니다.”", sec: 7 },
      { tag: "04", kicker: "PROOF", headline: "전후 비교가\n*증거*입니다", sub: "숫자와 전후 사진이 설득을 끝냅니다.", caption: "“전후를 나란히 보여주세요.”", sec: 6 },
      { tag: "05", kicker: "CTA", headline: "프로필 링크에서\n*확인*하세요", sub: "행동은 하나만 시키세요.", caption: "“프로필 링크에서 확인하세요.”", sec: 5 }
    ]
  },
  {
    id: "study-tip", badge: "STUDY", cat: "정보", channel: "@STUDY.LOG", title: "시험 전날 외우는 법",
    theme: "theme-minimal-white", bg: "",
    scenes: [
      { tag: "01", kicker: "HOOK", headline: "벼락치기에도\n*순서*가 있습니다", sub: "무작정 읽으면 남는 게 없습니다.", caption: "“시험 전날, 순서부터 바꾸세요.”", sec: 4 },
      { tag: "02", kicker: "STEP 1", headline: "기출부터\n*역으로* 보기", sub: "나오는 것만 먼저 좁히세요.", caption: "“기출에서 반복되는 것부터 보세요.”", sec: 6 },
      { tag: "03", kicker: "STEP 2", headline: "소리 내어\n*설명*해 보기", sub: "설명 못 하면 모르는 겁니다.", caption: "“남에게 설명하듯 말해 보세요.”", sec: 7 },
      { tag: "04", kicker: "STEP 3", headline: "틀린 것만\n*다시* 돌리기", sub: "아는 건 과감히 버리세요.", caption: "“틀린 문제만 반복하세요.”", sec: 6 },
      { tag: "05", kicker: "SAVE", headline: "이 순서\n*저장*해 두세요", sub: "다음 시험에도 그대로 씁니다.", caption: "“저장해 두고 시험 전날 꺼내 보세요.”", sec: 5 }
    ]
  },
  {
    id: "realestate", badge: "HOME", cat: "소상공인", pro: true, channel: "@HOME.PICK", title: "집 보러 갈 때 꼭 확인할 5가지",
    theme: "theme-glass", bg: "",
    scenes: [
      { tag: "01", kicker: "HOOK", headline: "이 집, 사진만 보고\n*계약*하면 안 됩니다", sub: "현장에서만 보이는 게 있습니다.", caption: "“사진만 보고 계약하면 안 돼요.”", sec: 4 },
      { tag: "02", kicker: "CHECK 1", headline: "낮과 밤\n*두 번* 가보기", sub: "소음과 채광은 시간마다 다릅니다.", caption: "“낮과 밤, 두 번 가보세요.”", sec: 6 },
      { tag: "03", kicker: "CHECK 2", headline: "수압과 배수\n*직접* 틀어보기", sub: "샤워기 수압은 살아봐야 압니다.", caption: "“물을 직접 틀어보세요.”", sec: 7 },
      { tag: "04", kicker: "CHECK 3", headline: "관리비 내역\n*숫자*로 확인", sub: "월 고정비가 진짜 월세입니다.", caption: "“관리비 내역을 숫자로 확인하세요.”", sec: 6 },
      { tag: "05", kicker: "SAVE", headline: "체크리스트\n*저장*하고 가세요", sub: "현장에서 하나씩 지워가세요.", caption: "“저장해 두고 현장에서 확인하세요.”", sec: 5 }
    ]
  }

];


/* 영어 템플릿: id는 한국어 프리셋과 같고 문구만 영어예요. */
const PRESETS_EN = {
  "ai-team": {
    title: "I work solo, but I have 15 employees",
    scenes: [
      { tag: "01", kicker: "TRIPLE HOOK", headline: "Using AI *one by one*\nis painfully slow", sub: "Still asking it one question at a time?", caption: "“Still asking AI one question at a time?”", sec: 4 },
      { tag: "02", kicker: "TIME LEAK", headline: "Copy-paste all day,\n*day over*", sub: "Writing window, image window, dev window… re-explaining everything wastes time.", caption: "“Copy-pasting between tools eats my whole day.”", sec: 7 },
      { tag: "03", kicker: "SYSTEM", headline: "*15 AI employees*\nas one team", sub: "Strategy, dev, writing, marketing, 3D — grouped by role.", caption: "“I put 15 role-based AI employees in one folder.”", sec: 10 },
      { tag: "04", kicker: "ONE CLICK", headline: "Pick a goal →\n*team auto-assembles*", sub: "One prompt handles photos, captions and localization.", caption: "“One goal button and the right people move in order.”", sec: 11 },
      { tag: "05", kicker: "NEXT", headline: "Solo, but a\n*full company*", sub: "Next episode: shipping it for real.", caption: "“Next time I'll show the actual launch. Still…”", sec: 10 }
    ]
  },
  "bizkit-margin": {
    title: "Selling a lot, but no money left — why?",
    scenes: [
      { tag: "01", kicker: "MARGIN CHECK", headline: "Sales are up, so\nwhy is *nothing left*?", sub: "90% of the time: fees and packaging left out of the math.", caption: "“Sold a lot but the account is empty? Check this.”", sec: 4 },
      { tag: "02", kicker: "REAL COST", headline: "Ingredient cost only?\n*Always* an illusion", sub: "Packaging, card fees, platform fees — that's the real cost.", caption: "“Skip packaging and fees and your margin inflates.”", sec: 7 },
      { tag: "03", kicker: "EXAMPLE", headline: "Sell it for $4.80,\nkeep *$2.48*", sub: "After 44.8% cost & packaging and 3.5% fees: a real 51.7% margin.", caption: "“One $4.80 item leaves $2.48 in real profit.”", sec: 8 },
      { tag: "04", kicker: "ALERT", headline: "Costs go up,\n*losing items* flagged", sub: "Spot loss-making menu items from your saved price list.", caption: "“See which items lose money the day costs rise.”", sec: 7 },
      { tag: "05", kicker: "FREE TOOL", headline: "No sign-up,\ncalculate *right now*", sub: "Open all 9 business types free from the profile link.", caption: "“Check it at BizKit All, link in profile.”", sec: 6 }
    ]
  },
  "tips-list": {
    title: "Why lighting changes the whole room",
    scenes: [
      { tag: "01", kicker: "LIGHTING", headline: "Before furniture,\nchange the *light*", sub: "One color temperature shift changes the whole mood.", caption: "“Want a new vibe at home? Start with the light.”", sec: 4 },
      { tag: "02", kicker: "3000K", headline: "Evenings love warm\n*3000K* light", sub: "Indirect light washing the wall rests your eyes.", caption: "“Living rooms and bedrooms feel best at 3000K.”", sec: 7 },
      { tag: "03", kicker: "4000K", headline: "Kitchens & closets:\n*4000K* neutral white", sub: "Where food and clothing colors look most natural.", caption: "“Kitchens and closets suit clean 4000K.”", sec: 7 },
      { tag: "04", kicker: "TIP", headline: "Main light off,\n*indirect only*", sub: "Low light plus shadow contrast creates a hotel mood.", caption: "“At night, turn the main light off. Indirect only.”", sec: 7 },
      { tag: "05", kicker: "SAVE", headline: "Color temp by room —\n*save this*", sub: "Saves you the guesswork when buying bulbs.", caption: "“Save this for your next bulb run.”", sec: 6 }
    ]
  },
  "cafe-promo": {
    title: "The café Reels formula that builds regulars",
    scenes: [
      { tag: "01", kicker: "HOOK", headline: "Why do people\n*line up* here?", sub: "Curiosity in the first 3 seconds is everything.", caption: "“Why the line? Give me 30 seconds.”", sec: 4 },
      { tag: "02", kicker: "MENU", headline: "Push *one*\nsignature item", sub: "Too many menu items, nothing sticks.", caption: "“Show one signature item, again and again.”", sec: 6 },
      { tag: "03", kicker: "PROCESS", headline: "Film the process\n*as it happens*", sub: "Hands at work build trust.", caption: "“The process sells better than the final plate.”", sec: 7 },
      { tag: "04", kicker: "REVIEW", headline: "One customer quote\nbeats *ten ads*", sub: "Put short reviews on screen, big.", caption: "“Post reviews as-is. Don't polish them.”", sec: 6 },
      { tag: "05", kicker: "CTA", headline: "We're open today —\n*save* this & come", sub: "Location and hours, clear at the end.", caption: "“Save this and come by this weekend.”", sec: 5 }
    ]
  },
  "product-hook": {
    title: "How to sell a product in 3 seconds",
    scenes: [
      { tag: "01", kicker: "HOOK", headline: "Still doing this\n*by hand*?", sub: "Poke the pain first. That's the hook.", caption: "“Still doing this by hand?”", sec: 4 },
      { tag: "02", kicker: "PROBLEM", headline: "Time passes,\n*results* don't", sub: "Show the problem and it becomes their story.", caption: "“That daily annoyance — you know it.”", sec: 6 },
      { tag: "03", kicker: "SOLUTION", headline: "One button,\ndone in *10 seconds*", sub: "Show the fix short and big.", caption: "“One button. Done in 10 seconds.”", sec: 7 },
      { tag: "04", kicker: "PROOF", headline: "Before & after\nis the *proof*", sub: "Numbers and before/after shots close the sale.", caption: "“Show before and after side by side.”", sec: 6 },
      { tag: "05", kicker: "CTA", headline: "*Check it* at the\nprofile link", sub: "Ask for exactly one action.", caption: "“Check it at the profile link.”", sec: 5 }
    ]
  },
  "study-tip": {
    title: "How to memorize the night before an exam",
    scenes: [
      { tag: "01", kicker: "HOOK", headline: "Even cramming\nhas an *order*", sub: "Reading at random leaves nothing behind.", caption: "“Night before the exam? Change the order.”", sec: 4 },
      { tag: "02", kicker: "STEP 1", headline: "Start from past papers,\nwork *backwards*", sub: "Narrow down to what actually gets asked.", caption: "“Start with what repeats in past papers.”", sec: 6 },
      { tag: "03", kicker: "STEP 2", headline: "Explain it\n*out loud*", sub: "If you can't explain it, you don't know it.", caption: "“Talk it through like you're teaching someone.”", sec: 7 },
      { tag: "04", kicker: "STEP 3", headline: "Redo only\nwhat you *got wrong*", sub: "Drop what you already know.", caption: "“Repeat only the wrong ones.”", sec: 6 },
      { tag: "05", kicker: "SAVE", headline: "*Save* this order", sub: "Use it again next exam.", caption: "“Save this for the night before.”", sec: 5 }
    ]
  },
  "realestate": {
    title: "5 things to check when viewing a home",
    scenes: [
      { tag: "01", kicker: "HOOK", headline: "Never sign based\non *photos alone*", sub: "Some things only show up in person.", caption: "“Don't sign based on photos alone.”", sec: 4 },
      { tag: "02", kicker: "CHECK 1", headline: "Visit *twice*:\nday and night", sub: "Noise and sunlight change by the hour.", caption: "“Go twice — daytime and nighttime.”", sec: 6 },
      { tag: "03", kicker: "CHECK 2", headline: "Test water pressure\n& drainage *yourself*", sub: "You only learn shower pressure by living there.", caption: "“Turn the water on yourself.”", sec: 7 },
      { tag: "04", kicker: "CHECK 3", headline: "Check the fees\nin *numbers*", sub: "Monthly fixed costs are the real rent.", caption: "“Check the fee breakdown in numbers.”", sec: 6 },
      { tag: "05", kicker: "SAVE", headline: "*Save* the checklist\nbefore you go", sub: "Tick items off on site.", caption: "“Save this and check on site.”", sec: 5 }
    ]
  }
};
const localizedPreset = (p) => {
  if (lang !== "en" || !PRESETS_EN[p.id]) return p;
  const en = PRESETS_EN[p.id];
  return { ...p, title: en.title, scenes: structuredClone(en.scenes) };
};

let state = structuredClone(localizedPreset(PRESETS[0]));
state.captionStyle = "cap-basic"; state.transition = "fade"; state.exportRes = 1080;
let idx = 0, elapsed = 0, playing = true, last = performance.now(), customBg = false, uploadedBgSrc = "";
const sceneGenState = {};
const CAPTION_STYLES = [
  { id: "cap-basic", name: "기본", nameEn: "Basic", desc: "깔끔한 박스", descEn: "Clean box" },
  { id: "cap-bold-yellow", name: "굵은 노랑", nameEn: "Bold Yellow", desc: "숏폼 정석", descEn: "Short-form classic" },
  { id: "cap-minimal", name: "미니멀", nameEn: "Minimal", desc: "박스 없이 그림자", descEn: "Shadow, no box" },
  { id: "cap-neon", name: "네온", nameEn: "Neon", desc: "힙한 발광", descEn: "Hip glow", pro: true },
  { id: "cap-magazine", name: "매거진", nameEn: "Magazine", desc: "빨간 강조", descEn: "Red accent", pro: true }
];
const TRANSITIONS = [
  { id: "fade", name: "페이드", nameEn: "Fade" },
  { id: "slide", name: "슬라이드", nameEn: "Slide" },
  { id: "zoom", name: "줌인", nameEn: "Zoom in" },
  { id: "pop", name: "팝", nameEn: "Pop", pro: true }
];
/* Supabase 계정 상태. 플랜은 profiles 테이블이 기준이며, 비로그인은 Free로 취급해요. */
let currentUser = null;
let currentProfile = null;
let currentCloudEpisodeId = null;
const isPro = () => {
  if (!currentUser || !currentProfile) return false;
  if (!["pro", "team"].includes(currentProfile.plan)) return false;
  if (!currentProfile.plan_expires_at) return true;
  return new Date(currentProfile.plan_expires_at).getTime() > Date.now();
};
let presetFilter = "전체";
const capName = (c) => lang === "en" ? (c.nameEn || c.name) : c.name;
const capDesc = (c) => lang === "en" ? (c.descEn || c.desc) : c.desc;
const trName = (x) => lang === "en" ? (x.nameEn || x.name) : x.name;
let bgmAudio = null, bgmUrl = "", bgmName = "";
function applyCaptionStyle() {
  const id = CAPTION_STYLES.some(c => c.id === state.captionStyle) ? state.captionStyle : "cap-basic";
  state.captionStyle = id;
  phone.classList.remove(...CAPTION_STYLES.map(c => c.id));
  phone.classList.add(id);
  document.querySelectorAll("[data-cap-style]").forEach(b => b.classList.toggle("active", b.dataset.capStyle === id));
}
function applyTransition() {
  const id = TRANSITIONS.some(t => t.id === state.transition) ? state.transition : "fade";
  state.transition = id;
  phone.dataset.transition = id;
  document.querySelectorAll("[data-transition]").forEach(b => b.classList.toggle("active", b.dataset.transition === id));
}
function goPricing(msg) {
  toast(msg || t("pro_feature"), 3500);
  document.querySelector('[data-view="pricing"]').click();
}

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
const historyStack = [], redoStack = [];
let historyLock = false, lastSnapshot = "";
function snapshot() { try { return JSON.stringify(state); } catch { return ""; } }
let lastHistAt = 0;
function pushHistory() {
  if (historyLock) return;
  const now = Date.now(); if (now - lastHistAt < 700) { lastSnapshot = snapshot() || lastSnapshot; return; } lastHistAt = now;
  const cur = snapshot();
  if (!cur || cur === lastSnapshot) return;
  if (lastSnapshot) { historyStack.push(lastSnapshot); if (historyStack.length > 40) historyStack.shift(); }
  lastSnapshot = cur; redoStack.length = 0; refreshHistoryBtns();
}
function refreshHistoryBtns() {
  const u = document.getElementById("btn-undo"), r = document.getElementById("btn-redo");
  if (u) u.disabled = !historyStack.length;
  if (r) r.disabled = !redoStack.length;
}
function restoreSnapshot(json) {
  historyLock = true;
  try { loadEpisode(JSON.parse(json)); } catch {}
  historyLock = false; lastSnapshot = snapshot(); refreshHistoryBtns();
}
function undo() { if (!historyStack.length) return; redoStack.push(snapshot()); restoreSnapshot(historyStack.pop()); toast(t("undo_done")); }
function redo() { if (!redoStack.length) return; historyStack.push(snapshot()); restoreSnapshot(redoStack.pop()); toast(t("redo_done")); }
function saveDraftSoon() {
  pushHistory();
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
  epTitleView.textContent = state.title || t("untitled");
  document.title = state.title ? `${state.title} · ClipHook` : t("doc_title");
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
  const cats = ["전체", ...new Set(PRESETS.map(p => p.cat || "기타"))];
  const filterEl = document.getElementById("preset-filter");
  if (filterEl) {
    filterEl.innerHTML = cats.map(c => `<button class="mini-chip ${c === presetFilter ? "active" : ""}" data-cat="${esc(c)}" type="button">${esc(catLabel(c))}</button>`).join("");
    filterEl.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => { presetFilter = b.dataset.cat; renderPresets(); });
  }
  const list = PRESETS.filter(p => presetFilter === "전체" || (p.cat || "기타") === presetFilter);
  presetRow.innerHTML = list.map(p => `
    <button class="preset-btn ${p.id === state.id ? "active" : ""} ${p.pro && !isPro() ? "locked" : ""}" data-p="${p.id}" type="button">
      <span class="preset-main"><strong>${esc(localizedPreset(p).title)}</strong><small class="preset-sub">${esc(catLabel(p.cat || "기타"))} · ${t("scenes_unit",{n:p.scenes.length})} · ${t("sec_unit",{n:p.scenes.reduce((a,b)=>a+(Number(b.sec)||5),0)})}</small></span>
      <small>${p.pro && !isPro() ? "🔒 Pro" : p.badge}</small>
    </button>
  `).join("") || `<p class="hint">${t("no_template_cat")}</p>`;
  presetRow.querySelectorAll("[data-p]").forEach(btn => {
    btn.onclick = () => {
      const preset = PRESETS.find(p => p.id === btn.dataset.p);
      if (preset.pro && !isPro()) return goPricing(t("pro_template_locked"));
      customBg = false;
      state = structuredClone(localizedPreset(preset));
      state.captionStyle = state.captionStyle || "cap-basic";
      state.transition = state.transition || "fade";
      state.exportRes = state.exportRes || 1080;
      idx = 0; elapsed = 0;
      setTheme(state.theme, state.bg);
      chInput.value = state.channel;
      epInput.value = state.title;
      wmEl.textContent = state.channel;
      updateEpTitle();
      renderPresets();
      renderEditors();
      applyCaptionStyle(); applyTransition(); syncExportRes();
      applyScene(0);
      toast(t("template_loaded", { title: state.title }));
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
    const srcLabel = s.bgImage ? (s.bgSource === "ai" ? t("src_ai") : t("src_upload")) : (customBg ? t("src_global") : t("src_theme"));
    const srcCls = s.bgImage ? (s.bgSource === "ai" ? "ai" : "upload") : "";
    if (i !== idx) {
      const peek = esc(String(s.headline || "").replace(/\n/g, " ").replace(/\*/g, "").slice(0, 20));
      return `
        <div class="scene-box">
          <button class="scene-box-head" type="button" data-jump="${i}" aria-expanded="false">
            <span>SCENE ${s.tag}</span>
            <span class="sb-peek">${srcLabel} · ${t("sec_unit",{n:s.sec})} · ${peek}</span>
          </button>
        </div>`;
    }
    const scPct = Math.round((Math.max(1, Math.min(2.5, Number(s.bgScale) || 1))) * 100);
    const ovPct = getSceneOverlayPct(s);
    const hasOvOverride = Number.isFinite(Number(s.overlay));
    return `
      <div class="scene-box open">
        <button class="scene-box-head" type="button" data-jump="${i}" aria-expanded="true">
          <span>${t("scene_editing",{tag:s.tag})}</span>
          <span class="sb-peek">${t("sec_unit",{n:s.sec})}</span>
        </button>
        <label class="field">${t("field_sec")}
          <input type="number" min="2" max="20" value="${s.sec}" data-f="sec" data-i="${i}" style="width:70px" />
        </label>
        <label class="field">${t("field_headline")}
          <input type="text" value="${esc(s.headline.replace(/\n/g," / "))}" data-f="headline" data-i="${i}" placeholder="${t("ph_headline")}" />
        </label>
        <label class="field">${t("field_sub")}
          <input type="text" value="${esc(s.sub)}" data-f="sub" data-i="${i}" placeholder="${t("field_sub")}" />
        </label>
        <label class="field">${t("field_caption")}
          <input type="text" value="${esc(s.caption)}" data-f="caption" data-i="${i}" placeholder="${t("field_caption")}" />
        </label>
        <div class="scene-ops">
          <button class="ghost-btn" type="button" data-scene-dup="${i}">${t("dup")}</button>
          <button class="ghost-btn" type="button" data-scene-up="${i}" ${i===0?"disabled":""}>${t("move_up")}</button>
          <button class="ghost-btn" type="button" data-scene-down="${i}" ${i===state.scenes.length-1?"disabled":""}>${t("move_down")}</button>
          <button class="ghost-btn danger" type="button" data-scene-del="${i}" ${state.scenes.length<=2?"disabled":""}>${t("del")}</button>
        </div>
        <div class="scene-ai-box">
          <div class="bg-source-row">
            <span>${t("cur_bg")}</span>
            <span class="bg-src-badge ${srcCls}">${srcLabel}</span>
          </div>
          <div class="scene-ai-actions">
            <label class="ghost-btn file-btn">${t("photo_upload")}
              <input type="file" accept="image/*" data-upload-scene="${i}" hidden />
            </label>
          ${s.bgImage ? `<button class="ghost-btn" type="button" data-clear-bg="${i}">${t("bg_remove")}</button>` : ""}
          </div>
          <div class="bg-adjust-box">
            <div class="bg-adjust-row">
              <span>${t("scene_overlay")}</span>
              <input type="range" min="0" max="90" step="5" value="${ovPct}" data-overlay-scene="${i}" />
              <span id="scene-ov-val">${ovPct}%</span>
            </div>
            ${hasOvOverride ? `<div class="bg-adjust-row"><span class="bg-drag-hint">${t("scene_overlay_custom")}</span><button class="ghost-btn" type="button" data-reset-ov="${i}" style="padding:2px 8px;font-size:11px">${t("overlay_global")}</button></div>` : ""}
          </div>
          ${s.bgImage ? `
            <div class="bg-adjust-box">
              <div class="bg-adjust-row">
                <span>${t("zoom_label")}</span>
                <input type="range" min="100" max="250" step="5" value="${scPct}" data-scale-scene="${i}" />
                <span id="bg-scale-val">${scPct}%</span>
              </div>
              <div class="bg-adjust-row">
                <span class="bg-drag-hint">${t("drag_hint")}</span>
                <button class="ghost-btn" type="button" data-reset-pos="${i}" style="padding:3px 8px;font-size:11px">${t("pos_reset")}</button>
              </div>
            </div>
          ` : ""}
          <label class="field">${t("ai_prompt_label")}
            <textarea rows="2" data-f="imgPrompt" data-i="${i}" placeholder="${t("ai_prompt_ph")}">${esc(s.imgPrompt || defaultScenePrompt(s))}</textarea>
          </label>
          <div class="scene-ai-actions">
            <button class="solid-btn btn-ai-gen" type="button" data-gen="${i}" ${sceneGenState[i]?.loading ? "disabled" : ""}>
              ${sceneGenState[i]?.loading ? `<span class="spinner"></span> ${t("generating")}` : (s.bgSource === "ai" && s.bgImage ? t("regen") : t("ai_generate"))}
            </button>
          </div>
          ${sceneGenState[i]?.loading ? `<div class="scene-ai-status">${t("generating_status")}</div>` : ""}
          ${sceneGenState[i]?.err ? `<div class="scene-ai-err">${esc(sceneGenState[i].err)}</div>` : ""}
        </div>
      </div>`;
  }).join("");

  const retag = () => state.scenes.forEach((sc, k) => sc.tag = String(k + 1).padStart(2, "0"));
  sceneList.querySelectorAll("[data-scene-dup]").forEach(btn => btn.onclick = () => {
    const i = Number(btn.dataset.sceneDup);
    if (state.scenes.length >= 8) return toast(t("scene_max"));
    state.scenes.splice(i + 1, 0, structuredClone(state.scenes[i])); retag(); jumpTo(i + 1); toast(t("scene_dup_done"));
  });
  sceneList.querySelectorAll("[data-scene-del]").forEach(btn => btn.onclick = () => {
    const i = Number(btn.dataset.sceneDel);
    if (state.scenes.length <= 2) return toast(t("scene_min"));
    state.scenes.splice(i, 1); retag(); jumpTo(Math.max(0, i - 1)); toast(t("scene_del_done"));
  });
  sceneList.querySelectorAll("[data-scene-up],[data-scene-down]").forEach(btn => btn.onclick = () => {
    const i = Number(btn.dataset.sceneUp ?? btn.dataset.sceneDown);
    const j = btn.dataset.sceneUp !== undefined ? i - 1 : i + 1;
    if (j < 0 || j >= state.scenes.length) return;
    [state.scenes[i], state.scenes[j]] = [state.scenes[j], state.scenes[i]]; retag(); jumpTo(j);
  });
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
        toast(t("photo_added", { tag: state.scenes[i].tag }));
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
      toast(t("bg_removed"));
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
    stage.className = "p-center in tr-" + (state.transition || "fade");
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
  if (playing) { playing = false; playBtn.textContent = t("play"); }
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
    toast(t("global_bg_changed"));
  };
  reader.readAsDataURL(f);
  ev.target.value = "";
});
chInput.oninput = () => { state.channel = chInput.value; wmEl.textContent = state.channel; saveDraftSoon(); };
epInput.oninput = () => { state.title = epInput.value; updateEpTitle(); saveDraftSoon(); };
playBtn.onclick = () => { playing = !playing; playBtn.textContent = playing ? t("pause") : t("play"); };
document.getElementById("restart-btn").onclick = () => { jumpTo(0); playing = true; playBtn.textContent = t("pause"); };

document.getElementById("btn-export-json").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }));
  a.download = `${fileBase()}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast(t("json_saved"));
};

document.getElementById("btn-copy-prompt").onclick = async () => {
  const prompt = lang === "en" ? `Reply with a single JSON for a ClipHook 9:16 Shorts script. JSON only, no explanation.
Topic: "${state.title || ""}"
5 scenes (hook → problem → twist → core → loop ending), 35-42 seconds total. Wrap words to highlight in *asterisks* and use \\n for line breaks.

Use exactly this format:
{"channel":"@CLIPHOOK","title":"Episode title","theme":"theme-musinsa","bg":"bg_musinsa_mono.jpg","scenes":[{"tag":"01","kicker":"HOOK","headline":"First line\\n*highlight* word","sub":"Subtext","caption":"Bottom caption","sec":4},{"tag":"02","kicker":"","headline":"","sub":"","caption":"","sec":7},{"tag":"03","kicker":"","headline":"","sub":"","caption":"","sec":8},{"tag":"04","kicker":"","headline":"","sub":"","caption":"","sec":7},{"tag":"05","kicker":"","headline":"","sub":"","caption":"","sec":6}]}

theme must be one of theme-cinema-dark, theme-minimal-white, theme-neon-grad, theme-warm-wood, theme-magazine, theme-glass.
Paste the finished JSON into ClipHook's [Import JSON] to apply it instantly.` : `ClipHook 9:16 쇼츠 대본을 JSON 하나로만 답해 줘. 설명 문장 없이 JSON만.
주제: "${state.title || ""}"
씬 5개(훅 → 문제 → 반전 → 핵심 → 루프 엔딩), 총 35~42초. 강조할 단어는 *별표*로 감싸고, 줄바꿈은 \\n으로 넣어 줘.

아래 형식 그대로 만들어 줘:
{"channel":"@CLIPHOOK","title":"에피소드 제목","theme":"theme-musinsa","bg":"bg_musinsa_mono.jpg","scenes":[{"tag":"01","kicker":"HOOK","headline":"첫 줄\\n*강조* 단어","sub":"보조 문구","caption":"하단 자막","sec":4},{"tag":"02","kicker":"","headline":"","sub":"","caption":"","sec":7},{"tag":"03","kicker":"","headline":"","sub":"","caption":"","sec":8},{"tag":"04","kicker":"","headline":"","sub":"","caption":"","sec":7},{"tag":"05","kicker":"","headline":"","sub":"","caption":"","sec":6}]}

theme은 theme-cinema-dark, theme-minimal-white, theme-neon-grad, theme-warm-wood, theme-magazine, theme-glass 중 하나로.
완성한 JSON은 ClipHook의 [JSON 불러오기]에 넣으면 바로 적용돼.`;
  try { await navigator.clipboard.writeText(prompt); toast(t("prompt_copied"), 4000); }
  catch { toast(t("clipboard_blocked")); }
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
    title: String(raw.title || t("imported_title")).slice(0, 60),
    theme, bg,
    captionStyle: typeof raw.captionStyle === "string" ? raw.captionStyle : "cap-basic",
    transition: typeof raw.transition === "string" ? raw.transition : "fade",
    exportRes: [720,1080,2160].includes(Number(raw.exportRes)) ? Number(raw.exportRes) : 1080,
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
  applyCaptionStyle(); applyTransition(); syncExportRes();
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
    importErr.textContent = t("import_empty");
    return;
  }
  try {
    loadEpisode(parseLooseJson(rawText));
    jsonPaste.value = "";
    closeImportModal();
    toast(t("episode_loaded", { title: state.title }), 3000);
  } catch (e) {
    importErr.hidden = false;
    importErr.textContent = e.message === "no scenes"
      ? t("import_no_scenes")
      : t("import_bad_json");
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
    toast(t("episode_loaded", { title: state.title }), 3000);
  } catch (e) {
    importErr.hidden = false;
    importErr.textContent = e.message === "no scenes"
      ? t("import_no_scenes_file")
      : t("import_bad_file");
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
    toast(t("gemini_key_needed"), 3500);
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
      throw new Error(data?.error?.message || t("req_failed", { status: res.status }));
    }
    const parts = data?.candidates?.[0]?.content?.parts || [];
    const imgPart = parts.find(p => p?.inlineData?.data || p?.inline_data?.data);
    if (!imgPart) {
      const txt = parts.find(p => p?.text)?.text;
      throw new Error(txt ? t("gen_text_resp", { text: String(txt).slice(0, 120) }) : t("gen_no_image"));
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
    toast(t("gen_done", { tag: s.tag }));
  } catch (err) {
    sceneGenState[i] = { loading: false, err: t("gen_failed", { msg: err.message || err }) };
    renderEditors();
    toast(t("gen_failed_toast"), 3500);
  }
}

// Settings UI wiring (localStorage only, never sent to any server except Google Gemini API)
const geminiKeyInput = document.getElementById("gemini-key-input");
const geminiModelInput = document.getElementById("gemini-model-input");
const geminiKeyStatus = document.getElementById("gemini-key-status");
const geminiMsg = document.getElementById("gemini-msg");
function refreshGeminiStatus() {
  const hasKey = !!getGeminiKey();
  geminiKeyStatus.textContent = hasKey ? t("key_saved") : t("key_unset");
  geminiKeyStatus.classList.toggle("ok", hasKey);
  geminiKeyInput.value = getGeminiKey();
  geminiModelInput.value = getGeminiModel();
}
document.getElementById("btn-save-gemini").onclick = () => {
  const k = geminiKeyInput.value.trim();
  const m = geminiModelInput.value.trim() || DEFAULT_GEMINI_MODEL;
  if (!k) {
    geminiMsg.hidden = false;
    geminiMsg.textContent = t("key_enter");
    return;
  }
  localStorage.setItem(GEMINI_KEY_STORAGE, k);
  localStorage.setItem(GEMINI_MODEL_STORAGE, m);
  refreshGeminiStatus();
  geminiMsg.hidden = false;
  geminiMsg.textContent = t("key_saved_msg");
  toast(t("key_saved_toast"));
};
document.getElementById("btn-clear-gemini").onclick = () => {
  localStorage.removeItem(GEMINI_KEY_STORAGE);
  refreshGeminiStatus();
  geminiMsg.hidden = false;
  geminiMsg.textContent = t("key_deleted_msg");
  toast(t("key_deleted_toast"));
};
refreshGeminiStatus();

document.addEventListener("visibilitychange", () => {
  if (exporting && document.hidden) toast(t("export_tab_warn"), 4000);
});

async function exportVideo() {
  if (exporting) return;
  if (typeof MediaRecorder === "undefined") {
    toast(t("export_unsupported"), 3500);
    return;
  }
  exporting = true;
  cancelRequested = false;
  const btn1 = document.getElementById("btn-export-video");
  const btn2 = document.getElementById("btn-export-video-2");
  const orig1 = btn1.textContent, orig2 = btn2.textContent;
  btn1.classList.add("busy"); btn2.classList.add("busy");

  const resW = [720,1080,2160].includes(Number(state.exportRes)) ? Number(state.exportRes) : 1080;
  const W = resW, H = Math.round(resW * 16 / 9);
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
  let recordStream = stream, bgmCtx = null, bgmSrc = null;
  if (bgmAudio && bgmUrl) {
    try {
      bgmCtx = new (window.AudioContext || window.webkitAudioContext)();
      const dest = bgmCtx.createMediaStreamDestination();
      bgmSrc = bgmCtx.createMediaElementSource(bgmAudio);
      const gain = bgmCtx.createGain(); gain.gain.value = (Number(document.getElementById("bgm-volume")?.value) || 35) / 100;
      bgmSrc.connect(gain); gain.connect(dest);
      recordStream = new MediaStream([...stream.getVideoTracks(), ...dest.stream.getAudioTracks()]);
    } catch { recordStream = stream; }
  }
  const rec = new MediaRecorder(recordStream, mime ? { mimeType: mime, videoBitsPerSecond: W >= 2160 ? 16_000_000 : W >= 1080 ? 6_000_000 : 3_500_000 } : undefined);
  const chunks = [];
  rec.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };

  const done = new Promise((resolve) => { rec.onstop = resolve; });
  const totalSec = Math.min(totalMs() / 1000, 60);
  if (bgmAudio && bgmUrl) { try { bgmAudio.currentTime = 0; bgmAudio.loop = true; await bgmAudio.play(); } catch {} }
  rec.start();
  toast(t("export_started", { sec: Math.round(totalSec) }), 5000);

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
    btn1.textContent = t("exporting_pct", { pct });
    btn2.textContent = t("cancel_pct", { pct });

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
    const tr = state.transition || "fade";
    const dy = tr === "slide" ? (1 - alpha) * 90 : tr === "pop" ? (1 - alpha) * -24 : (1 - alpha) * 32;
    const dx = tr === "slide" ? (1 - alpha) * 60 : 0;
    ctx.save();
    ctx.globalAlpha = alpha;
    const tx = (isCenter ? W / 2 : 72) + dx;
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
    const capStyle = state.captionStyle || "cap-basic";
    ctx.fillStyle = capStyle === "cap-bold-yellow" ? "#ffd400" : capStyle === "cap-neon" ? "rgba(20,8,48,0.94)" : capStyle === "cap-magazine" ? "#ff4d4f" : capStyle === "cap-minimal" ? "rgba(0,0,0,0)" : (isLightBg ? "rgba(255,255,255,0.95)" : "rgba(10,10,12,0.92)");
    ctx.strokeStyle = isLightBg ? "rgba(17,17,19,0.24)" : "rgba(255,255,255,0.24)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(72, capY, W - 144, capH, 22);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = (capStyle === "cap-bold-yellow") ? "#111113" : (capStyle === "cap-magazine" || capStyle === "cap-neon") ? "#ffffff" : (isLightBg ? "#111113" : "#f8fafc");
    ctx.font = `${capStyle === "cap-bold-yellow" || capStyle === "cap-magazine" ? 800 : mC.weight} ${mC.size}px ${mC.font}`;
    if (capStyle === "cap-minimal") { ctx.shadowColor = "rgba(0,0,0,0.9)"; ctx.shadowBlur = 18; }
    drawWrappedText(ctx, sc.caption || "", W / 2, capY + 26 + mC.size, W - 210, mC.lh, "center");

    // Free 워터마크 (Pro에서 제거 예정 — 요금제 안내와 일치)
    ctx.font = `700 30px ${mK.font}`;
    ctx.textAlign = "right";
    ctx.fillStyle = isLightBg ? "rgba(17,17,19,0.55)" : "rgba(255,255,255,0.55)";
    if (!isPro()) ctx.fillText("Made with ClipHook", W - 72, H - 42);

    if (tSec < totalSec) {
      requestAnimationFrame(drawFrame);
    } else {
      rec.stop();
    }
  };
  requestAnimationFrame(drawFrame);

  await done;
  if (bgmAudio) { try { bgmAudio.pause(); } catch {} }
  if (bgmCtx) { try { await bgmCtx.close(); } catch {} }

  btn1.classList.remove("busy"); btn2.classList.remove("busy");
  btn1.textContent = orig1;
  btn2.textContent = orig2;
  exporting = false;

  if (cancelRequested) {
    cancelRequested = false;
    toast(t("export_cancelled"));
    return;
  }

  const blob = new Blob(chunks, { type: mime || "video/webm" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${fileBase()}-${W}x${H}.webm`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast(t("export_done", { w: W, h: H }) + (isPro() ? "" : t("export_done_free")), 3500);
}

/* ---------- 요금제 · 대기열 ---------- */
document.querySelectorAll("[data-plan]").forEach(btn => {
  btn.onclick = () => {
    if (btn.dataset.plan === "Free") { document.querySelector('[data-view="studio"]').click(); return; }
    if (openPaddleCheckout(btn.dataset.plan)) return;
    toast(t("paddle_not_ready"), 3500);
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
  if (!contact) return toast(t("wl_contact_needed"));
  if (!consent) return toast(t("wl_consent_needed"));
  const msg = document.getElementById("wl-msg");
  try {
    const r = await fetch(WAITLIST_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ product: "ClipHook", plan, contact, topic, consent: true, at: new Date().toISOString() })
    });
    msg.hidden = false;
    msg.textContent = r.ok ? t("wl_done") : t("wl_failed");
    if (r.ok) {
      document.getElementById("wl-contact").value = "";
      document.getElementById("wl-topic").value = "";
      document.getElementById("wl-consent").checked = false;
      toast(t("wl_done_toast"));
    }
  } catch {
    msg.hidden = false;
    msg.textContent = t("network_error");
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
      toast(t("draft_restored"), 3500);
    }
  }
} catch {}

/* ---------- 업그레이드 UI: 자막 스타일·전환·BGM·해상도·온보딩·단축키 ---------- */
function syncExportRes() {
  const sel = document.getElementById("export-res");
  if (sel) sel.value = String(state.exportRes || 1080);
}
function renderStyleChips() {
  const capRow = document.getElementById("caption-style-row");
  if (capRow) {
    capRow.innerHTML = CAPTION_STYLES.map(c => `<button class="mini-chip cap-chip ${c.id} ${c.pro && !isPro() ? "locked" : ""}" data-cap-style="${c.id}" type="button" title="${esc(capDesc(c))}">${c.pro && !isPro() ? "🔒 " : ""}${esc(capName(c))}</button>`).join("");
    capRow.querySelectorAll("[data-cap-style]").forEach(b => b.onclick = () => {
      const c = CAPTION_STYLES.find(x => x.id === b.dataset.capStyle);
      if (c.pro && !isPro()) return goPricing(t("cap_style_locked"));
      state.captionStyle = c.id; applyCaptionStyle(); saveDraftSoon(); toast(t("cap_style_set", { name: capName(c) }));
    });
  }
  const trRow = document.getElementById("transition-row");
  if (trRow) {
    trRow.innerHTML = TRANSITIONS.map(tr => `<button class="mini-chip ${tr.pro && !isPro() ? "locked" : ""}" data-transition="${tr.id}" type="button">${tr.pro && !isPro() ? "🔒 " : ""}${esc(trName(tr))}${t("transition_suffix")}</button>`).join("");
    trRow.querySelectorAll("[data-transition]").forEach(b => b.onclick = () => {
      const tr = TRANSITIONS.find(x => x.id === b.dataset.transition);
      if (tr.pro && !isPro()) return goPricing(t("transition_locked"));
      state.transition = tr.id; applyTransition(); saveDraftSoon(); applyScene(idx); toast(t("transition_set", { name: trName(tr) }));
    });
  }
}
renderStyleChips();
applyCaptionStyle(); applyTransition(); syncExportRes();
document.getElementById("export-res")?.addEventListener("change", (ev) => {
  const v = Number(ev.target.value);
  if (v >= 2160 && !isPro()) { ev.target.value = String(state.exportRes || 1080); return goPricing(t("export_4k_locked")); }
  state.exportRes = v; saveDraftSoon(); toast(t("export_res_set", { w: v, h: Math.round(v*16/9) }));
});
document.getElementById("bgm-upload")?.addEventListener("change", (ev) => {
  const f = ev.target.files?.[0]; if (!f) return;
  if (bgmUrl) URL.revokeObjectURL(bgmUrl);
  bgmUrl = URL.createObjectURL(f); bgmName = f.name;
  bgmAudio = new Audio(bgmUrl); bgmAudio.loop = true;
  bgmAudio.volume = (Number(document.getElementById("bgm-volume").value) || 35) / 100;
  document.getElementById("bgm-label").textContent = `♪ ${bgmName}`;
  document.getElementById("bgm-ctrl").hidden = false;
  toast(t("bgm_added"), 4000);
  ev.target.value = "";
});
document.getElementById("bgm-volume")?.addEventListener("input", (ev) => {
  document.getElementById("bgm-vol-val").textContent = `${ev.target.value}%`;
  if (bgmAudio) bgmAudio.volume = Number(ev.target.value) / 100;
});
document.getElementById("bgm-remove")?.addEventListener("click", () => {
  if (bgmAudio) bgmAudio.pause();
  if (bgmUrl) URL.revokeObjectURL(bgmUrl);
  bgmAudio = null; bgmUrl = ""; bgmName = "";
  document.getElementById("bgm-label").textContent = t("bgm_upload");
  document.getElementById("bgm-ctrl").hidden = true;
  toast(t("bgm_removed"));
});
document.getElementById("btn-add-scene")?.addEventListener("click", () => {
  if (state.scenes.length >= 8) return toast(t("scene_max"));
  state.scenes.push({ tag: String(state.scenes.length + 1).padStart(2, "0"), kicker: "NEW", headline: t("new_scene_headline"), sub: t("new_scene_sub"), caption: t("new_scene_caption"), sec: 6 });
  jumpTo(state.scenes.length - 1); toast(t("scene_added"));
});
document.getElementById("btn-undo")?.addEventListener("click", undo);
document.getElementById("btn-redo")?.addEventListener("click", redo);
refreshHistoryBtns(); lastSnapshot = snapshot();
const onboardModal = document.getElementById("onboard-modal");
const closeOnboard = () => { onboardModal.hidden = true; localStorage.setItem("cliphook_onboarded", "1"); };
document.getElementById("btn-help")?.addEventListener("click", () => { onboardModal.hidden = false; });
document.getElementById("btn-close-onboard")?.addEventListener("click", closeOnboard);
document.getElementById("btn-onboard-start")?.addEventListener("click", closeOnboard);
document.getElementById("btn-onboard-sample")?.addEventListener("click", () => {
  closeOnboard();
  document.querySelector('[data-p="tips-list"]')?.click();
});
onboardModal?.addEventListener("click", (ev) => { if (ev.target === onboardModal) closeOnboard(); });
if (!localStorage.getItem("cliphook_onboarded") && !localStorage.getItem(DRAFT_STORAGE)) onboardModal.hidden = false;
document.addEventListener("keydown", (ev) => {
  const tag = (ev.target.tagName || "").toLowerCase();
  const typing = tag === "input" || tag === "textarea" || tag === "select" || ev.target.isContentEditable;
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "z" && !typing) { ev.preventDefault(); ev.shiftKey ? redo() : undo(); return; }
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "y" && !typing) { ev.preventDefault(); redo(); return; }
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "s") { ev.preventDefault(); document.getElementById("btn-export-json").click(); return; }
  if (typing) return;
  if (ev.code === "Space") { ev.preventDefault(); playBtn.click(); }
  else if (ev.key === "ArrowRight") jumpTo(Math.min(state.scenes.length - 1, idx + 1));
  else if (ev.key === "ArrowLeft") jumpTo(Math.max(0, idx - 1));
});

/* ---------- Supabase 로그인 · 플랜 · 클라우드 저장 ---------- */
const SUPABASE_URL = "https://accdkjxfjnasmsoixzeq.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_xN1n4oJIUsh6VFIT5C6F0Q_IlSm9-5J";
const supabaseClient = (window.supabase && window.supabase.createClient)
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
  : null;

const authModal = document.getElementById("auth-modal");
const authErr = document.getElementById("auth-err");
const cloudModal = document.getElementById("cloud-modal");
const cloudErr = document.getElementById("cloud-err");

function planLabel() {
  if (!currentProfile) return "Free";
  const p = String(currentProfile.plan || "free");
  return p.charAt(0).toUpperCase() + p.slice(1);
}
function refreshAuthUI() {
  const btn = document.getElementById("btn-auth");
  const status = document.getElementById("auth-status");
  const saveBtn = document.getElementById("btn-cloud-save");
  const loadBtn = document.getElementById("btn-cloud-load");
  const loggedIn = !!currentUser;
  if (btn) btn.textContent = loggedIn ? t("logout") : t("login");
  if (status) {
    status.hidden = !loggedIn;
    if (loggedIn) {
      const credits = Number(currentProfile?.ai_credits ?? 0);
      status.textContent = `${currentUser.email || ""} · ${planLabel()} · ${t("ai_credits", { n: credits })}`;
      status.title = isPro() ? t("pro_open") : t("free_plan");
    }
  }
  if (saveBtn) saveBtn.hidden = !loggedIn;
  if (loadBtn) loadBtn.hidden = !loggedIn;
  document.querySelectorAll(".p-madewith").forEach(el => { el.style.display = isPro() ? "none" : ""; });
  renderPresets();
  renderStyleChips();
}
async function fetchProfile() {
  currentProfile = null;
  if (!supabaseClient || !currentUser) return;
  const { data, error } = await supabaseClient
    .from("profiles")
    .select("plan, plan_expires_at, ai_credits")
    .eq("id", currentUser.id)
    .maybeSingle();
  if (error) { console.warn("profiles 조회 실패", error); return; }
  currentProfile = data || { plan: "free", ai_credits: 0 };
}
async function handleAuthUser(user) {
  currentUser = user || null;
  if (!currentUser) currentCloudEpisodeId = null;
  await fetchProfile();
  refreshAuthUI();
}
function authErrorText(error) {
  const m = String(error?.message || error || "");
  if (/invalid login credentials/i.test(m)) return t("auth_bad_cred");
  if (/already registered|already exists/i.test(m)) return t("auth_exists");
  if (/password/i.test(m) && /6|short|weak/i.test(m)) return t("auth_pw_short");
  if (/email/i.test(m) && /confirm/i.test(m)) return t("auth_confirm");
  return m || t("auth_error");
}
function showAuthError(msg) {
  if (!authErr) return;
  authErr.hidden = !msg;
  authErr.textContent = msg || "";
}
async function doAuth(mode) {
  if (!supabaseClient) return showAuthError(t("auth_module_fail"));
  const email = document.getElementById("auth-email").value.trim();
  const password = document.getElementById("auth-password").value;
  if (!email || !password) return showAuthError(t("auth_enter"));
  showAuthError("");
  const btn = document.getElementById(mode === "signup" ? "btn-auth-signup" : "btn-auth-signin");
  btn.disabled = true;
  try {
    if (mode === "signup") {
      const { data, error } = await supabaseClient.auth.signUp({ email, password });
      if (error) throw error;
      if (data.session?.user) {
        authModal.hidden = true;
        toast(t("signup_done"));
      } else {
        showAuthError(t("signup_confirm"));
      }
    } else {
      const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
      if (error) throw error;
      authModal.hidden = true;
      toast(t("login_done"));
    }
  } catch (e) {
    showAuthError(authErrorText(e));
  } finally {
    btn.disabled = false;
  }
}
document.getElementById("btn-auth")?.addEventListener("click", async () => {
  if (currentUser) {
    await supabaseClient?.auth.signOut();
    toast(t("logout_done"));
    return;
  }
  if (!supabaseClient) return toast(t("auth_module_fail"), 3500);
  showAuthError("");
  authModal.hidden = false;
  setTimeout(() => document.getElementById("auth-email")?.focus(), 50);
});
document.getElementById("btn-close-auth")?.addEventListener("click", () => { authModal.hidden = true; });
authModal?.addEventListener("click", (ev) => { if (ev.target === authModal) authModal.hidden = true; });
document.getElementById("btn-auth-signin")?.addEventListener("click", () => doAuth("signin"));
document.getElementById("btn-auth-signup")?.addEventListener("click", () => doAuth("signup"));
document.getElementById("auth-password")?.addEventListener("keydown", (ev) => { if (ev.key === "Enter") doAuth("signin"); });

document.getElementById("btn-cloud-save")?.addEventListener("click", async () => {
  if (!supabaseClient || !currentUser) return toast(t("cloud_login_save"));
  const btn = document.getElementById("btn-cloud-save");
  btn.disabled = true;
  try {
    const payload = { user_id: currentUser.id, title: state.title || t("untitled"), data: state, updated_at: new Date().toISOString() };
    let result;
    if (currentCloudEpisodeId) {
      result = await supabaseClient.from("episodes").update(payload).eq("id", currentCloudEpisodeId).eq("user_id", currentUser.id).select("id").single();
    } else {
      result = await supabaseClient.from("episodes").insert(payload).select("id").single();
    }
    if (result.error) throw result.error;
    currentCloudEpisodeId = result.data.id;
    toast(t("cloud_saved"));
  } catch (e) {
    toast(t("cloud_save_failed", { msg: e.message || e }), 4000);
  } finally {
    btn.disabled = false;
  }
});
async function openCloudList() {
  if (!supabaseClient || !currentUser) return toast(t("cloud_login_load"));
  const list = document.getElementById("cloud-list");
  cloudErr.hidden = true;
  list.innerHTML = `<p class='modal-desc'>${t("cloud_loading")}</p>`;
  cloudModal.hidden = false;
  const { data, error } = await supabaseClient
    .from("episodes")
    .select("id, title, updated_at")
    .eq("user_id", currentUser.id)
    .order("updated_at", { ascending: false })
    .limit(20);
  if (error) {
    list.innerHTML = "";
    cloudErr.hidden = false;
    cloudErr.textContent = t("cloud_load_failed", { msg: error.message });
    return;
  }
  if (!data.length) {
    list.innerHTML = `<p class='modal-desc'>${t("cloud_empty")}</p>`;
    return;
  }
  list.innerHTML = data.map(ep => `<button class="cloud-item" type="button" data-cloud-id="${esc(ep.id)}"><strong>${esc(ep.title || t("untitled"))}</strong><small>${esc(new Date(ep.updated_at).toLocaleString(t("date_locale")))}</small></button>`).join("");
  list.querySelectorAll("[data-cloud-id]").forEach(b => b.onclick = async () => {
    const { data: ep, error: err } = await supabaseClient
      .from("episodes").select("id, data").eq("id", b.dataset.cloudId).eq("user_id", currentUser.id).single();
    if (err) { cloudErr.hidden = false; cloudErr.textContent = t("cloud_load_failed", { msg: err.message }); return; }
    try {
      loadEpisode(ep.data);
      currentCloudEpisodeId = ep.id;
      cloudModal.hidden = true;
      toast(t("cloud_loaded"));
    } catch {
      cloudErr.hidden = false;
      cloudErr.textContent = t("cloud_bad_format");
    }
  });
}
document.getElementById("btn-cloud-load")?.addEventListener("click", openCloudList);
document.getElementById("btn-close-cloud")?.addEventListener("click", () => { cloudModal.hidden = true; });
cloudModal?.addEventListener("click", (ev) => { if (ev.target === cloudModal) cloudModal.hidden = true; });

document.getElementById("btn-auth-google")?.addEventListener("click", async () => {
  if (!supabaseClient) {
    showAuthError(lang === "ko" ? "Supabase 클라이언트가 아직 준비되지 않았어요." : "Supabase client is not ready yet.");
    return;
  }
  const btn = document.getElementById("btn-auth-google");
  if (authErr) authErr.hidden = true;
  if (btn) btn.disabled = true;
  try {
    const { error } = await supabaseClient.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: "https://jake4176.github.io/cliphook/" }
    });
    if (error) throw error;
  } catch (e) {
    showAuthError(authErrorText(e));
    if (btn) btn.disabled = false;
  }
});

if (supabaseClient) {
  supabaseClient.auth.getSession().then(({ data }) => {
    const user = data.session?.user || null;
    handleAuthUser(user);
    if (user && authModal && !authModal.hidden) authModal.hidden = true;
  }).catch(() => refreshAuthUI());
  supabaseClient.auth.onAuthStateChange((event, session) => {
    const user = session?.user || null;
    handleAuthUser(user);
    if (user && authModal && (event === "SIGNED_IN" || !authModal.hidden)) {
      authModal.hidden = true;
    }
  });
} else {
  refreshAuthUI();
}


applyI18n();
playBtn.textContent = playing ? t("pause") : t("play");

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
