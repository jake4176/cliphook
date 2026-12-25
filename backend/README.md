# ClipHook 수익화 백엔드 배포 가이드 (Supabase + Paddle + 토스페이먼츠)

라이브 정적 앱(`https://jake4176.github.io/cliphook/`)은 Supabase 프로젝트
(`https://accdkjxfjnasmsoixzeq.supabase.co`)와 연결되어 있습니다.
해외 결제는 **Paddle**(Merchant of Record — 해외 세금·VAT 대행), 국내 결제는 토스페이먼츠를 씁니다.
(Lemon Squeezy는 2026-11-16 신규 스토어 접수를 닫고 2027-03-31 종료 예정이라 쓰지 않습니다.)

## 1. DB 스키마 적용
- `schema.sql`을 Supabase SQL Editor에서 실행 (`profiles`, `episodes`, RLS, `decrement_ai_credit`). 실행 완료 상태.

## 2. 시크릿 등록 (비밀 키는 채팅이 아니라 여기에 직접 입력)
```bash
supabase secrets set PADDLE_WEBHOOK_SECRET="pdl_ntfset_... (Paddle 알림 대상 시크릿)"
supabase secrets set GEMINI_API_KEY="..."
supabase secrets set TOSS_SECRET_KEY="test_sk_ 또는 live_sk_시크릿_키"
```
`SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY`는 Edge Function 환경에 자동 주입됩니다.

## 3. Edge Function 배포
```bash
supabase functions deploy paddle-webhook --no-verify-jwt
supabase functions deploy toss-confirm
supabase functions deploy gemini-proxy
```

## 4. Paddle 연결 (해외 결제)
이미 만든 상품/가격:
- ClipHook Pro: 상품 `pro_01mapj7kvw4d41mew4mncnjxd7`, 가격 `pri_01mapjb5726nj07hjx0j9mt0rx` ($9.99/월)
- ClipHook Team: 상품 `pro_01mapjdrpt20eva1fc26ckb38x`, 가격 `pri_01mapjg9awthr1tkdjy2j46hb2` ($34.99/월)

남은 설정 순서:
1. **클라이언트 토큰 발급**: Paddle 대시보드 > Developer tools > Authentication >
   Client-side tokens에서 토큰 생성(`live_...` 공개 값). `app.js`의
   `BILLING_CONFIG.paddleClientToken`에 넣으면 요금제 버튼이
   "대기열 신청"에서 "Paddle로 구독하기"로 바뀌고 체크아웃이 열립니다.
   비어 있는 동안은 대기열 신청으로 폴백합니다.
2. **체크아웃 도메인 승인**: Paddle 대시보드 > Checkout > Website approval에서
   `jake4176.github.io` 도메인 승인 신청 (승인 전에는 실결제 체크아웃이 막힐 수 있음).
   기본 결제 링크(Default payment link)도 사이트 주소로 설정.
3. **웹훅 등록**: Developer tools > Notifications > New destination >
   URL `https://accdkjxfjnasmsoixzeq.supabase.co/functions/v1/paddle-webhook`,
   이벤트 `subscription.created`, `subscription.activated`, `subscription.updated`,
   `subscription.canceled`, `transaction.completed` 선택.
   발급된 시크릿을 위 2번처럼 `PADDLE_WEBHOOK_SECRET`으로 등록.
4. **동작 방식**: 앱이 로그인 사용자의 이메일과 Supabase `user_id`를
   Paddle 체크아웃 `customData`로 넘기고, 웹훅이 서명 검증 후 가격 ID로
   플랜을 판별해 `profiles.plan` / `plan_expires_at` / `ai_credits`
   (Pro 50, Team 250)를 업데이트합니다. 해지 시 free로 내리고 크레딧을 0으로 만듭니다.
5. **테스트**: Sandbox 계정으로 테스트하려면 `BILLING_CONFIG.paddleEnvironment`를
   `"sandbox"`로 바꾸고 Sandbox 클라이언트 토큰·가격 ID를 써야 합니다
   (현재 가격 ID는 실환경 Live 값).

## 5. 토스페이먼츠 (국내 카드 · 간편결제)
- `app.js`의 `BILLING_CONFIG.tossClientKey`에 공개 클라이언트 키(`test_ck_...` 또는 `live_ck_...`) 입력
- 결제 성공 시 앱이 `toss-confirm` Edge Function을 호출해 서버 금액 검증
  (₩14,900 / ₩49,000) 후 `profiles.plan`을 업데이트합니다.
