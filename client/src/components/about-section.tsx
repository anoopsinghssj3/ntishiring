import { Rocket, Lightbulb } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-8">About TechRewa</h2>
            <p className="text-xl mb-6 leading-relaxed">
              We are Rewa's premier digital marketing and IT company, dedicated to helping businesses thrive in the digital age. 
              With over 5 years of experience, we've successfully transformed 200+ businesses across Madhya Pradesh.
            </p>
            <p className="text-lg mb-8 leading-relaxed">
              Our team of 25+ skilled professionals combines creativity with technical expertise to deliver solutions that drive real results. 
              From startups to established enterprises, we partner with businesses of all sizes to achieve their digital goals.
            </p>
            
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-500 mb-2">200+</div>
                <div className="text-lg">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-500 mb-2">25+</div>
                <div className="text-lg">Team Members</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-500 mb-2">5+</div>
                <div className="text-lg">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-500 mb-2">98%</div>
                <div className="text-lg">Client Satisfaction</div>
              </div>
            </div>

            <button className="btn-theme px-8 py-4 text-lg font-semibold rounded-lg ripple">
              Learn More About Us
            </button>
          </div>

          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="TechRewa Team Working" 
              className="rounded-2xl shadow-2xl"
            />
            
            {/* Floating Elements */}
            <div className="absolute -top-8 -right-8 w-24 h-24 glass rounded-2xl flex items-center justify-center animate-bounce">
              <Rocket className="text-3xl text-blue-500" />
            </div>
            <div className="absolute -bottom-8 -left-8 w-24 h-24 glass rounded-2xl flex items-center justify-center animate-bounce" style={{ animationDelay: '1s' }}>
              <Lightbulb className="text-3xl text-yellow-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
