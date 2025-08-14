import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Filter, Grid, List, Heart, Eye, ArrowRight } from 'lucide-react';

const Designs: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'masonry'>('masonry');
  const [sortBy, setSortBy] = useState('newest');
  const [favorites, setFavorites] = useState<number[]>([]);

  const filters = [
    { id: 'all', name: 'ALL SPACES', count: 24 },
    { id: 'living', name: 'LIVING', count: 8 },
    { id: 'kitchen', name: 'KITCHEN', count: 6 },
    { id: 'bedroom', name: 'BEDROOM', count: 5 },
    { id: 'office', name: 'OFFICE', count: 3 },
    { id: 'bathroom', name: 'BATHROOM', count: 2 }
  ];

  const styleFilters = [
    { id: 'minimalist', name: 'Minimalist' },
    { id: 'modern', name: 'Modern' },
    { id: 'scandinavian', name: 'Scandinavian' },
    { id: 'rustic', name: 'Rustic' },
    { id: 'luxury', name: 'Luxury' }
  ];

  const designs = [
    {
      id: 1,
      title: 'Serene Living Sanctuary',
      category: 'living',
      style: 'minimalist',
      year: '2024',
      location: 'Manhattan Penthouse',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Clean lines meet comfort in this contemporary space',
      featured: true,
      height: 'tall'
    },
    {
      id: 2,
      title: 'Culinary Artistry Kitchen',
      category: 'kitchen',
      style: 'modern',
      year: '2024',
      location: 'Brooklyn Townhouse',
      image: 'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Function and beauty in perfect harmony',
      featured: false,
      height: 'medium'
    },
    {
      id: 3,
      title: 'Wabi-Sabi Bedroom Retreat',
      category: 'bedroom',
      style: 'minimalist',
      year: '2024',
      location: 'SoHo Loft',
      image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Embracing imperfection and natural beauty',
      featured: true,
      height: 'tall'
    },
    {
      id: 4,
      title: 'Executive Productivity Suite',
      category: 'office',
      style: 'luxury',
      year: '2023',
      location: 'Midtown Office',
      image: 'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Productivity meets sophisticated style',
      featured: false,
      height: 'medium'
    },
    {
      id: 5,
      title: 'Spa-Inspired Bathroom',
      category: 'bathroom',
      style: 'luxury',
      year: '2023',
      location: 'Upper East Side',
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Transform daily routines into rituals',
      featured: false,
      height: 'short'
    },
    {
      id: 6,
      title: 'Nordic Living Essence',
      category: 'living',
      style: 'scandinavian',
      year: '2023',
      location: 'West Village Apartment',
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Nordic simplicity with warm textures',
      featured: false,
      height: 'medium'
    },
    {
      id: 7,
      title: 'Industrial Chic Kitchen',
      category: 'kitchen',
      style: 'modern',
      year: '2023',
      location: 'Tribeca Loft',
      image: 'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Raw materials meet refined design',
      featured: false,
      height: 'tall'
    },
    {
      id: 8,
      title: 'Tranquil Master Suite',
      category: 'bedroom',
      style: 'minimalist',
      year: '2023',
      location: 'Chelsea Residence',
      image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'A sanctuary for rest and reflection',
      featured: false,
      height: 'medium'
    }
  ];

  const filteredDesigns = activeFilter === 'all' 
    ? designs 
    : designs.filter(design => design.category === activeFilter);

  const sortedDesigns = [...filteredDesigns].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return parseInt(b.year) - parseInt(a.year);
      case 'alphabetical':
        return a.title.localeCompare(b.title);
      case 'featured':
        return b.featured ? 1 : -1;
      default:
        return 0;
    }
  });

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  const featuredDesign = designs.find(d => d.featured && d.id === 1);

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Header */}
      <section className="relative py-20 px-6 bg-gradient-to-b from-cream-100 to-white overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
        </div>
        
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-7xl font-medium mb-8 tracking-tight animate-fade-in">
            Design Collection
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-light leading-relaxed animate-slide-up">
            Each space is a canvas where stories unfold. Browse by room, style, or the emotions they evoke.
          </p>
          
          {/* Quick Stats */}
          <div className="flex justify-center items-center mt-12 space-x-12 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="text-center">
              <div className="text-3xl font-serif font-light text-gray-800">120+</div>
              <div className="text-sm tracking-[0.15em] text-gray-500 mt-1">HOMES STYLED</div>
            </div>
            <div className="w-px h-12 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-3xl font-serif font-light text-gray-800">15</div>
              <div className="text-sm tracking-[0.15em] text-gray-500 mt-1">ROOM TYPES</div>
            </div>
            <div className="w-px h-12 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-3xl font-serif font-light text-gray-800">4</div>
              <div className="text-sm tracking-[0.15em] text-gray-500 mt-1">DESIGN AWARDS</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Sort Panel */}
      <section className="sticky top-20 z-30 bg-white/95 backdrop-blur-sm border-b border-gray-200 py-6 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Main Filters */}
            <div className="flex flex-wrap gap-3">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-6 py-2 text-sm tracking-[0.1em] font-medium transition-all duration-300 border ${
                    activeFilter === filter.id
                      ? 'bg-black text-white border-black'
                      : 'bg-transparent text-gray-600 border-gray-300 hover:border-black hover:text-black'
                  }`}
                >
                  {filter.name}
                  <span className="ml-2 text-xs opacity-70">({filter.count})</span>
                </button>
              ))}
            </div>

            {/* View Controls & Sort */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode('masonry')}
                  className={`p-2 transition-colors ${
                    viewMode === 'masonry' ? 'text-black' : 'text-gray-400 hover:text-black'
                  }`}
                >
                  <Grid size={18} />
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 transition-colors ${
                    viewMode === 'grid' ? 'text-black' : 'text-gray-400 hover:text-black'
                  }`}
                >
                  <List size={18} />
                </button>
              </div>
              
              <div className="w-px h-6 bg-gray-300"></div>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm border border-gray-300 px-3 py-2 focus:border-black focus:outline-none bg-white"
              >
                <option value="newest">Newest First</option>
                <option value="alphabetical">A–Z</option>
                <option value="featured">Featured</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Design Spotlight */}
      {featuredDesign && (
        <section className="py-20 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative overflow-hidden bg-cream-100 aspect-[4/3] animate-zoom-in">
                <img
                  src={featuredDesign.image}
                  alt={featuredDesign.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-black text-white px-4 py-1 text-xs tracking-[0.2em] font-medium">
                    FEATURED
                  </span>
                </div>
              </div>
              
              <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div className="mb-4">
                  <span className="text-sm tracking-[0.15em] text-gray-500 uppercase">
                    Design Spotlight
                  </span>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-medium mb-6 leading-tight">
                  {featuredDesign.title}
                </h2>
                <p className="text-lg leading-relaxed text-gray-700 mb-6">
                  This contemporary living space embodies our philosophy of creating environments that nurture both body and soul. Every element has been carefully curated to support daily rituals while maintaining an atmosphere of serene sophistication.
                </p>
                <div className="flex items-center gap-6 text-sm text-gray-600 mb-8">
                  <span>{featuredDesign.location}</span>
                  <span>•</span>
                  <span>{featuredDesign.year}</span>
                  <span>•</span>
                  <span className="capitalize">{featuredDesign.style}</span>
                </div>
                <Link
                  to={`/room/${featuredDesign.id}`}
                  className="inline-flex items-center px-8 py-3 border border-black text-black hover:bg-black hover:text-white transition-all duration-300 tracking-[0.15em] text-sm font-medium group"
                >
                  EXPLORE THIS SPACE
                  <ArrowRight size={16} className="ml-3 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Gallery */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {viewMode === 'masonry' ? (
            /* Masonry Layout */
            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
              {sortedDesigns.map((design, index) => (
                <div
                  key={design.id}
                  className="break-inside-avoid animate-zoom-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Link
                    to={`/room/${design.id}`}
                    className="group block relative overflow-hidden bg-cream-100 mb-8"
                  >
                    <div className={`relative ${
                      design.height === 'tall' ? 'aspect-[3/4]' : 
                      design.height === 'short' ? 'aspect-[4/3]' : 'aspect-[3/3.5]'
                    }`}>
                      <img
                        src={design.image}
                        alt={design.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                      
                      {/* Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                        <div className="text-white">
                          <h3 className="font-serif text-xl font-medium mb-2 leading-tight">
                            {design.title}
                          </h3>
                          <p className="text-sm opacity-90 mb-3">
                            {design.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs opacity-80">
                              <span>{design.location}</span>
                              <span>•</span>
                              <span>{design.year}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={(e) => {
                                  e.preventDefault();
                                  toggleFavorite(design.id);
                                }}
                                className="p-2 hover:bg-white/20 rounded-full transition-colors"
                              >
                                <Heart 
                                  size={16} 
                                  className={favorites.includes(design.id) ? 'fill-white' : ''} 
                                />
                              </button>
                              <Eye size={16} />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Category Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="bg-white/90 backdrop-blur-sm text-black px-3 py-1 text-xs tracking-[0.1em] font-medium uppercase">
                          {design.category}
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            /* Grid Layout */
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sortedDesigns.map((design, index) => (
                <Link
                  key={design.id}
                  to={`/room/${design.id}`}
                  className="group animate-zoom-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative overflow-hidden bg-cream-100 aspect-[4/5] mb-4">
                    <img
                      src={design.image}
                      alt={design.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300" />
                    <div className="absolute bottom-4 left-4 right-4 transform translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="bg-white/90 backdrop-blur-sm p-4">
                        <h3 className="font-serif text-lg font-medium mb-1">
                          {design.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {design.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Load More */}
      <section className="pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <button className="px-12 py-4 border border-gray-300 text-gray-600 hover:border-black hover:text-black transition-all duration-300 tracking-[0.15em] text-sm font-medium">
            LOAD MORE DESIGNS
          </button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-medium mb-6">
            Looking for Something Specific?
          </h2>
          <p className="text-lg mb-8 text-gray-300 font-light">
            Every space we create is unique. Let's discuss how we can bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-3 bg-white text-black hover:bg-gray-100 transition-all duration-300 tracking-[0.15em] text-sm font-medium"
            >
              START YOUR PROJECT
            </Link>
            <Link
              to="/studio"
              className="inline-flex items-center px-8 py-3 border border-white text-white hover:bg-white hover:text-black transition-all duration-300 tracking-[0.15em] text-sm font-medium"
            >
              VISIT OUR STUDIO
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Designs;