'use client';

export default function CoachingRanking() {
  const rankingData = [
    { rank: 1, name: '김영수', hours: 45, sessions: 15 },
    { rank: 2, name: '이순신', hours: 42, sessions: 14 },
    { rank: 3, name: '박민준', hours: 40, sessions: 13 },
    { rank: 4, name: '최동욱', hours: 38, sessions: 12 },
    { rank: 5, name: '정준호', hours: 35, sessions: 11 },
    { rank: 6, name: '강동욱', hours: 33, sessions: 11 },
    { rank: 7, name: '서민호', hours: 30, sessions: 10 },
    { rank: 8, name: '유창수', hours: 28, sessions: 9 },
    { rank: 9, name: '윤석준', hours: 25, sessions: 8 },
    { rank: 10, name: '김태헌', hours: 5, sessions: 1 },
  ];

  return (
    <main className="container-fluid pt-24">
      <div className="mb-8">
        <h1 className="page-header">코칭실습 순위</h1>
        <p className="text-gray-600">전체 참가자의 코칭 실습 현황을 확인할 수 있습니다.</p>
      </div>

      <div className="panel">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>순위</th>
                <th>이름</th>
                <th>누적 시간 (시간)</th>
                <th>세션 수</th>
                <th>진도율</th>
              </tr>
            </thead>
            <tbody>
              {rankingData.map((item) => (
                <tr
                  key={item.rank}
                  className={item.name === '김태헌' ? 'bg-blue-50 font-semibold' : ''}
                >
                  <td>
                    {item.rank === 1 && '🥇'}
                    {item.rank === 2 && '🥈'}
                    {item.rank === 3 && '🥉'}
                    {item.rank > 3 && item.rank}
                  </td>
                  <td>{item.name}</td>
                  <td>{item.hours}시간</td>
                  <td>{item.sessions}회</td>
                  <td>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${(item.hours / 50) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-600">
                      {Math.round((item.hours / 50) * 100)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-sm text-gray-700">
          💡 <strong>TIP:</strong> 코칭 실습 시간을 늘려 순위를 올려보세요. 50시간을 완료하면
          최종 이수증을 획득할 수 있습니다.
        </p>
      </div>
    </main>
  );
}
