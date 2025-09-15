const OverviewPage = () => {
  const portalSections = [
    { 
      id: 'hr', 
      title: 'HUMAN RESOURCES', 
      icon: '👥', 
      description: 'Manage employee information and HR processes',
      color: 'blue',
      stats: { employees: 45, active: 42, pending: 3 }
    },
    { 
      id: 'fleet', 
      title: 'FLEET MANAGEMENT', 
      icon: '🚗', 
      description: 'Manage company vehicles and fleet operations',
      color: 'green',
      stats: { vehicles: 12, active: 10, maintenance: 2 }
    },
    { 
      id: 'sales', 
      title: 'SALES', 
      icon: '💰', 
      description: 'Manage sales processes and customer relationships',
      color: 'purple',
      stats: { leads: 28, opportunities: 15, closed: 8 }
    }
  ]

  const recentActivities = [
    { type: 'HR', action: 'New employee onboarded', user: 'John Smith', time: '2 hours ago', icon: '👤' },
    { type: 'Fleet', action: 'Vehicle maintenance scheduled', user: 'Sarah Johnson', time: '4 hours ago', icon: '🔧' },
    { type: 'Sales', action: 'New lead added', user: 'Mike Davis', time: '6 hours ago', icon: '🎯' },
    { type: 'HR', action: 'Leave request approved', user: 'Lisa Wilson', time: '1 day ago', icon: '🏖️' },
    { type: 'Fleet', action: 'Accident report filed', user: 'Tom Brown', time: '2 days ago', icon: '🚨' }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-8 text-center">
        <div className="flex items-center justify-center space-x-4 mb-4">
          <div className="w-16 h-16 bg-amber-100 rounded-xl flex items-center justify-center">
            <span className="text-3xl">🏢</span>
          </div>
          <div>
            <h1 className="text-4xl font-bold text-amber-900">EMPLOYEES PORTAL</h1>
            <p className="text-amber-600 text-lg">Emperador Distillers, Inc.</p>
          </div>
        </div>
        <div className="w-32 h-1 bg-gradient-to-r from-amber-600 to-amber-800 mx-auto rounded-full"></div>
      </div>

      {/* Portal Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {portalSections.map((section) => (
          <div key={section.id} className="bg-white rounded-xl shadow-lg border border-amber-200 p-6 hover:shadow-xl transition-shadow cursor-pointer">
            <div className="flex items-center space-x-4 mb-4">
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center ${
                section.color === 'blue' ? 'bg-blue-100' :
                section.color === 'green' ? 'bg-green-100' :
                'bg-purple-100'
              }`}>
                <span className="text-3xl">{section.icon}</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-amber-900">{section.title}</h3>
                <p className="text-amber-600 text-sm">{section.description}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mb-4">
              {Object.entries(section.stats).map(([key, value]) => (
                <div key={key} className="text-center">
                  <div className="text-2xl font-bold text-amber-900">{value}</div>
                  <div className="text-xs text-amber-600 capitalize">{key}</div>
                </div>
              ))}
            </div>
            
            <button className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-colors ${
              section.color === 'blue' ? 'bg-blue-600 hover:bg-blue-700' :
              section.color === 'green' ? 'bg-green-600 hover:bg-green-700' :
              'bg-purple-600 hover:bg-purple-700'
            }`}>
              Access {section.title}
            </button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
          <h3 className="text-lg font-semibold text-amber-900 mb-4">Recent Activities</h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center space-x-4 p-3 border border-amber-200 rounded-lg hover:bg-amber-50 transition-colors">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <span className="text-lg">{activity.icon}</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-amber-900">{activity.action}</p>
                  <p className="text-sm text-amber-600">by {activity.user}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    activity.type === 'HR' ? 'bg-blue-100 text-blue-800' :
                    activity.type === 'Fleet' ? 'bg-green-100 text-green-800' :
                    'bg-purple-100 text-purple-800'
                  }`}>
                    {activity.type}
                  </span>
                  <p className="text-xs text-amber-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Access */}
        <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
          <h3 className="text-lg font-semibold text-amber-900 mb-4">Quick Access</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 border border-amber-200 rounded-lg hover:bg-amber-50 transition-colors text-left">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                <span className="text-lg">📋</span>
              </div>
              <p className="font-medium text-amber-900 text-sm">Fleet Forms</p>
            </button>
            <button className="p-4 border border-amber-200 rounded-lg hover:bg-amber-50 transition-colors text-left">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                <span className="text-lg">🔧</span>
              </div>
              <p className="font-medium text-amber-900 text-sm">Vehicle Repairs</p>
            </button>
            <button className="p-4 border border-amber-200 rounded-lg hover:bg-amber-50 transition-colors text-left">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
                <span className="text-lg">👤</span>
              </div>
              <p className="font-medium text-amber-900 text-sm">Employee Records</p>
            </button>
            <button className="p-4 border border-amber-200 rounded-lg hover:bg-amber-50 transition-colors text-left">
              <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center mb-2">
                <span className="text-lg">💰</span>
              </div>
              <p className="font-medium text-amber-900 text-sm">Sales Dashboard</p>
            </button>
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
        <h3 className="text-lg font-semibold text-amber-900 mb-4">System Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-lg border-2 border-green-200 bg-green-50">
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium text-amber-900">HR System</p>
              <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Online
              </span>
            </div>
            <p className="text-sm text-amber-600 mb-2">All services operational</p>
            <div className="w-full bg-green-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: '100%' }}></div>
            </div>
          </div>
          
          <div className="p-4 rounded-lg border-2 border-green-200 bg-green-50">
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium text-amber-900">Fleet Management</p>
              <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Online
              </span>
            </div>
            <p className="text-sm text-amber-600 mb-2">All services operational</p>
            <div className="w-full bg-green-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: '100%' }}></div>
            </div>
          </div>
          
          <div className="p-4 rounded-lg border-2 border-green-200 bg-green-50">
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium text-amber-900">Sales Portal</p>
              <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Online
              </span>
            </div>
            <p className="text-sm text-amber-600 mb-2">All services operational</p>
            <div className="w-full bg-green-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: '100%' }}></div>
            </div>
          </div>
          
          <div className="p-4 rounded-lg border-2 border-green-200 bg-green-50">
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium text-amber-900">Database</p>
              <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Online
              </span>
            </div>
            <p className="text-sm text-amber-600 mb-2">All services operational</p>
            <div className="w-full bg-green-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: '100%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OverviewPage
