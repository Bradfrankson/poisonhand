import { Target, Dumbbell, Trophy, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Benefits = () => {
  const benefits = [
    {
      icon: Target,
      title: 'Hands-on Mitt Work',
      description: 'Real technique, footwork, and defense training. Master the fundamentals with personalized pad work sessions.'
    },
    {
      icon: Dumbbell,
      title: 'Strength & Conditioning',
      description: 'Safe fundamentals with age-appropriate training. Build power, endurance, and overall fitness.'
    },
    {
      icon: Trophy,
      title: 'Goal-based Plans',
      description: 'Whether it\'s weight loss, confidence building, or competition prep, we\'ll create your custom path to success.'
    },
    {
      icon: Clock,
      title: 'Flexible Schedule',
      description: 'Morning, evening, and weekend sessions available. Training that fits your busy lifestyle.'
    }
  ];

  return (
    <section id="training" className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-bebas text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            Why Choose <span className="text-poison-red">Private</span> Training?
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Get personalized attention and faster results with 1-on-1 coaching tailored to your goals and skill level.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="border-2 hover:border-poison-red transition-colors duration-300 group">
              <CardContent className="p-6 md:p-8 text-center">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-poison-red/10 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:bg-poison-red group-hover:text-white transition-colors duration-300">
                  <benefit.icon className="w-6 h-6 md:w-8 md:h-8 text-poison-red group-hover:text-white" />
                </div>
                <h3 className="font-bebas text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4 tracking-tight">
                  {benefit.title}
                </h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;