import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Smartphone, Settings, Palette, ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { mockData } from '../mock';

const Services = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#192b64] via-[#192b64]/95 to-[#192b64]/90 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            Our <span className="text-[#ff1e00]">Services</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Comprehensive software solutions tailored to drive your business forward
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-20">
          {mockData.services.map((service, index) => {
            const IconComponent = service.icon === 'Code' ? Code : 
                                 service.icon === 'Smartphone' ? Smartphone :
                                 service.icon === 'Settings' ? Settings : Palette;
            
            const isEven = index % 2 === 0;
            
            return (
              <div key={service.id} className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={!isEven ? 'lg:col-start-2' : ''}>
                  <div className="w-16 h-16 bg-gradient-to-br from-[#ff1e00] to-[#ff1e00]/80 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-[#ff1e00]/30">
                    <IconComponent size={36} className="text-white" />
                  </div>
                  <h2 className="text-4xl font-bold mb-4 text-[#192b64]">{service.title}</h2>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <CheckCircle size={20} className="text-[#ff1e00] flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Link to="/contact">
                    <Button className="bg-gradient-to-r from-[#ff1e00] to-[#ff1e00]/90 hover:from-[#ff1e00]/90 hover:to-[#ff1e00] text-white px-8 py-3 rounded-xl shadow-lg shadow-[#ff1e00]/30 transition-all duration-300 hover:scale-105">
                      Get Started <ArrowRight className="ml-2" size={18} />
                    </Button>
                  </Link>
                </div>
                
                <div className={!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <Card className="overflow-hidden border-0 shadow-2xl">
                    <img
                      src={index === 0 ? 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6' :
                           index === 1 ? 'https://images.unsplash.com/photo-1542831371-29b0f74f9713' :
                           index === 2 ? 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4' :
                           'https://images.unsplash.com/photo-1605379399642-870262d3d051'}
                      alt={service.title}
                      className="w-full h-96 object-cover"
                    />
                  </Card>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Our <span className="text-[#ff1e00]">Process</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A streamlined approach to deliver exceptional results
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', description: 'Understanding your requirements and business goals' },
              { step: '02', title: 'Planning', description: 'Creating detailed project roadmap and architecture' },
              { step: '03', title: 'Development', description: 'Building your solution with cutting-edge technologies' },
              { step: '04', title: 'Delivery', description: 'Testing, deployment, and ongoing support' }
            ].map((process, index) => (
              <Card key={index} className="relative overflow-hidden border-0 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-6">
                  <div className="text-6xl font-bold text-[#ff1e00]/20 mb-4">{process.step}</div>
                  <h3 className="text-xl font-bold mb-3 text-[#192b64]">{process.title}</h3>
                  <p className="text-gray-600">{process.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Ready to Transform Your <span className="text-[#ff1e00]">Business?</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Let's discuss your project and bring your ideas to life
          </p>
          <Link to="/contact">
            <Button className="bg-gradient-to-r from-[#ff1e00] to-[#ff1e00]/90 hover:from-[#ff1e00]/90 hover:to-[#ff1e00] text-white px-12 py-6 text-lg rounded-xl shadow-2xl shadow-[#ff1e00]/30 transition-all duration-300 hover:scale-105">
              Contact Us Now <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
