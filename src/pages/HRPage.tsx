const HRPage = () => {
  const employees = [
    { id: '001', name: 'John Smith', position: 'Production Manager', department: 'Operations', status: 'Active', joinDate: '2022-03-15' },
    { id: '002', name: 'Sarah Johnson', position: 'HR Specialist', department: 'Human Resources', status: 'Active', joinDate: '2021-08-22' },
    { id: '003', name: 'Mike Davis', position: 'Quality Control', department: 'Quality Assurance', status: 'Active', joinDate: '2023-01-10' },
    { id: '004', name: 'Lisa Wilson', position: 'Sales Representative', department: 'Sales', status: 'On Leave', joinDate: '2020-11-05' },
    { id: '005', name: 'Tom Brown', position: 'Maintenance Technician', department: 'Operations', status: 'Active', joinDate: '2022-07-18' }
  ]

  const recentActivities = [
    { type: 'Hiring', action: 'New employee onboarded', employee: 'John Smith', date: '2024-10-15', icon: '👤' },
    { type: 'Leave', action: 'Leave request approved', employee: 'Lisa Wilson', date: '2024-10-14', icon: '🏖️' },
    { type: 'Training', action: 'Training completed', employee: 'Mike Davis', date: '2024-10-13', icon: '🎓' },
    { type: 'Performance', action: 'Performance review scheduled', employee: 'Sarah Johnson', date: '2024-10-12', icon: '📊' }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-green-700 bg-green-100'
      case 'On Leave': return 'text-yellow-700 bg-yellow-100'
      case 'Inactive': return 'text-red-700 bg-red-100'
      default: return 'text-gray-700 bg-gray-100'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
            <span className="text-2xl">👥</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-amber-900">Human Resources</h1>
            <p className="text-amber-600">Manage employee information and HR processes</p>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-600 text-sm font-medium">Total Employees</p>
              <p className="text-2xl font-bold text-amber-900">45</p>
              <p className="text-green-600 text-sm">+3 this month</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">👥</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-600 text-sm font-medium">Active Employees</p>
              <p className="text-2xl font-bold text-amber-900">42</p>
              <p className="text-amber-600 text-sm">93.3% active rate</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">✅</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-600 text-sm font-medium">On Leave</p>
              <p className="text-2xl font-bold text-amber-900">3</p>
              <p className="text-yellow-600 text-sm">6.7% on leave</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🏖️</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-600 text-sm font-medium">Departments</p>
              <p className="text-2xl font-bold text-amber-900">8</p>
              <p className="text-amber-600 text-sm">Across company</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🏢</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Employee List */}
        <div className="bg-white rounded-lg shadow-sm border border-amber-200">
          <div className="p-6 border-b border-amber-200">
            <h3 className="text-lg font-semibold text-amber-900">Recent Employees</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-amber-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Employee</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Position</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-amber-200">
                {employees.map((employee) => (
                  <tr key={employee.id} className="hover:bg-amber-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-amber-900">{employee.name}</div>
                        <div className="text-sm text-amber-600">ID: {employee.id}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-amber-900">{employee.position}</div>
                      <div className="text-sm text-amber-600">{employee.department}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(employee.status)}`}>
                        {employee.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button className="text-amber-600 hover:text-amber-900 mr-3">
                        View
                      </button>
                      <button className="text-amber-600 hover:text-amber-900">
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
          <h3 className="text-lg font-semibold text-amber-900 mb-4">Recent Activities</h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center space-x-4 p-3 border border-amber-200 rounded-lg hover:bg-amber-50 transition-colors">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <span className="text-lg">{activity.icon}</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-amber-900">{activity.action}</p>
                  <p className="text-sm text-amber-600">{activity.employee}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    activity.type === 'Hiring' ? 'bg-blue-100 text-blue-800' :
                    activity.type === 'Leave' ? 'bg-yellow-100 text-yellow-800' :
                    activity.type === 'Training' ? 'bg-green-100 text-green-800' :
                    'bg-purple-100 text-purple-800'
                  }`}>
                    {activity.type}
                  </span>
                  <p className="text-xs text-amber-500 mt-1">{activity.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-amber-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-amber-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button className="bg-white border border-amber-300 text-amber-700 py-3 px-4 rounded-lg hover:bg-amber-100 transition-colors">
            Add New Employee
          </button>
          <button className="bg-white border border-amber-300 text-amber-700 py-3 px-4 rounded-lg hover:bg-amber-100 transition-colors">
            Process Payroll
          </button>
          <button className="bg-white border border-amber-300 text-amber-700 py-3 px-4 rounded-lg hover:bg-amber-100 transition-colors">
            Schedule Training
          </button>
          <button className="bg-white border border-amber-300 text-amber-700 py-3 px-4 rounded-lg hover:bg-amber-100 transition-colors">
            Generate Report
          </button>
        </div>
      </div>
    </div>
  )
}

export default HRPage
