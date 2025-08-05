import { Megaphone, Code, Smartphone, Cloud, BarChart3, Shield } from 'lucide-react';

const services = [
  {
    icon: Megaphone,
    color: 'text-blue-500',
    title: 'Digital Marketing',
    description: 'SEO, SEM, social media marketing, and content strategy to boost your online presence',
    features: ['Search Engine Optimization', 'Social Media Management', 'Content Marketing', 'PPC Advertising']
  },
  {
    icon: Code,
    color: 'text-green-500',
    title: 'Web Development',
    description: 'Custom websites, e-commerce platforms, and web applications built with modern technologies',
    features: ['Responsive Design', 'E-commerce Solutions', 'CMS Development', 'API Integration']
  },
  {
    icon: Smartphone,
    color: 'text-purple-500',
    title: 'Software Development',
    description: 'Custom software solutions, mobile apps, and enterprise applications',
    features: ['Mobile App Development', 'Desktop Applications', 'Custom Software', 'System Integration']
  },
  {
    icon: Cloud,
    color: 'text-orange-500',
    title: 'Cloud Solutions',
    description: 'Cloud migration, hosting, and infrastructure management services',
    features: ['Cloud Migration', 'Infrastructure Setup', 'Data Backup', 'Security Management']
  },
  {
    icon: BarChart3,
    color: 'text-red-500',
    title: 'Analytics & Insights',
    description: 'Data analytics, business intelligence, and performance tracking',
    features: ['Google Analytics Setup', 'Performance Tracking', 'Business Intelligence', 'Custom Reports']
  },
  {
    icon: Shield,
    color: 'text-teal-500',
    title: 'IT Support',
    description: '24/7 technical support, maintenance, and IT consultation services',
    features: ['24/7 Support', 'System Maintenance', 'Security Audits', 'IT Consultation']
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Our Services</h2>
          <p className="text-xl max-w-3xl mx-auto">
            Comprehensive digital solutions to accelerate your business growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="card-3d glass rounded-2xl p-8 text-center hover:shadow-2xl transition-all duration-300"
            >
              <div className={`text-5xl mb-6 ${service.color}`}>
                <service.icon className="mx-auto" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <ul className="text-left space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="btn-theme w-full py-3 rounded-lg ripple">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
