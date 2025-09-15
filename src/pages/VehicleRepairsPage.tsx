const VehicleRepairsPage = () => {
  const repairs = [
    { id: '001', vehicle: '2022 Toyota Camry', plate: 'ABC-1234', type: 'Oil Change', status: 'Scheduled', date: '2024-10-15', cost: '$50' },
    { id: '002', vehicle: '2021 Honda Civic', plate: 'XYZ-5678', type: 'Brake Service', status: 'In Progress', date: '2024-10-12', cost: '$200' },
    { id: '003', vehicle: '2023 Ford Explorer', plate: 'DEF-9012', type: 'Tire Replacement', status: 'Completed', date: '2024-10-10', cost: '$400' },
    { id: '004', vehicle: '2020 Nissan Altima', plate: 'GHI-3456', type: 'Engine Check', status: 'Pending', date: '2024-10-20', cost: '$150' }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'text-green-700 bg-green-100'
      case 'In Progress': return 'text-blue-700 bg-blue-100'
      case 'Scheduled': return 'text-yellow-700 bg-yellow-100'
      case 'Pending': return 'text-gray-700 bg-gray-100'
      default: return 'text-gray-700 bg-gray-100'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
            <span className="text-2xl">🔧</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-amber-900">Motor Vehicle Repairs & Maintenance</h1>
            <p className="text-amber-600">Track and manage vehicle maintenance and repairs</p>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-4">
          <div className="text-2xl font-bold text-green-600">1</div>
          <div className="text-sm text-amber-600">Completed</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-4">
          <div className="text-2xl font-bold text-blue-600">1</div>
          <div className="text-sm text-amber-600">In Progress</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-4">
          <div className="text-2xl font-bold text-yellow-600">1</div>
          <div className="text-sm text-amber-600">Scheduled</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-4">
          <div className="text-2xl font-bold text-gray-600">1</div>
          <div className="text-sm text-amber-600">Pending</div>
        </div>
      </div>

      {/* Repairs List */}
      <div className="bg-white rounded-lg shadow-sm border border-amber-200">
        <div className="p-6 border-b border-amber-200">
          <h3 className="text-lg font-semibold text-amber-900">Maintenance Records</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-amber-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Vehicle</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Service Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Cost</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-200">
              {repairs.map((repair) => (
                <tr key={repair.id} className="hover:bg-amber-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-amber-900">{repair.vehicle}</div>
                      <div className="text-sm text-amber-600 font-mono">{repair.plate}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-amber-900">
                    {repair.type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(repair.status)}`}>
                      {repair.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-amber-900">
                    {repair.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-amber-900 font-semibold">
                    {repair.cost}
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
            Schedule Service
          </button>
          <button className="bg-white border border-amber-300 text-amber-700 py-3 px-4 rounded-lg hover:bg-amber-100 transition-colors">
            Add Repair Record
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

export default VehicleRepairsPage
