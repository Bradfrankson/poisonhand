'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#' },
    { label: 'Training', href: '#training' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Coach', href: '#coach' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <>
      {/* Top Strip */}
      <div className="bg-poison-black text-white py-2 text-center text-xs md:text-sm">
        <div className="container mx-auto px-4 flex justify-center items-center gap-6">
          <a href="tel:3412479620" className="hover:text-poison-gold transition-colors flex items-center gap-1 md:gap-2">
            <Phone className="w-3 h-3 md:w-4 md:h-4" />
            Call: 341-247-9620
          </a>
          <span className="text-poison-gold hidden sm:inline">Cash App: $poisonhandsboxing</span>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img 
                src="/Poison Hands Boxing Academy Logo 2.png" 
                alt="Poison Hands Boxing Academy Logo" 
                className="h-10 md:h-12 w-auto"
              />
              <div className="font-bebas text-lg md:text-xl font-bold tracking-tight">
                <span className="text-poison-black">POISON</span>
                <span className="text-poison-red ml-1">HANDS</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-gray-700 hover:text-poison-red transition-colors font-medium"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Button 
                className="bg-poison-red hover:bg-poison-red/90 text-white font-semibold px-4 md:px-6 text-sm md:text-base"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Book Free Session
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-1.5 md:p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-5 h-5 md:w-6 md:h-6" /> : <Menu className="w-5 h-5 md:w-6 md:h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t">
            <nav className="container mx-auto px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block text-gray-700 hover:text-poison-red transition-colors font-medium py-1.5 text-sm md:text-base"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 border-t">
                <Button 
                  className="w-full bg-poison-red hover:bg-poison-red/90 text-white font-semibold text-sm md:text-base py-2.5"
                  onClick={() => {
                    setIsMenuOpen(false);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Book Free Session
                </Button>
                <div className="mt-3 flex gap-3">
                  <a href="tel:3412479620" className="flex-1">
                    <Button variant="outline" className="w-full text-sm py-2">Call Now</Button>
                  </a>
                  <a href="sms:3412479620" className="flex-1">
                    <Button variant="outline" className="w-full text-sm py-2">Text Now</Button>
                  </a>
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;