import React from 'react';
import EnhancedImageGallery from './EnhancedImageGallery';

// Example usage of the Enhanced Image Gallery
const GalleryExample: React.FC = () => {
  const sampleImages = [
    {
      id: '1',
      src: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Modern Living Room',
      title: 'Minimalist Living Space',
      description: 'A beautifully designed living room featuring clean lines, neutral colors, and contemporary furniture that creates a serene and sophisticated atmosphere.',
      category: 'Living Room'
    },
    {
      id: '2',
      src: 'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Contemporary Kitchen',
      title: 'Gourmet Kitchen Design',
      description: 'A state-of-the-art kitchen combining functionality with style, featuring premium appliances and elegant finishes.',
      category: 'Kitchen'
    },
    {
      id: '3',
      src: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Luxury Bedroom',
      title: 'Master Bedroom Retreat',
      description: 'An elegant bedroom sanctuary designed for ultimate comfort and relaxation with luxurious textures and calming colors.',
      category: 'Bedroom'
    },
    {
      id: '4',
      src: 'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Modern Office',
      title: 'Executive Home Office',
      description: 'A sophisticated workspace that balances productivity with style, featuring custom built-ins and premium materials.',
      category: 'Office'
    },
    {
      id: '5',
      src: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Spa Bathroom',
      title: 'Luxury Spa Bathroom',
      description: 'A tranquil bathroom oasis with spa-like amenities, natural materials, and sophisticated lighting.',
      category: 'Bathroom'
    },
    {
      id: '6',
      src: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Dining Room',
      title: 'Elegant Dining Space',
      description: 'A refined dining room perfect for entertaining, featuring custom lighting and carefully curated furnishings.',
      category: 'Dining Room'
    }
  ];

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-medium mb-4">Our Portfolio</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Explore our collection of thoughtfully designed interiors that blend elegance with functionality.
        </p>
      </div>

      {/* Basic Gallery */}
      <section className="mb-16">
        <h2 className="text-2xl font-serif mb-8">Standard Gallery</h2>
        <EnhancedImageGallery
          images={sampleImages}
          columns={3}
          aspectRatio="aspect-[4/3]"
          showCategories={true}
          enableLightbox={true}
          className="mb-8"
        />
      </section>

      {/* Masonry Layout */}
      <section className="mb-16">
        <h2 className="text-2xl font-serif mb-8">Masonry Layout</h2>
        <EnhancedImageGallery
          images={sampleImages}
          columns={3}
          aspectRatio="aspect-auto"
          showCategories={true}
          enableLightbox={true}
          className="mb-8"
        />
      </section>

      {/* 4 Column Layout */}
      <section className="mb-16">
        <h2 className="text-2xl font-serif mb-8">Four Column Grid</h2>
        <EnhancedImageGallery
          images={sampleImages}
          columns={4}
          aspectRatio="aspect-square"
          showCategories={false}
          enableLightbox={true}
          className="mb-8"
        />
      </section>

      {/* 2 Column Layout */}
      <section>
        <h2 className="text-2xl font-serif mb-8">Two Column Layout</h2>
        <EnhancedImageGallery
          images={sampleImages}
          columns={2}
          aspectRatio="aspect-[3/4]"
          showCategories={true}
          enableLightbox={true}
        />
      </section>
    </div>
  );
};

export default GalleryExample;