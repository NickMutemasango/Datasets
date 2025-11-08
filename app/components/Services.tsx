const services = [
  {
    title: "Computer Vision",
    description: "Image and video datasets with precise annotations for object detection, segmentation, and recognition.",
    features: ["Object Detection", "Image Segmentation", "Facial Recognition", "Medical Imaging"]
  },
  {
    title: "Natural Language",
    description: "Text corpora and linguistic datasets for NLP applications and language model training.",
    features: ["Text Classification", "Sentiment Analysis", "Chatbot Training", "Translation"]
  },
  {
    title: "Audio Data",
    description: "Clean, labeled audio datasets for speech recognition and sound analysis systems.",
    features: ["Speech Recognition", "Audio Classification", "Voice Cloning", "Sound Events"]
  },
  {
    title: "Custom Solutions",
    description: "Tailored datasets built to your specific requirements and domain expertise.",
    features: ["Domain-specific Data", "Custom Annotation", "Quality Assurance", "Ongoing Support"]
  }
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-gray-600">
            Comprehensive dataset solutions for all AI domains
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:border-emerald-200 transition-colors">
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-700">
                    <svg className="w-4 h-4 text-emerald-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}