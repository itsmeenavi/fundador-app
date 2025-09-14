const InventoryPage = () => {
  const stockItems = [
    { 
      item: 'Hops (Cascade)', 
      category: 'Raw Materials', 
      current: 12, 
      min: 20, 
      max: 100, 
      unit: 'lbs',
      supplier: 'Pacific Hops Co.',
      lastOrder: '2024-01-10',
      status: 'Low'
    },
    { 
      item: 'Malt (Pilsner)', 
      category: 'Raw Materials', 
      current: 5, 
      min: 15, 
      max: 80, 
      unit: 'bags',
      supplier: 'Brewer\'s Malt',
      lastOrder: '2024-01-08',
      status: 'Critical'
    },
    { 
      item: 'Yeast (Ale)', 
      category: 'Raw Materials', 
      current: 25, 
      min: 10, 
      max: 50, 
      unit: 'packets',
      supplier: 'White Labs',
      lastOrder: '2024-01-12',
      status: 'Good'
    },
    { 
      item: 'Bottles (12oz)', 
      category: 'Packaging', 
      current: 1200, 
      min: 2000, 
      max: 10000, 
      unit: 'units',
      supplier: 'Glass Co.',
      lastOrder: '2024-01-05',
      status: 'Low'
    },
    { 
      item: 'Labels (IPA)', 
      category: 'Packaging', 
      current: 5000, 
      min: 1000, 
      max: 20000, 
      unit: 'units',
      supplier: 'Label Pro',
      lastOrder: '2024-01-15',
      status: 'Good'
    },
    { 
      item: 'Caps (Crown)', 
      category: 'Packaging', 
      current: 8000, 
      min: 5000, 
      max: 50000, 
      unit: 'units',
      supplier: 'Crown Corp',
      lastOrder: '2024-01-14',
      status: 'Good'
    }
  ]

  const suppliers = [
    { name: 'Pacific Hops Co.', contact: 'John Smith', phone: '(555) 123-4567', email: 'john@pacifichops.com', rating: 4.8 },
    { name: 'Brewer\'s Malt', contact: 'Sarah Johnson', phone: '(555) 234-5678', email: 'sarah@brewersmalt.com', rating: 4.6 },
    { name: 'White Labs', contact: 'Mike Chen', phone: '(555) 345-6789', email: 'mike@whitelabs.com', rating: 4.9 },
    { name: 'Glass Co.', contact: 'Lisa Brown', phone: '(555) 456-7890', email: 'lisa@glassco.com', rating: 4.4 }
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-amber-900">Inventory Management</h2>
        <div className="flex space-x-2">
          <button className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors">
            + Add Item
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            Place Order
          </button>
        </div>
      </div>

      {/* Stock Levels */}
      <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
        <h3 className="text-lg font-semibold text-amber-900 mb-4">Current Stock Levels</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-amber-200">
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Item</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Category</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Current</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Min Level</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Status</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Supplier</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {stockItems.map((item, index) => (
                <tr key={index} className="border-b border-amber-100 hover:bg-amber-50">
                  <td className="py-3 px-4 text-amber-900 font-medium">{item.item}</td>
                  <td className="py-3 px-4 text-amber-700">{item.category}</td>
                  <td className="py-3 px-4 text-amber-900">{item.current} {item.unit}</td>
                  <td className="py-3 px-4 text-amber-700">{item.min} {item.unit}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.status === 'Critical' ? 'bg-red-100 text-red-800' :
                      item.status === 'Low' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-amber-700">{item.supplier}</td>
                  <td className="py-3 px-4">
                    <button className="text-amber-600 hover:text-amber-800 text-sm mr-2">
                      Reorder
                    </button>
                    <button className="text-amber-600 hover:text-amber-800 text-sm">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Suppliers */}
      <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
        <h3 className="text-lg font-semibold text-amber-900 mb-4">Suppliers</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {suppliers.map((supplier, index) => (
            <div key={index} className="p-4 border border-amber-200 rounded-lg hover:shadow-md transition-shadow">
              <h4 className="font-medium text-amber-900 mb-2">{supplier.name}</h4>
              <div className="space-y-1 text-sm text-amber-700">
                <p>Contact: {supplier.contact}</p>
                <p>Phone: {supplier.phone}</p>
                <p>Email: {supplier.email}</p>
                <div className="flex items-center space-x-1">
                  <span>Rating:</span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`text-xs ${i < Math.floor(supplier.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-amber-600">({supplier.rating})</span>
                </div>
              </div>
              <button className="w-full mt-3 bg-amber-100 text-amber-800 text-sm py-1 px-3 rounded-lg hover:bg-amber-200 transition-colors">
                Contact
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default InventoryPage
