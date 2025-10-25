'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface CoachingSession {
  id: number;
  coachee: string;
  date: string;
  time: string;
  type: string;
  topic: string;
}

export default function CoachingReport() {
  const [sessions, setSessions] = useState<CoachingSession[]>([
    {
      id: 1,
      coachee: '노태규',
      date: '2014년 11월 19일',
      time: '오후 1:40:00 - 오후 2:40:00',
      type: '면대면',
      topic: '자기개발',
    },
    {
      id: 2,
      coachee: '노태규',
      date: '2014년 11월 20일',
      time: '오후 1:40:00 - 오후 2:40:00',
      type: '면대면',
      topic: '자기개발',
    },
    {
      id: 3,
      coachee: '노태규',
      date: '2014년 11월 21일',
      time: '오후 1:40:00 - 오후 2:40:00',
      type: '면대면',
      topic: '자기개발',
    },
    {
      id: 4,
      coachee: '노태규',
      date: '2014년 11월 22일',
      time: '오후 1:40:00 - 오후 2:40:00',
      type: '면대면',
      topic: '자기개발',
    },
    {
      id: 5,
      coachee: '노태규',
      date: '2014년 11월 23일',
      time: '오후 1:40:00 - 오후 2:40:00',
      type: '면대면',
      topic: '자기개발',
    },
  ]);

  return (
    <main className="container-fluid pt-24">
      <div className="mb-8">
        <h1 className="page-header">Coaching Report</h1>
        <div className="breadcrumb space-x-2 text-sm text-gray-600">
          <span>📝</span>
          <Link href="/coaching/create" className="text-blue-600 hover:underline">
            코칭리포트 작성하기
          </Link>
          <span>|</span>
          <span>📊</span>
          <Link href="/coaching/ranking" className="text-blue-600 hover:underline">
            코칭실습 순위 : 17위 / 28명
          </Link>
          <span>|</span>
          <span>👥</span>
          <span>코칭중인 인원 : 1명</span>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-2">
            ⏱️ 나의 코칭실습 진도율 (5h/50h)
          </p>
          <div className="progress">
            <div className="progress-bar" style={{ width: '10%' }}></div>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-gray-700 mb-2">
            ℹ️ 권장 진도율 (10h/50h)
          </p>
          <div className="progress">
            <div className="progress-bar bg-yellow-500" style={{ width: '20%' }}></div>
          </div>
        </div>
      </div>

      {/* Coaching List */}
      <div className="panel">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Coaching List</h2>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>No</th>
                <th>코칭 받는 사람</th>
                <th>날짜</th>
                <th>시간</th>
                <th>코칭 형태</th>
                <th>주제</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((session) => (
                <tr key={session.id}>
                  <td>{session.id}</td>
                  <td>
                    <Link href={`/coaching/${session.id}`} className="text-blue-600 hover:underline">
                      {session.coachee}
                    </Link>
                  </td>
                  <td>{session.date}</td>
                  <td>{session.time}</td>
                  <td>{session.type}</td>
                  <td>{session.topic}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
