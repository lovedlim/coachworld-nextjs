'use client';

import { useState, useEffect } from 'react';
import DashboardCard from '@/components/DashboardCard';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
);

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState({
    coachingHours: 0,
    recommendedHours: 0,
  });

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();
  }, []);

  return (
    <main className="container-fluid">
      <div className="mb-8">
        <h1 className="page-header">
          Dashboard <span className="text-lg text-gray-600">통계 개요</span>
        </h1>
        <div className="breadcrumb">
          <span className="text-green-600">안녕하세요!</span>
          <span>코치월드에 오신 것을 환영합니다.</span>
        </div>
      </div>

      {/* Alert */}
      <div className="alert alert-info mb-6">
        <strong>알림:</strong> 12월 10일 ~ 12일 코칭역량 배양 기본과정 참석여부{' '}
        <a href="#" className="underline font-semibold">
          체크하기
        </a>{' '}
        (11월 28일까지 체크 바랍니다.)
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <DashboardCard
          icon="💬"
          title="Coach"
          subtitle="코칭역량배양"
          link="/coaching"
        />
        <DashboardCard
          icon="📋"
          title="Biz"
          subtitle="경제 경영"
          link="/biz"
        />
        <DashboardCard
          icon="🛒"
          title="Global"
          subtitle="글로벌 역량배양"
          link="/global"
        />
        <DashboardCard
          icon="❓"
          title="Survey"
          subtitle="설문"
          link="/survey"
        />
        <DashboardCard
          icon="👥"
          title="Contacts"
          subtitle="연락처"
          link="/contacts"
        />
      </div>

      {/* Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="panel">
          <h3 className="font-semibold text-gray-900 mb-4">
            나의 코칭실습 진도율 (5h/50h)
          </h3>
          <div className="progress">
            <div className="progress-bar" style={{ width: '10%' }}></div>
          </div>
        </div>

        <div className="panel">
          <h3 className="font-semibold text-gray-900 mb-4">
            권장 진도율 (10h/50h)
          </h3>
          <div className="progress">
            <div className="progress-bar bg-yellow-500" style={{ width: '20%' }}></div>
          </div>
        </div>
      </div>

      {/* Charts and Info Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 panel">
          <h3 className="font-semibold text-gray-900 mb-4">📊 Area Chart</h3>
          <div className="h-64 bg-gray-50 rounded flex items-center justify-center text-gray-500">
            Chart placeholder - 차트 라이브러리 연동 필요
          </div>
        </div>

        <div className="panel">
          <h3 className="font-semibold text-gray-900 mb-4">📈 Donut Chart</h3>
          <div className="h-64 bg-gray-50 rounded flex items-center justify-center text-gray-500">
            Chart placeholder
          </div>
        </div>
      </div>
    </main>
  );
}
