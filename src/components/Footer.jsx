import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Mail, Phone, MapPin, Linkedin, Twitter, Github, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Code className="w-7 h-7 text-white" />
              </div>
              <span className="font-display text-2xl font-bold text-white">LCI Systems</span>
            </div>
            <p className="text-gray-300 text-sm mb-6 leading-relaxed">
              Transforming businesses through innovative technology solutions. Your success is our mission.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-cyan-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-cyan-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-cyan-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-cyan-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold mb-6 text-white text-lg">Services</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="hover:text-cyan-400 cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                Custom Development
              </li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                Cloud Solutions
              </li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                AI & Machine Learning
              </li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                IT Consulting
              </li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                Cybersecurity
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold mb-6 text-white text-lg">Company</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">
                <Link to="/about">About Us</Link>
              </li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Careers</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Blog</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Case Studies</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold mb-6 text-white text-lg">Contact Info</h4>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                <div>
                  <div>info@lcisystems.com</div>
                  <div>support@lcisystems.com</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                <div>+1 (555) 123-4567</div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                <div>
                  123 Tech Boulevard<br />
                  Silicon Valley, CA 94025
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; 2025 LCI Systems. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
