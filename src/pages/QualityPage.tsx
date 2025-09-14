const QualityPage = () => {
  const batchTests = [
    {
      batch: 'F-2024-001',
      beer: 'Fundador IPA',
      testDate: '2024-01-15',
      abv: '6.2%',
      ibu: '65',
      ph: '4.1',
      color: '8.5 SRM',
      status: 'Passed',
      score: 94
    },
    {
      batch: 'F-2024-002',
      beer: 'Golden Lager',
      testDate: '2024-01-14',
      abv: '4.8%',
      ibu: '25',
      ph: '4.3',
      color: '4.2 SRM',
      status: 'Passed',
      score: 96
    },
    {
      batch: 'F-2024-003',
      beer: 'Dark Stout',
      testDate: '2024-01-13',
      abv: '7.1%',
      ibu: '45',
      ph: '4.0',
      color: '35.8 SRM',
      status: 'Under Review',
      score: 88
    }
  ]

  const qualityStandards = [
    { parameter: 'ABV Tolerance', standard: '±0.2%', current: '±0.1%', status: 'Good' },
    { parameter: 'IBU Consistency', standard: '±5 IBU', current: '±3 IBU', status: 'Good' },
    { parameter: 'pH Range', standard: '3.8-4.5', current: '4.0-4.3', status: 'Good' },
    { parameter: 'Color Stability', standard: '±2 SRM', current: '±1.5 SRM', status: 'Good' },
    { parameter: 'Clarity', standard: '>95%', current: '97.2%', status: 'Excellent' },
    { parameter: 'Carbonation', standard: '2.4-2.8 vols', current: '2.6 vols', status: 'Good' }
  ]

  const complianceItems = [
    { item: 'FDA Registration', status: 'Current', expiry: '2024-12-31', nextReview: '2024-06-15' },
    { item: 'TTB License', status: 'Current', expiry: '2024-08-20', nextReview: '2024-02-20' },
    { item: 'Health Department', status: 'Current', expiry: '2024-03-15', nextReview: '2024-01-15' },
    { item: 'Environmental Permit', status: 'Current', expiry: '2024-11-30', nextReview: '2024-05-30' }
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-amber-900">Quality Control</h2>
        <div className="flex space-x-2">
          <button className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors">
            + New Test
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            Generate Report
          </button>
        </div>
      </div>

      {/* Batch Testing Results */}
      <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
        <h3 className="text-lg font-semibold text-amber-900 mb-4">Recent Batch Tests</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-amber-200">
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Batch</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Beer Type</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">ABV</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">IBU</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">pH</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Color</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Score</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {batchTests.map((test, index) => (
                <tr key={index} className="border-b border-amber-100 hover:bg-amber-50">
                  <td className="py-3 px-4 text-amber-900 font-medium">{test.batch}</td>
                  <td className="py-3 px-4 text-amber-900">{test.beer}</td>
                  <td className="py-3 px-4 text-amber-700">{test.abv}</td>
                  <td className="py-3 px-4 text-amber-700">{test.ibu}</td>
                  <td className="py-3 px-4 text-amber-700">{test.ph}</td>
                  <td className="py-3 px-4 text-amber-700">{test.color}</td>
                  <td className="py-3 px-4 text-amber-900 font-semibold">{test.score}/100</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      test.status === 'Passed' ? 'bg-green-100 text-green-800' :
                      test.status === 'Under Review' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {test.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quality Standards */}
      <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
        <h3 className="text-lg font-semibold text-amber-900 mb-4">Quality Standards</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {qualityStandards.map((standard, index) => (
            <div key={index} className={`p-4 rounded-lg border-2 ${
              standard.status === 'Excellent' ? 'border-green-200 bg-green-50' :
              standard.status === 'Good' ? 'border-blue-200 bg-blue-50' :
              'border-yellow-200 bg-yellow-50'
            }`}>
              <h4 className="font-medium text-amber-900 mb-2">{standard.parameter}</h4>
              <div className="space-y-1 text-sm text-amber-700">
                <p>Standard: {standard.standard}</p>
                <p>Current: {standard.current}</p>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  standard.status === 'Excellent' ? 'bg-green-100 text-green-800' :
                  standard.status === 'Good' ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {standard.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Compliance Status */}
      <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
        <h3 className="text-lg font-semibold text-amber-900 mb-4">Compliance Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {complianceItems.map((item, index) => (
            <div key={index} className="p-4 border border-amber-200 rounded-lg hover:shadow-md transition-shadow">
              <h4 className="font-medium text-amber-900 mb-2">{item.item}</h4>
              <div className="space-y-1 text-sm text-amber-700">
                <p>Status: <span className="text-green-600 font-medium">{item.status}</span></p>
                <p>Expires: {item.expiry}</p>
                <p>Next Review: {item.nextReview}</p>
              </div>
              <button className="w-full mt-3 bg-amber-100 text-amber-800 text-sm py-1 px-3 rounded-lg hover:bg-amber-200 transition-colors">
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default QualityPage
