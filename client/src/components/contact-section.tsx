import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useToast } from '@/hooks/use-toast';

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export function ContactSection() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactForm>();
  const { toast } = useToast();

  const onSubmit = (data: ContactForm) => {
    console.log('Contact form submitted:', data);
    
    // Create WhatsApp message
    const whatsappMessage = `*New Contact Form Submission*%0A%0A*Name:* ${data.name}%0A*Email:* ${data.email}%0A*Phone:* ${data.phone || 'Not provided'}%0A*Service:* ${data.service || 'Not specified'}%0A*Message:* ${data.message}`;
    const whatsappUrl = `https://wa.me/919876543210?text=${whatsappMessage}`;
    
    // Create email content
    const emailSubject = `New Contact Form Submission from ${data.name}`;
    const emailBody = `Name: ${data.name}%0AEmail: ${data.email}%0APhone: ${data.phone || 'Not provided'}%0AService: ${data.service || 'Not specified'}%0AMessage: ${data.message}`;
    const emailUrl = `mailto:info@techrewa.com?subject=${emailSubject}&body=${emailBody}`;
    
    // Open both WhatsApp and email
    window.open(whatsappUrl, '_blank');
    setTimeout(() => {
      window.open(emailUrl, '_blank');
    }, 1000);
    
    toast({
      title: "Message Sent!",
      description: "Your message has been sent via WhatsApp and Email. We will get back to you soon.",
    });
    reset();
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url(https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080)' 
        }}
      />
      <div className="absolute inset-0 bg-black/70" />
      
      <div className="relative z-10 container mx-auto px-6 text-white">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Get In Touch</h2>
          <p className="text-xl max-w-3xl mx-auto">
            Ready to transform your business? Let's discuss your project and create something amazing together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="glass rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input 
                    {...register('name', { required: 'Name is required' })}
                    type="text" 
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-white/50 transition-all duration-300" 
                    placeholder="Your Name" 
                  />
                  {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <input 
                    {...register('email', { 
                      required: 'Email is required',
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    type="email" 
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-white/50 transition-all duration-300" 
                    placeholder="your@email.com" 
                  />
                  {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone Number</label>
                <input 
                  {...register('phone')}
                  type="tel" 
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-white/50 transition-all duration-300" 
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Service Interested In</label>
                <select 
                  {...register('service')}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-white/50 transition-all duration-300"
                >
                  <option value="">Select a Service</option>
                  <option value="web-development">Web Development</option>
                  <option value="digital-marketing">Digital Marketing</option>
                  <option value="mobile-app">Mobile App Development</option>
                  <option value="cloud-solutions">Cloud Solutions</option>
                  <option value="it-support">IT Support</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Project Details</label>
                <textarea 
                  {...register('message', { required: 'Message is required' })}
                  rows={4} 
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-white/50 transition-all duration-300" 
                  placeholder="Tell us about your project requirements..."
                />
                {errors.message && <p className="text-red-400 text-sm mt-1">{errors.message.message}</p>}
              </div>
              <button 
                type="submit" 
                className="w-full bg-blue-500 hover:bg-blue-600 px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300 ripple flex items-center justify-center"
              >
                Send Message <Mail className="ml-2" />
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="glass rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-xl" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Office Address</h4>
                    <p className="text-white/80">
                      Rewa, Madhya Pradesh, India
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="text-xl" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Call Us</h4>
                    <p className="text-white/80">
                      +91 XXXXX XXXXX
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="text-xl" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Email Us</h4>
                    <p className="text-white/80">
                      info@techrewa.com
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="text-xl" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Business Hours</h4>
                    <p className="text-white/80">
                      Mon - Sat: 9:00 AM - 6:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <a 
                href="https://wa.me/919876543210" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-green-500 hover:bg-green-600 px-6 py-4 rounded-lg transition-all duration-300 ripple"
              >
                <MessageSquare className="text-xl" />
                <span className="font-semibold">WhatsApp</span>
              </a>
              <a 
                href="mailto:info@techrewa.com" 
                className="flex items-center justify-center space-x-2 bg-red-500 hover:bg-red-600 px-6 py-4 rounded-lg transition-all duration-300 ripple"
              >
                <Mail className="text-xl" />
                <span className="font-semibold">Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
