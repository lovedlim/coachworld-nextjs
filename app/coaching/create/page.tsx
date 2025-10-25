'use client';

import { useState } from 'react';

interface CoachingForm {
  coachee: string;
  sessionGoal: string;
  sessionDate: string;
  sessionTime: string;
  sessionContent: string;
  actionPlan: string;
  nextSessionDate: string;
  nextSessionTime: string;
  nextSessionPlace: string;
  coachingType: string;
  chargeType: string;
}

export default function CreateCoachingReport() {
  const [form, setForm] = useState<CoachingForm>({
    coachee: '',
    sessionGoal: '',
    sessionDate: '',
    sessionTime: '',
    sessionContent: '',
    actionPlan: '',
    nextSessionDate: '',
    nextSessionTime: '',
    nextSessionPlace: '',
    coachingType: 'face-to-face',
    chargeType: 'free',
  });

  const handleChange = (e: React.ChangeEvent<any>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', form);
    // TODO: Submit to Supabase
  };

  return (
    <main className="container-fluid pt-24">
      <div className="mb-8">
        <h1 className="page-header">코칭리포트 작성하기</h1>
        <div className="breadcrumb">
          <span className="text-sm text-gray-600">
            📝 코칭실습 레포트 작성을 시작합니다. 아래 * 표시되어 있는 내용은 필수 입력 항목입니다.
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Coachee */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              코칭받는 사람 (Coachee) <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="coachee"
              value={form.coachee}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="이름을 입력하세요"
              required
            />
          </div>

          {/* Session Goal */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              세션목표 (Session Goal) <span className="text-red-500">*</span>
            </label>
            <textarea
              name="sessionGoal"
              value={form.sessionGoal}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="세션의 목표를 입력하세요"
              required
            />
          </div>

          {/* Session Date & Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                세션날짜 (Session Date) <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                name="sessionDate"
                value={form.sessionDate}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                시작 시간 (Start Time) <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                name="sessionTime"
                value={form.sessionTime}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          {/* Session Content */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              세션 내용 (Session Contents) <span className="text-red-500">*</span>
            </label>
            <textarea
              name="sessionContent"
              value={form.sessionContent}
              onChange={handleChange}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="세션에서 다룬 내용을 입력하세요"
              required
            />
          </div>

          {/* Action Plan */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              액션플랜 (Action Plan) <span className="text-red-500">*</span>
            </label>
            <textarea
              name="actionPlan"
              value={form.actionPlan}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="다음 액션 계획을 입력하세요"
              required
            />
          </div>

          {/* Next Session Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                다음세션 날짜 (Next Session Date)
              </label>
              <input
                type="date"
                name="nextSessionDate"
                value={form.nextSessionDate}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                다음세션 시간 (Next Session Time)
              </label>
              <input
                type="time"
                name="nextSessionTime"
                value={form.nextSessionTime}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Next Session Place */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              다음세션 장소 (Next Session Place)
            </label>
            <input
              type="text"
              name="nextSessionPlace"
              value={form.nextSessionPlace}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="장소를 입력하세요"
            />
          </div>

          {/* Coaching Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              코칭 형태 (Coaching Type) <span className="text-red-500">*</span>
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="coachingType"
                  value="face-to-face"
                  checked={form.coachingType === 'face-to-face'}
                  onChange={handleChange}
                  className="mr-2"
                />
                <span>면대면 (Face to face)</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="coachingType"
                  value="call"
                  checked={form.coachingType === 'call'}
                  onChange={handleChange}
                  className="mr-2"
                />
                <span>전화 (Call)</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="coachingType"
                  value="video-call"
                  checked={form.coachingType === 'video-call'}
                  onChange={handleChange}
                  className="mr-2"
                />
                <span>영상통화 (Voice call)</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="coachingType"
                  value="messenger"
                  checked={form.coachingType === 'messenger'}
                  onChange={handleChange}
                  className="mr-2"
                />
                <span>온라인 메신저 (Online Messenger)</span>
              </label>
            </div>
          </div>

          {/* Charge Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              유무료 구분 (Type of Charging) <span className="text-red-500">*</span>
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="chargeType"
                  value="free"
                  checked={form.chargeType === 'free'}
                  onChange={handleChange}
                  className="mr-2"
                />
                <span>무료 (Free)</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="chargeType"
                  value="charged"
                  checked={form.chargeType === 'charged'}
                  onChange={handleChange}
                  className="mr-2"
                />
                <span>유료 (Charged)</span>
              </label>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="btn btn-primary flex-1"
            >
              제출하기
            </button>
            <button
              type="reset"
              className="btn btn-secondary flex-1"
              onClick={() =>
                setForm({
                  coachee: '',
                  sessionGoal: '',
                  sessionDate: '',
                  sessionTime: '',
                  sessionContent: '',
                  actionPlan: '',
                  nextSessionDate: '',
                  nextSessionTime: '',
                  nextSessionPlace: '',
                  coachingType: 'face-to-face',
                  chargeType: 'free',
                })
              }
            >
              초기화하기
            </button>
          </div>
        </form>

        {/* Form Guide */}
        <div className="panel bg-blue-50">
          <h3 className="text-lg font-bold text-gray-900 mb-4">📋 작성 가이드</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <p>
              <strong>코칭받는 사람:</strong> 코칭을 받는 대상자의 이름을 입력하세요.
            </p>
            <p>
              <strong>세션목표:</strong> 이번 코칭 세션의 주요 목표를 명확히 입력하세요.
            </p>
            <p>
              <strong>세션날짜/시간:</strong> 코칭이 진행된 정확한 날짜와 시간을 입력하세요.
            </p>
            <p>
              <strong>세션 내용:</strong> 세션에서 논의된 주요 내용과 진행 과정을 상세히 기록하세요.
            </p>
            <p>
              <strong>액션플랜:</strong> 세션 이후 코칭 대상자가 수행할 구체적인 행동 계획을 입력하세요.
            </p>
            <p>
              <strong>다음세션 정보:</strong> 계획 중인 다음 세션의 날짜, 시간, 장소를 입력하세요.
            </p>
            <hr className="my-4" />
            <p className="text-red-600">
              <strong>주의:</strong> * 표시된 항목은 반드시 입력해야 합니다.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
