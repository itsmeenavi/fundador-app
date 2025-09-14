interface DashboardPageProps {
  onLogout: () => void
}

const DashboardPage = ({ onLogout }: DashboardPageProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-amber-900 mb-2">Fundador Dashboard</h1>
            <p className="text-amber-700 text-lg">Welcome to your beer management system</p>
          </div>
          <button
            onClick={onLogout}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors duration-200 shadow-lg"
          >
            Logout
          </button>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Sales Overview Card */}
          <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-amber-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-amber-900">Sales Overview</h3>
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📊</span>
              </div>
            </div>
            <p className="text-3xl font-bold text-amber-900 mb-2">$24,580</p>
            <p className="text-green-600 text-sm">+12.5% from last month</p>
          </div>

          {/* Inventory Card */}
          <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-amber-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-amber-900">Inventory</h3>
              <div className="w-12 h-12 bg-gradient-to-r from-amber-600 to-amber-800 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🍺</span>
              </div>
            </div>
            <p className="text-3xl font-bold text-amber-900 mb-2">1,247</p>
            <p className="text-amber-700 text-sm">Bottles in stock</p>
          </div>

          {/* Orders Card */}
          <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-amber-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-amber-900">Orders</h3>
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📦</span>
              </div>
            </div>
            <p className="text-3xl font-bold text-amber-900 mb-2">89</p>
            <p className="text-orange-600 text-sm">Pending orders</p>
          </div>
        </div>

        {/* Coming Soon Section */}
        {/* <div className="mt-12 bg-gradient-to-r from-amber-100 to-orange-100 backdrop-blur-lg rounded-2xl shadow-2xl border border-amber-300 p-8 text-center">
          <h2 className="text-2xl font-bold text-amber-900 mb-4">🚀 Coming Soon</h2>
          <p className="text-amber-800 mb-6">
            This is a demo login page for Fundador Brewing Company. 
            The full system will include inventory management, order processing, 
            customer management, and analytics dashboards.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 bg-amber-200 text-amber-800 rounded-full text-sm">Inventory Management</span>
            <span className="px-4 py-2 bg-amber-200 text-amber-800 rounded-full text-sm">Order Processing</span>
            <span className="px-4 py-2 bg-amber-200 text-amber-800 rounded-full text-sm">Customer CRM</span>
            <span className="px-4 py-2 bg-amber-200 text-amber-800 rounded-full text-sm">Analytics</span>
            <span className="px-4 py-2 bg-amber-200 text-amber-800 rounded-full text-sm">Reporting</span>
          </div>
        </div> */}
      </div>
    </div>
  )
}

export default DashboardPage
