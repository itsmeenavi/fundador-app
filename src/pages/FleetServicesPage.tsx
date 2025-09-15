
interface FleetServicesPageProps {
  onNavigate?: (page: string) => void
}

const FleetServicesPage = ({ onNavigate }: FleetServicesPageProps) => {
  const fleetOptions = [
    { id: 'fleet-forms', label: 'Fleet Forms', icon: '📝', description: 'Access and manage fleet-related forms' },
    { id: 'updated-registration', label: 'Updated Registration', icon: '📋', description: 'Vehicle registration updates and renewals' },
    { id: 'vehicle-repairs', label: 'Motor Vehicle Repairs & Maintenance', icon: '🔧', description: 'Schedule and track vehicle maintenance' },
    { id: 'vehicle-accident', label: 'Motor Vehicle Accident Claim', icon: '🚨', description: 'Process accident reports and insurance claims' }
  ]

  const handleOptionClick = (optionId: string) => {
    if (onNavigate) {
      onNavigate(optionId)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
            <span className="text-2xl">🚗</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-amber-900">Fleet Management</h1>
            <p className="text-amber-600">Manage company vehicles and fleet operations</p>
          </div>
        </div>
      </div>

      {/* Fleet Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {fleetOptions.map((option) => (
          <div
            key={option.id}
            onClick={() => handleOptionClick(option.id)}
            className="bg-white rounded-lg shadow-sm border-2 border-amber-200 p-6 cursor-pointer transition-all duration-200 hover:shadow-md hover:border-amber-300"
          >
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">{option.icon}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-amber-900 mb-2">{option.label}</h3>
                <p className="text-sm text-amber-600">{option.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FleetServicesPage
