import React from 'react';
import { useScrollAnimation, useParallax } from '../../hooks/useScrollAnimation';
import { Sparkles, Circle, Diamond } from 'lucide-react';

const WhatWeBelieveSection: React.FC = () => {
  const { elementRef: sectionRef, isVisible } = useScrollAnimation({ 
    threshold: 0.2, 
    rootMargin: '0px 0px -10% 0px' 
  });

  const { elementRef: imageRef, offsetY } = useParallax(0.2);
  const { elementRef: textRef, offsetY: textOffsetY } = useParallax(-0.1);

  const principles = [
    {
      icon: Circle,
      title: 'Timeless',
      description: 'We create designs that transcend trends, focusing on enduring beauty and quality that improves with age.',
      accent: 'bg-cream-300'
    },
    {
      icon: Sparkles,
      title: 'Tranquil',
      description: 'Every space should be a sanctuary. We prioritize calm, balance, and harmony in all our designs.',
      accent: 'bg-gray-300'
    },
    {
      icon: Diamond,
      title: 'Personal',
      description: 'No two clients are alike, and neither should their spaces be. We celebrate individuality through design.',
      accent: 'bg-black'
    }
  ];

  return (
    <section 
      ref={sectionRef}
      data-section="what-we-believe"
      className="relative py-32 lg:py-40 overflow-hidden"
    >
      {/* Background with Geometric Patterns */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream-50 via-cream-100/50 to-white">
        {/* Geometric Background Elements */}
        <div className="absolute top-0 right-0 w-[40%] h-full">
          <div className="absolute top-20 right-20 w-96 h-96 bg-cream-200/20 rounded-full blur-3xl animate-pulse" 
               style={{ animationDuration: '8s' }} />
          <div className="absolute bottom-40 right-40 w-64 h-64 bg-white/60 rounded-full blur-2xl animate-pulse" 
               style={{ animationDelay: '2s', animationDuration: '6s' }} />
        </div>
        
        {/* Subtle Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='0.2'%3E%3Cpath d='M20 20L0 0h40v40H0V0z'/%3E%3C/g%3E%3C/svg%3E")`
          }}
        />
      </div>

      <div className="max-w-[1600px] mx-auto px-6 lg:px-8 xl:px-12 relative">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-20 xl:gap-24 items-center min-h-[80vh]">
          
          {/* Text Content - Left Side */}
          <div 
            ref={textRef}
            className="lg:col-span-7 xl:col-span-6 relative"
            style={{ transform: `translateY(${textOffsetY}px)` }}
          >
            {/* Decorative Line */}
            <div className={`w-24 h-px bg-gradient-to-r from-black to-transparent mb-8 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`} />
            
            {/* Overline */}
            <div className={`transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <span className="text-sm tracking-[0.3em] text-gray-500 uppercase font-light">
                Our Philosophy
              </span>
            </div>

            {/* Main Title */}
            <div className={`mb-12 transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-gray-900 mb-6">
                What We
                <span className="block font-medium">Believe</span>
              </h2>
            </div>

            {/* Philosophy Description */}
            <div className={`mb-16 transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="space-y-8 text-lg leading-relaxed text-gray-700 font-light">
                <p>
                  LL Cream Studio crafts experiences through design, believing that every space should tell a story that resonates with the soul of its inhabitants.
                </p>
                <p>
                  We don't just arrange furniture or select colors—we curate environments that reflect your essence, enhance your daily rituals, and create lasting memories.
                </p>
              </div>
            </div>

            {/* Core Principles */}
            <div className="space-y-12">
              {principles.map((principle, index) => {
                const Icon = principle.icon;
                return (
                  <div 
                    key={principle.title}
                    className={`group relative transition-all duration-1000 ${
                      isVisible 
                        ? 'opacity-100 translate-y-0' 
                        : 'opacity-0 translate-y-12'
                    }`}
                    style={{ transitionDelay: `${500 + index * 200}ms` }}
                  >
                    {/* Principle Container */}
                    <div className="relative pl-20">
                      {/* Icon */}
                      <div className="absolute left-0 top-0">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 group-hover:scale-110 ${
                          index === 2 ? 'bg-black text-white' : 'bg-white border-2 border-gray-200 text-gray-600'
                        }`}>
                          <Icon size={20} className="transition-transform duration-300 group-hover:rotate-12" />
                        </div>
                        
                        {/* Connecting Line */}
                        {index < principles.length - 1 && (
                          <div className="absolute top-12 left-6 w-px h-16 bg-gradient-to-b from-gray-200 to-transparent" />
                        )}
                      </div>

                      {/* Content */}
                      <div className="space-y-4">
                        <h3 className="font-serif text-2xl md:text-3xl font-medium text-gray-900 group-hover:text-black transition-colors duration-300">
                          {principle.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed max-w-md">
                          {principle.description}
                        </p>
                      </div>

                      {/* Accent Dot */}
                      <div className={`absolute -left-2 top-8 w-2 h-2 ${principle.accent} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quote */}
            <div className={`mt-16 transition-all duration-1000 delay-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="relative">
                <blockquote className="font-serif text-xl md:text-2xl font-light italic text-gray-800 leading-relaxed">
                  "Our approach is rooted in the philosophy that true luxury lies not in excess, but in the perfect balance of beauty, function, and personal meaning."
                </blockquote>
                <div className="absolute -top-4 -left-4 text-6xl font-serif text-gray-200">"</div>
              </div>
              
              <div className="mt-6 flex items-center gap-4">
                <div className="w-12 h-px bg-gray-300" />
                <cite className="text-gray-500 text-sm tracking-[0.2em] font-light uppercase not-italic">
                  Founder, LL Cream Studio
                </cite>
              </div>
            </div>
          </div>

          {/* Image - Right Side */}
          <div className="lg:col-span-5 xl:col-span-6 relative">
            <div 
              ref={imageRef}
              className={`relative transition-all duration-1200 delay-600 ${
                isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-8 scale-95'
              }`}
              style={{ transform: `translateY(${offsetY}px) ${isVisible ? 'translateX(0) scale(1)' : 'translateX(32px) scale(0.95)'}` }}
            >
              {/* Decorative Background Elements */}
              <div className="absolute -inset-8 bg-gradient-to-br from-white via-cream-200/30 to-cream-300/20 rounded-3xl transform rotate-1 opacity-60" />
              <div className="absolute -inset-4 bg-white rounded-2xl transform -rotate-1 shadow-lg" />
              
              {/* Main Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl group">
                <img
                  src="https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=1000"
                  alt="Studio philosophy"
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                />
                
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/10" />
                
                {/* Floating Elements */}
                <div className="absolute top-6 right-6">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                    <Sparkles size={20} className="text-gray-700" />
                  </div>
                </div>
                
                {/* Bottom Badge */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-black/80 backdrop-blur-sm text-white px-4 py-3 rounded-xl text-center">
                    <p className="text-sm font-light italic">
                      "Design is the silent ambassador of your vision."
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Floating Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-cream-300/50 rounded-full animate-float" 
                   style={{ animationDelay: '1s', animationDuration: '4s' }} />
              <div className="absolute -bottom-8 -left-8 w-12 h-12 bg-gray-400/30 rounded-full animate-float" 
                   style={{ animationDelay: '3s', animationDuration: '5s' }} />
            </div>
          </div>
        </div>

        {/* Bottom Decorative Line */}
        <div className={`mt-20 flex justify-center transition-all duration-1000 delay-1200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <div className="flex items-center gap-4">
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
            <div className="w-2 h-2 bg-gray-300 rounded-full animate-pulse" />
            <div className="w-24 h-px bg-gradient-to-l from-transparent via-gray-300 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeBelieveSection;
