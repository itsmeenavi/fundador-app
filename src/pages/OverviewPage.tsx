const OverviewPage = () => {
  const productionData = [
    { batch: 'F-2024-001', beer: 'Fundador IPA', status: 'Fermenting', progress: 75, daysLeft: 3 },
    { batch: 'F-2024-002', beer: 'Golden Lager', status: 'Conditioning', progress: 90, daysLeft: 1 },
    { batch: 'F-2024-003', beer: 'Dark Stout', status: 'Brewing', progress: 45, daysLeft: 5 },
    { batch: 'F-2024-004', beer: 'Wheat Beer', status: 'Ready', progress: 100, daysLeft: 0 }
  ]

  const salesData = [
    { product: 'Fundador IPA', sold: 1247, revenue: '$8,450', growth: '+12%' },
    { product: 'Golden Lager', sold: 892, revenue: '$5,340', growth: '+8%' },
    { product: 'Dark Stout', sold: 634, revenue: '$4,120', growth: '+15%' },
    { product: 'Wheat Beer', sold: 456, revenue: '$2,730', growth: '+5%' }
  ]

  const inventoryAlerts = [
    { item: 'Hops (Cascade)', level: 'Low', quantity: '12 lbs', reorder: true },
    { item: 'Malt (Pilsner)', level: 'Critical', quantity: '5 bags', reorder: true },
    { item: 'Yeast (Ale)', level: 'Good', quantity: '25 packets', reorder: false },
    { item: 'Bottles (12oz)', level: 'Low', quantity: '1,200', reorder: true }
  ]

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-600 text-sm font-medium">Monthly Revenue</p>
              <p className="text-2xl font-bold text-amber-900">$24,580</p>
              <p className="text-green-600 text-sm">+12.5% from last month</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">💰</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-600 text-sm font-medium">Active Batches</p>
              <p className="text-2xl font-bold text-amber-900">4</p>
              <p className="text-amber-600 text-sm">2 ready for bottling</p>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🍺</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-600 text-sm font-medium">Orders Today</p>
              <p className="text-2xl font-bold text-amber-900">23</p>
              <p className="text-amber-600 text-sm">$3,240 total value</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📦</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-600 text-sm font-medium">Quality Score</p>
              <p className="text-2xl font-bold text-amber-900">94.2%</p>
              <p className="text-green-600 text-sm">Above industry avg</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">⭐</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Production Status */}
        <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
          <h3 className="text-lg font-semibold text-amber-900 mb-4">Production Status</h3>
          <div className="space-y-4">
            {productionData.map((batch, index) => (
              <div key={index} className="border border-amber-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-medium text-amber-900">{batch.beer}</p>
                    <p className="text-sm text-amber-600">Batch {batch.batch}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    batch.status === 'Ready' ? 'bg-green-100 text-green-800' :
                    batch.status === 'Fermenting' ? 'bg-blue-100 text-blue-800' :
                    batch.status === 'Conditioning' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-orange-100 text-orange-800'
                  }`}>
                    {batch.status}
                  </span>
                </div>
                <div className="w-full bg-amber-100 rounded-full h-2 mb-2">
                  <div 
                    className="bg-amber-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${batch.progress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-amber-600">
                  {batch.daysLeft === 0 ? 'Ready for bottling' : `${batch.daysLeft} days remaining`}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
          <h3 className="text-lg font-semibold text-amber-900 mb-4">Top Products</h3>
          <div className="space-y-4">
            {salesData.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-amber-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                    <span className="text-lg">🍺</span>
                  </div>
                  <div>
                    <p className="font-medium text-amber-900">{product.product}</p>
                    <p className="text-sm text-amber-600">{product.sold} units sold</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-amber-900">{product.revenue}</p>
                  <p className="text-sm text-green-600">{product.growth}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Inventory Alerts */}
      <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
        <h3 className="text-lg font-semibold text-amber-900 mb-4">Inventory Alerts</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {inventoryAlerts.map((item, index) => (
            <div key={index} className={`p-4 rounded-lg border-2 ${
              item.reorder 
                ? 'border-red-200 bg-red-50' 
                : 'border-green-200 bg-green-50'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <p className="font-medium text-amber-900">{item.item}</p>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  item.level === 'Critical' ? 'bg-red-100 text-red-800' :
                  item.level === 'Low' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {item.level}
                </span>
              </div>
              <p className="text-sm text-amber-600 mb-2">Qty: {item.quantity}</p>
              {item.reorder && (
                <button className="w-full bg-red-600 text-white text-sm py-1 px-3 rounded-lg hover:bg-red-700 transition-colors">
                  Reorder Now
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default OverviewPage
