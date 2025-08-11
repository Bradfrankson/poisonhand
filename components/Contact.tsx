'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, MessageSquare, Mail } from 'lucide-react';
import { contactInfo } from '@/data/pricing';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    ageGroup: '',
    phone: '',
    email: '',
    preferredTimes: '',
    message: '',
    honeypot: '' // spam protection
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Honeypot spam protection
    if (formData.honeypot) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <section id="contact" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="border-2 border-green-500 bg-green-50">
              <CardContent className="p-12">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <h2 className="font-bebas text-4xl font-bold text-gray-900 mb-4 tracking-tight">
                  Thanks! We'll be in touch shortly.
                </h2>
                <p className="text-lg text-gray-700">
                  We'll text or call you shortly to confirm your free first session.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-bebas text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            Book Your <span className="text-poison-red">Free Session</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600">
            Ready to start your boxing journey? Let's connect.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="font-bebas text-2xl md:text-3xl tracking-tight">
                    Send Us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 md:p-6">
                  <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                    <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                      <div>
                        <Label htmlFor="name" className="text-sm md:text-base">Full Name *</Label>
                        <Input
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          className="mt-1 md:mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="ageGroup" className="text-sm md:text-base">Age Group *</Label>
                        <Select required value={formData.ageGroup} onValueChange={(value) => handleChange('ageGroup', value)}>
                          <SelectTrigger className="mt-1 md:mt-2">
                            <SelectValue placeholder="Select age group" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="youth-7-15">Youth (7-15)</SelectItem>
                            <SelectItem value="youth-16-20">Youth (16-20)</SelectItem>
                            <SelectItem value="adult-21-55">Adult (21-55)</SelectItem>
                            <SelectItem value="adult-56+">Adult (56+)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                      <div>
                        <Label htmlFor="phone" className="text-sm md:text-base">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          className="mt-1 md:mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-sm md:text-base">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          className="mt-1 md:mt-2"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="preferredTimes" className="text-sm md:text-base">Preferred Days/Times</Label>
                      <Input
                        id="preferredTimes"
                        placeholder="e.g., Weekday evenings, Saturday mornings"
                        value={formData.preferredTimes}
                        onChange={(e) => handleChange('preferredTimes', e.target.value)}
                        className="mt-1 md:mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-sm md:text-base">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your goals, experience level, or any questions..."
                        value={formData.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        className="mt-1 md:mt-2 min-h-[100px] md:min-h-[120px]"
                      />
                    </div>

                    {/* Honeypot field - hidden from users */}
                    <div className="hidden">
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.honeypot}
                        onChange={(e) => handleChange('honeypot', e.target.value)}
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-poison-red hover:bg-poison-red/90 text-white font-semibold py-2.5 md:py-3 text-base md:text-lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div>
              <Card className="border-2 mb-6">
                <CardHeader>
                  <CardTitle className="font-bebas text-2xl md:text-3xl tracking-tight">
                    Quick Contact
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 md:space-y-4 p-4 md:p-6">
                  <Button
                    className="w-full bg-poison-red hover:bg-poison-red/90 text-white font-semibold py-2.5 md:py-3 text-sm md:text-base"
                    asChild
                  >
                    <a href={`tel:${contactInfo.phone}`}>
                      <Phone className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                      Call Now
                    </a>
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="w-full border-2 border-poison-red text-poison-red hover:bg-poison-red hover:text-white font-semibold py-2.5 md:py-3 text-sm md:text-base"
                    asChild
                  >
                    <a href={`sms:${contactInfo.phone.replace(/-/g, '')}`}>
                      <MessageSquare className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                      Text Now
                    </a>
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="w-full border-2 font-semibold py-2.5 md:py-3 text-sm md:text-base"
                    asChild
                  >
                    <a href={`mailto:${contactInfo.email}`}>
                      <Mail className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                      Email Us
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <div className="text-center text-xs md:text-sm text-gray-600">
                <p className="font-semibold text-poison-red">Call or text:</p>
                <p className="font-bebas text-xl md:text-2xl text-gray-900">{contactInfo.phone}</p>
                <p className="mt-2">Available 7 days a week</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;