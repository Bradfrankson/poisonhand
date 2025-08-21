import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah M. — Orlando, FL',
      text: 'My daughter has been training for 6 months and her confidence has skyrocketed. The coach really knows how to work with kids.',
      rating: 5
    },
    {
      name: 'Mike R. — Tampa, FL',
      text: 'Lost 25 pounds and learned real boxing technique. The personalized approach made all the difference.',
      rating: 5
    },
    {
      name: 'Jennifer L. — Jacksonville, FL',
      text: 'Started at 45 with zero experience. Now I feel stronger and more confident than ever. Highly recommend!',
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-bebas text-5xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            What Our <span className="text-poison-red">Students</span> Say
          </h2>
          <p className="text-xl text-gray-600">
            Real results from real people who train with us.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 hover:border-poison-red transition-colors">
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-poison-gold fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>
                  <p className="font-semibold text-gray-900">
                    — {testimonial.name}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;