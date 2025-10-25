'use client';

export default function SurveyPage() {
  return (
    <main className="container-fluid pt-24">
      <div className="mb-8">
        <h1 className="page-header">설문 (Survey)</h1>
        <p className="text-gray-600">사용자 피드백 및 설문 조사 페이지입니다.</p>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="panel">
          <h3 className="font-semibold text-gray-900 mb-6">📋 설문 작성</h3>
          
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                이름 *
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="이름을 입력하세요"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                이메일 *
              </label>
              <input
                type="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="example@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                코칭 프로그램 만족도 *
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">선택하세요</option>
                <option value="very-satisfied">매우 만족</option>
                <option value="satisfied">만족</option>
                <option value="neutral">보통</option>
                <option value="dissatisfied">불만족</option>
                <option value="very-dissatisfied">매우 불만족</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                피드백 내용 *
              </label>
              <textarea
                rows={5}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="의견을 작성해주세요"
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="btn btn-primary flex-1"
              >
                제출하기
              </button>
              <button
                type="reset"
                className="btn btn-secondary flex-1"
              >
                초기화하기
              </button>
            </div>
          </form>
        </div>

        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-gray-700">
            💬 소중한 의견은 저희 서비스 개선에 큰 도움이 됩니다. 언제든지 피드백을 보내주세요.
          </p>
        </div>
      </div>
    </main>
  );
}
