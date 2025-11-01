import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock, Globe } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { mockData } from '../mock';
import { useToast } from '../hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll get back to you within 24 hours.",
    });
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#192b64] via-[#192b64]/95 to-[#192b64]/90 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            Get in <span className="text-[#ff1e00]">Touch</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Let's discuss how we can help transform your business with innovative software solutions
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Let's Start a <span className="text-[#ff1e00]">Conversation</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Have a project in mind? We'd love to hear about it. Fill out the form or reach out through any of the channels below.
              </p>
              
              <div className="space-y-6">
                <Card className="border-0 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#ff1e00] to-[#ff1e00]/80 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#ff1e00]/30">
                      <MapPin size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#192b64] mb-1">Visit Us</h3>
                      <p className="text-gray-600">{mockData.company.location}</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-0 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#ff1e00] to-[#ff1e00]/80 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#ff1e00]/30">
                      <Phone size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#192b64] mb-1">Call Us</h3>
                      <p className="text-gray-600">{mockData.company.phone}</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-0 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#ff1e00] to-[#ff1e00]/80 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#ff1e00]/30">
                      <Mail size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#192b64] mb-1">Email Us</h3>
                      <p className="text-gray-600">{mockData.company.email}</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-0 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#ff1e00] to-[#ff1e00]/80 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#ff1e00]/30">
                      <Clock size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#192b64] mb-1">Business Hours</h3>
                      <p className="text-gray-600">Mon - Sat: 9:00 AM - 7:00 PM</p>
                      <p className="text-gray-600">Sunday: Closed</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
            
            {/* Contact Form */}
            <Card className="border-0 shadow-2xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-[#192b64]">Send us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-lg border-gray-300 focus:border-[#ff1e00] focus:ring-[#ff1e00]"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-3 rounded-lg border-gray-300 focus:border-[#ff1e00] focus:ring-[#ff1e00]"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-lg border-gray-300 focus:border-[#ff1e00] focus:ring-[#ff1e00]"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Subject *</label>
                    <Input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="What can we help you with?"
                      className="w-full px-4 py-3 rounded-lg border-gray-300 focus:border-[#ff1e00] focus:ring-[#ff1e00]"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us more about your project..."
                      className="w-full px-4 py-3 rounded-lg border-gray-300 focus:border-[#ff1e00] focus:ring-[#ff1e00]"
                    />
                  </div>
                  
                  <Button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#ff1e00] to-[#ff1e00]/90 hover:from-[#ff1e00]/90 hover:to-[#ff1e00] text-white py-6 text-lg rounded-xl shadow-lg shadow-[#ff1e00]/30 transition-all duration-300 hover:scale-105"
                  >
                    Send Message <Send className="ml-2" size={20} />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Find Us on <span className="text-[#ff1e00]">Map</span>
            </h2>
            <p className="text-gray-600">Located in the heart of Jabalpur, Madhya Pradesh</p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl h-96 bg-gray-200 flex items-center justify-center">
            <div className="text-center">
              <Globe size={48} className="text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Map integration placeholder</p>
              <p className="text-sm text-gray-400">Jabalpur, Madhya Pradesh</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
