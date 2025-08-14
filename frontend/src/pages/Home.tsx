import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown, Instagram, MessageCircle, Phone, Star, Sparkles } from 'lucide-react';

const Home: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    // Simulate loading
    setTimeout(() => setIsLoading(false), 2000);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const signatureSpaces = [
    {
      title: 'LIVING',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200',
      path: '/designs?category=living'
    },
    {
      title: 'KITCHEN',
      image: 'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=1200',
      path: '/designs?category=kitchen'
    },
    {
      title: 'BEDROOM',
      image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1200',
      path: '/designs?category=bedroom'
    },
    {
      title: 'OFFICE',
      image: 'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=1200',
      path: '/designs?category=office'
    }
  ];

  const lookbookImages = [
    {
      title: 'Modern Rustic Kitchen',
      description: 'Where culinary artistry meets contemporary design',
      image: 'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=1400',
      category: 'Kitchen Design'
    },
    {
      title: 'Minimalist Living Space',
      description: 'Clean lines and thoughtful simplicity',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1400',
      category: 'Living Room'
    },
    {
      title: 'Serene Bedroom Retreat',
      description: 'A sanctuary for rest and reflection',
      image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1400',
      category: 'Bedroom Design'
    },
    {
      title: 'Executive Office Design',
      description: 'Productivity meets sophisticated style',
      image: 'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=1400',
      category: 'Office Space'
    },
    {
      title: 'Spa-Inspired Bathroom',
      description: 'Daily rituals transformed into luxury',
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1400',
      category: 'Bathroom Design'
    },
    {
      title: 'Scandinavian Dining',
      description: 'Nordic elegance for gathering moments',
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=1400',
      category: 'Dining Room'
    }
  ];

  const testimonials = [
    {
      quote: "Every corner reflects elegance. LL Cream made our dream home a reality with such attention to detail.",
      author: "Priya Sharma",
      location: "Mumbai"
    },
    {
      quote: "The transformation was beyond our expectations. They understood our vision and elevated it beautifully.",
      author: "David Chen",
      location: "New York"
    }
  ];

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % lookbookImages.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, [lookbookImages.length]);

  // Touch/swipe functionality
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      setCurrentSlide((prev) => (prev + 1) % lookbookImages.length);
    }
    if (isRightSwipe) {
      setCurrentSlide((prev) => (prev - 1 + lookbookImages.length) % lookbookImages.length);
    }
  };

  // Loading Screen Component
  const LoadingScreen = () => (
    <div className={`fixed inset-0 z-50 bg-cream-50 flex items-center justify-center transition-opacity duration-1000 ${isLoading ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className="text-center">
        <div className="relative">
          <div className="w-16 h-16 border-2 border-cream-300 border-t-black rounded-full animate-spin mx-auto mb-4"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles size={16} className="text-black animate-pulse" />
          </div>
        </div>
        <p className="font-serif text-lg tracking-[0.2em] text-gray-600 animate-pulse">
          LL CREAM STUDIO
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen relative">
      <LoadingScreen />
      
      
      {/* Revolutionary Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Dynamic Background Particles */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white/20 rounded-full animate-pulse"
              style={{
                width: `${Math.random() * 4 + 1}px`,
                height: `${Math.random() * 4 + 1}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>
        
        {/* Enhanced Background with Advanced Parallax */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1600)',
            transform: `translateY(${scrollY * 0.5}px) scale(1.1)`,
            filter: 'brightness(0.7) contrast(1.1)'
          }}
        >
          {/* Multi-layer gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/20 to-black/50"></div>
        </div>
        
        {/* Advanced Geometric Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Primary floating orbs */}
          <div 
            className="absolute top-1/4 left-1/6 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-pulse"
            style={{
              transform: `translate(${mousePosition.x * 0.03}px, ${mousePosition.y * 0.03}px)`,
              animationDuration: '4s'
            }}
          />
          <div 
            className="absolute bottom-1/3 right-1/5 w-32 h-32 bg-cream-200/15 rounded-full blur-xl animate-pulse"
            style={{
              transform: `translate(${mousePosition.x * -0.02}px, ${mousePosition.y * -0.02}px)`,
              animationDelay: '2s',
              animationDuration: '6s'
            }}
          />
          {/* Geometric shapes */}
          <div 
            className="absolute top-1/2 left-1/12 w-16 h-16 border border-white/20 rotate-45 animate-pulse"
            style={{
              transform: `rotate(${scrollY * 0.1}deg) translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`,
              animationDelay: '3s'
            }}
          />
          <div 
            className="absolute bottom-1/4 right-1/12 w-12 h-12 bg-white/10 rotate-12 animate-pulse blur-sm"
            style={{
              transform: `rotate(${scrollY * -0.1}deg) translate(${mousePosition.x * -0.01}px, ${mousePosition.y * -0.01}px)`,
              animationDelay: '1s'
            }}
          />
        </div>
        
        {/* Modern Side Navigation Panel (inspired by reference) */}
        <div className="absolute top-1/2 right-8 transform -translate-y-1/2 z-20 hidden lg:flex flex-col items-center space-y-8">
          {/* Navigation dots */}
          <div className="flex flex-col items-center space-y-6">
            {['ABOUT', 'SERVICES', 'PORTFOLIO', 'CONTACT'].map((item, index) => (
              <div key={item} className="group relative flex items-center">
                {/* Dot */}
                <div className={`w-3 h-3 rounded-full border border-white/50 transition-all duration-300 group-hover:bg-white/80 group-hover:scale-125 ${index === 0 ? 'bg-white/60' : 'bg-transparent'}`} />
                
                {/* Label - appears on hover */}
                <span className="absolute right-6 text-white/60 text-sm tracking-[0.2em] font-light opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0 whitespace-nowrap">
                  {item}
                </span>
              </div>
            ))}
          </div>
          
          {/* Vertical line */}
          <div className="w-px h-16 bg-gradient-to-b from-white/40 to-transparent" />
          
          {/* Social links */}
          <div className="flex flex-col items-center space-y-4">
            {['IG', 'LN', 'TW'].map((social) => (
              <a key={social} href="#" className="text-white/40 hover:text-white/80 text-xs tracking-[0.2em] font-light transition-all duration-300 hover:scale-110">
                {social}
              </a>
            ))}
          </div>
        </div>
        
        {/* Main Hero Content with Modern Typography */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left side - Main content */}
            <div className="text-white w-full">
              {/* Brand mark / Studio identifier */}
              <div className="overflow-hidden mb-8">
                <div className="flex items-center space-x-4 transform animate-slide-up" style={{ animationDelay: '0.1s' }}>
                  <div className="w-12 h-px bg-white/60" />
                  <span className="text-white/80 text-sm tracking-[0.3em] font-light uppercase">LL Cream Studio</span>
                </div>
              </div>
              
              {/* Enhanced Main Title with modern typography */}
              <div className="mb-8 w-full">
                <h1 className="font-serif font-medium leading-[0.85] transform animate-slide-up w-full">
                  <div className="w-full mb-2">
                    <span className="block text-4xl md:text-6xl lg:text-7xl xl:text-8xl tracking-tight" style={{ animationDelay: '0.2s' }}>INTERIOR</span>
                  </div>
                  <div className="w-full mb-2">
                    <span className="block text-4xl md:text-6xl lg:text-7xl xl:text-8xl tracking-tight" style={{ animationDelay: '0.3s' }}>DESIGN</span>
                  </div>
                  <div className="w-full">
                    <span className="block text-2xl md:text-4xl lg:text-5xl xl:text-6xl text-white/90 font-light tracking-tight" style={{ animationDelay: '0.4s' }}>STUDIO</span>
                  </div>
                </h1>
              </div>
              
              {/* Enhanced Description */}
              <div className="overflow-hidden mb-10">
                <p className="text-lg md:text-xl lg:text-2xl text-white/90 font-light leading-relaxed max-w-xl transform animate-slide-up" style={{ animationDelay: '0.5s' }}>
                  Creating sophisticated interiors that blend timeless elegance with contemporary functionality for modern living.
                </p>
              </div>
              
              {/* Modern CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 transform animate-slide-up" style={{ animationDelay: '0.6s' }}>
                <Link
                  to="/designs"
                  className="group relative inline-flex items-center justify-center px-8 py-4 bg-white text-black hover:bg-white/90 transition-all duration-500 tracking-[0.15em] text-sm font-medium overflow-hidden"
                >
                  <span className="relative z-10">PORTFOLIO</span>
                  <ArrowRight size={16} className="ml-3 transition-transform duration-300 group-hover:translate-x-1" />
                  
                  {/* Hover effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white transform scale-x-0 origin-right transition-transform duration-500 group-hover:scale-x-100" />
                </Link>
                
                <Link
                  to="/about"
                  className="group relative inline-flex items-center justify-center px-8 py-4 border-2 border-white/80 text-white hover:border-white transition-all duration-500 tracking-[0.15em] text-sm font-light overflow-hidden"
                >
                  <span className="relative z-10 transition-colors duration-500 group-hover:text-black">ABOUT US</span>
                  
                  {/* Fill effect */}
                  <div className="absolute inset-0 bg-white transform scale-y-0 origin-bottom transition-transform duration-500 group-hover:scale-y-100" />
                </Link>
              </div>
            </div>
            
            {/* Right side - Modern info panel */}
            <div className="hidden lg:flex flex-col justify-end h-full relative">
              {/* Floating info cards */}
              <div className="space-y-6 transform animate-slide-up" style={{ animationDelay: '0.7s' }}>
                {/* Stats card */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-serif font-medium text-white mb-1">150+</div>
                      <div className="text-white/70 text-xs tracking-[0.15em] uppercase">Projects</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-serif font-medium text-white mb-1">5+</div>
                      <div className="text-white/70 text-xs tracking-[0.15em] uppercase">Years</div>
                    </div>
                  </div>
                </div>
                
                {/* Quick contact */}
                <div className="bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                  <h3 className="text-white font-medium mb-3 tracking-[0.1em]">Get In Touch</h3>
                  <p className="text-white/80 text-sm font-light mb-4 leading-relaxed">
                    Ready to transform your space? Let's discuss your vision.
                  </p>
                  <Link 
                    to="/contact" 
                    className="inline-flex items-center text-white/90 hover:text-white text-sm font-light tracking-[0.1em] group transition-colors duration-300"
                  >
                    <span>START PROJECT</span>
                    <ArrowRight size={14} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/70">
          <div className="flex flex-col items-center animate-bounce">
            <span className="text-xs tracking-[0.2em] mb-2 font-light">SCROLL TO DISCOVER</span>
            <div className="relative">
              <ArrowDown size={20} className="animate-pulse" />
              <div className="absolute -inset-2 bg-white/10 rounded-full animate-ping"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Revolutionary Signature Spaces */}
      <section className="py-32 px-6 relative overflow-hidden bg-gradient-to-b from-white via-cream-50/30 to-white">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Floating Geometric Shapes */}
          <div className="absolute top-20 left-1/4 w-32 h-32 bg-cream-200/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '0s' }} />
          <div className="absolute bottom-40 right-1/3 w-24 h-24 bg-black/5 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-10 w-16 h-16 bg-cream-300/30 rotate-45 blur-lg animate-pulse" style={{ animationDelay: '1s' }} />
          
          {/* Subtle Pattern Overlay */}
          <div className="absolute inset-0 opacity-[0.02]" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M30 0l30 30-30 30L0 30 30 0zm15 30L30 15 15 30l15 15 15-15z'/%3E%3C/g%3E%3C/svg%3E")`
          }} />
        </div>
        
        <div className="max-w-[1600px] mx-auto px-6 lg:px-8 xl:px-12 relative">
          {/* Enhanced Header */}
          <div className="text-center mb-24 relative">
            {/* Decorative Line */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-8 w-24 h-px bg-gradient-to-r from-transparent via-black to-transparent opacity-30" />
            
            <div className="overflow-hidden mb-6">
              <h2 className="font-serif text-5xl md:text-7xl font-medium tracking-tight transform animate-slide-up relative">
                <span className="relative z-10">Signature Spaces</span>
                {/* Text Shadow Effect */}
                <span className="absolute inset-0 text-cream-200 transform translate-x-1 translate-y-1 -z-10 opacity-50">Signature Spaces</span>
              </h2>
            </div>
            
            <div className="overflow-hidden mb-8">
              <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-light leading-relaxed transform animate-slide-up" style={{ animationDelay: '0.2s' }}>
                Each room tells a story. Discover how we transform spaces into experiences that inspire, comfort, and elevate daily life.
              </p>
            </div>
            
            {/* Animated Stats */}
            <div className="flex justify-center items-center space-x-12 transform animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <div className="text-center group">
                <div className="text-2xl font-serif font-medium text-black group-hover:scale-110 transition-transform duration-300">150+</div>
                <div className="text-sm tracking-[0.15em] text-gray-500 uppercase">Rooms Designed</div>
              </div>
              <div className="w-px h-12 bg-gray-200" />
              <div className="text-center group">
                <div className="text-2xl font-serif font-medium text-black group-hover:scale-110 transition-transform duration-300">4</div>
                <div className="text-sm tracking-[0.15em] text-gray-500 uppercase">Signature Styles</div>
              </div>
            </div>
          </div>

          {/* Revolutionary Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 xl:gap-10">
            {signatureSpaces.map((space, index) => {
              const gridClasses = [
                'md:col-span-6 lg:col-span-7', // Living - Large
                'md:col-span-6 lg:col-span-5', // Kitchen - Medium  
                'md:col-span-6 lg:col-span-5', // Bedroom - Medium
                'md:col-span-6 lg:col-span-7'  // Office - Large
              ];
              
              const aspectClasses = [
                'aspect-[4/3]',  // Living
                'aspect-[3/4]',  // Kitchen - Tall
                'aspect-[3/4]',  // Bedroom - Tall 
                'aspect-[4/3]'   // Office
              ];
              
              return (
                <Link
                  key={space.title}
                  to={space.path}
                  className={`group relative overflow-hidden rounded-3xl ${gridClasses[index]} animate-zoom-in hover:-translate-y-2 transition-all duration-500`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Multi-layered Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white to-cream-50 rounded-3xl" />
                  
                  {/* Main Image Container */}
                  <div className={`relative ${aspectClasses[index]} overflow-hidden rounded-3xl shadow-xl group-hover:shadow-2xl transition-all duration-500`}>
                    {/* Image with Parallax Effect */}
                    <div className="absolute inset-0 overflow-hidden rounded-3xl">
                      <img
                        src={space.image}
                        alt={space.title}
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                      />
                    </div>
                    
                    {/* Dynamic Gradient Overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    
                    {/* Floating Category Badge */}
                    <div className="absolute top-6 left-6 transform -translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-200">
                      <div className="bg-white/90 backdrop-blur-md rounded-full px-4 py-2 shadow-lg">
                        <span className="text-xs font-medium tracking-[0.15em] text-black uppercase">
                          {space.title}
                        </span>
                      </div>
                    </div>
                    
                    {/* Interactive Icons */}
                    <div className="absolute top-6 right-6 flex gap-3 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-300">
                      <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-300">
                        <Star size={16} className="text-white" />
                      </div>
                      <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-300">
                        <ArrowRight size={16} className="text-white" />
                      </div>
                    </div>
                    
                    {/* Enhanced Content Area */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                      <div className="space-y-4">
                        {/* Title with Shimmer Effect */}
                        <h3 className="font-serif text-3xl md:text-4xl font-medium text-white tracking-tight leading-tight relative overflow-hidden">
                          <span className="relative z-10">{space.title}</span>
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                        </h3>
                        
                        {/* Description */}
                        <p className="text-white/80 text-lg font-light leading-relaxed">
                          {index === 0 && "Where conversations flow and memories are made"}
                          {index === 1 && "Culinary artistry meets functional elegance"}
                          {index === 2 && "Personal sanctuaries for rest and reflection"}
                          {index === 3 && "Productivity spaces that inspire creativity"}
                        </p>
                        
                        {/* Interactive CTA */}
                        <div className="flex items-center gap-3 pt-2">
                          <div className="flex items-center gap-2 text-white/90 hover:text-white transition-colors duration-300">
                            <span className="text-sm tracking-[0.15em] font-medium uppercase">Explore Collection</span>
                            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                          </div>
                        </div>
                      </div>
                    </div>
                    
                  </div>
                  
                  {/* Enhanced Shadow Effects */}
                  <div className="absolute -bottom-4 left-4 right-4 h-8 bg-black/20 blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-full" />
                  <div className="absolute -bottom-2 left-8 right-8 h-4 bg-black/10 blur-xl opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 rounded-full" />
                </Link>
              );
            })}
          </div>
          
          {/* Enhanced Call to Action */}
          <div className="text-center mt-20 transform animate-slide-up" style={{ animationDelay: '0.8s' }}>
            <div className="inline-flex items-center gap-4 px-8 py-4 bg-white/60 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-500 hover:bg-white/80 group">
              <span className="text-gray-700 font-medium tracking-[0.1em]">View All Spaces</span>
              <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center group-hover:bg-gray-800 transition-colors duration-300">
                <ArrowRight size={16} className="text-white transition-transform duration-300 group-hover:translate-x-0.5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced What We Believe */}
      <section className="py-32 bg-gradient-to-br from-cream-50 to-cream-100 relative overflow-hidden">
        {/* Floating Background Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0s', animationDuration: '4s' }} />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cream-200/40 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s', animationDuration: '6s' }} />
        
        <div className="max-w-[1600px] mx-auto px-6 lg:px-8 xl:px-12 relative">
          <div className="grid lg:grid-cols-2 xl:grid-cols-5 gap-16 lg:gap-20 xl:gap-24 items-center">
            {/* Enhanced Text Content */}
            <div className="relative xl:col-span-3">
              <div className="overflow-hidden mb-8">
                <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight transform animate-slide-up">
                  What We Believe
                </h2>
              </div>
              
              <div className="space-y-8">
                {[
                  "LL Cream Studio crafts experiences through design, believing that every space should tell a story that resonates with the soul of its inhabitants.",
                  "We don't just arrange furniture or select colors—we curate environments that reflect your essence, enhance your daily rituals, and create lasting memories.",
                  "Our approach is rooted in the philosophy that true luxury lies not in excess, but in the perfect balance of beauty, function, and personal meaning."
                ].map((text, index) => (
                  <div key={index} className="overflow-hidden">
                    <p className="text-lg leading-relaxed text-gray-800 font-light transform animate-slide-up" style={{ animationDelay: `${0.2 + index * 0.1}s` }}>
                      {text}
                    </p>
                  </div>
                ))}
              </div>
              
              {/* Decorative Element */}
              <div className="mt-12 transform animate-slide-up" style={{ animationDelay: '0.6s' }}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-px bg-gradient-to-r from-black to-transparent" />
                  <Sparkles size={16} className="text-gray-400" />
                  <div className="w-12 h-px bg-gradient-to-l from-black to-transparent" />
                </div>
              </div>
            </div>
            
            {/* Enhanced Image with Floating Effects */}
            <div className="relative transform animate-zoom-in xl:col-span-2" style={{ animationDelay: '0.3s' }}>
              {/* Floating Frame */}
              <div className="absolute -inset-4 bg-gradient-to-r from-white to-cream-200 rounded-3xl transform rotate-1 shadow-xl" />
              <div className="absolute -inset-2 bg-white rounded-2xl transform -rotate-1 shadow-lg" />
              
              {/* Main Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl group">
                <img
                  src="https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Studio philosophy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Glassmorphism Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Floating Quote */}
                <div className="absolute top-6 left-6 right-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                    <p className="text-sm font-light text-gray-700 italic">
                      "Design is the silent ambassador of your brand."
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-cream-300 rounded-full animate-bounce" style={{ animationDelay: '1s' }} />
              <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-white/80 rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Visual Journey Section */}
      <section className="py-32 bg-gradient-to-b from-white via-cream-50/20 to-white relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/6 w-64 h-64 bg-cream-200/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0s', animationDuration: '8s' }} />
          <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-black/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '4s', animationDuration: '6s' }} />
        </div>
        
        <div className="max-w-[1600px] mx-auto px-6 lg:px-8 xl:px-12 relative">
          {/* Enhanced Header */}
          <div className="text-center mb-24">
            <div className="overflow-hidden mb-8">
              <h2 className="font-serif text-5xl md:text-7xl font-medium tracking-tight transform animate-slide-up relative">
                <span className="relative z-10">A Visual Journey</span>
                {/* Decorative underline */}
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-black to-transparent opacity-20" />
              </h2>
            </div>
            <div className="overflow-hidden mb-8">
              <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-light leading-relaxed transform animate-slide-up" style={{ animationDelay: '0.2s' }}>
                Discover the artistry behind each space we create, where every detail tells a story of refined living.
              </p>
            </div>
            
            {/* Animated counter */}
            <div className="transform animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <div className="inline-flex items-center gap-6 px-6 py-3 bg-white/60 backdrop-blur-sm rounded-full shadow-lg">
                <div className="text-center">
                  <div className="text-lg font-serif font-medium text-black">06</div>
                  <div className="text-xs tracking-[0.15em] text-gray-500 uppercase">Showcased Projects</div>
                </div>
                <div className="w-px h-8 bg-gray-200" />
                <div className="text-center">
                  <div className="text-lg font-serif font-medium text-black">150+</div>
                  <div className="text-xs tracking-[0.15em] text-gray-500 uppercase">Total Designs</div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Carousel Container */}
          <div className="relative max-w-[1400px] mx-auto">
            {/* Navigation Arrows */}
            <button 
              onClick={() => setCurrentSlide((prev) => (prev - 1 + lookbookImages.length) % lookbookImages.length)}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
            >
              <ArrowRight size={20} className="text-gray-800 rotate-180 transition-transform group-hover:-translate-x-0.5" />
            </button>
            <button 
              onClick={() => setCurrentSlide((prev) => (prev + 1) % lookbookImages.length)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
            >
              <ArrowRight size={20} className="text-gray-800 transition-transform group-hover:translate-x-0.5" />
            </button>

            {/* Main Carousel - Enhanced */}
            <div 
              className="relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 cursor-grab active:cursor-grabbing group bg-black/5"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {/* Enhanced border glow effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-white/10 via-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Premium frame effect */}
              <div className="absolute inset-2 rounded-2xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div 
                className="flex transition-transform duration-1000 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {lookbookImages.map((item, index) => (
                  <div
                    key={index}
                    className="w-full flex-shrink-0 relative group/slide"
                  >
                    <div className="relative aspect-[21/9] overflow-hidden">
                      {/* Enhanced image with multiple layers */}
                      <div className="absolute inset-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transition-all duration-1000 group-hover/slide:scale-105 group-hover:scale-[1.02]"
                        />
                        {/* Image overlay for depth */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
                      </div>
                      
                      {/* Enhanced Gradient Overlays for Better Text Readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/10 to-black/30" />
                      
                      {/* Enhanced Content Area - Fixed Positioning */}
                      <div className="absolute inset-0 flex items-end p-8 md:p-16">
                        <div className="max-w-4xl">
                          {/* Category Badge - Always Visible */}
                          <div className="mb-6">
                            <span className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-md text-white text-sm tracking-[0.2em] font-medium rounded-full border border-white/30 shadow-lg">
                              <Star size={12} className="opacity-80" />
                              {item.category}
                            </span>
                          </div>
                          
                          {/* Enhanced Title - Always Visible */}
                          <div className="mb-6">
                            <h3 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium text-white tracking-tight leading-[0.85] drop-shadow-lg">
                              {item.title}
                            </h3>
                          </div>
                          
                          {/* Enhanced Description - Always Visible */}
                          <div className="mb-8">
                            <p className="text-lg md:text-2xl text-white/95 font-light leading-relaxed max-w-3xl drop-shadow-sm">
                              {item.description}
                            </p>
                          </div>
                          
                          {/* Interactive CTA - Always Visible */}
                          <div>
                            <Link 
                              to="/designs" 
                              className="inline-flex items-center gap-4 px-8 py-4 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white transition-all duration-300 rounded-full border border-white/30 hover:border-white/50 group/cta shadow-lg hover:shadow-xl"
                            >
                              <span className="text-lg font-light tracking-[0.1em]">Explore This Design</span>
                              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 group-hover/cta:bg-white/30 group-hover/cta:rotate-45">
                                <ArrowRight size={16} className="transition-transform duration-300" />
                              </div>
                            </Link>
                          </div>
                        </div>
                      </div>

                      {/* Enhanced Slide Number */}
                      <div className="absolute top-8 right-8 flex items-center gap-4">
                        <div className="px-4 py-2 bg-black/30 backdrop-blur-sm rounded-full text-white/80 font-light text-sm tracking-[0.2em] border border-white/20">
                          {String(index + 1).padStart(2, '0')} / {String(lookbookImages.length).padStart(2, '0')}
                        </div>
                      </div>
                      
                      {/* Enhanced Decorative Elements */}
                      <div className="absolute top-0 left-0 w-20 h-20 border-l-2 border-t-2 border-white/30 rounded-tl-3xl" />
                      <div className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-white/30 rounded-br-3xl" />
                      <div className="absolute top-8 left-8 w-2 h-2 bg-white/40 rounded-full animate-pulse" />
                      <div className="absolute bottom-8 right-8 w-2 h-2 bg-white/40 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Enhanced Carousel Controls */}
            <div className="flex justify-center items-center mt-12 gap-8">
              {/* Stylized Indicators */}
              <div className="flex items-center gap-2">
                {lookbookImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`transition-all duration-500 hover:scale-110 ${
                      index === currentSlide 
                        ? 'w-12 h-3 bg-black rounded-full shadow-lg' 
                        : 'w-3 h-3 bg-gray-300 rounded-full hover:bg-gray-500'
                    }`}
                  />
                ))}
              </div>
              
              {/* Vertical divider */}
              <div className="w-px h-8 bg-gray-200" />
              
              {/* Enhanced Progress Display */}
              <div className="flex items-center gap-4">
                <div className="text-sm text-gray-500 font-light tracking-[0.1em]">
                  {String(currentSlide + 1).padStart(2, '0')} of {String(lookbookImages.length).padStart(2, '0')}
                </div>
                <div className="w-24 bg-gray-200 rounded-full h-1 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-black to-gray-600 h-full rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${((currentSlide + 1) / lookbookImages.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced CTA Section */}
          <div className="text-center mt-20">
            <div className="transform animate-slide-up" style={{ animationDelay: '0.6s' }}>
              <Link
                to="/designs"
                className="group inline-flex items-center gap-4 px-12 py-5 bg-gradient-to-r from-black to-gray-800 text-white hover:from-gray-800 hover:to-black transition-all duration-500 tracking-[0.15em] text-sm font-medium rounded-full shadow-xl hover:shadow-2xl hover:scale-105"
              >
                <span>VIEW FULL COLLECTION</span>
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-white/30 group-hover:rotate-45">
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </div>
              </Link>
            </div>
            
            {/* Additional info */}
            <p className="text-gray-500 text-sm font-light mt-6 tracking-[0.1em]">
              Discover all {lookbookImages.length} featured projects in our complete portfolio
            </p>
          </div>
        </div>
      </section>

      {/* Step Into Our Space */}
      <section className="relative py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1600)'
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <h2 className="font-serif text-4xl md:text-5xl font-medium mb-6 tracking-tight animate-fade-in">
            Step Into Our Space
          </h2>
          <p className="text-xl mb-12 font-light tracking-wide opacity-90 animate-slide-up">
            Visit our studio and experience design come to life
          </p>
          <Link
            to="/studio"
            className="inline-flex items-center px-10 py-4 bg-white text-black hover:bg-gray-100 transition-all duration-300 tracking-[0.15em] text-sm font-medium"
          >
            PLAN A VISIT
          </Link>
        </div>
      </section>

      {/* Enhanced Client Testimonials */}
      <section className="py-32 bg-gradient-to-b from-white to-cream-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='0.05'%3E%3Cpolygon points='50 0 60 40 100 50 60 60 50 100 40 60 0 50 40 40'/%3E%3C/g%3E%3C/svg%3E")`
          }} />
        </div>
        
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8 xl:px-12 relative">
          <div className="text-center mb-20">
            <div className="overflow-hidden mb-6">
              <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight transform animate-slide-up">
                Our Clients Say...
              </h2>
            </div>
            <div className="overflow-hidden">
              <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light transform animate-slide-up" style={{ animationDelay: '0.2s' }}>
                Words from those who've experienced our design philosophy firsthand
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10 lg:gap-12 xl:gap-16">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="group relative transform animate-slide-up" 
                style={{ animationDelay: `${index * 0.2}s` }}
                onMouseEnter={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = mousePosition.x - rect.left;
                  const y = mousePosition.y - rect.top;
                  e.currentTarget.style.transform = `translate(${(x - rect.width/2) * 0.01}px, ${(y - rect.height/2) * 0.01}px)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translate(0, 0)';
                }}
              >
                {/* Card Background with Glassmorphism */}
                <div className="absolute inset-0 bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg group-hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2" />
                <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-cream-50/80 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Content */}
                <div className="relative p-8 lg:p-10">
                  {/* Quote Icon */}
                  <div className="absolute -top-4 left-8">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                      <span className="text-white text-lg font-serif">"</span>
                    </div>
                  </div>
                  
                  {/* Quote */}
                  <blockquote className="font-serif text-xl md:text-2xl font-light italic leading-relaxed text-gray-800 mb-8 pt-4">
                    {testimonial.quote}
                  </blockquote>
                  
                  {/* Author Info */}
                  <div className="flex items-center gap-4">
                    {/* Avatar Placeholder */}
                    <div className="w-12 h-12 bg-gradient-to-br from-cream-200 to-cream-300 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-600">
                        {testimonial.author.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    
                    {/* Author Details */}
                    <div>
                      <cite className="text-gray-800 font-medium not-italic block">
                        {testimonial.author}
                      </cite>
                      <span className="text-gray-500 text-sm tracking-[0.1em]">
                        {testimonial.location}
                      </span>
                    </div>
                    
                    {/* Star Rating */}
                    <div className="ml-auto flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className="text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  
                  {/* Floating Decoration */}
                  <div className="absolute top-4 right-4 w-2 h-2 bg-cream-300 rounded-full animate-pulse" style={{ animationDelay: `${index * 0.5}s` }} />
                </div>
                
                {/* Bottom Glow */}
                <div className="absolute -bottom-2 left-4 right-4 h-4 bg-black/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-cream-100 border-t border-gray-200 py-16">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-8 xl:px-12">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <h3 className="font-serif text-xl font-medium tracking-[0.15em] mb-4">
                LL CREAM STUDIO
              </h3>
              <p className="text-gray-600 font-light leading-relaxed max-w-md">
                Crafting timeless interiors that reflect your essence through thoughtful design and personal curation.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6 lg:gap-8 xl:gap-10">
              <div>
                <h4 className="font-medium tracking-[0.1em] text-sm mb-4">EXPLORE</h4>
                <div className="space-y-3">
                  <Link to="/designs" className="block text-gray-600 hover:text-black transition-colors text-sm font-light">Designs</Link>
                  <Link to="/studio" className="block text-gray-600 hover:text-black transition-colors text-sm font-light">Studio</Link>
                  <Link to="/about" className="block text-gray-600 hover:text-black transition-colors text-sm font-light">About</Link>
                  <Link to="/contact" className="block text-gray-600 hover:text-black transition-colors text-sm font-light">Contact</Link>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium tracking-[0.1em] text-sm mb-4">CONNECT</h4>
                <div className="flex space-x-4">
                  <a href="#" className="text-gray-600 hover:text-black transition-colors">
                    <Instagram size={20} />
                  </a>
                  <a href="#" className="text-gray-600 hover:text-black transition-colors">
                    <MessageCircle size={20} />
                  </a>
                  <a href="tel:+1234567890" className="text-gray-600 hover:text-black transition-colors">
                    <Phone size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-300 pt-8 text-center">
            <p className="text-gray-500 text-sm font-light tracking-[0.1em]">
              © 2024 LL CREAM STUDIO. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </footer>

      {/* Enhanced Floating Contact Button */}
      <div className="fixed bottom-8 right-8 z-40">
        <Link
          to="/contact"
          className="group relative block"
          onMouseEnter={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = mousePosition.x - rect.left;
            const y = mousePosition.y - rect.top;
            e.currentTarget.style.transform = `translate(${(x - rect.width/2) * 0.3}px, ${(y - rect.height/2) * 0.3}px)`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translate(0, 0)';
          }}
        >
          {/* Floating Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-black to-gray-800 rounded-full animate-glow" />
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm rounded-full" />
          
          {/* Main Button */}
          <div className="relative bg-black text-white p-4 rounded-full shadow-2xl transition-all duration-500 group-hover:shadow-black/50 group-hover:scale-110 animate-float">
            {/* Ripple Effect */}
            <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 group-hover:animate-ping" />
            
            <MessageCircle size={24} className="relative z-10 transition-transform group-hover:scale-110" />
            
            {/* Notification Badge */}
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse">
              <div className="w-4 h-4 bg-red-500 rounded-full animate-ping" />
            </div>
          </div>
          
          {/* Tooltip */}
          <div className="absolute bottom-full right-0 mb-4 px-3 py-2 bg-black/90 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            Let's Create Together
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/90" />
          </div>
          
          <span className="sr-only">Contact Us</span>
        </Link>
      </div>
    </div>
  );
};

export default Home;