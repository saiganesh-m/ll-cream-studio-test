import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      {/* <section className="relative h-screen flex items-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1600)'
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-white">
          <h1 className="font-serif text-4xl md:text-6xl font-medium mb-6 animate-fade-in">
            Crafted With Passion
          </h1>
          <p className="text-xl md:text-2xl font-light leading-relaxed animate-slide-up">
            Every space we create is born from a deep understanding of how design can transform not just rooms, but lives.
          </p>
        </div>
      </section> */}

      {/* Founder Story */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-up">
              <h2 className="font-serif text-3xl md:text-4xl font-medium mb-8">
                Our Story
              </h2>
              <div className="space-y-6 text-lg leading-relaxed text-gray-800">
                <p>
                  Founded in 2018, LL CREAM STUDIO emerged from a simple belief: that exceptional design should be both beautiful and deeply personal. Our founder, with over fifteen years of experience in luxury interior design, recognized the need for a more intimate approach to creating spaces.
                </p>
                <p>
                  What started as a boutique studio has evolved into a trusted partner for discerning clients who value craftsmanship, attention to detail, and timeless design. We don't just design rooms; we craft experiences that reflect who you are and how you want to live.
                </p>
                <p>
                  Every project begins with listening. We believe that the best designs emerge from understanding not just what you like, but how you live, work, and dream. This philosophy has guided us through over 200 completed projects, each one unique, each one personal.
                </p>
              </div>
            </div>
            
            <div className="relative animate-zoom-in" style={{ animationDelay: '0.2s' }}>
              <div className="aspect-[4/5] overflow-hidden bg-cream-100">
                <img
                  src="https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Studio founder portrait"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-cream-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-medium mb-6 animate-slide-up">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto animate-slide-up">
              These principles guide every decision we make and every space we create.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: 'Timeless',
                description: 'We create designs that transcend trends, focusing on enduring beauty and quality that improves with age.',
                icon: '∞'
              },
              {
                title: 'Tranquil',
                description: 'Every space should be a sanctuary. We prioritize calm, balance, and harmony in all our designs.',
                icon: '○'
              },
              {
                title: 'Personal',
                description: 'No two clients are alike, and neither should their spaces be. We celebrate individuality through design.',
                icon: '◆'
              }
            ].map((value, index) => (
              <div key={index} className="text-center animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="text-4xl font-light mb-6 text-gray-400">
                  {value.icon}
                </div>
                <h3 className="font-serif text-2xl font-medium mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Quote */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <blockquote className="font-serif text-2xl md:text-3xl font-light italic leading-relaxed text-gray-800 mb-8 animate-fade-in">
            "Design is not just about creating beautiful spaces—it's about understanding the poetry of how people live and translating that into environments that nurture, inspire, and endure."
          </blockquote>
          <cite className="text-gray-600 tracking-wider animate-slide-up">
            — FOUNDER, LL CREAM STUDIO
          </cite>
        </div>
      </section>

      {/* Recognition */}
      <section className="py-20 bg-cream-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-medium mb-12 animate-slide-up">
            Recognition
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              'Featured in Architectural Digest, 2023',
              'Best Interior Design Studio - NYC, 2022',
              'Sustainable Design Award, 2021',
              'Rising Star Designer - Elle Decor, 2020'
            ].map((recognition, index) => (
              <div key={index} className="text-gray-700 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <span className="block border-b border-gray-300 pb-4">
                  {recognition}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-medium mb-6">
            Ready to Begin Your Design Journey?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Let's create something beautiful together. Every great space starts with a conversation.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-8 py-3 bg-black text-white hover:bg-gray-800 transition-all duration-300 tracking-wider text-sm font-medium"
          >
            START THE CONVERSATION
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;