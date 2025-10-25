# Coachworld - Next.js + Supabase 마이그레이션

## 📋 프로젝트 개요

이 프로젝트는 기존 PHP/MySQL 기반의 Coachworld 플랫폼을 **Next.js 14**와 **Supabase**로 현대화한 버전입니다.

### 주요 변경 사항

| 항목 | 기존 | 변경후 |
|------|------|--------|
| 프레임워크 | PHP | Next.js 14 (React 18) |
| 데이터베이스 | MySQL | Supabase (PostgreSQL) |
| 스타일링 | Bootstrap 3 | Tailwind CSS 3 |
| 차트 | Morris.js, Flot | Chart.js (react-chartjs-2) |
| 패키지 관리 | 없음 | npm |

---

## 🚀 빠른 시작

### 1. 설치 및 환경 설정

```bash
# 의존성 설치
npm install

# 환경 변수 설정
cp .env.example .env.local
```

### 2. 환경 변수 설정 (.env.local)

```bash
# Supabase 설정
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

> **Supabase URL과 KEY는 [Supabase Dashboard](https://supabase.com/dashboard)에서 확인할 수 있습니다.**

### 3. 개발 서버 실행

```bash
npm run dev
```

http://localhost:3000 에서 애플리케이션을 확인할 수 있습니다.

### 4. 프로덕션 빌드

```bash
npm run build
npm start
```

---

## 📁 프로젝트 구조

```
coachworld/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # 루트 레이아웃
│   ├── page.tsx                 # 대시보드 (홈)
│   ├── globals.css              # 전역 스타일
│   ├── coaching/                # 코칭 관련 페이지
│   │   ├── page.tsx             # 코칭 리포트 조회
│   │   ├── create/page.tsx      # 코칭 리포트 작성
│   │   └── ranking/page.tsx     # 코칭 순위
│   ├── biz/page.tsx             # 경제 경영
│   ├── global/page.tsx          # 글로벌 역량배양
│   └── survey/page.tsx          # 설문
├── components/                  # React 컴포넌트
│   ├── Navigation.tsx           # 네비게이션 바
│   ├── DashboardCard.tsx        # 대시보드 카드
│   └── ...
├── lib/                         # 유틸리티 함수
│   ├── supabase.ts             # Supabase 클라이언트
│   └── ...
├── public/                      # 정적 자산
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── tsconfig.json
```

---

## 🗄️ Supabase 데이터베이스 스키마

### 1. 사용자 테이블 (users)

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT auth.uid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  department TEXT,
  role TEXT DEFAULT 'user',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### 2. 코칭 세션 테이블 (coaching_sessions)

```sql
CREATE TABLE coaching_sessions (
  id BIGSERIAL PRIMARY KEY,
  coach_id UUID NOT NULL REFERENCES users(id),
  coachee_name TEXT NOT NULL,
  session_goal TEXT NOT NULL,
  session_date DATE NOT NULL,
  session_time TIME NOT NULL,
  session_duration_minutes INTEGER,
  session_content TEXT NOT NULL,
  action_plan TEXT NOT NULL,
  next_session_date DATE,
  next_session_time TIME,
  next_session_place TEXT,
  coaching_type TEXT NOT NULL, -- 'face-to-face', 'call', 'video-call', 'messenger'
  charge_type TEXT NOT NULL,   -- 'free', 'charged'
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### 3. 설문 응답 테이블 (survey_responses)

```sql
CREATE TABLE survey_responses (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  satisfaction_level TEXT NOT NULL,
  feedback_content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🔐 Supabase 인증 설정

### 1. Supabase Console에서 인증 활성화

```
Settings → Authentication → Providers
```

### 2. 사용 가능한 인증 방식

- Email (이메일/비밀번호)
- OAuth (Google, GitHub, etc.)
- Magic Link (링크를 통한 로그인)

### 3. 구현 예시

```typescript
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// 회원가입
const { data, error } = await supabase.auth.signUpWithPassword({
  email: 'user@example.com',
  password: 'password123',
});

// 로그인
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password123',
});

// 로그아웃
await supabase.auth.signOut();
```

---

## 🔗 API 라우트

### 코칭 세션 생성

**엔드포인트:** `POST /api/coaching-sessions`

```typescript
// 요청
{
  "coachee_name": "노태규",
  "session_goal": "리더십 개발",
  "session_date": "2024-01-15",
  "session_time": "14:00",
  "session_duration_minutes": 60,
  "session_content": "...",
  "action_plan": "...",
  "coaching_type": "face-to-face",
  "charge_type": "free"
}

