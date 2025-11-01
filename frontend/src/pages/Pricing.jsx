import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { mockData } from '../mock';
import { Link } from 'react-router-dom';
import { useToast } from '../hooks/use-toast';

const Pricing = () => {
  const { toast } = useToast();
  const [billingCycle, setBillingCycle] = useState('one-time');

  const handleSelectPlan = (planName) => {
    toast({
      title: "Plan Selected!",
      description: `You've selected the ${planName} plan. Our team will contact you shortly.`,
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#192b64] via-[#192b64]/95 to-[#192b64]/90 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            Simple, Transparent <span className="text-[#ff1e00]">Pricing</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Choose the perfect plan for your business needs
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {mockData.pricing.map((plan) => (
              <Card 
                key={plan.id} 
                className={`relative overflow-hidden transition-all duration-300 border-0 ${
                  plan.highlighted 
                    ? 'shadow-2xl scale-105 bg-gradient-to-br from-[#192b64] to-[#192b64]/90 text-white' 
                    : 'hover:shadow-2xl hover:-translate-y-2 bg-white'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute top-0 right-0 bg-[#ff1e00] text-white px-4 py-1 text-sm font-semibold">
                    POPULAR
                  </div>
                )}
                
                <CardContent className="p-8">
                  <h3 className={`text-2xl font-bold mb-2 ${
                    plan.highlighted ? 'text-white' : 'text-[#192b64]'
                  }`}>
                    {plan.name}
                  </h3>
                  
                  <p className={`mb-6 ${
                    plan.highlighted ? 'text-gray-200' : 'text-gray-600'
                  }`}>
                    {plan.description}
                  </p>
                  
                  <div className="mb-6">
                    <div className={`text-5xl font-bold mb-2 ${
                      plan.highlighted ? 'text-[#ff1e00]' : 'text-[#192b64]'
                    }`}>
                      {plan.price}
                    </div>
                    <div className={plan.highlighted ? 'text-gray-300' : 'text-gray-500'}>
                      {plan.period === 'one-time' ? 'One-time payment' : 'Contact for quote'}
                    </div>
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check size={20} className={`flex-shrink-0 mt-0.5 ${
                          plan.highlighted ? 'text-[#ff1e00]' : 'text-[#ff1e00]'
                        }`} />
                        <span className={plan.highlighted ? 'text-gray-200' : 'text-gray-600'}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    onClick={() => handleSelectPlan(plan.name)}
                    className={`w-full py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105 ${
                      plan.highlighted 
                        ? 'bg-[#ff1e00] hover:bg-[#ff1e00]/90 text-white shadow-xl shadow-[#ff1e00]/30' 
                        : 'bg-gradient-to-r from-[#192b64] to-[#192b64]/90 hover:from-[#192b64]/90 hover:to-[#192b64] text-white shadow-lg'
                    }`}
                  >
                    {plan.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              What's <span className="text-[#ff1e00]">Included?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              All plans include essential features to ensure your success
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Modern Design', description: 'Beautiful, responsive interfaces that work on all devices' },
              { title: 'SEO Optimized', description: 'Built-in SEO best practices for better search rankings' },
              { title: 'Fast Performance', description: 'Optimized code for lightning-fast load times' },
              { title: 'Secure & Reliable', description: 'Industry-standard security measures and best practices' },
              { title: 'Regular Updates', description: 'Continuous improvements and feature additions' },
              { title: 'Technical Support', description: 'Dedicated support team to help you succeed' }
            ].map((feature, index) => (
              <Card key={index} className="border-0 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#ff1e00] to-[#ff1e00]/80 rounded-lg flex items-center justify-center mb-4 shadow-lg shadow-[#ff1e00]/30">
                    <Check size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-[#192b64]">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Frequently Asked <span className="text-[#ff1e00]">Questions</span>
            </h2>
          </div>
          
          <div className="space-y-6">
            {[
              {
                question: 'What payment methods do you accept?',
                answer: 'We accept bank transfers, UPI, credit/debit cards, and can provide invoices for company payments.'
              },
              {
                question: 'Can I upgrade my plan later?',
                answer: 'Yes! You can upgrade your plan at any time. Contact our team to discuss upgrade options.'
              },
              {
                question: 'Do you offer custom solutions?',
                answer: 'Absolutely! Our Enterprise plan is fully customizable. Contact us to discuss your specific requirements.'
              },
              {
                question: 'What is included in support?',
                answer: 'Support includes bug fixes, technical assistance, and guidance. The duration varies by plan.'
              }
            ].map((faq, index) => (
              <Card key={index} className="border-0 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-2 text-[#192b64]">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#192b64] to-[#192b64]/90 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Still Have <span className="text-[#ff1e00]">Questions?</span>
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Our team is here to help you choose the right plan
          </p>
          <Link to="/contact">
            <Button className="bg-[#ff1e00] hover:bg-[#ff1e00]/90 text-white px-12 py-6 text-lg rounded-xl shadow-2xl shadow-[#ff1e00]/30 transition-all duration-300 hover:scale-105">
              Contact Sales Team
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
