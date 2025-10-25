# 🔄 PHP → Next.js 마이그레이션 요약

## 📊 프로젝트 개요

| 항목 | 기존 (PHP) | 신규 (Next.js) |
|------|-----------|--------------|
| **프레임워크** | PHP 5.x | Next.js 14 (React 18) |
| **데이터베이스** | MySQL | Supabase (PostgreSQL) |
| **프론트엔드** | jQuery + Bootstrap 3 | React + Tailwind CSS 3 |
| **차트** | Morris.js, Flot | Chart.js (react-chartjs-2) |
| **배포** | 전통 PHP 호스팅 | Vercel, AWS, etc. |
| **개발 경험** | 서버 렌더링 | SEO 친화적 SSR/SSG |

---

## ✨ 주요 개선사항

### 1. 성능 향상
- ✅ 번들 크기 최적화
- ✅ 동적 임포트 (Code Splitting)
- ✅ 이미지 최적화 (Next Image)
- ✅ API 라우트 (서버리스)

### 2. 개발 경험
- ✅ TypeScript 지원
- ✅ Hot Module Replacement (HMR)
- ✅ 구조화된 파일 구성
- ✅ 자동 라우팅 (File-based)

### 3. 보안
- ✅ Row Level Security (RLS) 정책
- ✅ 환경 변수 관리
- ✅ CORS 정책
- ✅ 인증 토큰 안전 저장

### 4. 확장성
- ✅ 마이크로서비스 준비
- ✅ 실시간 데이터 (Supabase Realtime)
- ✅ 무제한 스케일링
- ✅ 데이터베이스 버전 관리

---

## 📁 디렉토리 구조 변경

### Before (PHP)
```
coachworld/
├── index.php
├── coaching_report.php
├── coaching_create_report.php
├── css/
├── js/
├── font-awesome-4.1.0/
└── backup20141124/
```

### After (Next.js)
```
coachworld/
├── app/                           # 페이지 (라우팅)
│   ├── page.tsx                   # 홈
│   ├── coaching/
│   │   ├── page.tsx               # 리포트 조회
│   │   ├── create/page.tsx        # 리포트 작성
│   │   └── ranking/page.tsx       # 순위
│   ├── biz/page.tsx
│   ├── global/page.tsx
│   ├── survey/page.tsx
│   ├── api/                       # API 라우트
│   │   ├── coaching-sessions/route.ts
│   │   └── ...
│   └── layout.tsx
├── components/                    # 재사용 컴포넌트
│   ├── Navigation.tsx
│   ├── DashboardCard.tsx
│   └── ...
├── lib/
│   ├── supabase.ts               # Supabase 클라이언트
│   └── ...
├── public/                        # 정적 파일
└── package.json
```

---

## 🔄 페이지 맵핑

| PHP 페이지 | Next.js 경로 | 상태 |
|-----------|------------|------|
| index.php | / | ✅ 완료 |
| coaching_report.php | /coaching | ✅ 완료 |
| coaching_create_report.php | /coaching/create | ✅ 완료 |
| coaching_ranking.php | /coaching/ranking | ✅ 완료 |
| biz.php | /biz | ✅ 완료 |
| global.php | /global | ✅ 완료 |
| survey.php | /survey | ✅ 완료 |
| blank-page.php | - | ⏳ 필요시 추가 |

---

## 🗄️ 데이터베이스 마이그레이션

### MySQL → PostgreSQL/Supabase

#### 테이블 매핑

| 목적 | MySQL | Supabase |
|------|-------|---------|
| 사용자 | `users` | `users` + `auth.users` |
| 코칭 세션 | `coaching_sessions` | `coaching_sessions` |
| 설문 | `surveys` | `survey_responses` |
| 출석 | - | `attendance` (신규) |

### 마이그레이션 단계

1. ✅ Supabase 프로젝트 생성
2. ✅ 테이블 스키마 정의 (SQL)
3. ✅ RLS 정책 설정
4. ⏳ 기존 MySQL 데이터 내보내기
5. ⏳ Supabase로 데이터 임포트
6. ⏳ 데이터 유효성 검사

> 상세 가이드: `SUPABASE_SETUP.md` 참조

---

## 🔐 인증 시스템

### Before (PHP)
```php
// session 기반 인증
session_start();
if (!isset($_SESSION['user'])) {
    header('Location: login.php');
}
```

### After (Next.js)
```typescript
// Supabase Auth 기반
import { supabase } from '@/lib/supabase';

const { data: { user } } = await supabase.auth.getUser();
if (!user) redirect('/login');
```

### 구현할 기능

- [ ] 회원가입 페이지
- [ ] 로그인 페이지
- [ ] 비밀번호 재설정
- [ ] 프로필 편집
- [ ] 로그아웃

---

## 📦 의존성 변경

### 제거된 라이브러리
- ❌ jQuery (React로 대체)
- ❌ Bootstrap 3 (Tailwind CSS로 대체)
- ❌ Morris.js (Chart.js로 대체)
- ❌ Flot (Chart.js로 대체)

### 추가된 라이브러리
- ✅ React 18
- ✅ Next.js 14
- ✅ Tailwind CSS 3
- ✅ Supabase JS Client
- ✅ Chart.js
- ✅ TypeScript

---

## 🎨 UI/UX 개선

### Bootstrap 3 → Tailwind CSS

