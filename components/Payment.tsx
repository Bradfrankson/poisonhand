'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Copy, Check } from 'lucide-react';
import { pricingData } from '@/data/pricing';
import { useToast } from '@/hooks/use-toast';

const Payment = () => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const paymentOptions = [
    { label: 'Drop-In (All Ages)', amount: pricingData.dropIn.price },
    { label: 'Youth 7-15 Monthly', amount: pricingData.youth[0].monthlyPrice },
    { label: 'Youth 16-20 Monthly', amount: pricingData.youth[1].monthlyPrice },
    { label: 'Adult 21-55 Monthly', amount: pricingData.adult[0].monthlyPrice },
    { label: 'Adult 56+ Monthly', amount: pricingData.adult[1].monthlyPrice },
  ];

  const handleCopyCashtag = async () => {
    try {
      await navigator.clipboard.writeText('$poisonhandsboxing');
      setCopied(true);
      toast({
        title: 'Cashtag copied!',
        description: '$poisonhandsboxing has been copied to your clipboard.',
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: 'Failed to copy',
        description: 'Please manually copy: $poisonhandsboxing',
        variant: 'destructive',
      });
    }
  };

  return (
    <section id="payment" className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-bebas text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            Pay Your <span className="text-poison-red">Session</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600">
            Cash App accepted now. Card payments coming soon.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-center font-bebas text-2xl md:text-3xl tracking-tight">
                Select Payment Amount
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-8">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 mb-6 md:mb-8">
                {paymentOptions.map((option) => (
                  <Button
                    key={option.label}
                    variant={selectedAmount === option.amount ? "default" : "outline"}
                    className={`h-auto py-3 md:py-4 px-2 md:px-3 flex flex-col text-center ${
                      selectedAmount === option.amount 
                        ? 'bg-poison-red hover:bg-poison-red/90' 
                        : 'hover:border-poison-red'
                    }`}
                    onClick={() => setSelectedAmount(option.amount)}
                  >
                    <span className="text-xs mb-1 leading-tight">{option.label}</span>
                    <span className="font-bebas text-lg md:text-xl">${option.amount}</span>
                  </Button>
                ))}
              </div>

              {selectedAmount && (
                <div className="text-center mb-6 md:mb-8">
                  <Badge className="bg-poison-gold text-black text-base md:text-lg py-2 px-4 md:px-6">
                    Selected: ${selectedAmount}
                  </Badge>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-poison-red hover:bg-poison-red/90 text-white font-semibold text-sm md:text-base"
                  disabled={!selectedAmount}
                  asChild={!!selectedAmount}
                >
                  {selectedAmount ? (
                    <a href="https://cash.app/$poisonhandsboxing" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                      Open Cash App
                    </a>
                  ) : (
                    <>
                      <ExternalLink className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                      Select Amount First
                    </>
                  )}
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-poison-red text-poison-red hover:bg-poison-red hover:text-white font-semibold text-sm md:text-base"
                  onClick={handleCopyCashtag}
                >
                  {copied ? (
                    <Check className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                  ) : (
                    <Copy className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                  )}
                  Copy Cashtag
                </Button>
              </div>

              <div className="mt-4 md:mt-6 text-center text-xs md:text-sm text-gray-600">
                <p>Enter the selected amount and your name in the Cash App note.</p>
                <p className="mt-2 font-semibold">Cards (Visa/Mastercard/Debit) available soon via secure checkout.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Payment;