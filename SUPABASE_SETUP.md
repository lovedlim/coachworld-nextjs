# Supabase 설정 가이드

## 1️⃣ Supabase 프로젝트 생성

### Step 1: Supabase 가입
1. [supabase.com](https://supabase.com)에 방문
2. 구글/GitHub 계정으로 로그인
3. "New Project" 클릭

### Step 2: 프로젝트 설정
```
Project Name: coachworld
Database Password: [강력한 비밀번호 설정]
Region: [가장 가까운 지역 선택] (아시아 선택 권장)
Pricing Plan: Free
```

### Step 3: 환경 변수 수집
프로젝트 생성 후 `Settings` → `API`에서:
- `Project URL` (NEXT_PUBLIC_SUPABASE_URL)
- `anon public` key (NEXT_PUBLIC_SUPABASE_ANON_KEY)
- `service_role` secret key (SUPABASE_SERVICE_ROLE_KEY)

---

## 2️⃣ 데이터베이스 스키마 생성

### SQL 실행 방법
1. Supabase Dashboard 접속
2. `SQL Editor` 선택
3. 아래 SQL 코드 복사 & 실행

### SQL 스크립트

```sql
-- 1. Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "moddatetime";

-- 2. Users table (프로필 확장용)
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  department TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('admin', 'coach', 'user')),
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Coaching Sessions table
CREATE TABLE coaching_sessions (
  id BIGSERIAL PRIMARY KEY,
  coach_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  coachee_name TEXT NOT NULL,
  coachee_email TEXT,
  session_goal TEXT NOT NULL,
  session_date DATE NOT NULL,
  session_time TIME NOT NULL,
  session_duration_minutes INTEGER,
  session_content TEXT NOT NULL,
  action_plan TEXT NOT NULL,
  next_session_date DATE,
  next_session_time TIME,
  next_session_place TEXT,
  coaching_type TEXT NOT NULL CHECK (coaching_type IN ('face-to-face', 'call', 'video-call', 'messenger')),
  charge_type TEXT NOT NULL CHECK (charge_type IN ('free', 'charged')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Survey Responses table
CREATE TABLE survey_responses (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  satisfaction_level TEXT NOT NULL CHECK (satisfaction_level IN ('very_satisfied', 'satisfied', 'neutral', 'dissatisfied', 'very_dissatisfied')),
  feedback_content TEXT NOT NULL,
  response_type TEXT DEFAULT 'coaching_program',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Attendance table
CREATE TABLE attendance (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  event_name TEXT NOT NULL,
  event_date DATE NOT NULL,
  attendance_status TEXT NOT NULL CHECK (attendance_status IN ('attended', 'not_attended', 'pending')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Create indexes for better query performance
CREATE INDEX idx_coaching_sessions_coach_id ON coaching_sessions(coach_id);
CREATE INDEX idx_coaching_sessions_session_date ON coaching_sessions(session_date);
CREATE INDEX idx_survey_responses_user_id ON survey_responses(user_id);
CREATE INDEX idx_attendance_user_id ON attendance(user_id);

-- 7. Set up Row Level Security (RLS)

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE coaching_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE survey_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;

-- Users: Users can only see their own profile
CREATE POLICY "Users can view their own profile"
  ON users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON users FOR UPDATE
  USING (auth.uid() = id);

-- Coaching Sessions: Users can only see their own sessions
CREATE POLICY "Users can view their own coaching sessions"
  ON coaching_sessions FOR SELECT
  USING (auth.uid() = coach_id);

CREATE POLICY "Users can create coaching sessions"
  ON coaching_sessions FOR INSERT
  WITH CHECK (auth.uid() = coach_id);

CREATE POLICY "Users can update their own coaching sessions"
  ON coaching_sessions FOR UPDATE
  USING (auth.uid() = coach_id);

CREATE POLICY "Users can delete their own coaching sessions"
  ON coaching_sessions FOR DELETE
  USING (auth.uid() = coach_id);

-- Survey Responses: Users can view their own responses
CREATE POLICY "Users can view their own survey responses"
  ON survey_responses FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create survey responses"
  ON survey_responses FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Attendance: Users can view their own attendance
CREATE POLICY "Users can view their own attendance"
  ON attendance FOR SELECT
  USING (auth.uid() = user_id);

-- 8. Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply trigger to users
CREATE TRIGGER update_users_updated_at BEFORE UPDATE
    ON users FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Apply trigger to coaching_sessions
CREATE TRIGGER update_coaching_sessions_updated_at BEFORE UPDATE
    ON coaching_sessions FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Apply trigger to attendance
CREATE TRIGGER update_attendance_updated_at BEFORE UPDATE
    ON attendance FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
```

---

## 3️⃣ 인증 설정

### Email/Password 인증 활성화
1. `Authentication` → `Providers`
2. `Email` 선택
3. "Confirm email" 토글 ON/OFF 선택 (권장: ON)

### OAuth 인증 (선택사항)
1. `Authentication` → `Providers`
2. Google, GitHub 등 선택
3. OAuth 앱 설정 (각 플랫폼의 개발자 콘솔)

---

## 4️⃣ 환경 변수 설정

프로젝트 루트에 `.env.local` 파일 생성:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Next.js
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 5️⃣ 샘플 데이터 삽입 (선택사항)

```sql
-- 테스트 사용자 생성
-- (주의: auth.users는 직접 조작 불가, Authentication UI를 통해 생성)

-- 사용자 프로필 삽입 (수동으로 user_id 대신 할당)
INSERT INTO users (id, email, name, department, role) VALUES
  ('00000000-0000-0000-0000-000000000001', 'coach@example.com', 'Kim Tae-heon', 'Coaching', 'coach'),
  ('00000000-0000-0000-0000-000000000002', 'user@example.com', 'No Tae-gyu', 'Development', 'user');

-- 샘플 코칭 세션
INSERT INTO coaching_sessions (coach_id, coachee_name, session_goal, session_date, session_time, session_duration_minutes, session_content, action_plan, coaching_type, charge_type) VALUES
  ('00000000-0000-0000-0000-000000000001', 'No Tae-gyu', 'Leadership Development', '2024-01-15', '14:00', 60, 'Discussed leadership skills and team management', 'Practice delegation techniques', 'face-to-face', 'free'),
  ('00000000-0000-0000-0000-000000000001', 'No Tae-gyu', 'Career Planning', '2024-01-22', '15:00', 60, 'Reviewed career goals and development plan', 'Update resume and apply to 3 positions', 'call', 'free');
```

---

## 6️⃣ 보안 설정

### RLS (Row Level Security) 확인
- 모든 테이블에서 RLS 활성화됨 ✅
- 정책들이 정상 작동하는지 확인

### API 키 관리
```
Settings → API → Restrict access
```

- `ANON_KEY`: 클라이언트 사이드에서 사용
- `SERVICE_ROLE_KEY`: 서버 사이드에서만 사용 (환경 변수로 보호)

---

## 7️⃣ 백업 설정

### 자동 백업 활성화
```
Settings → Backups → Automated backups
```

- 주 1회 자동 백업 (Free 플랜)
- 30일 보관

---

## 8️⃣ 모니터링

### 데이터베이스 상태 확인
```
Logs → Postgres Logs
```

### 실시간 구독 활성화 (선택사항)
```sql
-- Realtime을 위해 publication 활성화
ALTER PUBLICATION supabase_realtime ADD TABLE coaching_sessions;
ALTER PUBLICATION supabase_realtime ADD TABLE survey_responses;
```

---

## 9️⃣ 문제 해결

### 연결 오류
```typescript
// .env.local 확인
// NEXT_PUBLIC_SUPABASE_URL 형식: https://xxx.supabase.co
// NEXT_PUBLIC_SUPABASE_ANON_KEY 길이 > 100자
```

### RLS 오류
```
정책 재확인 및 사용자 ID 확인
Settings → Database → Policies
```

### 인증 오류
```typescript
// 콘솔 확인
console.log(error);
// 이메일 확인 상태 확인
```

---

## 🔟 Next Steps

1. ✅ Supabase 프로젝트 생성
2. ✅ 데이터베이스 스키마 생성
3. ✅ 인증 설정
4. ✅ 환경 변수 설정
5. ⏳ 애플리케이션 실행
   ```bash
   npm install
   npm run dev
   ```
6. ⏳ 인증 페이지 구현
7. ⏳ API 라우트 작성
8. ⏳ 테스트 및 배포

---

## 📚 유용한 리소스

- [Supabase 공식 문서](https://supabase.com/docs)
- [SQL Reference](https://supabase.com/docs/guides/database/sql)
- [RLS 정책 가이드](https://supabase.com/docs/guides/auth/row-level-security)
- [Auth 통합](https://supabase.com/docs/guides/auth)

---

**문제가 발생하면:**
1. Supabase 대시보드의 Logs 확인
2. 브라우저 콘솔 확인
3. Supabase Discord 커뮤니티 문의
