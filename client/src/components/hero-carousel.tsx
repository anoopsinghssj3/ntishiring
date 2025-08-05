import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080',
    title: 'Leading Digital Innovation',
    subtitle: 'Transform your business with cutting-edge digital marketing and IT solutions in Rewa',
    alignment: 'left'
  },
  {
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080',
    title: 'Expert Web Development',
    subtitle: 'Custom websites and applications built with the latest technologies',
    alignment: 'right'
  },
  {
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080',
    title: 'Future-Ready Solutions',
    subtitle: 'Cloud computing, AI integration, and next-generation technology services',
    alignment: 'center'
  }
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section id="home" className="min-h-screen relative overflow-hidden">
      <div className="carousel-container h-screen">
        <div 
          className="carousel-track h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="carousel-slide relative flex items-center justify-center">
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
              <div className={`absolute inset-0 ${
                slide.alignment === 'left' ? 'bg-gradient-to-r from-black/70 to-transparent' :
                slide.alignment === 'right' ? 'bg-gradient-to-l from-blue-900/70 to-transparent' :
                'bg-gradient-to-t from-purple-900/70 to-transparent'
              }`} />
              
              <div className={`relative z-10 container mx-auto px-6 text-white ${
                slide.alignment === 'right' ? 'text-right' : 
                slide.alignment === 'center' ? 'text-center' : 'text-left'
              }`}>
                <div className={`max-w-2xl ${
                  slide.alignment === 'right' ? 'ml-auto' :
                  slide.alignment === 'center' ? 'mx-auto max-w-3xl' : ''
                }`}>
                  <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slideUp">
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl mb-8 animate-slideUp">
                    {slide.subtitle}
                  </p>
                  <div className={`flex flex-col sm:flex-row gap-4 animate-slideUp ${
                    slide.alignment === 'right' ? 'justify-end' :
                    slide.alignment === 'center' ? 'justify-center' : ''
                  }`}>
                    <button className="btn-theme px-8 py-4 text-lg font-semibold rounded-lg ripple">
                      Get Started
                    </button>
                    <button className="border-2 border-white px-8 py-4 text-lg font-semibold rounded-lg hover:bg-white hover:text-black transition-all duration-300">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Carousel Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-4 h-4 rounded-full transition-all duration-300 ${
              currentSlide === index ? 'bg-white' : 'bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 animate-bounce">
        <ChevronDown className="text-white text-2xl" />
      </div>
    </section>
  );
}
