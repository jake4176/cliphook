# ClipHook 수익화 백엔드 배포 가이드 (Supabase + Lemon Squeezy + 토스페이먼츠)

현재 라이브 정적 앱(`https://jake4176.github.io/cliphook/`)은 Supabase 프로젝트(`https://accdkjxfjnasmsoixzeq.supabase.co`)와 연결되어 있습니다.

## 1. DB 스키마 적용
- `schema.sql` 실행 완료 (`profiles`, `episodes`, RLS, `decrement_ai_credit`).

## 2. 시크릿 등록 (비밀 키는 채팅이 아니라 여기에 직접 입력)
```bash
supabase secrets set \
  GEMINI_API_KEY="여기에_서버용_GEMINI_키" \
  BILLING_WEBHOOK_SECRET="LEMON_SQUEEZY_웹훅_시크릿" \
  TOSS_SECRET_KEY="test_sk_ 또는 live_sk_시크릿_키"
```

## 3. Edge Function 배포
```bash
supabase functions deploy billing-webhook --no-verify-jwt
supabase functions deploy toss-confirm
supabase functions deploy gemini-proxy
```

## 4. 결제사별 연결
### A. Lemon Squeezy (글로벌 · 해외/국내 카드)
- 웹훅 URL: `https://accdkjxfjnasmsoixzeq.supabase.co/functions/v1/billing-webhook`
- `app.js`의 `BILLING_CONFIG.lemonProUrl` / `lemonTeamUrl`에 체크아웃 링크 입력

### B. 토스페이먼츠 (국내 카드 · 간편결제)
- `app.js`의 `BILLING_CONFIG.tossClientKey`에 공개 클라이언트 키(`test_ck_...` 또는 `live_ck_...`) 입력
- 결제 성공 시 앱이 자동으로 `toss-confirm` Edge Function을 호출해 서버 금액 검증(₩14,900 / ₩49,000) 후 `profiles.plan`을 업데이트합니다.
