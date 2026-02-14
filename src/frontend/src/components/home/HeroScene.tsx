import { Heart } from 'lucide-react';
import { copy } from '../../config/copy';

export default function HeroScene() {
  return (
    <div className="relative w-full max-w-4xl mx-auto mb-8">
      <div className="relative aspect-video rounded-3xl overflow-hidden shadow-cute-lg border-2 border-love/20">
        <img
          src="/assets/generated/home-hero.dim_1600x900.png"
          alt={copy.home.heroAlt}
          className="w-full h-full object-cover"
        />
        
        {/* Floating hearts overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <Heart className="absolute top-1/4 left-1/4 text-love fill-love w-8 h-8 animate-float opacity-80" />
          <Heart className="absolute top-1/3 right-1/4 text-love fill-love w-6 h-6 animate-float-delayed opacity-70" />
          <Heart className="absolute bottom-1/3 left-1/3 text-love fill-love w-10 h-10 animate-gentle-bounce opacity-60" />
          <Heart className="absolute bottom-1/4 right-1/3 text-love fill-love w-7 h-7 animate-sparkle opacity-75" />
        </div>
      </div>
    </div>
  );
}
