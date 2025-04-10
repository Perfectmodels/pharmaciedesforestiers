
import React from 'react';
import { Link } from 'react-router-dom';

interface HeroProps {
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaLink?: string;
  imageBg?: 'pharmacy' | 'cosmetics';
}

const Hero: React.FC<HeroProps> = ({ 
  title, 
  subtitle, 
  ctaText = "En savoir plus", 
  ctaLink = "/about",
  imageBg = 'pharmacy'
}) => {
  const bgStyle = imageBg === 'cosmetics' 
    ? "bg-[url('https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=2070')] bg-cover bg-center"
    : "bg-[url('https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=2069')] bg-cover bg-center";

  return (
    <div className={`relative ${bgStyle} py-24 md:py-32`}>
      <div className="absolute inset-0 bg-pharmacy-dark/60"></div>
      <div className="container relative mx-auto px-4 z-10 text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 animate-fade-in">{title}</h1>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8 animate-slide-in">{subtitle}</p>
        {ctaText && ctaLink && (
          <Link 
            to={ctaLink} 
            className="inline-block btn-primary animate-fade-in"
          >
            {ctaText}
          </Link>
        )}
      </div>
    </div>
  );
};

export default Hero;
