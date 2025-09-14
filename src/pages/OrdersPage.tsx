const OrdersPage = () => {
  const orders = [
    {
      id: 'ORD-001',
      customer: 'Downtown Bar & Grill',
      date: '2024-01-15',
      status: 'Processing',
      items: [
        { product: 'Fundador IPA', quantity: 24, price: '$2.50' },
        { product: 'Golden Lager', quantity: 12, price: '$2.25' }
      ],
      total: '$90.00',
      priority: 'High'
    },
    {
      id: 'ORD-002',
      customer: 'Craft Beer Store',
      date: '2024-01-14',
      status: 'Shipped',
      items: [
        { product: 'Dark Stout', quantity: 48, price: '$2.75' },
        { product: 'Wheat Beer', quantity: 36, price: '$2.30' }
      ],
      total: '$230.40',
      priority: 'Medium'
    },
    {
      id: 'ORD-003',
      customer: 'Restaurant Group',
      date: '2024-01-13',
      status: 'Delivered',
      items: [
        { product: 'Fundador IPA', quantity: 120, price: '$2.50' },
        { product: 'Golden Lager', quantity: 96, price: '$2.25' },
        { product: 'Dark Stout', quantity: 72, price: '$2.75' }
      ],
      total: '$720.00',
      priority: 'High'
    }
  ]

  const customers = [
    { name: 'Downtown Bar & Grill', type: 'Restaurant', orders: 15, total: '$2,450', rating: 4.8 },
    { name: 'Craft Beer Store', type: 'Retail', orders: 8, total: '$1,890', rating: 4.6 },
    { name: 'Restaurant Group', type: 'Chain', orders: 25, total: '$5,670', rating: 4.9 },
    { name: 'Local Pub', type: 'Bar', orders: 12, total: '$1,230', rating: 4.5 }
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-amber-900">Order Management</h2>
        <div className="flex space-x-2">
          <button className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors">
            + New Order
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            Export Orders
          </button>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
        <h3 className="text-lg font-semibold text-amber-900 mb-4">Recent Orders</h3>
        <div className="space-y-4">
          {orders.map((order, index) => (
            <div key={index} className="border border-amber-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-semibold text-amber-900">Order {order.id}</h4>
                  <p className="text-amber-700">{order.customer}</p>
                  <p className="text-sm text-amber-600">Date: {order.date}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    order.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
                    order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {order.status}
                  </span>
                  <p className="text-lg font-bold text-amber-900 mt-1">{order.total}</p>
                </div>
              </div>
              
              <div className="border-t border-amber-100 pt-3">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-amber-700">Items:</p>
                    <div className="space-y-1">
                      {order.items.map((item, itemIndex) => (
                        <p key={itemIndex} className="text-sm text-amber-600">
                          {item.quantity}x {item.product} @ {item.price}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="text-amber-600 hover:text-amber-800 text-sm px-3 py-1 border border-amber-300 rounded-lg hover:bg-amber-50">
                      View Details
                    </button>
                    <button className="text-amber-600 hover:text-amber-800 text-sm px-3 py-1 border border-amber-300 rounded-lg hover:bg-amber-50">
                      Update Status
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Customer Accounts */}
      <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
        <h3 className="text-lg font-semibold text-amber-900 mb-4">Customer Accounts</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {customers.map((customer, index) => (
            <div key={index} className="p-4 border border-amber-200 rounded-lg hover:shadow-md transition-shadow">
              <h4 className="font-medium text-amber-900 mb-2">{customer.name}</h4>
              <div className="space-y-1 text-sm text-amber-700">
                <p>Type: {customer.type}</p>
                <p>Orders: {customer.orders}</p>
                <p>Total: {customer.total}</p>
                <div className="flex items-center space-x-1">
                  <span>Rating:</span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`text-xs ${i < Math.floor(customer.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-amber-600">({customer.rating})</span>
                </div>
              </div>
              <button className="w-full mt-3 bg-amber-100 text-amber-800 text-sm py-1 px-3 rounded-lg hover:bg-amber-200 transition-colors">
                View Profile
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default OrdersPage
