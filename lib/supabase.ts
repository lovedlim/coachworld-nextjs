import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// 타입 정의
export interface User {
  id: string;
  email: string;
  name: string;
  department?: string;
  role: 'admin' | 'coach' | 'user';
  avatar_url?: string;
  bio?: string;
  created_at: string;
  updated_at: string;
}

export interface CoachingSession {
  id: number;
  coach_id: string;
  coachee_name: string;
  coachee_email?: string;
  session_goal: string;
  session_date: string;
  session_time: string;
  session_duration_minutes?: number;
  session_content: string;
  action_plan: string;
  next_session_date?: string;
  next_session_time?: string;
  next_session_place?: string;
  coaching_type: 'face-to-face' | 'call' | 'video-call' | 'messenger';
  charge_type: 'free' | 'charged';
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface SurveyResponse {
  id: number;
  user_id: string;
  name: string;
  email: string;
  satisfaction_level: 'very_satisfied' | 'satisfied' | 'neutral' | 'dissatisfied' | 'very_dissatisfied';
  feedback_content: string;
  response_type?: string;
  created_at: string;
}

export interface Attendance {
  id: number;
  user_id: string;
  event_name: string;
  event_date: string;
  attendance_status: 'attended' | 'not_attended' | 'pending';
  notes?: string;
  created_at: string;
  updated_at: string;
}

// 유틸리티 함수들
export const authService = {
  signUp: (email: string, password: string) =>
    supabase.auth.signUpWithPassword({ email, password }),

  signIn: (email: string, password: string) =>
    supabase.auth.signInWithPassword({ email, password }),

  signOut: () =>
    supabase.auth.signOut(),

  getUser: () =>
    supabase.auth.getUser(),

  resetPassword: (email: string) =>
    supabase.auth.resetPasswordForEmail(email),
};

export const coachingService = {
  getSessionsByCoach: (coachId: string) =>
    supabase
      .from('coaching_sessions')
      .select('*')
      .eq('coach_id', coachId)
      .order('session_date', { ascending: false }),

  getSessionById: (sessionId: number) =>
    supabase
      .from('coaching_sessions')
      .select('*')
      .eq('id', sessionId)
      .single(),

  createSession: (session: Omit<CoachingSession, 'id' | 'created_at' | 'updated_at'>) =>
    supabase
      .from('coaching_sessions')
      .insert([session])
      .select()
      .single(),

  updateSession: (sessionId: number, updates: Partial<CoachingSession>) =>
    supabase
      .from('coaching_sessions')
      .update(updates)
      .eq('id', sessionId)
      .select()
      .single(),

  deleteSession: (sessionId: number) =>
    supabase
      .from('coaching_sessions')
      .delete()
      .eq('id', sessionId),

  getTotalHours: async (coachId: string) => {
    const { data, error } = await supabase
      .from('coaching_sessions')
      .select('session_duration_minutes')
      .eq('coach_id', coachId);

    if (error) throw error;

    const totalMinutes = data?.reduce((acc, session) => 
      acc + (session.session_duration_minutes || 0), 0) || 0;

    return totalMinutes / 60; // 시간으로 변환
  },

  getSessionCount: (coachId: string) =>
    supabase
      .from('coaching_sessions')
      .select('*', { count: 'exact', head: true })
      .eq('coach_id', coachId),
};

export const surveyService = {
  getSurveysByUser: (userId: string) =>
    supabase
      .from('survey_responses')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false }),

  createSurvey: (survey: Omit<SurveyResponse, 'id' | 'created_at'>) =>
    supabase
      .from('survey_responses')
      .insert([survey])
      .select()
      .single(),

  getSurveyStats: async () => {
    const { data, error } = await supabase
      .from('survey_responses')
      .select('satisfaction_level');

    if (error) throw error;

    const stats = {
      very_satisfied: 0,
      satisfied: 0,
      neutral: 0,
      dissatisfied: 0,
      very_dissatisfied: 0,
    };

    data?.forEach((item) => {
      stats[item.satisfaction_level as keyof typeof stats]++;
    });

    return stats;
  },
};

export const attendanceService = {
  getAttendanceByUser: (userId: string) =>
    supabase
      .from('attendance')
      .select('*')
      .eq('user_id', userId)
      .order('event_date', { ascending: false }),

  createAttendance: (attendance: Omit<Attendance, 'id' | 'created_at' | 'updated_at'>) =>
    supabase
      .from('attendance')
      .insert([attendance])
      .select()
      .single(),

  updateAttendance: (attendanceId: number, updates: Partial<Attendance>) =>
    supabase
      .from('attendance')
      .update(updates)
      .eq('id', attendanceId)
      .select()
      .single(),
};

export const userService = {
  getUserProfile: (userId: string) =>
    supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single(),

  updateUserProfile: (userId: string, updates: Partial<User>) =>
    supabase
      .from('users')
      .update(updates)
      .eq('id', userId)
      .select()
      .single(),

  createUserProfile: (profile: Omit<User, 'created_at' | 'updated_at'>) =>
    supabase
      .from('users')
      .insert([profile])
      .select()
      .single(),
};
