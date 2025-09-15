
interface SidebarProps {
  currentPage: string
  onNavigate: (page: string) => void
  isOpen: boolean
  onClose: () => void
  onLogout: () => void
}

const Sidebar = ({ currentPage, onNavigate, isOpen, onClose, onLogout }: SidebarProps) => {

  const navigationItems = [
    { id: 'overview', label: 'EDI Portal', icon: '🏢' },
    { id: 'hr', label: 'Human Resources', icon: '👥' },
    { id: 'fleet', label: 'Fleet Management', icon: '🚗' },
    { id: 'fleet-forms', label: 'Fleet Forms', icon: '📝', parent: 'fleet' },
    { id: 'updated-registration', label: 'Updated Registration', icon: '📋', parent: 'fleet' },
    { id: 'vehicle-repairs', label: 'Vehicle Repairs', icon: '🔧', parent: 'fleet' },
    { id: 'vehicle-accident', label: 'Accident Claims', icon: '🚨', parent: 'fleet' },
    { id: 'sales', label: 'Sales', icon: '💰' }
  ]

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full w-64 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-amber-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center">
              <img 
                src="/emperador.jpg" 
                alt="Emperador Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-lg font-bold text-amber-900">Emperador</h1>
              <p className="text-xs text-amber-600">Distillers, Inc.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-amber-600 hover:text-amber-800"
          >
            ✕
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {navigationItems.map((item) => {
            const isSubItem = item.parent
            const isActive = currentPage === item.id
            const isParentActive = item.parent && currentPage.startsWith(item.parent)
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id)
                  onClose()
                }}
                className={`w-full flex items-center space-x-3 p-3 text-left rounded-lg transition-colors ${
                  isActive
                    ? 'bg-amber-100 text-amber-900 font-medium'
                    : isParentActive
                    ? 'text-amber-800 hover:bg-amber-50'
                    : 'text-amber-700 hover:bg-amber-50'
                } ${isSubItem ? 'ml-6 text-sm' : ''}`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Logout Button */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-amber-200">
          <button
            onClick={() => {
              onLogout()
              onClose()
            }}
            className="w-full flex items-center space-x-3 p-3 text-left text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <span className="text-lg">🚪</span>
            <span className="font-medium">Logout</span>
          </button>
          <div className="text-xs text-amber-600 text-center mt-2">
            © 2024 Emperador Distillers, Inc.
          </div>
        </div>
      </div>
    </>
  )
}

export default Sidebar
