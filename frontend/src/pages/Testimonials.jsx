import React from 'react';
import { Star } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { mockData } from '../mock';

const Testimonials = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#192b64] via-[#192b64]/95 to-[#192b64]/90 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            Client <span className="text-[#ff1e00]">Testimonials</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it - hear what our clients have to say
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockData.testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 bg-white">
                <CardContent className="p-8">
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={20} className="fill-[#ff1e00] text-[#ff1e00]" />
                    ))}
                  </div>
                  
                  {/* Content */}
                  <p className="text-gray-600 text-lg mb-6 leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                  
                  {/* Client Info */}
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-[#ff1e00]"
                    />
                    <div>
                      <div className="font-bold text-[#192b64]">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.position}</div>
                      <div className="text-sm text-[#ff1e00] font-semibold">{testimonial.company}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#192b64] to-[#192b64]/90 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Trusted by <span className="text-[#ff1e00]">Businesses</span> Nationwide
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {mockData.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-[#ff1e00] mb-2">{stat.value}</div>
                <div className="text-lg text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Review */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <Card className="border-0 shadow-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1517048676732-d65bc937f952"
                  alt="Featured Client"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#192b64]/80 to-transparent"></div>
              </div>
              <CardContent className="p-12 flex flex-col justify-center">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={24} className="fill-[#ff1e00] text-[#ff1e00]" />
                  ))}
                </div>
                
                <h3 className="text-3xl font-bold mb-4 text-[#192b64]">Outstanding Partnership</h3>
                
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  "Working with Crimsons System has been a game-changer for our business. They not only delivered a cutting-edge solution but also provided invaluable insights throughout the development process. Their commitment to quality and client satisfaction is unmatched."
                </p>
                
                <div className="pt-6 border-t border-gray-200">
                  <div className="font-bold text-xl text-[#192b64]">Suresh Reddy</div>
                  <div className="text-[#ff1e00] font-semibold">Managing Director</div>
                  <div className="text-gray-600">Tech Innovations Pvt Ltd</div>
                </div>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      {/* Client Logos Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Trusted By Leading <span className="text-[#ff1e00]">Companies</span>
          </h2>
          <p className="text-gray-600 mb-12">We're proud to work with innovative businesses across industries</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {['TechVision', 'HealthCare Plus', 'RetailMart', 'FinanceHub', 'EduTech Pro', 'LogiTrack', 'FoodieApp', 'TravelGo'].map((company, index) => (
              <div key={index} className="flex items-center justify-center p-8 bg-gray-50 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300">
                <span className="text-xl font-bold text-gray-400 hover:text-[#192b64] transition-colors">{company}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
