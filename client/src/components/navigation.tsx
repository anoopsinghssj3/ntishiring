import { useState } from 'react';
import { Rocket, Menu, X } from 'lucide-react';

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="fixed w-full z-40 px-6 py-4 transition-all duration-300">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold flex items-center">
          <Rocket className="mr-2" />
          TechRewa
        </div>
        
        <div className="hidden md:flex space-x-4">
          <button onClick={() => scrollToSection('home')} className="px-4 py-2 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300">Home</button>
          <button onClick={() => scrollToSection('services')} className="px-4 py-2 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300">Services</button>
          <button onClick={() => scrollToSection('portfolio')} className="px-4 py-2 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300">Portfolio</button>
          <button onClick={() => scrollToSection('about')} className="px-4 py-2 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300">About</button>
          <button onClick={() => scrollToSection('contact')} className="px-4 py-2 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300">Contact</button>
        </div>
        
        <button 
          className="md:hidden text-2xl"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
      
      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white shadow-lg transform transition-all duration-300 ${
        mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`}>
        <div className="container mx-auto py-4 px-6 space-y-4">
          <button onClick={() => scrollToSection('home')} className="block w-full text-left px-4 py-2 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300">Home</button>
          <button onClick={() => scrollToSection('services')} className="block w-full text-left px-4 py-2 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300">Services</button>
          <button onClick={() => scrollToSection('portfolio')} className="block w-full text-left px-4 py-2 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300">Portfolio</button>
          <button onClick={() => scrollToSection('about')} className="block w-full text-left px-4 py-2 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300">About</button>
          <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-2 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300">Contact</button>
        </div>
      </div>
    </nav>
  );
}