// 응답
{
  "id": 1,
  "coach_id": "uuid",
  "coachee_name": "노태규",
  ...
}
```

### 코칭 세션 조회

**엔드포인트:** `GET /api/coaching-sessions`

```typescript
// 쿼리 파라미터
?coach_id=uuid&limit=10&offset=0

// 응답
{
  "data": [ ... ],
  "count": 25,
  "total": 50
}
```

---

## 🛠️ 개발 가이드

### 페이지 추가

```typescript
// app/new-page/page.tsx
'use client';

export default function NewPage() {
  return (
    <main className="container-fluid pt-24">
      {/* 콘텐츠 */}
    </main>
  );
}
```

### 컴포넌트 작성

```typescript
// components/MyComponent.tsx
'use client';

interface Props {
  title: string;
  children: React.ReactNode;
}

export default function MyComponent({ title, children }: Props) {
  return (
    <div className="panel">
      <h3 className="font-semibold">{title}</h3>
      {children}
    </div>
  );
}
```

### Supabase와 상호작용

```typescript
'use client';

import { createClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function MyComponent() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from('coaching_sessions')
        .select('*')
        .limit(10);

      if (error) {
        console.error('Error:', error);
      } else {
        setData(data);
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) return <div>로딩 중...</div>;

  return (
    <div>
      {data.map((item) => (
        <div key={item.id}>{item.coachee_name}</div>
      ))}
    </div>
  );
}
```

---

## 📦 NPM 스크립트

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# Linting
npm run lint
```

---

## 🎨 스타일링

이 프로젝트는 **Tailwind CSS**를 사용합니다.

### 자주 사용하는 클래스

```html
<!-- 컨테이너 -->
<div className="container-fluid"></div>

<!-- 페이지 헤더 -->
<h1 className="page-header"></h1>

<!-- 패널/카드 -->
<div className="panel"></div>
<div className="panel panel-primary"></div>
<div className="panel panel-green"></div>

<!-- 버튼 -->
<button className="btn btn-primary"></button>
<button className="btn btn-secondary"></button>

<!-- 테이블 -->
<table className="table">
  <thead>
    <tr>
      <th>헤더</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>데이터</td>
    </tr>
  </tbody>
</table>

<!-- 알림 -->
<div className="alert alert-info"></div>

<!-- 진행률 -->
<div className="progress">
  <div className="progress-bar" style={{ width: '50%' }}></div>
</div>
```

---

## 🚚 배포

### Vercel에 배포 (추천)

1. GitHub에 코드 푸시
2. [Vercel Dashboard](https://vercel.com/dashboard)에서 프로젝트 연결
3. 환경 변수 설정
4. 자동 배포 시작

### 수동 배포

```bash
npm run build
npm start
```

---

## 🔄 마이그레이션 체크리스트

- [x] Next.js 프로젝트 설정
- [x] Tailwind CSS 통합
- [x] 기본 페이지 구조 작성
- [x] Navigation 컴포넌트
- [x] 대시보드 페이지
- [x] 코칭 관련 페이지
- [ ] Supabase 데이터베이스 설정
- [ ] 인증 구현
- [ ] API 라우트 작성
- [ ] 차트 라이브러리 통합
- [ ] 폼 유효성 검사
- [ ] 에러 핸들링
- [ ] 테스트 작성
- [ ] 성능 최적화

---

## 📚 참고 자료

- [Next.js 문서](https://nextjs.org/docs)
- [Supabase 문서](https://supabase.com/docs)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)
- [React 문서](https://react.dev)

---

## 💡 알려진 이슈 및 TODO

### 완료할 작업

1. **인증 시스템**
   - 로그인/로그아웃 구현
   - 회원가입 페이지
   - 비밀번호 초기화
   - 권한 관리 (Role-Based Access Control)

2. **데이터베이스**
   - 스키마 생성
   - 마이그레이션 스크립트
   - 샘플 데이터 입력

3. **차트 및 시각화**
   - Morris.js → Chart.js 변환
   - 실시간 데이터 업데이트
   - 다양한 차트 타입 추가

4. **폼 및 유효성 검사**
   - React Hook Form 통합
   - Zod/Yup를 이용한 유효성 검사
   - 에러 메시지 표시

5. **테스트**
   - Jest 설정
   - React Testing Library 통합
   - E2E 테스트 (Cypress)

---

## 📞 지원

문제가 있거나 질문이 있으신 경우:

1. GitHub Issues에 문제 보고
2. 설명서 검토
3. Supabase 커뮤니티 포럼 참조

---

**마지막 업데이트:** 2024년 10월 25일
