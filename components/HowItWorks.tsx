import { Card, CardContent } from '@/components/ui/card';
import { Calendar, MessageSquare, Target, TrendingUp } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: Calendar,
      title: 'Book Your Free Session',
      description: 'Use the form below or call us directly to schedule your complimentary first session.'
    },
    {
      icon: MessageSquare,
      title: 'Goals Chat & Assessment',
      description: 'Quick conversation about your objectives plus a basic movement assessment.'
    },
    {
      icon: Target,
      title: 'Personalized Plan',
      description: 'Get a customized training plan and schedule that fits your lifestyle and goals.'
    },
    {
      icon: TrendingUp,
      title: 'Train & Level Up',
      description: 'Start training, track your progress, and watch yourself improve week by week.'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-bebas text-5xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            How It <span className="text-poison-red">Works</span>
          </h2>
          <p className="text-xl text-gray-600">
            Getting started is simple. Here's your path to boxing success.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="border-2 hover:border-poison-red transition-colors duration-300 h-full">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-poison-red rounded-full flex items-center justify-center mx-auto mb-6">
                      <step.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute -top-4 left-4 w-8 h-8 bg-poison-gold rounded-full flex items-center justify-center font-bebas text-lg font-bold text-black">
                      {index + 1}
                    </div>
                    <h3 className="font-bebas text-2xl font-bold text-gray-900 mb-4 tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;