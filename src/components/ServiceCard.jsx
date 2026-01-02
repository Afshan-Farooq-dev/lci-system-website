import React from 'react';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

const ServiceCard = ({ icon, title, description, features }) => {
  return (
    <div className="group relative rounded-3xl p-8 space-y-6 transition-all duration-500 hover:-translate-y-3 overflow-hidden">
      {/* Glassmorphism base */}
      <div className="absolute inset-0 glass"></div>
      
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Animated border gradient */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
           style={{
             background: 'linear-gradient(135deg, #06B6D4, #8B5CF6)',
             padding: '2px',
             WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
             WebkitMaskComposite: 'xor',
             maskComposite: 'exclude'
           }}>
      </div>
      
      <div className="relative z-10">
        {/* Icon with gradient background */}
        <div className="relative mb-6">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative w-20 h-20 bg-gradient-to-br from-cyan-100 to-purple-100 group-hover:from-cyan-500 group-hover:to-purple-600 rounded-2xl flex items-center justify-center text-cyan-600 group-hover:text-white transition-all duration-500 shadow-xl group-hover:scale-110 group-hover:rotate-6">
            {icon}
          </div>
          <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-purple-500 opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-300" />
        </div>
        
        {/* Title with gradient on hover */}
        <h3 className="font-display text-2xl font-bold text-gray-900 mb-4 group-hover:gradient-text transition-all duration-300">
          {title}
        </h3>
        
        {/* Description */}
        <p className="text-gray-600 leading-relaxed mb-6 group-hover:text-gray-700 transition-colors duration-300">
          {description}
        </p>
        
        {/* Features list */}
        <ul className="space-y-3 mb-8">
          {features.map((feature, i) => (
            <li key={i} className="flex items-center gap-3 text-sm text-gray-700 group-hover:translate-x-1 transition-transform duration-300"
                style={{ transitionDelay: `${i * 50}ms` }}>
              <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-white" />
              </div>
              <span className="group-hover:text-gray-900 font-medium transition-colors duration-300">{feature}</span>
            </li>
          ))}
        </ul>

        {/* Learn more button */}
        <div className="pt-6 border-t border-gray-200/50 group-hover:border-purple-200 transition-colors duration-300">
          <button className="flex items-center gap-3 text-transparent bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text font-bold text-sm group-hover:gap-4 transition-all duration-300">
            Learn More
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center group-hover:scale-125 transition-transform duration-300">
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
