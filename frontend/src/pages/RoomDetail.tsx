import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const RoomDetail: React.FC = () => {
  const { id } = useParams();

  // Mock data - in a real app, this would come from an API
  const roomData = {
    title: 'Contemporary Open Kitchen',
    category: 'Kitchen',
    year: '2024',
    location: 'Private Residence, Manhattan',
    description: 'This contemporary kitchen embodies the perfect marriage of form and function. Clean lines, premium materials, and thoughtful lighting create a space that serves as both a culinary workspace and social hub.',
    philosophy: 'Our design philosophy centers on creating spaces that enhance daily rituals. This kitchen transforms cooking from chore to celebration, with every element carefully considered to support both efficiency and enjoyment.',
    materials: [
      'Calacatta marble countertops',
      'European oak cabinetry',
      'Brushed brass hardware',
      'Integrated LED lighting',
      'Natural stone flooring'
    ],
    images: [
      'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=1200'
    ]
  };

  return (
    <div className="min-h-screen pt-24">
      {/* Back Button */}
      <div className="px-6 mb-8">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/designs"
            className="inline-flex items-center text-gray-600 hover:text-black transition-colors group"
          >
            <ArrowLeft size={20} className="mr-2 transition-transform group-hover:-translate-x-1" />
            <span className="tracking-wide">Back to Collection</span>
          </Link>
        </div>
      </div>

      {/* Hero Image */}
      <section className="relative h-screen mb-20">
        <img
          src={roomData.images[0]}
          alt={roomData.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute bottom-12 left-6 right-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="font-serif text-4xl md:text-6xl font-medium text-white mb-4 animate-fade-in">
              {roomData.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-white/80 animate-slide-up">
              <span>{roomData.category}</span>
              <span>•</span>
              <span>{roomData.year}</span>
              <span>•</span>
              <span>{roomData.location}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="px-6 mb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left Column - Text */}
            <div className="animate-slide-up">
              <h2 className="font-serif text-2xl md:text-3xl font-medium mb-6">
                Design Story
              </h2>
              <p className="text-lg leading-relaxed text-gray-800 mb-8">
                {roomData.description}
              </p>
              <p className="text-lg leading-relaxed text-gray-800 mb-12">
                {roomData.philosophy}
              </p>
              
              <div>
                <h3 className="font-serif text-xl font-medium mb-4">Materials & Finishes</h3>
                <ul className="space-y-2">
                  {roomData.materials.map((material, index) => (
                    <li key={index} className="text-gray-700 flex items-center">
                      <span className="w-1 h-1 bg-black rounded-full mr-3"></span>
                      {material}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column - Secondary Images */}
            <div className="space-y-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              {roomData.images.slice(1, 3).map((image, index) => (
                <div key={index} className="relative overflow-hidden bg-cream-100 aspect-[4/3]">
                  <img
                    src={image}
                    alt={`${roomData.title} detail ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full Width Gallery */}
      <section className="mb-20">
        <div className="space-y-8">
          {roomData.images.slice(3).map((image, index) => (
            <div key={index} className="relative overflow-hidden bg-cream-100 h-96 md:h-[600px]">
              <img
                src={image}
                alt={`${roomData.title} detail ${index + 4}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Next Project CTA */}
      <section className="py-20 bg-cream-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-medium mb-6">
            Explore More Projects
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Discover how we transform spaces across different styles and functions.
          </p>
          <Link
            to="/designs"
            className="inline-flex items-center px-8 py-3 border border-black text-black hover:bg-black hover:text-white transition-all duration-300 tracking-wider text-sm font-medium"
          >
            VIEW ALL DESIGNS
          </Link>
        </div>
      </section>
    </div>
  );
};

export default RoomDetail;