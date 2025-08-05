import { useState } from 'react';
import { Rocket, ArrowRight, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useToast } from '@/hooks/use-toast';

interface NewsletterForm {
  email: string;
}

export function Footer() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<NewsletterForm>();
  const { toast } = useToast();

  const onSubmit = (data: NewsletterForm) => {
    console.log('Newsletter subscription:', data);
    toast({
      title: "Subscribed!",
      description: "Thank you for subscribing to our newsletter!",
    });
    reset();
  };

  return (
    <footer className="pt-20 pb-10 transition-all duration-300 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20 animate-pulse"></div>
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500/10 rounded-full animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}></div>
        <div className="absolute top-20 right-20 w-24 h-24 bg-purple-500/10 rounded-full animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}></div>
        <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-pink-500/10 rounded-full animate-bounce" style={{ animationDelay: '2s', animationDuration: '5s' }}></div>
        <div className="absolute bottom-10 right-1/3 w-28 h-28 bg-green-500/10 rounded-full animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '3.5s' }}></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-6 transform hover:scale-105 transition-all duration-300">
            <div className="text-3xl font-bold flex items-center group">
              <Rocket className="mr-2 group-hover:animate-spin transition-transform duration-500" />
              <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">TechRewa</span>
            </div>
            <p className="text-lg leading-relaxed">
              Leading digital marketing and IT company in Rewa, helping businesses grow through innovative technology solutions.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-12 shadow-lg hover:shadow-blue-500/50"
              >
                <Facebook className="text-white" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 bg-gradient-to-r from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-12 shadow-lg hover:shadow-blue-400/50"
                style={{ animationDelay: '0.1s' }}
              >
                <Twitter className="text-white" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 bg-gradient-to-r from-blue-700 to-blue-800 hover:from-blue-800 hover:to-blue-900 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-12 shadow-lg hover:shadow-blue-700/50"
                style={{ animationDelay: '0.2s' }}
              >
                <Linkedin className="text-white" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-12 shadow-lg hover:shadow-pink-500/50"
                style={{ animationDelay: '0.3s' }}
              >
                <Instagram className="text-white" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-6 transform hover:scale-105 transition-all duration-300">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">Our Services</h3>
            <ul className="space-y-3">
              {[
                'Digital Marketing',
                'Web Development', 
                'Mobile App Development',
                'Cloud Solutions',
                'IT Support'
              ].map((service) => (
                <li key={service}>
                  <a 
                    href="#" 
                    className="text-gray-700 hover:text-blue-500 hover:bg-blue-50 px-2 py-1 rounded-lg transition-all duration-300 flex items-center"
                  >
                    <ArrowRight className="mr-2 text-sm" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-6 transform hover:scale-105 transition-all duration-300">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Us', href: '#about' },
                { label: 'Portfolio', href: '#portfolio' },
                { label: 'Blog', href: '#' },
                { label: 'Career', href: '#' }
              ].map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="text-gray-700 hover:text-blue-500 hover:bg-blue-50 px-2 py-1 rounded-lg transition-all duration-300 flex items-center"
                    onClick={(e) => {
                      if (link.href.startsWith('#')) {
                        e.preventDefault();
                        const element = document.querySelector(link.href);
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      }
                    }}
                  >
                    <ArrowRight className="mr-2 text-sm" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6 transform hover:scale-105 transition-all duration-300">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">Stay Updated</h3>
            <p className="leading-relaxed">
              Subscribe to our newsletter for the latest tech trends and digital marketing insights.
            </p>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <input 
                {...register('email', { 
                  required: 'Email is required',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'Invalid email address'
                  }
                })}
                type="email" 
                placeholder="Your email address" 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500 transition-all duration-300 bg-white text-gray-900"
              />
              {errors.email && <p className="text-red-400 text-sm">{errors.email.message}</p>}
              <button 
                type="submit" 
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-lg transition-all duration-300 ripple flex items-center justify-center shadow-lg hover:shadow-blue-500/50 hover:scale-105"
              >
                Subscribe <ArrowRight className="ml-2" />
              </button>
            </form>
          </div>
        </div>

        {/* Animated Wave Background */}
        <div className="wave-bg"></div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-300 pt-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-glow">&copy; 2024 TechRewa Solutions Pvt. Ltd. All rights reserved.</p>
              <p className="text-sm mt-1 opacity-80">
                Rewa, Madhya Pradesh, India
              </p>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-700 hover:text-blue-500 hover:bg-blue-50 px-3 py-1 rounded-lg transition-all duration-300">Privacy Policy</a>
              <a href="#" className="text-gray-700 hover:text-blue-500 hover:bg-blue-50 px-3 py-1 rounded-lg transition-all duration-300">Terms of Service</a>
              <a href="#" className="text-gray-700 hover:text-blue-500 hover:bg-blue-50 px-3 py-1 rounded-lg transition-all duration-300">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
