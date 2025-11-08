import { ProcessStep } from '../types'

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Planning",
    description: "We dive deep into your project requirements, model architecture, and success metrics to create a tailored data strategy."
  },
  {
    number: "02",
    title: "Data Sourcing",
    description: "Strategic collection of diverse, representative data from verified sources while ensuring compliance and ethical standards."
  },
  {
    number: "03",
    title: "Precision Annotation",
    description: "Expert-led annotation using advanced tools and rigorous quality control protocols for maximum dataset accuracy."
  },
  {
    number: "04",
    title: "Quality Validation",
    description: "Multi-stage validation process including automated checks and human review to ensure data integrity and consistency."
  },
  {
    number: "05",
    title: "Delivery & Integration",
    description: "Seamless delivery in your preferred format with comprehensive documentation and ongoing support."
  }
]

export default function Process() {
  return (
    <section id="process" className="py-16 md:py-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-20">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm font-medium mb-6">
            Our Process
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            The Precision Data Pipeline
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto px-4">
            A meticulous 5-step methodology ensuring every dataset meets the highest standards of quality and reliability.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line - Hidden on mobile */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 to-cyan-500 transform -translate-x-1/2"></div>
          
          <div className="space-y-8 md:space-y-12">
            {steps.map((step: ProcessStep, index: number) => (
              <div 
                key={index} 
                className="flex flex-col items-center text-center lg:text-left lg:items-start lg:flex-row lg:even:flex-row-reverse"
              >
                {/* Content Card */}
                <div className="lg:w-1/2 mb-6 lg:mb-0 lg:px-8">
                  <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 sm:p-8 hover:border-emerald-500/30 transition-all duration-300 group">
                    <div className="flex flex-col sm:flex-row items-center mb-6">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-cyan-600 rounded-xl flex items-center justify-center text-white font-bold text-lg mb-4 sm:mb-0 sm:mr-4 group-hover:scale-110 transition-transform duration-300">
                        {step.number}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white text-center sm:text-left">{step.title}</h3>
                    </div>
                    <p className="text-slate-300 leading-relaxed text-center sm:text-left">{step.description}</p>
                  </div>
                </div>
                
                {/* Timeline Dot - Hidden on mobile */}
                <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-emerald-500 rounded-full border-4 border-slate-900 shadow-lg z-10"></div>
                
                {/* Spacer */}
                <div className="hidden lg:block lg:w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}