import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Target, Award, Heart, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { mockData } from '../mock';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To deliver innovative software solutions that empower businesses to achieve their digital transformation goals.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in every project, ensuring high-quality deliverables and exceptional client satisfaction.'
    },
    {
      icon: Heart,
      title: 'Client-Focused',
      description: 'Your success is our priority. We build lasting relationships through transparency, communication, and dedication.'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Our talented team works collaboratively to bring creative solutions and technical expertise to every challenge.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#192b64] via-[#192b64]/95 to-[#192b64]/90 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            About <span className="text-[#ff1e00]">Crimsons System</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Leading software company in Jabalpur, Madhya Pradesh, committed to delivering cutting-edge solutions since 2016.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Our <span className="text-[#ff1e00]">Story</span>
              </h2>
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>
                  Founded in 2016, Crimsons System began with a simple vision: to bridge the gap between businesses and technology. What started as a small team of passionate developers has grown into a leading software company serving clients across India.
                </p>
                <p>
                  Based in Jabalpur, Madhya Pradesh, we've successfully delivered over 150 projects, ranging from simple websites to complex enterprise applications. Our commitment to quality and innovation has earned us the trust of 120+ satisfied clients.
                </p>
                <p>
                  Today, with a team of 25+ skilled professionals, we continue to push boundaries in web development, mobile applications, custom software, and UI/UX design. Our goal is to help businesses leverage technology for growth and success.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5"
                alt="Our Team"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#ff1e00] text-white p-6 rounded-xl shadow-xl">
                <div className="text-3xl font-bold">8+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Our <span className="text-[#ff1e00]">Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 bg-white">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#ff1e00] to-[#ff1e00]/80 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#ff1e00]/30">
                      <IconComponent size={32} className="text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-[#192b64]">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Meet Our <span className="text-[#ff1e00]">Team</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Talented professionals dedicated to your success
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {mockData.teamMembers.map((member) => (
              <Card key={member.id} className="text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#192b64] to-transparent opacity-60"></div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-1 text-[#192b64]">{member.name}</h3>
                  <p className="text-[#ff1e00] font-semibold mb-3">{member.position}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#192b64] to-[#192b64]/90 text-white">
        <div className="max-w-7xl mx-auto">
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

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Join Us on Our <span className="text-[#ff1e00]">Journey</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Let's create something amazing together
          </p>
          <Link to="/contact">
            <Button className="bg-gradient-to-r from-[#ff1e00] to-[#ff1e00]/90 hover:from-[#ff1e00]/90 hover:to-[#ff1e00] text-white px-12 py-6 text-lg rounded-xl shadow-2xl shadow-[#ff1e00]/30 transition-all duration-300 hover:scale-105">
              Get in Touch <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
