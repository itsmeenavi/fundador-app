const SalesPage = () => {
  const salesData = [
    { month: 'January', revenue: 125000, leads: 45, deals: 12 },
    { month: 'February', revenue: 142000, leads: 52, deals: 15 },
    { month: 'March', revenue: 138000, leads: 48, deals: 13 },
    { month: 'April', revenue: 156000, leads: 61, deals: 18 },
    { month: 'May', revenue: 163000, leads: 58, deals: 16 },
    { month: 'June', revenue: 149000, leads: 55, deals: 14 }
  ]

  const topCustomers = [
    { name: 'ABC Corporation', revenue: 45000, status: 'Active' },
    { name: 'XYZ Industries', revenue: 32000, status: 'Active' },
    { name: 'Global Solutions', revenue: 28000, status: 'Active' },
    { name: 'Tech Partners', revenue: 25000, status: 'Active' },
    { name: 'Enterprise Ltd', revenue: 22000, status: 'Active' }
  ]

  const recentLeads = [
    { name: 'John Smith', company: 'New Tech Inc', value: 15000, status: 'Qualified', date: '2024-10-15' },
    { name: 'Sarah Johnson', company: 'Innovation Corp', value: 25000, status: 'Contacted', date: '2024-10-14' },
    { name: 'Mike Davis', company: 'Future Systems', value: 18000, status: 'New', date: '2024-10-13' },
    { name: 'Lisa Wilson', company: 'Digital Solutions', value: 22000, status: 'Qualified', date: '2024-10-12' }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-green-700 bg-green-100'
      case 'Qualified': return 'text-blue-700 bg-blue-100'
      case 'Contacted': return 'text-yellow-700 bg-yellow-100'
      case 'New': return 'text-purple-700 bg-purple-100'
      default: return 'text-gray-700 bg-gray-100'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
            <span className="text-2xl">💰</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-amber-900">Sales Dashboard</h1>
            <p className="text-amber-600">Overview of sales performance and customer relationships</p>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-600 text-sm font-medium">Total Revenue</p>
              <p className="text-2xl font-bold text-amber-900">$873,000</p>
              <p className="text-green-600 text-sm">+12.5% from last quarter</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">💰</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-600 text-sm font-medium">Active Leads</p>
              <p className="text-2xl font-bold text-amber-900">319</p>
              <p className="text-amber-600 text-sm">+8% this month</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🎯</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-600 text-sm font-medium">Closed Deals</p>
              <p className="text-2xl font-bold text-amber-900">88</p>
              <p className="text-green-600 text-sm">+15% this month</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">💼</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-600 text-sm font-medium">Conversion Rate</p>
              <p className="text-2xl font-bold text-amber-900">27.6%</p>
              <p className="text-green-600 text-sm">+3.2% improvement</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📈</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
          <h3 className="text-lg font-semibold text-amber-900 mb-4">Monthly Revenue</h3>
          <div className="space-y-4">
            {salesData.map((month, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                  <span className="text-sm font-medium text-amber-900">{month.month}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-amber-900">${month.revenue.toLocaleString()}</div>
                  <div className="text-xs text-amber-600">{month.leads} leads, {month.deals} deals</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Customers */}
        <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
          <h3 className="text-lg font-semibold text-amber-900 mb-4">Top Customers</h3>
          <div className="space-y-4">
            {topCustomers.map((customer, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-amber-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                    <span className="text-sm font-semibold text-amber-900">{index + 1}</span>
                  </div>
                  <div>
                    <p className="font-medium text-amber-900">{customer.name}</p>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(customer.status)}`}>
                      {customer.status}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-amber-900">${customer.revenue.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Leads */}
      <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
        <h3 className="text-lg font-semibold text-amber-900 mb-4">Recent Leads</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-amber-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Lead</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Company</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Value</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-200">
              {recentLeads.map((lead, index) => (
                <tr key={index} className="hover:bg-amber-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-amber-900">{lead.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-amber-900">
                    {lead.company}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-amber-900 font-semibold">
                    ${lead.value.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(lead.status)}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-amber-900">
                    {lead.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="text-amber-600 hover:text-amber-900 mr-3">
                      View
                    </button>
                    <button className="text-amber-600 hover:text-amber-900">
                      Contact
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
            Add New Lead
          </button>
          <button className="bg-white border border-amber-300 text-amber-700 py-3 px-4 rounded-lg hover:bg-amber-100 transition-colors">
            Create Quote
          </button>
          <button className="bg-white border border-amber-300 text-amber-700 py-3 px-4 rounded-lg hover:bg-amber-100 transition-colors">
            Generate Report
          </button>
          <button className="bg-white border border-amber-300 text-amber-700 py-3 px-4 rounded-lg hover:bg-amber-100 transition-colors">
            View Pipeline
          </button>
        </div>
      </div>
    </div>
  )
}

export default SalesPage
