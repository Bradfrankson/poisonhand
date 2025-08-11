'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Shield, Users } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-gray-900 min-h-screen flex items-center overflow-hidden">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700">
        <div className="absolute inset-0 hero-overlay"></div>
        {/* TODO: Replace with actual boxing action shot */}
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-40"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl">
          <h1 className="font-bebas text-6xl md:text-8xl lg:text-9xl font-bold text-white leading-none mb-6 tracking-tight">
            <span className="block">Private Boxing</span>
            <span className="block text-poison-red">Lessons.</span>
            <span className="block text-poison-gold">Real Results.</span>
          </h1>
          
          <p className="text-lg md:text-xl lg:text-2xl text-gray-200 mb-8 md:mb-12 max-w-2xl leading-relaxed">
            1-on-1 coaching for youth and adults. Florida-based.{' '}
            <span className="text-poison-gold font-semibold">First session is free.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-12 md:mb-16">
            <Button 
              size="lg" 
              className="bg-poison-red hover:bg-poison-red/90 text-white text-base md:text-lg px-6 md:px-8 py-3 md:py-4 font-semibold"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Book Free Session
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 text-base md:text-lg px-6 md:px-8 py-3 md:py-4 font-semibold"
              asChild
            >
              <a href="tel:3412479620">Call 341-247-9620</a>
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-2 md:gap-4 justify-center sm:justify-start">
            <Badge variant="secondary" className="bg-poison-gold text-black text-xs md:text-sm py-1.5 md:py-2 px-3 md:px-4 font-semibold">
              <Star className="w-4 h-4 mr-2" />
              First Session Free
            </Badge>
            <Badge variant="secondary" className="bg-white/90 text-gray-900 text-xs md:text-sm py-1.5 md:py-2 px-3 md:px-4 font-semibold">
              <Users className="w-4 h-4 mr-2" />
              All Ages Welcome
            </Badge>
            <Badge variant="secondary" className="bg-white/90 text-gray-900 text-xs md:text-sm py-1.5 md:py-2 px-3 md:px-4 font-semibold">
              <Shield className="w-4 h-4 mr-2" />
              Beginner Friendly
            </Badge>
          </div>
        </div>
      </div>

      {/* Diagonal Separator */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-white diagonal-separator"></div>
    </section>
  );
};

export default Hero;