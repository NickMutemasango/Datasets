export default function Hero() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          Premium Datasets
          <br />
          <span className="text-emerald-600">for AI</span>
        </h1>
        
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          High-quality, curated datasets that power machine learning models with unprecedented accuracy.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
          >
            Start Your Project
          </a>
          <a
            href="#services"
            className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:border-emerald-600 hover:text-emerald-600 transition-colors"
          >
            View Services
          </a>
        </div>
      </div>
    </section>
  )
}