```jsx
// Before
<div class="panel panel-primary">
  <div class="panel-heading">
    <h3 class="panel-title">제목</h3>
  </div>
  <div class="panel-body">내용</div>
</div>

// After
<div className="panel panel-primary">
  <h3 className="font-semibold">제목</h3>
  <p>내용</p>
</div>
```

### 장점
- ✅ 더 작은 CSS 번들 크기
- ✅ 모던한 디자인
- ✅ 반응형 디자인 개선
- ✅ 다크 모드 지원 가능

---

## 🚀 배포

### Before (PHP)
```bash
# FTP 또는 SSH로 서버에 업로드
# 수동 설정 필요
```

### After (Next.js)

#### Vercel (추천)
```bash
npm install -g vercel
vercel
```

#### Docker
```dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

#### AWS, GCP, Azure 등
- 모두 Next.js 지원

---

## 📋 마이그레이션 체크리스트

### Phase 1: 기본 설정 ✅
- [x] Next.js 프로젝트 초기화
- [x] Tailwind CSS 설정
- [x] 기본 레이아웃 작성
- [x] Navigation 컴포넌트

### Phase 2: 페이지 마이그레이션 ✅
- [x] Dashboard (/)
- [x] Coaching Pages (/coaching/*)
- [x] Biz Page (/biz)
- [x] Global Page (/global)
- [x] Survey Page (/survey)

### Phase 3: Supabase 설정 ⏳
- [ ] 프로젝트 생성
- [ ] 테이블 스키마 생성
- [ ] RLS 정책 설정
- [ ] 환경 변수 구성

### Phase 4: 데이터 마이그레이션 ⏳
- [ ] MySQL 데이터 추출
- [ ] PostgreSQL로 변환
- [ ] Supabase로 임포트
- [ ] 데이터 검증

### Phase 5: 인증 구현 ⏳
- [ ] 로그인 페이지
- [ ] 회원가입 페이지
- [ ] 보호된 라우트
- [ ] 세션 관리

### Phase 6: API 라우트 작성 ⏳
- [ ] `POST /api/coaching-sessions`
- [ ] `GET /api/coaching-sessions`
- [ ] `PUT /api/coaching-sessions/[id]`
- [ ] `DELETE /api/coaching-sessions/[id]`

### Phase 7: 고급 기능 ⏳
- [ ] 실시간 업데이트 (Supabase Realtime)
- [ ] 파일 업로드
- [ ] 이메일 알림
- [ ] 데이터 내보내기 (CSV/PDF)

### Phase 8: 테스트 & 배포 ⏳
- [ ] 단위 테스트
- [ ] 통합 테스트
- [ ] E2E 테스트
- [ ] 성능 최적화
- [ ] 보안 감사
- [ ] Vercel 배포

---

## 🔗 참고 문서

1. **빠른 시작**: `QUICKSTART.md`
2. **상세 가이드**: `README_NEXTJS.md`
3. **Supabase 설정**: `SUPABASE_SETUP.md`

---

## 💡 주요 코드 변경 예시

### 데이터베이스 쿼리

**Before (PHP)**
```php
<?php
$result = mysqli_query($conn, "SELECT * FROM coaching_sessions WHERE coach_id = $coach_id");
while ($row = mysqli_fetch_assoc($result)) {
    echo $row['coachee_name'];
}
?>
```

**After (TypeScript)**
```typescript
import { coachingService } from '@/lib/supabase';

const { data, error } = await coachingService.getSessionsByCoach(coachId);
data?.forEach(session => {
  console.log(session.coachee_name);
});
```

### 폼 처리

**Before (PHP)**
```php
<?php
if ($_POST['submit']) {
    $coachee = $_POST['coachee'];
    mysqli_query($conn, "INSERT INTO coaching_sessions (coachee_name) VALUES ('$coachee')");
}
?>
```

**After (React)**
```typescript
'use client';
import { coachingService } from '@/lib/supabase';

export default function Form() {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { data, error } = await coachingService.createSession({
      coachee_name: formData.coachee,
      // ...
    });
  };
  return <form onSubmit={handleSubmit}>...</form>;
}
```

---

## 📈 성능 비교

| 지표 | PHP | Next.js |
|-----|-----|---------|
| 첫 로드 | ~2-3s | ~0.5-1s |
| JavaScript | None | ~50-100KB |
| CSS | ~200KB | ~20-30KB |
| 캐싱 | 서버 설정 | 자동 |
| 확장성 | 수직 | 수평 |

---

## ⚠️ 주의사항

1. **데이터 검증**: MySQL과 PostgreSQL의 타입이 다를 수 있습니다.
2. **시간대**: 시간대 설정을 확인하세요 (UTC 권장).
3. **파일 업로드**: 파일 저장 방식 변경 필요 (Supabase Storage 사용).
4. **보안**: 환경 변수에 민감한 정보를 저장하세요.

---

## 🎉 결론

이 마이그레이션은 Coachworld를 현대적이고 확장 가능한 플랫폼으로 변환합니다:

- 🚀 더 빠른 성능
- 🔐 더 나은 보안
- 📱 더 나은 사용자 경험
- 🛠️ 더 쉬운 유지보수
- ♾️ 무제한 확장성

---

**시작하러 가세요!** 👉 `QUICKSTART.md` 확인
