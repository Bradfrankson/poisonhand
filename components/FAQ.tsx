'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQ = () => {
  const faqs = [
    {
      question: 'Is the first session really free?',
      answer: 'Yes, absolutely! It\'s a goals chat plus light pad work to build your personalized plan. No strings attached.'
    },
    {
      question: 'Where do sessions happen?',
      answer: 'We\'re Florida-based and location details are provided after booking. This can be at a partner gym or an agreed-upon private location that works best for you.'
    },
    {
      question: 'Do you train complete beginners?',
      answer: '100%! We meet you exactly where you are. Whether you\'ve never thrown a punch or you\'re looking to refine your technique, we\'ll create the right program for your level.'
    },
    {
      question: 'What do I need to bring?',
      answer: 'Just comfortable athletic shoes and water. If you have hand wraps and gloves, bring them, but we have loaners available for beginners.'
    },
    {
      question: 'How often should I train?',
      answer: 'Most students see great results with 2-3 sessions per week, but we can work with any schedule. Consistency matters more than frequency.'
    },
    {
      question: 'Do you offer group sessions?',
      answer: 'We specialize in 1-on-1 private training for the best results, but small group sessions (2-3 people) can be arranged for families or friends training together.'
    }
  ];

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-bebas text-5xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            Frequently Asked <span className="text-poison-red">Questions</span>
          </h2>
          <p className="text-xl text-gray-600">
            Got questions? We've got answers.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-white border-2 rounded-lg px-6">
                <AccordionTrigger className="text-left font-semibold text-lg hover:text-poison-red py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;