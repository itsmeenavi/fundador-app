const BrewingPage = () => {
  const brewingSchedule = [
    { 
      id: 'B-001', 
      beer: 'Fundador IPA', 
      startDate: '2024-01-15', 
      endDate: '2024-01-22', 
      status: 'In Progress',
      stage: 'Fermentation',
      progress: 75,
      brewer: 'Carlos Mendez'
    },
    { 
      id: 'B-002', 
      beer: 'Golden Lager', 
      startDate: '2024-01-18', 
      endDate: '2024-01-25', 
      status: 'Scheduled',
      stage: 'Preparation',
      progress: 0,
      brewer: 'Ana Rodriguez'
    },
    { 
      id: 'B-003', 
      beer: 'Dark Stout', 
      startDate: '2024-01-20', 
      endDate: '2024-01-27', 
      status: 'Scheduled',
      stage: 'Preparation',
      progress: 0,
      brewer: 'Miguel Torres'
    }
  ]

  const equipmentStatus = [
    { name: 'Fermentation Tank #1', status: 'In Use', beer: 'Fundador IPA', temp: '18°C', pressure: '12 PSI' },
    { name: 'Fermentation Tank #2', status: 'Available', beer: '-', temp: '20°C', pressure: '0 PSI' },
    { name: 'Conditioning Tank #1', status: 'In Use', beer: 'Golden Lager', temp: '4°C', pressure: '8 PSI' },
    { name: 'Conditioning Tank #2', status: 'Maintenance', beer: '-', temp: '-', pressure: '-' },
    { name: 'Brew Kettle', status: 'Available', beer: '-', temp: '25°C', pressure: '0 PSI' }
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-amber-900">Brewing Schedule</h2>
        <button className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors">
          + New Batch
        </button>
      </div>

      {/* Brewing Schedule */}
      <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-amber-200">
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Batch ID</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Beer Type</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Status</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Stage</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Progress</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Brewer</th>
                <th className="text-left py-3 px-4 text-amber-800 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {brewingSchedule.map((batch, index) => (
                <tr key={index} className="border-b border-amber-100 hover:bg-amber-50">
                  <td className="py-3 px-4 text-amber-900 font-medium">{batch.id}</td>
                  <td className="py-3 px-4 text-amber-900">{batch.beer}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      batch.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                      batch.status === 'Scheduled' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {batch.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-amber-700">{batch.stage}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-amber-100 rounded-full h-2">
                        <div 
                          className="bg-amber-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${batch.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-amber-600">{batch.progress}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-amber-700">{batch.brewer}</td>
                  <td className="py-3 px-4">
                    <button className="text-amber-600 hover:text-amber-800 text-sm">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Equipment Status */}
      <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6">
        <h3 className="text-lg font-semibold text-amber-900 mb-4">Equipment Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {equipmentStatus.map((equipment, index) => (
            <div key={index} className={`p-4 rounded-lg border-2 ${
              equipment.status === 'In Use' ? 'border-blue-200 bg-blue-50' :
              equipment.status === 'Available' ? 'border-green-200 bg-green-50' :
              'border-red-200 bg-red-50'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-amber-900">{equipment.name}</h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  equipment.status === 'In Use' ? 'bg-blue-100 text-blue-800' :
                  equipment.status === 'Available' ? 'bg-green-100 text-green-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {equipment.status}
                </span>
              </div>
              <div className="space-y-1 text-sm text-amber-700">
                <p>Beer: {equipment.beer}</p>
                <p>Temp: {equipment.temp}</p>
                <p>Pressure: {equipment.pressure}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default BrewingPage
