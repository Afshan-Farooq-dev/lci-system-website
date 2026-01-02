import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const About = () => {
  const values = [
    { label: 'Quality', value: 98 },
    { label: 'Innovation', value: 95 },
    { label: 'Reliability', value: 99 },
    { label: 'Customer Satisfaction', value: 97 }
  ];

  const whyChooseUs = [
    {
      title: 'Proven Expertise',
      description: 'Over a decade of experience across diverse industries and technologies.'
    },
    {
      title: 'Agile Methodology',
      description: 'Fast, flexible development cycles that adapt to your evolving needs.'
    },
    {
      title: 'Customer-Centric',
      description: 'Your success is our priority. We build lasting partnerships, not just projects.'
    },
    {
      title: 'Innovation First',
      description: 'We stay ahead of the curve with the latest technologies and best practices.'
    }
  ];

  return (
    <div className="pt-16">
      <section className="relative h-96 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=600&fit=crop" 
          alt="Professional team working together"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40 flex items-center">
          <div className="max-w-7xl mx-auto px-6 text-white">
            <h1 className="font-display text-6xl font-bold mb-4">About LCI Systems</h1>
            <p className="text-xl max-w-2xl">Empowering businesses through innovative technology solutions since 2010</p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-200 rounded-full blur-3xl opacity-20"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-20"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-5xl font-bold mb-6 text-gray-900">
                Why Choose <span className="gradient-text">LCI Systems</span>
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                We're not just another IT company. We're your technology partner committed to driving innovation and delivering measurable results.
              </p>
              <div className="space-y-6">
                {whyChooseUs.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-cyan-100 to-purple-100 rounded-lg flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-cyan-600" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold mb-2 text-gray-900">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="border-2 border-gray-200 rounded-2xl p-8 bg-white shadow-xl">
                <h3 className="font-display text-2xl font-bold mb-6 text-gray-900">Our Values</h3>
                <div className="space-y-6">
                  {values.map((item, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold text-gray-900">{item.label}</span>
                        <span className="text-cyan-600 font-bold">{item.value}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full transition-all duration-1000"
                          style={{ width: `${item.value}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-5xl font-bold mb-4 text-gray-900">
              Meet Our <span className="gradient-text">Expert Team</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Passionate professionals dedicated to your success
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&h=500&fit=crop" 
                alt="Professional business team"
                className="w-full h-auto object-cover"
              />
            </div>
            <div>
              <h3 className="font-display text-3xl font-bold mb-6 text-gray-900">Leadership & Vision</h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our leadership team brings over 50 years of combined experience in technology, 
                business strategy, and innovation. We're committed to staying at the forefront 
                of technological advancement while maintaining a human-centered approach.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center text-cyan-600 font-bold text-xl">50+</div>
                  <div>
                    <div className="font-bold text-gray-900">Expert Developers</div>
                    <div className="text-sm text-gray-600">Certified professionals</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-xl">15+</div>
                  <div>
                    <div className="font-bold text-gray-900">Countries Served</div>
                    <div className="text-sm text-gray-600">Global reach</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-full h-48 mb-4 rounded-xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=300&fit=crop" 
                  alt="Chief Technology Officer"
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="font-display text-xl font-bold mb-1 text-gray-900">John Smith</h4>
              <p className="text-cyan-600 font-semibold mb-3">Chief Technology Officer</p>
              <p className="text-gray-600 text-sm">20+ years in software architecture and cloud solutions</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-full h-48 mb-4 rounded-xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop" 
                  alt="Head of Product"
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="font-display text-xl font-bold mb-1 text-gray-900">Sarah Johnson</h4>
              <p className="text-purple-600 font-semibold mb-3">Head of Product</p>
              <p className="text-gray-600 text-sm">Expert in UX/UI design and product strategy</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-full h-48 mb-4 rounded-xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=300&fit=crop" 
                  alt="Lead Developer"
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="font-display text-xl font-bold mb-1 text-gray-900">Michael Chen</h4>
              <p className="text-blue-600 font-semibold mb-3">Lead Developer</p>
              <p className="text-gray-600 text-sm">Full-stack expert with focus on scalable systems</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&h=500&fit=crop" 
                alt="Modern office workspace"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=700&h=500&fit=crop" 
                alt="Collaborative workspace"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
