const UpdatedRegistrationPage = () => {
  const vehicles = [
    { id: '001', make: 'Toyota', model: 'Camry', year: '2022', plate: 'ABC-1234', status: 'Active', expiry: '2024-12-31' },
    { id: '002', make: 'Honda', model: 'Civic', year: '2021', plate: 'XYZ-5678', status: 'Active', expiry: '2024-11-15' },
    { id: '003', make: 'Ford', model: 'Explorer', year: '2023', plate: 'DEF-9012', status: 'Expiring Soon', expiry: '2024-10-30' },
    { id: '004', make: 'Nissan', model: 'Altima', year: '2020', plate: 'GHI-3456', status: 'Expired', expiry: '2024-09-15' }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-green-700 bg-green-100'
      case 'Expiring Soon': return 'text-yellow-700 bg-yellow-100'
      case 'Expired': return 'text-red-700 bg-red-100'
      default: return 'text-gray-700 bg-gray-100'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
            <span className="text-2xl">📋</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-amber-900">Updated Registration</h1>
            <p className="text-amber-600">Manage vehicle registrations and renewals</p>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-4">
          <div className="text-2xl font-bold text-green-600">2</div>
          <div className="text-sm text-amber-600">Active Vehicles</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-4">
          <div className="text-2xl font-bold text-yellow-600">1</div>
          <div className="text-sm text-amber-600">Expiring Soon</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-4">
          <div className="text-2xl font-bold text-red-600">1</div>
          <div className="text-sm text-amber-600">Expired</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-4">
          <div className="text-2xl font-bold text-amber-600">4</div>
          <div className="text-sm text-amber-600">Total Vehicles</div>
        </div>
      </div>

      {/* Vehicle List */}
      <div className="bg-white rounded-lg shadow-sm border border-amber-200">
        <div className="p-6 border-b border-amber-200">
          <h3 className="text-lg font-semibold text-amber-900">Vehicle Registration Status</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-amber-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Vehicle</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Plate Number</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Expiry Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-200">
              {vehicles.map((vehicle) => (
                <tr key={vehicle.id} className="hover:bg-amber-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-amber-900">{vehicle.year} {vehicle.make} {vehicle.model}</div>
                      <div className="text-sm text-amber-600">ID: {vehicle.id}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-amber-900 font-mono">
                    {vehicle.plate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(vehicle.status)}`}>
                      {vehicle.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-amber-900">
                    {vehicle.expiry}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="text-amber-600 hover:text-amber-900 mr-3">
                      Renew
                    </button>
                    <button className="text-amber-600 hover:text-amber-900">
                      View Details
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-white border border-amber-300 text-amber-700 py-3 px-4 rounded-lg hover:bg-amber-100 transition-colors">
            Add New Vehicle
          </button>
          <button className="bg-white border border-amber-300 text-amber-700 py-3 px-4 rounded-lg hover:bg-amber-100 transition-colors">
            Bulk Renewal
          </button>
          <button className="bg-white border border-amber-300 text-amber-700 py-3 px-4 rounded-lg hover:bg-amber-100 transition-colors">
            Export Report
          </button>
        </div>
      </div>
    </div>
  )
}

export default UpdatedRegistrationPage
