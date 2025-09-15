import { useState } from 'react'
import LoginPage from './pages/LoginPage'
import Sidebar from './components/Sidebar'
import OverviewPage from './pages/OverviewPage'
import HRPage from './pages/HRPage'
import FleetServicesPage from './pages/FleetServicesPage'
import FleetFormsPage from './pages/FleetFormsPage'
import UpdatedRegistrationPage from './pages/UpdatedRegistrationPage'
import VehicleRepairsPage from './pages/VehicleRepairsPage'
import VehicleAccidentPage from './pages/VehicleAccidentPage'
import SalesPage from './pages/SalesPage'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentPage, setCurrentPage] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogin = () => {
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
  }

  const handleNavigate = (page: string) => {
    setCurrentPage(page)
  }

  const handleSidebarClose = () => {
    setSidebarOpen(false)
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'overview':
        return <OverviewPage />
      case 'hr':
        return <HRPage />
      case 'fleet':
        return <FleetServicesPage onNavigate={handleNavigate} />
      case 'fleet-forms':
        return <FleetFormsPage />
      case 'updated-registration':
        return <UpdatedRegistrationPage />
      case 'vehicle-repairs':
        return <VehicleRepairsPage />
      case 'vehicle-accident':
        return <VehicleAccidentPage />
      case 'sales':
        return <SalesPage />
      default:
        return <OverviewPage />
    }
  }

  return (
    <>
      {isAuthenticated ? (
        <div className="flex h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
          <Sidebar 
            currentPage={currentPage} 
            onNavigate={handleNavigate} 
            isOpen={sidebarOpen}
            onClose={handleSidebarClose}
            onLogout={handleLogout}
          />
          <div className="flex-1 overflow-y-auto">
            {/* Mobile Header */}
            <div className="lg:hidden bg-white shadow-sm border-b border-amber-200 p-4 flex items-center justify-between">
              <button
                onClick={() => setSidebarOpen(true)}
                className="text-amber-600 hover:text-amber-800"
              >
                ☰
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center">
                  <img 
                    src="/emperador.jpg" 
                    alt="Emperador Logo" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-semibold text-amber-900">Emperador</span>
              </div>
              <div className="w-8"></div> {/* Spacer for centering */}
            </div>
            <div className="p-6">
              {renderPage()}
            </div>
          </div>
        </div>
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </>
  )
}

export default App
