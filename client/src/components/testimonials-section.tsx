import { useState, useEffect } from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Sharma',
    position: 'CEO, Sharma Industries',
    content: 'TechRewa transformed our online presence completely. Our website traffic increased by 300% and sales doubled within 6 months. Their team is incredibly professional and results-driven.',
    initials: 'RS',
    color: 'from-blue-500 to-purple-500'
  },
  {
    name: 'Priya Gupta',
    position: 'Founder, Urban Lifestyle',
    content: 'The mobile app they developed for our business has been a game-changer. User engagement is up 250% and our customer retention has improved significantly. Highly recommended!',
    initials: 'PG',
    color: 'from-green-500 to-teal-500'
  },
  {
    name: 'Amit Kumar',
    position: 'Director, Tech Solutions',
    content: 'Outstanding digital marketing strategy! Our social media following grew from 500 to 50,000 in just 8 months. The ROI on our marketing spend has been exceptional.',
    initials: 'AK',
    color: 'from-purple-500 to-pink-500'
  }
];

export function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Client Success Stories</h2>
          <p className="text-xl max-w-3xl mx-auto">
            Hear from our satisfied clients about their transformation journey
          </p>
        </div>

        <div className="carousel-container">
          <div 
            className="carousel-track"
            style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
          >
            {testimonials.map((testimonial, index) => (
              <div key={index} className="carousel-slide px-4">
                <div className="max-w-4xl mx-auto text-center">
                  <div className="glass rounded-3xl p-12">
                    <Quote className="text-6xl text-blue-500 mb-6 mx-auto" />
                    <p className="text-2xl mb-8 leading-relaxed">
                      "{testimonial.content}"
                    </p>
                    <div className="flex items-center justify-center space-x-4">
                      <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${testimonial.color} flex items-center justify-center text-white font-bold text-xl`}>
                        {testimonial.initials}
                      </div>
                      <div className="text-left">
                        <h4 className="text-xl font-bold">{testimonial.name}</h4>
                        <p className="text-gray-600">{testimonial.position}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial Navigation */}
        <div className="flex justify-center mt-8 space-x-4">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`w-4 h-4 rounded-full transition-all duration-300 ${
                currentTestimonial === index 
                  ? 'bg-blue-500' 
                  : 'bg-gray-300 hover:bg-blue-500'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
