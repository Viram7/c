import React from 'react';
import { Atom, Layers, Box, Server, Code2, Coffee, Database, HardDrive, Cloud, Container, Smartphone, Zap } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { mockData } from '../mock';

const Technologies = () => {
  const getIconComponent = (iconName) => {
    const icons = {
      Atom, Layers, Box, Server, Code2, Coffee, Database, HardDrive, Cloud, Container, Smartphone, Zap
    };
    return icons[iconName] || Code2;
  };

  const groupedTech = mockData.technologies.reduce((acc, tech) => {
    if (!acc[tech.category]) {
      acc[tech.category] = [];
    }
    acc[tech.category].push(tech);
    return acc;
  }, {});

  const categoryColors = {
    'Frontend': 'from-blue-500 to-blue-600',
    'Backend': 'from-green-500 to-green-600',
    'Database': 'from-purple-500 to-purple-600',
    'Cloud': 'from-orange-500 to-orange-600',
    'DevOps': 'from-red-500 to-red-600',
    'Mobile': 'from-pink-500 to-pink-600'
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#192b64] via-[#192b64]/95 to-[#192b64]/90 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            Our <span className="text-[#ff1e00]">Technologies</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Cutting-edge technology stack powering innovative solutions
          </p>
        </div>
      </section>

      {/* Technologies by Category */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          {Object.entries(groupedTech).map(([category, techs]) => (
            <div key={category}>
              <div className="flex items-center mb-8">
                <div className="flex-grow h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                <h2 className="text-3xl font-bold mx-6">
                  <span className="text-[#192b64]">{category}</span>
                  <span className="text-[#ff1e00]"> Technologies</span>
                </h2>
                <div className="flex-grow h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {techs.map((tech, index) => {
                  const IconComponent = getIconComponent(tech.icon);
                  return (
                    <Card key={index} className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 bg-white cursor-pointer">
                      <CardContent className="p-6 text-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#ff1e00] to-[#ff1e00]/80 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#ff1e00]/30">
                          <IconComponent size={32} className="text-white" />
                        </div>
                        <h3 className="text-lg font-bold text-[#192b64] group-hover:text-[#ff1e00] transition-colors">{tech.name}</h3>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Full-Stack <span className="text-[#ff1e00]">Expertise</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From frontend to backend, we master the entire technology stack
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Layers size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-[#192b64]">Frontend</h3>
                <p className="text-gray-600 mb-4">Modern, responsive user interfaces built with React, Angular, and Vue.js</p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Responsive Design</li>
                  <li>• Progressive Web Apps</li>
                  <li>• Single Page Applications</li>
                  <li>• Modern UI Frameworks</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="border-0 hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Server size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-[#192b64]">Backend</h3>
                <p className="text-gray-600 mb-4">Robust server-side solutions with Node.js, Python, and Java</p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• RESTful APIs</li>
                  <li>• Microservices Architecture</li>
                  <li>• Real-time Applications</li>
                  <li>• Scalable Infrastructure</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="border-0 hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Database size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-[#192b64]">Database</h3>
                <p className="text-gray-600 mb-4">Efficient data management with SQL and NoSQL databases</p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Data Modeling</li>
                  <li>• Query Optimization</li>
                  <li>• Replication & Scaling</li>
                  <li>• Backup & Recovery</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Our Tech Stack */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Why Our <span className="text-[#ff1e00]">Tech Stack</span> Matters
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#ff1e00]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap size={24} className="text-[#ff1e00]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-[#192b64]">High Performance</h3>
                    <p className="text-gray-600">Optimized solutions that deliver lightning-fast performance and excellent user experience.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#ff1e00]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Server size={24} className="text-[#ff1e00]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-[#192b64]">Scalability</h3>
                    <p className="text-gray-600">Technologies that grow with your business, handling increased traffic and data seamlessly.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#ff1e00]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Cloud size={24} className="text-[#ff1e00]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-[#192b64]">Future-Ready</h3>
                    <p className="text-gray-600">Latest frameworks and tools ensuring your application stays modern and maintainable.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1610563166150-b34df4f3bcd6"
                alt="Technology"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Technologies;
