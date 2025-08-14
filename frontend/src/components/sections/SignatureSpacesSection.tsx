import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import { useScrollAnimation, useStaggeredAnimation, useParallax } from '../../hooks/useScrollAnimation';

interface SignatureSpace {
  title: string;
  image: string;
  path: string;
  description: string;
  category: string;
  duration: string;
}

const signatureSpaces: SignatureSpace[] = [
  {
    title: 'Elevate Your Interiors',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200',
    path: '/designs?category=living',
    description: 'Living spaces that inspire connection and comfort',
    category: 'LIVING',
    duration: '6-8 weeks'
  },
  {
    title: 'Culinary Excellence',
    image: 'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=1200',
    path: '/designs?category=kitchen',
    description: 'Kitchens designed for the modern culinary experience',
    category: 'KITCHEN',
    duration: '8-10 weeks'
  },
  {
    title: 'Serene Sanctuaries',
    image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1200',
    path: '/designs?category=bedroom',
    description: 'Bedrooms that nurture rest and rejuvenation',
    category: 'BEDROOM',
    duration: '4-6 weeks'
  },
  {
    title: 'Productive Spaces',
    image: 'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=1200',
    path: '/designs?category=office',
    description: 'Offices that enhance focus and creativity',
    category: 'OFFICE',
    duration: '3-5 weeks'
  }
];

const SignatureSpacesSection: React.FC = () => {
  const { elementRef: sectionRef, isVisible } = useScrollAnimation({ 
    threshold: 0.1, 
    rootMargin: '0px 0px -20% 0px' 
  });
  
  const { containerRef: gridRef, visibleItems } = useStaggeredAnimation(
    signatureSpaces.length, 
    200
  );

  const { elementRef: parallaxRef, offsetY } = useParallax(0.3);

  return (
    <section 
      ref={sectionRef}
      data-section="signature-spaces"
      className="relative py-32 overflow-hidden bg-gradient-to-b from-white via-cream-50/30 to-white"
    >
      {/* Background Elements */}
      <div 
        ref={parallaxRef}
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${offsetY}px)` }}
      >
        {/* Geometric Background Elements */}
        <div className="absolute top-20 left-1/6 w-96 h-96 bg-cream-200/10 rounded-full blur-3xl" />
        <div className="absolute bottom-32 right-1/4 w-64 h-64 bg-black/5 rounded-full blur-2xl" />
        
        {/* Subtle Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M30 0l30 30-30 30L0 30 30 0zm15 30L30 15 15 30l15 15 15-15z'/%3E%3C/g%3E%3C/svg%3E")`
          }}
        />
      </div>

      <div className="max-w-[1600px] mx-auto px-6 lg:px-8 xl:px-12 relative">
        {/* Enhanced Header with Geometric Elements */}
        <div className="relative mb-24">
          {/* Decorative Elements */}
          <div className="absolute -top-8 left-0 w-24 h-px bg-gradient-to-r from-black via-black/50 to-transparent" />
          
          <div className={`transition-all duration-1000 ${
            isVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-16'
          }`}>
            {/* Overline */}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-black/30" />
              <span className="text-sm tracking-[0.3em] text-gray-500 uppercase font-light">
                Our Expertise
              </span>
            </div>

            {/* Main Title */}
            <div className="relative">
              <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-gray-900 mb-8">
                Signature
                <span className="block font-medium">Spaces</span>
              </h2>
              
              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 lg:-right-8">
                <div className="bg-black text-white text-xs tracking-[0.2em] px-4 py-2 rotate-12 font-light">
                  150+ DESIGNS
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="max-w-2xl">
              <p className="text-xl md:text-2xl text-gray-600 font-light leading-relaxed mb-8">
                Each room tells a story. Discover how we transform spaces into experiences that inspire, comfort, and elevate daily life.
              </p>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-12 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-black rounded-full" />
                <span className="text-gray-600">4 Signature Styles</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-gray-400" />
                <span className="text-gray-600">3-10 weeks completion</span>
              </div>
            </div>
          </div>
        </div>

        {/* Revolutionary Grid Layout */}
        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6">
          {signatureSpaces.map((space, index) => {
            const isVisible = visibleItems.includes(index);
            
            // Balanced grid layout for proper spacing
            const gridClasses = [
              'lg:col-span-6', // Balanced left
              'lg:col-span-6', // Balanced right
              'lg:col-span-6', // Balanced left
              'lg:col-span-6'  // Balanced right
            ];
            
            const aspectClasses = [
              'aspect-[16/10]', // Wide
              'aspect-[4/3]',   // Portrait
              'aspect-[4/3]',   // Portrait
              'aspect-[16/10]'  // Wide
            ];

            return (
              <Link
                key={space.title}
                to={space.path}
                className={`group relative overflow-hidden bg-gray-100 transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl ${
                  gridClasses[index]
                } ${
                  isVisible 
                    ? 'opacity-100 translate-y-0 scale-100' 
                    : 'opacity-0 translate-y-8 scale-95'
                }`}
                style={{ 
                  transitionDelay: `${index * 0.2}s`,
                  borderRadius: index === 0 ? '2rem' : '1.5rem'
                }}
              >
                {/* Image Container */}
                <div className={`relative ${aspectClasses[index]} overflow-hidden`}>
                  {/* Main Image */}
                  <img
                    src={space.image}
                    alt={space.title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-6 left-6">
                    <div className="bg-white/90 backdrop-blur-sm text-black px-4 py-2 rounded-full text-xs font-medium tracking-[0.15em] uppercase shadow-lg">
                      {space.category}
                    </div>
                  </div>

                  {/* Duration Badge */}
                  <div className="absolute top-6 right-6">
                    <div className="flex items-center gap-2 bg-black/30 backdrop-blur-sm text-white px-3 py-2 rounded-full text-xs">
                      <Clock size={12} />
                      {space.duration}
                    </div>
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    {/* Title */}
                    <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl font-light text-white mb-4 leading-tight">
                      {space.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-white/90 text-lg font-light leading-relaxed mb-6 max-w-md">
                      {space.description}
                    </p>
                    
                    {/* CTA */}
                    <div className="flex items-center gap-3 text-white group-hover:translate-x-2 transition-transform duration-300">
                      <span className="text-sm tracking-[0.15em] font-light uppercase">
                        Explore Collection
                      </span>
                      <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:scale-110" />
                    </div>
                  </div>

                  {/* Hover Effect Border */}
                  <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/20 transition-colors duration-300 rounded-[inherit]" />
                </div>

                {/* Bottom Shadow */}
                <div className="absolute -bottom-4 left-4 right-4 h-8 bg-black/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
              </Link>
            );
          })}
        </div>

        {/* Enhanced CTA Section */}
        <div className={`text-center mt-24 transition-all duration-1000 delay-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="relative inline-block">
            {/* Main CTA */}
            <Link
              to="/designs"
              className="group inline-flex items-center gap-4 px-12 py-5 bg-black text-white hover:bg-gray-900 transition-all duration-500 tracking-[0.15em] text-sm font-light rounded-full shadow-xl hover:shadow-2xl hover:scale-105"
            >
              <span>VIEW ALL SPACES</span>
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            
            {/* Decorative Elements */}
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-cream-300 rounded-full animate-pulse" />
            <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
          </div>
          
          {/* Additional Info */}
          <p className="text-gray-500 text-sm mt-6 font-light tracking-wide">
            Discover all {signatureSpaces.length} signature room categories in our complete portfolio
          </p>
        </div>
      </div>
    </section>
  );
};

export default SignatureSpacesSection;
