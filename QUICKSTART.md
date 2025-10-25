# 🚀 Coachworld Next.js 빠른 시작 가이드

5분 안에 프로젝트를 시작하는 방법입니다!

---

## 📦 1단계: 의존성 설치

```bash
npm install
```

---

## 🔑 2단계: Supabase 설정

### 2-1. Supabase 계정 생성
- https://supabase.com 방문
- 구글 또는 GitHub으로 로그인
- "New Project" 클릭

### 2-2. 프로젝트 정보 입력
```
Name: coachworld
Database Password: [강력한 비밀번호]
Region: Asia (Singapore) 또는 가장 가까운 지역
```

### 2-3. 환경 변수 복사
프로젝트 생성 후:
1. Settings → API 이동
2. 다음 정보 복사:
   - `Project URL` 
   - `anon public` key
   - `service_role` secret key

### 2-4. .env.local 파일 생성
프로젝트 루트에 파일을 생성하고 다음을 붙여넣기:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...your-key-here
SUPABASE_SERVICE_ROLE_KEY=eyJ...your-key-here
```

> 💡 `.env.local`은 git에 커밋되지 않으므로 안전합니다!

---

## 🗄️ 3단계: 데이터베이스 설정

### 3-1. SQL 에디터 열기
1. Supabase Dashboard 접속
2. 좌측 "SQL Editor" 클릭
3. "+ New query" 클릭

### 3-2. 스키마 생성
`SUPABASE_SETUP.md` 파일의 "SQL 스크립트" 섹션을 복사하여:

1. SQL Editor에 붙여넣기
2. "▶️ Run" 클릭
3. 완료될 때까지 대기

✅ 모든 테이블이 생성되었습니다!

---

## 🎨 4단계: 개발 서버 실행

```bash
npm run dev
```

브라우저에서 http://localhost:3000 열기

---

## 📂 프로젝트 구조 이해하기

```
coachworld/
├── app/                    ← 페이지들 (라우팅)
│   ├── page.tsx           ← 홈/대시보드
│   ├── coaching/          ← 코칭 관련
│   ├── biz/               ← 경제 경영
│   └── ...
├── components/            ← 재사용 가능한 컴포넌트
├── lib/                   ← 유틸리티 (supabase.ts)
├── package.json           ← 의존성
└── .env.local            ← 환경 변수 (Git 무시됨)
```

---

## 💡 주요 기능

### 📊 대시보드
- 코칭 진도율 표시
- 주요 기능 카드

### 💬 코칭 관리
- **보기**: 모든 코칭 세션 조회
- **작성**: 새로운 세션 기록
- **순위**: 코칭 시간 순위 확인

### 📋 설문
- 사용자 피드백 수집

### 📈 통계
- Biz (경제 경영)
- Global (글로벌 역량배양)

---

## 🔧 개발 팁

### 새 페이지 추가하기

```bash
# 1. 파일 생성
mkdir -p app/new-feature
touch app/new-feature/page.tsx

# 2. 기본 구조 작성
```

```typescript
// app/new-feature/page.tsx
'use client';

export default function NewFeaturePage() {
  return (
    <main className="container-fluid pt-24">
      <h1 className="page-header">새로운 기능</h1>
      {/* 콘텐츠 */}
    </main>
  );
}
```

### Supabase에서 데이터 가져오기

```typescript
'use client';

import { coachingService } from '@/lib/supabase';
import { useEffect, useState } from 'react';

export default function MyComponent() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await coachingService.getSessionsByCoach('user-id');
      if (!error) setSessions(data);
    };
    fetchData();
  }, []);

  return (
    <div>
      {sessions.map(session => (
        <div key={session.id}>{session.coachee_name}</div>
      ))}
    </div>
  );
}
```

---

## 🚨 일반적인 문제 해결

### ❌ "Missing Supabase environment variables"
**원인**: .env.local이 없거나 빈 경우
**해결**: 2단계를 다시 확인하세요

### ❌ "Connection refused"
**원인**: Supabase 프로젝트가 비활성화되었거나 네트워크 오류
**해결**: Supabase Dashboard에서 프로젝트 상태 확인

### ❌ "RLS Policy Violation"
**원인**: 권한 없는 데이터 접근
**해결**: 로그인했는지 확인 및 RLS 정책 검토

---

## 📚 다음 단계

1. ✅ 환경 설정
2. ✅ 개발 서버 실행
3. ⏳ **인증 페이지** 구현
   - 로그인/로그아웃
   - 회원가입
4. ⏳ **API 라우트** 작성
   - `app/api/coaching-sessions/route.ts`
5. ⏳ **차트** 통합
   - Chart.js 사용
6. ⏳ **배포**
   - Vercel, Netlify 등

---

## 🎓 학습 자료

- **Next.js**: https://nextjs.org/learn
- **Supabase**: https://supabase.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs/installation
- **React**: https://react.dev

---

## 🤝 도움말

문제가 발생하면:

1. **브라우저 콘솔** 확인 (`F12` → Console)
2. **Terminal** 에러 메시지 확인
3. **Supabase Logs** 확인 (Dashboard → Logs)
4. 커뮤니티에 질문

---

## 🎉 축하합니다!

이제 Coachworld를 Next.js로 개발할 준비가 되었습니다! 🚀

행운을 빕니다! 💪

---

**문제가 있으신가요?** 
- README_NEXTJS.md 확인
- SUPABASE_SETUP.md 상세 가이드 참조

