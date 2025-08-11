import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Target, Zap } from 'lucide-react';

const CoachBio = () => {
  return (
    <section id="coach" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-bebas text-5xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            Meet Your <span className="text-poison-red">Coach</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-2">
            <CardContent className="p-8 lg:p-12">
              <div className="flex flex-col lg:flex-row gap-8 items-center">
                <div className="w-48 h-48 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 flex-shrink-0">
                  {/* TODO: Replace with actual coach photo */}
                  <div className="text-center">
                    <div className="w-24 h-24 bg-poison-red/20 rounded-full mx-auto mb-2 flex items-center justify-center">
                      <Target className="w-12 h-12 text-poison-red" />
                    </div>
                    <span className="text-sm">Coach Photo</span>
                  </div>
                </div>
                
                <div className="flex-1 text-center lg:text-left">
                  {/* TODO: Replace with actual coach bio */}
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    With over 10 years of boxing experience and certified training credentials, 
                    I believe boxing is more than just throwing punches—it's about building confidence, 
                    discipline, and mental toughness. Every student gets a personalized approach 
                    because everyone's journey is different. Whether you're 7 or 70, 
                    we'll work together to unlock your potential safely and effectively.
                  </p>
                  
                  <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                    <Badge variant="secondary" className="bg-poison-red/10 text-poison-red border-poison-red">
                      <Shield className="w-4 h-4 mr-2" />
                      Safety-first
                    </Badge>
                    <Badge variant="secondary" className="bg-poison-red/10 text-poison-red border-poison-red">
                      <Target className="w-4 h-4 mr-2" />
                      Technique-focused
                    </Badge>
                    <Badge variant="secondary" className="bg-poison-red/10 text-poison-red border-poison-red">
                      <Zap className="w-4 h-4 mr-2" />
                      Conditioning built in
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CoachBio;