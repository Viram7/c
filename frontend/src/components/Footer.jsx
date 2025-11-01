import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { mockData } from '../mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-[#192b64] to-[#192b64]/90 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#ff1e00] to-[#ff1e00]/80 rounded-lg"></div>
              <span className="text-xl font-bold">
                <span className="text-[#ff1e00]">Crimsons</span> System
              </span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {mockData.company.description}
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#ff1e00] flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#ff1e00] flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#ff1e00] flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#ff1e00] flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#ff1e00]">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Home</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">About Us</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Services</Link></li>
              <li><Link to="/projects" className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">Projects</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#ff1e00]">Services</h3>
            <ul className="space-y-2">
              {mockData.services.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <Link to="/services" className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#ff1e00]">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-[#ff1e00] mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">{mockData.company.location}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-[#ff1e00] flex-shrink-0" />
                <a href={`tel:${mockData.company.phone}`} className="text-gray-300 text-sm hover:text-white transition-colors">
                  {mockData.company.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-[#ff1e00] flex-shrink-0" />
                <a href={`mailto:${mockData.company.email}`} className="text-gray-300 text-sm hover:text-white transition-colors">
                  {mockData.company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            © {currentYear} <span className="text-[#ff1e00] font-semibold">Crimsons System</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
