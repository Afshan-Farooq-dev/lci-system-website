import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Shield, Zap, Star, TrendingUp, Users, Award, CheckCircle } from 'lucide-react';

const Home = () => {
  return (
    <div className="pt-16">
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
        <div className="absolute inset-0">
          <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute top-0 -right-4 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 fade-in-up">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-indigo-100 shadow-sm mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                  </span>
                  <span className="text-sm font-semibold text-gray-700">Next-Gen Technology Solutions</span>
                </div>
                <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-bold leading-none mb-6 text-gray-900 tracking-tight">
                  Transform Your
                  <br />
                  <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">Digital Future</span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-2xl">
                  We build cutting-edge software solutions that empower businesses to scale, innovate, and dominate their markets.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 delay-200">
                <Link
                  to="/contact"
                  className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold text-lg inline-flex items-center justify-center gap-2 hover:shadow-2xl hover:shadow-indigo-500/50 transition-all duration-300 hover:-translate-y-0.5"
                >
                  Start Your Project
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/services"
                  className="px-8 py-4 bg-white/80 backdrop-blur-sm text-gray-900 rounded-xl font-semibold text-lg border border-gray-200 hover:border-indigo-200 hover:bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg inline-flex items-center justify-center"
                >
                  Explore Services
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-8 delay-300">
                <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/80 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="font-display font-bold text-5xl bg-gradient-to-br from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">50+</div>
                  <div className="text-gray-600 text-sm font-medium">Projects Delivered</div>
                </div>
                <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/80 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="font-display font-bold text-5xl bg-gradient-to-br from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">99%</div>
                  <div className="text-gray-600 text-sm font-medium">Client Satisfaction</div>
                </div>
                <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/80 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="font-display font-bold text-5xl bg-gradient-to-br from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">24/7</div>
                  <div className="text-gray-600 text-sm font-medium">Support Available</div>
                </div>
              </div>
            </div>

            <div className="relative delay-400 hidden lg:block">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur-2xl opacity-20"></div>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20 bg-white/50 backdrop-blur-sm">
                  <img 
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop&q=80" 
                    alt="Team collaboration"
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl shadow-lg">
                          <Code className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="text-xs text-gray-600 font-medium mb-1">Custom Development</div>
                          <div className="font-display font-bold text-lg text-gray-900">Enterprise Solutions</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-display text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Why Businesses <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Trust Us</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Delivering excellence through innovation, expertise, and dedication
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 hover:border-indigo-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=450&fit=crop&q=80" 
                  alt="Expert team"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display text-2xl font-bold mb-3 text-gray-900">Expert Team</h3>
                <p className="text-gray-600 leading-relaxed">Certified professionals with 10+ years of industry experience</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 hover:border-indigo-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=450&fit=crop&q=80" 
                  alt="Data analytics"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display text-2xl font-bold mb-3 text-gray-900">Data-Driven</h3>
                <p className="text-gray-600 leading-relaxed">Actionable insights from advanced analytics and AI</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 hover:border-indigo-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=450&fit=crop&q=80" 
                  alt="24/7 support"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display text-2xl font-bold mb-3 text-gray-900">24/7 Support</h3>
                <p className="text-gray-600 leading-relaxed">Round-the-clock assistance whenever you need it</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-gradient-to-br from-gray-50 to-indigo-50/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-display text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Cutting-Edge <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Technology</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powered by the latest tools and frameworks
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur-2xl opacity-10"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20">
                <img 
                  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop&q=80" 
                  alt="Modern programming"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
            <div className="space-y-8 order-1 lg:order-2">
              <div className="flex items-start gap-6 group">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 transition-transform duration-300">01</div>
                <div>
                  <h3 className="font-display text-2xl font-bold mb-3 text-gray-900 group-hover:text-indigo-600 transition-colors">Modern Frameworks</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">React, Vue, Angular, Node.js - we master them all for scalable solutions</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 transition-transform duration-300">02</div>
                <div>
                  <h3 className="font-display text-2xl font-bold mb-3 text-gray-900 group-hover:text-purple-600 transition-colors">Cloud Infrastructure</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">AWS, Azure, GCP - enterprise-grade cloud solutions</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 transition-transform duration-300">03</div>
                <div>
                  <h3 className="font-display text-2xl font-bold mb-3 text-gray-900 group-hover:text-cyan-600 transition-colors">AI & Machine Learning</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">TensorFlow, PyTorch - intelligent automation and insights</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzBoLTEydi0xMmgxMnYxMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl md:text-2xl mb-12 opacity-95 leading-relaxed">
              Join hundreds of satisfied clients who have revolutionized their operations with our cutting-edge solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/contact"
                className="group px-10 py-5 bg-white text-indigo-600 rounded-xl font-bold text-lg inline-flex items-center justify-center gap-3 hover:bg-gray-50 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                Start Your Project Today
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="px-10 py-5 bg-white/10 backdrop-blur-sm text-white rounded-xl font-bold text-lg border-2 border-white/30 hover:bg-white/20 transition-all duration-300 hover:-translate-y-1 inline-flex items-center justify-center"
              >
                Explore All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
