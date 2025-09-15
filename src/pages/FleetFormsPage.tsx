const FleetFormsPage = () => {
  const forms = [
    { id: 'vehicle-request', name: 'Vehicle Request Form', description: 'Request company vehicle for business use', status: 'Available' },
    { id: 'fuel-reimbursement', name: 'Fuel Reimbursement Form', description: 'Submit fuel expenses for reimbursement', status: 'Available' },
    { id: 'maintenance-request', name: 'Maintenance Request Form', description: 'Request vehicle maintenance or repairs', status: 'Available' },
    { id: 'accident-report', name: 'Accident Report Form', description: 'Report vehicle accidents and incidents', status: 'Available' },
    { id: 'driver-license', name: 'Driver License Verification', description: 'Submit driver license for verification', status: 'Available' },
    { id: 'insurance-claim', name: 'Insurance Claim Form', description: 'File insurance claims for vehicle damage', status: 'Available' }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-amber-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
            <span className="text-2xl">📝</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-amber-900">Fleet Forms</h1>
            <p className="text-amber-600">Access and manage fleet-related forms and documents</p>
          </div>
        </div>
      </div>

      {/* Forms List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {forms.map((form) => (
          <div key={form.id} className="bg-white rounded-lg shadow-sm border border-amber-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                <span className="text-lg">📄</span>
              </div>
              <span className="px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full">
                {form.status}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-amber-900 mb-2">{form.name}</h3>
            <p className="text-sm text-amber-600 mb-4">{form.description}</p>
            <button className="w-full bg-amber-600 text-white py-2 px-4 rounded-lg hover:bg-amber-700 transition-colors">
              Access Form
            </button>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-amber-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-amber-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-white border border-amber-300 text-amber-700 py-3 px-4 rounded-lg hover:bg-amber-100 transition-colors">
            View All Forms
          </button>
          <button className="bg-white border border-amber-300 text-amber-700 py-3 px-4 rounded-lg hover:bg-amber-100 transition-colors">
            Submit New Form
          </button>
          <button className="bg-white border border-amber-300 text-amber-700 py-3 px-4 rounded-lg hover:bg-amber-100 transition-colors">
            Form History
          </button>
        </div>
      </div>
    </div>
  )
}

export default FleetFormsPage
