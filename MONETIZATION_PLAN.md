# ClipHook 수익화 백엔드 설계·로드맵

현재 ClipHook은 **정적 웹앱(GitHub Pages) + `localStorage` 자동저장 + Formspree 대기열 + BYOK Gemini 키** 구조로 서버 비용 **\$0**로 운영 중입니다.
아래 순서로 최소 비용 백엔드를 붙이면 실제 유료 구독(Pro/Team)을 열 수 있습니다.

---

## 단계 1. 회원 · 결제 · 플랜 검증 (최소 구성)
- **추천 스택**: Supabase (Auth + Postgres + Edge Functions) + 결제(글로벌: Lemon Squeezy / Paddle, 국내: 토스페이먼츠)
- **데이터 모델**:
  ```sql
  create table profiles (
    id uuid primary key references auth.users on delete cascade,
    email text,
    plan text default 'free' check (plan in ('free','pro','team')),
    plan_expires_at timestamptz,
    ai_credits int default 0,
    updated_at timestamptz default now()
  );
  ```
- **핵심 변경점**:
  - 현재 `localStorage.getItem("cliphook_plan")` 플래그를 **로그인 후 서버 `/me` 응답**으로 교체
  - 결제 웹훅 수신 시에만 서버(Service Role)가 `profiles.plan`을 업데이트
  - 워터마크 제거(`Made with ClipHook`) 및 `4K` / `Pro 템플릿` 잠금을 서버 검증된 플랜으로 분기

## 단계 2. MP4 변환 (`.webm` → `.mp4`)
- **방법 A (서버 비용 \$0)**: 브라우저 내 `@ffmpeg/ffmpeg` (`ffmpeg.wasm`)로 내보낸 `.webm`을 `.mp4 (H.264)`로 클라이언트 변환 (단, 파일 크기 30MB+ / 사양 낮은 모바일에서는 느릴 수 있음)
- **방법 B (Pro 전용 서버 렌더)**: Fly.io / Cloud Run 소형 워커에 ffmpeg + Headless Chrome 올려 큐 방식으로 MP4 반환

## 단계 3. AI 이미지 생성 (Pro 크레딧 제공 시)
- **Free**: 현재처럼 **BYOK(사용자 본인 Gemini API 키)** 유지 → 운영비 \$0
- **Pro / Team**: Supabase Edge Function을 프록시로 두고 서버 환경변수 `GEMINI_API_KEY` 사용 + 요청마다 `ai_credits` 차감 및 분당 요청 제한(Rate Limit) 적용

## 단계 4. 클라우드 프로젝트 저장
- `episodes` 테이블(`id`, `user_id`, `title`, `json`, `updated_at`) 추가
- 이미지는 DB JSON 대신 Object Storage(Supabase Storage / Cloudflare R2)에 업로드하고 URL만 저장

---

## 실사용 Gemini API 테스트 체크리스트 (발급 키로 직접 확인)
1. https://jake4176.github.io/cliphook/ 접속 → 상단 **`설정`** 탭 클릭
2. [Google AI Studio](https://aistudio.google.com/apikey)에서 발급한 키 입력 → **`키 저장`**
3. **`편집기`** 탭으로 돌아가 씬 01에서 **`AI 이미지 생성`** 클릭
   - 성공 시: `9:16` 배경 자동 적용 + 출처 배지 `AI 생성` + 버튼 `다시 생성`
   - 실패 시: 인라인 에러 메시지 확인 (모델 ID 미지원 시 **`설정` → `이미지 모델 ID`** 변경)
