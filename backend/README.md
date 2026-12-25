# ClipHook 수익화 백엔드 배포 가이드 (Supabase)

현재 라이브 정적 앱(`https://jake4176.github.io/cliphook/`)은 그대로 무료(BYOK)로 동작합니다.
유료 결제(Pro/Team)를 열 때 아래 4단계만 실행하면 됩니다.

## 1. DB 스키마 적용
Supabase 대시보드 → **SQL Editor**에 `schema.sql` 내용을 붙여넣고 실행합니다.
- `profiles`: 사용자별 `plan` (`free`/`pro`/`team`), `plan_expires_at`, `ai_credits` (RLS 적용: 본인 조회만 가능, 수정은 서버 전용)
- `episodes`: 클라우드 프로젝트 저장 테이블 (본인 CRUD 전용)
- `on_auth_user_created`: 회원가입 시 자동으로 `free` 프로필 생성
- `decrement_ai_credit`: AI 크레딧 원자적 차감 RPC (`service_role` 전용)

## 2. 시크릿 등록
```bash
supabase secrets set \
  GEMINI_API_KEY="여기에_서버용_GEMINI_키" \
  BILLING_WEBHOOK_SECRET="결제사_웹훅_시크릿"
```

## 3. Edge Function 배포
```bash
supabase functions deploy billing-webhook --no-verify-jwt
supabase functions deploy gemini-proxy
```

## 4. 결제사 웹훅 연결
- 웹훅 URL: `https://<PROJECT_REF>.supabase.co/functions/v1/billing-webhook`
- 체크아웃 시 `custom_data: { user_id, plan: "pro" | "team" }` 전달
- 웹훅 검증 통과 시 `profiles.plan`과 `ai_credits`(Pro 50 / Team 250)가 자동 반영됩니다.
