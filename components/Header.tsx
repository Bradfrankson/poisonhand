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
            <a href="#" className="flex items-center gap-2 md:gap-3" aria-label="Poison Hands Boxing Academy Home">
              {/* Inline logo: boxing gloves + venom droplet */}
              <svg
                width="36"
                height="36"
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="shrink-0 text-poison-red"
              >
                {/* Left glove */}
                <path
                  d="M22 18c-5 0-9 4-9 9v5c0 3 2 5 5 5h6v6c0 2 1 3 3 3h3v-8c0-3-1-6-3-8l-1-1c3-1 5-4 5-7 0-2-1-4-3-4h-6z"
                  fill="currentColor"
                />
                {/* Right glove */}
                <path
                  d="M42 18c5 0 9 4 9 9v5c0 3-2 5-5 5h-6v6c0 2-1 3-3 3h-3v-8c0-3 1-6 3-8l1-1c-3-1-5-4-5-7 0-2 1-4 3-4h6z"
                  fill="currentColor"
                />
                {/* Cuffs */}
                <rect x="17" y="37" width="10" height="6" rx="2" fill="currentColor" />
                <rect x="37" y="37" width="10" height="6" rx="2" fill="currentColor" />
                {/* Venom droplet */}
                <path
                  d="M32 12c3 5 6 8 6 12a6 6 0 1 1-12 0c0-4 3-7 6-12z"
                  fill="#F5B700"
                />
              </svg>
              <div className="font-bebas text-lg md:text-xl font-bold tracking-tight">
                <span className="text-poison-black">POISON</span>
                <span className="text-poison-red ml-1">HANDS</span>
              </div>
            </a>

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