const VehicleAccidentPage = () => {
  const accidents = [
    { id: '001', vehicle: '2022 Toyota Camry', plate: 'ABC-1234', date: '2024-10-10', type: 'Minor Collision', status: 'Claim Filed', amount: '$2,500' },
    { id: '002', vehicle: '2021 Honda Civic', plate: 'XYZ-5678', date: '2024-09-25', type: 'Parking Damage', status: 'Under Review', amount: '$800' },
    { id: '003', vehicle: '2023 Ford Explorer', plate: 'DEF-9012', date: '2024-09-15', type: 'Rear-end Collision', status: 'Settled', amount: '$5,200' },
    { id: '004', vehicle: '2020 Nissan Altima', plate: 'GHI-3456', date: '2024-08-30', type: 'Side Impact', status: 'Claim Denied', amount: '$0' }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Settled': return 'text-green-700 bg-green-100'
      case 'Under Review': return 'text-yellow-700 bg-yellow-100'
      case 'Claim Filed': return 'text-blue-700 bg-blue-100'
      case 'Claim Denied': return 'text-red-700 bg-red-100'
      default: return 'text-gray-700 bg-gray-100'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
            <span className="text-2xl">🚨</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-amber-900">Motor Vehicle Accident Claim</h1>
            <p className="text-amber-600">Manage accident reports and insurance claims</p>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-4">
          <div className="text-2xl font-bold text-green-600">1</div>
          <div className="text-sm text-amber-600">Settled</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-4">
          <div className="text-2xl font-bold text-yellow-600">1</div>
          <div className="text-sm text-amber-600">Under Review</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-4">
          <div className="text-2xl font-bold text-blue-600">1</div>
          <div className="text-sm text-amber-600">Claim Filed</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-4">
          <div className="text-2xl font-bold text-red-600">1</div>
          <div className="text-sm text-amber-600">Claim Denied</div>
        </div>
      </div>

      {/* Accidents List */}
      <div className="bg-white rounded-lg shadow-sm border border-amber-200">
        <div className="p-6 border-b border-amber-200">
          <h3 className="text-lg font-semibold text-amber-900">Accident Claims</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-amber-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Vehicle</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Accident Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-200">
              {accidents.map((accident) => (
                <tr key={accident.id} className="hover:bg-amber-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-amber-900">{accident.vehicle}</div>
                      <div className="text-sm text-amber-600 font-mono">{accident.plate}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-amber-900">
                    {accident.type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-amber-900">
                    {accident.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(accident.status)}`}>
                      {accident.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-amber-900 font-semibold">
                    {accident.amount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="text-amber-600 hover:text-amber-900 mr-3">
                      View Details
                    </button>
                    <button className="text-amber-600 hover:text-amber-900">
                      Update
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-amber-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-amber-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button className="bg-white border border-amber-300 text-amber-700 py-3 px-4 rounded-lg hover:bg-amber-100 transition-colors">
            Report Accident
          </button>
          <button className="bg-white border border-amber-300 text-amber-700 py-3 px-4 rounded-lg hover:bg-amber-100 transition-colors">
            File New Claim
          </button>
          <button className="bg-white border border-amber-300 text-amber-700 py-3 px-4 rounded-lg hover:bg-amber-100 transition-colors">
            View History
          </button>
          <button className="bg-white border border-amber-300 text-amber-700 py-3 px-4 rounded-lg hover:bg-amber-100 transition-colors">
            Generate Report
          </button>
        </div>
      </div>
    </div>
  )
}

export default VehicleAccidentPage
