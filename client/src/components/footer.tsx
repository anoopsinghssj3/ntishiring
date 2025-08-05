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
    <footer className="pt-20 pb-10 transition-all duration-300">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="text-3xl font-bold flex items-center">
              <Rocket className="mr-2" />
              TechRewa
            </div>
            <p className="text-lg leading-relaxed">
              Leading digital marketing and IT company in Rewa, helping businesses grow through innovative technology solutions.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-12 h-12 bg-blue-500 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Facebook className="text-white" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 bg-blue-400 hover:bg-blue-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Twitter className="text-white" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 bg-blue-700 hover:bg-blue-800 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Linkedin className="text-white" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 bg-pink-500 hover:bg-pink-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Instagram className="text-white" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our Services</h3>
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
                    className="hover:text-blue-500 transition-colors duration-300 flex items-center"
                  >
                    <ArrowRight className="mr-2 text-sm" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Quick Links</h3>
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
                    className="hover:text-blue-500 transition-colors duration-300 flex items-center"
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
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Stay Updated</h3>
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
                className="w-full bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-all duration-300 ripple flex items-center justify-center"
              >
                Subscribe <ArrowRight className="ml-2" />
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-300 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p>&copy; 2024 TechRewa Solutions Pvt. Ltd. All rights reserved.</p>
              <p className="text-sm mt-1">
                Registered Office: 123 Tech Park, Civil Lines, Rewa, Madhya Pradesh 486001
              </p>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-blue-500 transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-blue-500 transition-colors duration-300">Terms of Service</a>
              <a href="#" className="hover:text-blue-500 transition-colors duration-300">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
