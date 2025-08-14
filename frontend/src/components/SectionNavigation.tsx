import React from 'react';
import { useSectionNavigation, SectionRef } from '../hooks/useScrollAnimation';
import { Instagram, Linkedin, Twitter } from 'lucide-react';

interface SectionNavigationProps {
  sections: SectionRef[];
}

const SectionNavigation: React.FC<SectionNavigationProps> = ({ sections }) => {
  const { activeSection, scrollProgress, scrollToSection } = useSectionNavigation(sections);

  const socialLinks = [
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' }
  ];

  return (
    <div className="fixed top-1/2 right-8 transform -translate-y-1/2 z-30 hidden lg:flex flex-col items-center space-y-8">
      
      {/* Section Navigation Dots */}
      <div className="flex flex-col items-center space-y-6">
        {sections.map((section, index) => {
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="group relative flex items-center focus:outline-none"
              aria-label={`Navigate to ${section.name} section`}
            >
              {/* Main Dot */}
              <div className={`w-3 h-3 rounded-full border-2 transition-all duration-500 ${
                isActive 
                  ? 'bg-white border-white scale-125 shadow-lg' 
                  : 'bg-transparent border-white/50 hover:border-white/80 hover:scale-110'
              }`}>
                {/* Active indicator inner dot */}
                {isActive && (
                  <div className="absolute inset-0 rounded-full bg-white animate-pulse" />
                )}
              </div>

              {/* Progress Ring for Active Section */}
              {isActive && (
                <svg 
                  className="absolute -inset-2 w-7 h-7" 
                  viewBox="0 0 28 28"
                >
                  <circle
                    cx="14"
                    cy="14"
                    r="12"
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="14"
                    cy="14"
                    r="12"
                    fill="none"
                    stroke="white"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeDasharray="75.4"
                    strokeDashoffset={75.4 - (scrollProgress * 75.4)}
                    className="transition-all duration-300"
                    style={{
                      transform: 'rotate(-90deg)',
                      transformOrigin: '14px 14px'
                    }}
                  />
                </svg>
              )}
              
              {/* Section Label - appears on hover */}
              <div className={`absolute right-8 px-4 py-2 bg-black/90 backdrop-blur-sm text-white text-sm tracking-[0.1em] font-light rounded-lg whitespace-nowrap transition-all duration-300 ${
                isActive
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0'
              }`}>
                <span>{section.name}</span>
                
                {/* Arrow pointing to dot */}
                <div className="absolute left-full top-1/2 transform -translate-y-1/2">
                  <div className="w-0 h-0 border-l-4 border-l-black/90 border-y-4 border-y-transparent" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
      
      {/* Connecting Line */}
      <div className="relative w-px h-24">
        {/* Background line */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/20 to-transparent" />
        
        {/* Progress line */}
        <div 
          className="absolute inset-x-0 top-0 bg-gradient-to-b from-white to-white/60 transition-all duration-300 ease-out"
          style={{ 
            height: `${Math.min(scrollProgress * 100, 100)}%` 
          }}
        />
      </div>
      
      {/* Social Links */}
      <div className="flex flex-col items-center space-y-4">
        {socialLinks.map((social, index) => {
          const Icon = social.icon;
          return (
            <a 
              key={social.label}
              href={social.href}
              className="group relative p-2 text-white/40 hover:text-white/80 transition-all duration-300 hover:scale-110"
              aria-label={social.label}
              style={{ 
                animationDelay: `${index * 0.1}s`
              }}
            >
              <Icon size={16} className="transition-transform duration-300 group-hover:rotate-12" />
              
              {/* Hover background */}
              <div className="absolute inset-0 bg-white/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
              
              {/* Tooltip */}
              <div className="absolute right-12 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-black/90 backdrop-blur-sm text-white text-xs tracking-wider rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                {social.label}
                <div className="absolute left-full top-1/2 transform -translate-y-1/2">
                  <div className="w-0 h-0 border-l-3 border-l-black/90 border-y-2 border-y-transparent" />
                </div>
              </div>
            </a>
          );
        })}
      </div>

      {/* Bottom Decorative Element */}
      <div className="flex flex-col items-center space-y-2">
        <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
        <div className="w-1 h-1 bg-white/40 rounded-full animate-pulse" />
      </div>

      {/* Scroll Progress Indicator */}
      <div className="absolute -left-4 top-0 bottom-0 w-px bg-white/10">
        <div 
          className="w-full bg-gradient-to-b from-white to-white/60 transition-all duration-300 ease-out"
          style={{ 
            height: `${Math.min(scrollProgress * 100, 100)}%` 
          }}
        />
      </div>
    </div>
  );
};

export default SectionNavigation;
