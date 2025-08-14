import React from 'react';
import { Link } from 'react-router-dom';

const Studio: React.FC = () => {
  const studioSpaces = [
    {
      title: 'Studio Entrance',
      description: 'Step into our world of design, where every detail speaks to our commitment to excellence.',
      image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1200'
    },
    {
      title: 'Design Workshop',
      description: 'Where concepts take shape. Our creative workspace is equipped for collaboration and innovation.',
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=1200'
    },
    {
      title: 'Client Meeting Room',
      description: 'A comfortable space for consultations, where your vision begins its journey to reality.',
      image: 'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=1200'
    },
    {
      title: 'Material Library',
      description: 'Curated samples and finishes that inspire our designs and bring concepts to life.',
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1200'
    }
  ];

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-medium mb-6 animate-fade-in">
            Experience the Studio
          </h1>
          <p className="text-lg md:text-xl text-gray-600 animate-slide-up">
            Explore our space before you step inside. Every corner of our studio reflects our design philosophy and commitment to creating exceptional spaces.
          </p>
        </div>
      </section>

      {/* Studio Journey */}
      <section className="pb-20">
        {studioSpaces.map((space, index) => (
          <div key={index} className={`relative min-h-screen flex items-center ${
            index % 2 === 0 ? 'bg-white' : 'bg-cream-100'
          }`}>
            <div className="w-full">
              <div className="max-w-7xl mx-auto px-6">
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}>
                  {/* Text Content */}
                  <div className={`animate-slide-up ${
                    index % 2 === 1 ? 'lg:col-start-2' : ''
                  }`} style={{ animationDelay: `${index * 0.2}s` }}>
                    <div className="max-w-xl">
                      <h2 className="font-serif text-3xl md:text-4xl font-medium mb-6">
                        {space.title}
                      </h2>
                      <p className="text-lg leading-relaxed text-gray-700 mb-8">
                        {space.description}
                      </p>
                      {index === 0 && (
                        <div className="space-y-4">
                          <div className="flex items-center text-gray-600">
                            <span className="w-2 h-2 bg-black rounded-full mr-4"></span>
                            <span>Located in the heart of Manhattan</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <span className="w-2 h-2 bg-black rounded-full mr-4"></span>
                            <span>Open by appointment Monday-Friday</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <span className="w-2 h-2 bg-black rounded-full mr-4"></span>
                            <span>Virtual consultations available</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Image */}
                  <div className={`relative overflow-hidden bg-cream-200 aspect-[4/3] animate-zoom-in ${
                    index % 2 === 1 ? 'lg:col-start-1' : ''
                  }`} style={{ animationDelay: `${index * 0.2 + 0.1}s` }}>
                    <img
                      src={space.image}
                      alt={space.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Visit CTA */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-medium mb-6">
            Book a Studio Visit
          </h2>
          <p className="text-lg mb-8 text-gray-300">
            Experience our design process firsthand. Schedule a consultation to see how we can transform your space.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-3 bg-white text-black hover:bg-gray-100 transition-all duration-300 tracking-wider text-sm font-medium"
            >
              SCHEDULE CONSULTATION
            </Link>
            <a
              href="tel:+1234567890"
              className="inline-flex items-center px-8 py-3 border border-white text-white hover:bg-white hover:text-black transition-all duration-300 tracking-wider text-sm font-medium"
            >
              CALL STUDIO
            </a>
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-20 bg-cream-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-medium mb-6">
              Our Design Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From initial consultation to final installation, we guide you through every step of creating your perfect space.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Consultation',
                description: 'We begin with understanding your vision, lifestyle, and needs through detailed discussion.'
              },
              {
                step: '02',
                title: 'Concept Development',
                description: 'Our team creates initial concepts and mood boards tailored to your preferences.'
              },
              {
                step: '03',
                title: 'Implementation',
                description: 'From sourcing to installation, we manage every detail to bring your space to life.'
              }
            ].map((process, index) => (
              <div key={index} className="text-center animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="text-4xl font-serif font-light text-gray-400 mb-4">
                  {process.step}
                </div>
                <h3 className="font-serif text-xl font-medium mb-4">
                  {process.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {process.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Studio;