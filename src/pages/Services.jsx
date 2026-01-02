import React from 'react';
import ServiceCard from '../components/ServiceCard';
import { Code, Shield, Zap, Users } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Custom Software Development',
      description: 'Bespoke applications built with cutting-edge technologies to match your exact business requirements.',
      features: ['Web Applications', 'Mobile Apps', 'API Development']
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and migration services for modern, future-proof operations.',
      features: ['AWS/Azure/GCP', 'DevOps', 'Cloud Migration']
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'AI & Machine Learning',
      description: 'Intelligent automation and data-driven insights to revolutionize your workflows.',
      features: ['Predictive Analytics', 'Automation', 'NLP Solutions']
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'IT Consulting',
      description: 'Strategic technology guidance to align your IT infrastructure with business goals.',
      features: ['Digital Strategy', 'Tech Audits', 'Roadmap Planning']
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Cybersecurity',
      description: 'Comprehensive security solutions to protect your digital assets and customer data.',
      features: ['Penetration Testing', 'Security Audits', 'Compliance']
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Maintenance & Support',
      description: '24/7 technical support and ongoing maintenance to keep your systems running smoothly.',
      features: ['24/7 Support', 'System Updates', 'Performance Optimization']
    }
  ];

  return (
    <div className="pt-16">
      <section className="relative py-32 overflow-hidden bg-gradient-to-br from-indigo-600 to-purple-600">
        <div className="absolute inset-0 opacity-20" style={{backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzBoLTEydi0xMmgxMnYxMnoiLz48L2c+PC9nPjwvc3ZnPg==')"}}></div>
        <div className="max-w-7xl mx-auto px-6 text-white relative z-10">
          <h1 className="font-display text-6xl md:text-7xl font-bold mb-6">Our Services</h1>
          <p className="text-xl md:text-2xl max-w-2xl opacity-95">Comprehensive technology solutions designed to accelerate your business growth</p>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-display text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Our <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive technology solutions tailored to drive your business forward
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-5xl font-bold mb-4 text-gray-900">
              Success <span className="gradient-text">Stories</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real results from real clients across industries
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&h=500&fit=crop" 
                alt="E-commerce success story"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="inline-block px-3 py-1 bg-cyan-500 rounded-full text-xs font-bold mb-3">E-COMMERCE</div>
                <h3 className="font-display text-2xl font-bold mb-2">300% Revenue Growth</h3>
                <p className="text-sm opacity-90 mb-4">Transformed online retail platform serving 10M+ users</p>
                <div className="flex gap-4 text-sm">
                  <div>
                    <div className="font-bold text-2xl">300%</div>
                    <div className="opacity-75">Revenue Up</div>
                  </div>
                  <div>
                    <div className="font-bold text-2xl">10M+</div>
                    <div className="opacity-75">Active Users</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
              <img 
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&h=500&fit=crop" 
                alt="Healthcare technology"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="inline-block px-3 py-1 bg-purple-500 rounded-full text-xs font-bold mb-3">HEALTHCARE</div>
                <h3 className="font-display text-2xl font-bold mb-2">Patient Care Revolution</h3>
                <p className="text-sm opacity-90 mb-4">AI-powered platform improving patient outcomes</p>
                <div className="flex gap-4 text-sm">
                  <div>
                    <div className="font-bold text-2xl">50K+</div>
                    <div className="opacity-75">Patients</div>
                  </div>
                  <div>
                    <div className="font-bold text-2xl">95%</div>
                    <div className="opacity-75">Satisfaction</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gradient-to-br from-cyan-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-5xl font-bold mb-4 text-gray-900">
              Our <span className="gradient-text">Process</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A proven methodology for delivering exceptional results
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4 shadow-lg">1</div>
              <h3 className="font-display text-xl font-bold mb-2 text-gray-900">Discovery</h3>
              <p className="text-gray-600 text-sm">Understanding your needs and goals</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4 shadow-lg">2</div>
              <h3 className="font-display text-xl font-bold mb-2 text-gray-900">Planning</h3>
              <p className="text-gray-600 text-sm">Strategic roadmap creation</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4 shadow-lg">3</div>
              <h3 className="font-display text-xl font-bold mb-2 text-gray-900">Development</h3>
              <p className="text-gray-600 text-sm">Agile execution and iteration</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4 shadow-lg">4</div>
              <h3 className="font-display text-xl font-bold mb-2 text-gray-900">Launch</h3>
              <p className="text-gray-600 text-sm">Deployment and ongoing support</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
