'use client';

import { useState } from 'react';

export default function InteriorDesignPage() {
  const [activeTab, setActiveTab] = useState('all');

  return (
    <div className="bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between">
          <div className="text-2xl font-light tracking-widest text-primary">
            STUDIO.
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Collections
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </div>
          <button className="px-6 py-2 bg-primary text-primary-foreground text-sm hover:opacity-90 transition-opacity">
            Book Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-secondary">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-accent blur-3xl" />
          <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full bg-accent blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-8">
          <div className="space-y-4 animate-fade-in">
            <p className="text-accent text-sm tracking-widest font-medium">TRANSFORMING SPACES</p>
            <h1 className="text-5xl md:text-7xl font-light tracking-tight text-primary leading-tight">
              Elevate Your Living.
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-delayed">
            Discover curated interior design solutions that seamlessly blend aesthetics with functionality. Transform your house into a home.
          </p>
          <div className="flex gap-4 justify-center pt-8 animate-fade-in-delayed-2">
            <button className="px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium">
              Explore Collections
            </button>
            <button className="px-8 py-3 border border-border text-primary hover:bg-secondary transition-colors font-medium">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Featured Gallery */}
      <section className="py-20 px-6 md:px-8 max-w-7xl mx-auto">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-light text-primary">
              Featured Projects
            </h2>
            <p className="text-muted-foreground">Exceptional designs created for exceptional spaces</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <div className="group overflow-hidden rounded-sm cursor-pointer">
              <div className="relative h-80 overflow-hidden bg-muted">
                <img
                  src="https://images.unsplash.com/photo-1600121848334-3fbb94b39f6d?w=600&h=600&fit=crop"
                  alt="Modern bedroom design"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="pt-6 space-y-2">
                <h3 className="text-xl font-medium text-primary">Contemporary Minimalism</h3>
                <p className="text-sm text-muted-foreground">A serene bedroom combining luxury and simplicity</p>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group overflow-hidden rounded-sm cursor-pointer">
              <div className="relative h-60 overflow-hidden bg-muted">
                <img
                  src="https://images.unsplash.com/photo-1600210174714-c3e8c7e2f7e9?w=600&h=600&fit=crop"
                  alt="Living room with plants"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="pt-6 space-y-2">
                <h3 className="text-xl font-medium text-primary">Living Essence</h3>
                <p className="text-sm text-muted-foreground">Nature-inspired interiors with organic elements</p>
              </div>
            </div>

            {/* Project 3 */}
            <div className="group overflow-hidden rounded-sm cursor-pointer">
              <div className="relative h-60 overflow-hidden bg-muted">
                <img
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=600&fit=crop"
                  alt="Home office space"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="pt-6 space-y-2">
                <h3 className="text-xl font-medium text-primary">Modern Workspace</h3>
                <p className="text-sm text-muted-foreground">Productive and inspiring home office environment</p>
              </div>
            </div>

            {/* Project 4 */}
            <div className="group overflow-hidden rounded-sm cursor-pointer">
              <div className="relative h-60 overflow-hidden bg-muted">
                <img
                  src="https://images.unsplash.com/photo-1631679706909-1844bbd93648?w=600&h=600&fit=crop"
                  alt="Kitchen design"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="pt-2 space-y-2">
                <h3 className="text-xl font-medium text-primary">Culinary Luxury</h3>
                <p className="text-sm text-muted-foreground">Designer kitchens for modern living</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-5 px-6 md:px-8 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-primary">
              Our Services
            </h2>
            <p className="text-muted-foreground">Complete design solutions tailored to your vision</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Space Planning',
                description: 'Strategic layouts that maximize functionality and flow',
              },
              {
                title: 'Color Consultation',
                description: 'Expert guidance on palettes that reflect your personality',
              },
              {
                title: 'Furniture Curation',
                description: 'Handpicked pieces that balance comfort and aesthetics',
              },
            ].map((service, idx) => (
              <div key={idx} className="group p-8 bg-background rounded-sm hover:shadow-lg transition-all duration-300 cursor-pointer">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent/40 transition-colors">
                  <div className="w-6 h-6 border-2 border-accent rounded-full" />
                </div>
                <h3 className="text-xl font-medium text-primary mb-3">{service.title}</h3>
                <p className="text-muted-foreground text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 md:px-8 bg-gradient-to-r from-primary to-primary/80">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-light text-primary-foreground leading-tight">
            Ready to Transform Your Space?
          </h2>
          <p className="text-lg text-primary-foreground/90">
            Let{"'"}s create something beautiful together. Schedule a consultation with our design team today.
          </p>
          <button className="px-8 py-4 bg-primary-foreground text-primary hover:opacity-90 transition-opacity font-medium text-lg">
            Start Your Journey
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12 px-6 md:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <h4 className="text-lg font-medium">STUDIO.</h4>
            <p className="text-sm opacity-80">Redefining interior design for modern living.</p>
          </div>
          <div className="space-y-3">
            <h5 className="font-medium">Navigation</h5>
            <ul className="text-sm space-y-2 opacity-80">
              <li><a href="#" className="hover:opacity-100 transition-opacity">Collections</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">About</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Services</a></li>
            </ul>
          </div>
          <div className="space-y-3">
            <h5 className="font-medium">Connect</h5>
            <ul className="text-sm space-y-2 opacity-80">
              <li><a href="#" className="hover:opacity-100 transition-opacity">Instagram</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Pinterest</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Email</a></li>
            </ul>
          </div>
          <div className="space-y-3">
            <h5 className="font-medium">Contact</h5>
            <p className="text-sm opacity-80">hello@studio.design</p>
            <p className="text-sm opacity-80">+1 (555) 123-4567</p>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm opacity-80">
          <p>&copy; 2024 STUDIO. All rights reserved.</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInDelayed {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          20% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInDelayed2 {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          40% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-fade-in-delayed {
          animation: fadeInDelayed 1.2s ease-out;
        }

        .animate-fade-in-delayed-2 {
          animation: fadeInDelayed2 1.4s ease-out;
        }
      `}</style>
    </div>
  );
}
