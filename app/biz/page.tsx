'use client';

export default function BizPage() {
  return (
    <main className="container-fluid pt-24">
      <div className="mb-8">
        <h1 className="page-header">경제 경영 (Biz)</h1>
        <p className="text-gray-600">경제 경영 분야의 차트와 통계 정보입니다.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="panel">
          <h3 className="font-semibold text-gray-900 mb-4">📊 Line Chart</h3>
          <div className="h-64 bg-gray-50 rounded flex items-center justify-center text-gray-500">
            Chart placeholder - 차트 연동 필요
          </div>
        </div>

        <div className="panel">
          <h3 className="font-semibold text-gray-900 mb-4">📈 Pie Chart</h3>
          <div className="h-64 bg-gray-50 rounded flex items-center justify-center text-gray-500">
            Chart placeholder - 차트 연동 필요
          </div>
        </div>

        <div className="panel lg:col-span-2">
          <h3 className="font-semibold text-gray-900 mb-4">📉 Area Chart</h3>
          <div className="h-64 bg-gray-50 rounded flex items-center justify-center text-gray-500">
            Chart placeholder - 차트 연동 필요
          </div>
        </div>
      </div>
    </main>
  );
}
