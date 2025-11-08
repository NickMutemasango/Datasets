export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">N</span>
              </div>
              <span className="text-xl font-bold">NexusData AI</span>
            </div>
            <p className="text-gray-400 mt-2">
              Premium datasets for machine learning
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
              LinkedIn
            </a>
            <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
              Twitter
            </a>
            <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
              GitHub
            </a>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>© 2024 NexusData AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}