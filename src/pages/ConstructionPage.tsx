const ConstructionPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-12 max-w-md">
        {/* Construction Icon */}
        <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">🚧</span>
        </div>
        
        {/* Title */}
        <h2 className="text-2xl font-bold text-amber-900 mb-4">Page Under Construction</h2>
        
        {/* Description */}
        <p className="text-amber-700 mb-6">
          This feature is currently being developed. We're working hard to bring you the best brewing management experience.
        </p>
        
        {/* Features Coming Soon */}
        <div className="bg-amber-50 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-amber-900 mb-2">Coming Soon:</h3>
          <ul className="text-sm text-amber-700 space-y-1">
            <li>• Advanced analytics and reporting</li>
            <li>• Real-time notifications</li>
            <li>• Mobile app integration</li>
            <li>• API connectivity</li>
          </ul>
        </div>
        
        {/* Back Button */}
        <button 
          onClick={() => window.history.back()}
          className="bg-amber-600 text-white px-6 py-2 rounded-lg hover:bg-amber-700 transition-colors"
        >
          Go Back
        </button>
      </div>
    </div>
  )
}

export default ConstructionPage
