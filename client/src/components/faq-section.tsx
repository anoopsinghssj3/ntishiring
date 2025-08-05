import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    id: 'faq1',
    question: 'How long does it take to develop a website?',
    answer: 'The timeline depends on the complexity and requirements of your project. A basic website typically takes 2-4 weeks, while complex e-commerce or custom applications may take 6-12 weeks. We provide detailed timelines during our initial consultation.'
  },
  {
    id: 'faq2',
    question: 'What digital marketing services do you offer?',
    answer: 'We offer comprehensive digital marketing services including SEO, Google Ads, social media marketing, content marketing, email marketing, and analytics. Our strategies are customized based on your business goals and target audience.'
  },
  {
    id: 'faq3',
    question: 'Do you provide ongoing support and maintenance?',
    answer: 'Yes! We provide 24/7 technical support and maintenance services. Our support packages include regular updates, security monitoring, backup services, and technical assistance to ensure your digital assets run smoothly.'
  },
  {
    id: 'faq4',
    question: 'What makes TechRewa different from other agencies?',
    answer: 'Our local expertise in Rewa market, combined with global best practices, sets us apart. We offer personalized service, transparent communication, and focus on delivering measurable ROI. Our team\'s diverse skill set allows us to be your one-stop solution for all digital needs.'
  },
  {
    id: 'faq5',
    question: 'Can you help with mobile app development?',
    answer: 'Absolutely! We develop native and cross-platform mobile applications for iOS and Android. From concept to deployment, we handle the entire app development lifecycle including UI/UX design, development, testing, and App Store/Play Store submission.'
  }
];

export function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Frequently Asked Questions</h2>
          <p className="text-xl max-w-3xl mx-auto">
            Get answers to common questions about our services and processes
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq) => (
            <div key={faq.id} className="glass rounded-2xl overflow-hidden">
              <button 
                className="w-full p-6 text-left flex justify-between items-center hover:bg-black/5 transition-all duration-300"
                onClick={() => toggleFAQ(faq.id)}
              >
                <span className="text-xl font-semibold">{faq.question}</span>
                <ChevronDown 
                  className={`text-xl transition-transform duration-300 ${
                    openFAQ === faq.id ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  openFAQ === faq.id ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="p-6 pt-0">
                  <p className="text-lg leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
