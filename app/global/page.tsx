'use client';

export default function GlobalPage() {
  const tableData = [
    { page: '/index.html', visits: 1265, newVisits: '32.3%', revenue: '$321.33' },
    { page: '/about.html', visits: 261, newVisits: '33.3%', revenue: '$234.12' },
    { page: '/sales.html', visits: 665, newVisits: '21.3%', revenue: '$16.34' },
    { page: '/blog.html', visits: 9516, newVisits: '89.3%', revenue: '$1644.43' },
    { page: '/404.html', visits: 23, newVisits: '34.3%', revenue: '$23.52' },
  ];

  return (
    <main className="container-fluid pt-24">
      <div className="mb-8">
        <h1 className="page-header">글로벌 역량배양</h1>
        <p className="text-gray-600">글로벌 역량 강화를 위한 통계 및 테이블 정보입니다.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="panel">
          <h3 className="font-semibold text-gray-900 mb-4">📊 Bordered Table</h3>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Page</th>
                  <th>Visits</th>
                  <th>% New Visits</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, idx) => (
                  <tr key={idx}>
                    <td>{row.page}</td>
                    <td>{row.visits}</td>
                    <td>{row.newVisits}</td>
                    <td>{row.revenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel">
          <h3 className="font-semibold text-gray-900 mb-4">📋 Striped Rows Table</h3>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Page</th>
                  <th>Visits</th>
                  <th>% New Visits</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-gray-50' : ''}>
                    <td>{row.page}</td>
                    <td>{row.visits}</td>
                    <td>{row.newVisits}</td>
                    <td>{row.revenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
