'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check, Star } from 'lucide-react';
import { pricingData } from '@/data/pricing';

const Pricing = () => {
  return (
    <section id="pricing" className="py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-bebas text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            Sessions & <span className="text-poison-red">Pricing</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mb-6 md:mb-8">
            Simple rates. No contracts. <span className="text-poison-red font-semibold">First session is free.</span>
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          {/* Monthly Plans */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12">
            {[...pricingData.youth, ...pricingData.adult].map((plan) => (
              <Card key={plan.id} className={`border-2 transition-all duration-300 relative ${
                plan.popular 
                  ? 'border-poison-red shadow-lg scale-105' 
                  : 'border-gray-200 hover:border-poison-red hover:shadow-md'
              }`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-poison-gold text-black font-semibold px-3 py-1">
                      <Star className="w-3 h-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-4">
                  <CardTitle className="font-bebas text-xl md:text-2xl tracking-tight text-gray-900">
                    {plan.ageRange}
                  </CardTitle>
                  <div className="mt-4">
                    <div className="font-bebas text-3xl md:text-4xl font-bold text-poison-red">
                      ${plan.monthlyPrice}
                    </div>
                    <div className="text-sm text-gray-600">per month</div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-gray-600 mb-4 text-center">{plan.description}</p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center text-sm">
                      <Check className="w-4 h-4 text-poison-red mr-2 flex-shrink-0" />
                      <span>Personalized training plan</span>
                    </li>
                    <li className="flex items-center text-sm">
                      <Check className="w-4 h-4 text-poison-red mr-2 flex-shrink-0" />
                      <span>Progress tracking</span>
                    </li>
                    <li className="flex items-center text-sm">
                      <Check className="w-4 h-4 text-poison-red mr-2 flex-shrink-0" />
                      <span>Flexible scheduling</span>
                    </li>
                    <li className="flex items-center text-sm">
                      <Check className="w-4 h-4 text-poison-red mr-2 flex-shrink-0" />
                      <span>Equipment provided</span>
                    </li>
                  </ul>
                  <Button 
                    className={`w-full font-semibold ${
                      plan.popular
                        ? 'bg-poison-red hover:bg-poison-red/90 text-white'
                        : 'bg-gray-900 hover:bg-gray-800 text-white'
                    }`}
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Drop-In Sessions */}
          <div className="max-w-md mx-auto mb-8">
            <Card className="border-2 border-poison-gold bg-poison-gold/5">
              <CardHeader className="text-center pb-4">
                <Badge className="bg-poison-gold text-black mb-4 mx-auto">All Ages</Badge>
                <CardTitle className="font-bebas text-2xl md:text-3xl tracking-tight text-gray-900">
                  Drop-In Sessions
                </CardTitle>
                <div className="mt-4">
                  <div className="font-bebas text-3xl md:text-4xl font-bold text-poison-red">
                    ${pricingData.dropIn.price}
                  </div>
                  <div className="text-sm text-gray-600">per session</div>
                </div>
              </CardHeader>
              <CardContent className="pt-0 text-center">
                <p className="text-sm text-gray-600 mb-6">{pricingData.dropIn.description}</p>
                <Button 
                  className="w-full bg-poison-red hover:bg-poison-red/90 text-white font-semibold"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Book Drop-In
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Badge variant="secondary" className="bg-poison-red text-white text-base md:text-lg py-2 px-4 md:px-6 font-semibold mb-4">
              First session is free for everyone
            </Badge>
            <p className="text-gray-600 text-sm">
              Multi-session package discounts available - discuss during your consultation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;