import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Smartphone, Settings, Palette, CheckCircle, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { mockData } from '../mock';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#192b64] via-[#192b64]/95 to-[#192b64]/90 z-0"></div>
        <div 
          className="absolute inset-0 z-0 opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1461749280684-dccba630e2f6')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <Sparkles size={16} className="text-[#ff1e00]" />
                <span className="text-white text-sm font-medium">Leading Software Company in Jabalpur</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
                Innovative
                <span className="block text-[#ff1e00]">Software Solutions</span>
                for Tomorrow
              </h1>
              
              <p className="text-xl text-gray-200 leading-relaxed">
                Transform your business with cutting-edge web development, mobile apps, and custom software solutions.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="/contact">
                  <Button className="bg-[#ff1e00] hover:bg-[#ff1e00]/90 text-white px-8 py-6 text-lg rounded-xl shadow-2xl shadow-[#ff1e00]/30 hover:shadow-[#ff1e00]/50 transition-all duration-300 hover:scale-105">
                    Get Started <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
                <Link to="/projects">
                  <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#192b64] px-8 py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105">
                    View Projects
                  </Button>
                </Link>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
                {mockData.stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-[#ff1e00]">{stat.value}</div>
                    <div className="text-sm text-gray-300 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative hidden lg:block">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1605379399642-870262d3d051"
                  alt="Software Development"
                  className="rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#192b64] to-transparent rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Our <span className="text-[#ff1e00]">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive software solutions tailored to your business needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mockData.services.map((service) => {
              const IconComponent = service.icon === 'Code' ? Code : 
                                   service.icon === 'Smartphone' ? Smartphone :
                                   service.icon === 'Settings' ? Settings : Palette;
              
              return (
                <Card key={service.id} className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 bg-white">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#ff1e00] to-[#ff1e00]/80 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#ff1e00]/30">
                      <IconComponent size={28} className="text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-[#192b64]">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <Link to="/services" className="text-[#ff1e00] font-semibold inline-flex items-center hover:gap-2 transition-all">
                      Learn More <ArrowRight size={16} className="ml-1" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Featured <span className="text-[#ff1e00]">Projects</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Showcasing our latest work and success stories
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockData.projects.slice(0, 3).map((project) => (
              <Card key={project.id} className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-0">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#192b64] to-transparent opacity-60"></div>
                  <div className="absolute top-4 right-4 bg-[#ff1e00] text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {project.category}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-[#192b64]">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <span key={idx} className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/projects">
              <Button className="bg-gradient-to-r from-[#192b64] to-[#192b64]/90 hover:from-[#192b64]/90 hover:to-[#192b64] text-white px-8 py-6 text-lg rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                View All Projects <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#192b64] to-[#192b64]/90 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Why Choose <span className="text-[#ff1e00]">Crimsons System</span>
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                We deliver exceptional software solutions that drive business growth and digital transformation.
              </p>
              
              <div className="space-y-4">
                {[
                  'Expert team with 8+ years of experience',
                  'Cutting-edge technology stack',
                  'On-time project delivery',
                  'Dedicated support and maintenance',
                  'Competitive pricing',
                  'Client-focused approach'
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <CheckCircle size={24} className="text-[#ff1e00] flex-shrink-0" />
                    <span className="text-lg">{feature}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8">
                <Link to="/about">
                  <Button className="bg-[#ff1e00] hover:bg-[#ff1e00]/90 text-white px-8 py-6 text-lg rounded-xl shadow-xl shadow-[#ff1e00]/30 transition-all duration-300 hover:scale-105">
                    Learn More About Us <ArrowRight className="ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
                alt="Team Collaboration"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Ready to Start Your <span className="text-[#ff1e00]">Project?</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Let's discuss how we can help transform your ideas into reality
          </p>
          <Link to="/contact">
            <Button className="bg-gradient-to-r from-[#ff1e00] to-[#ff1e00]/90 hover:from-[#ff1e00]/90 hover:to-[#ff1e00] text-white px-12 py-6 text-lg rounded-xl shadow-2xl shadow-[#ff1e00]/30 hover:shadow-[#ff1e00]/50 transition-all duration-300 hover:scale-105">
              Contact Us Today <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
