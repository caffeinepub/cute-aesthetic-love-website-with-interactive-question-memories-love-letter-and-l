import { Heart, Sparkles } from 'lucide-react';

interface MemoriesCarouselProps {
  scene: {
    image: string;
    title: string;
    quotes: string[];
  };
  sceneNumber: number;
  totalScenes: number;
}

export default function MemoriesCarousel({ scene, sceneNumber, totalScenes }: MemoriesCarouselProps) {
  return (
    <div className="relative max-w-5xl mx-auto">
      {/* Main Scene */}
      <div className="relative rounded-3xl overflow-hidden shadow-cute-lg border-2 border-love/20 bg-card/80 backdrop-blur-sm">
        <div className="aspect-video relative">
          <img
            src={scene.image}
            alt={scene.title}
            className="w-full h-full object-cover"
          />
          
          {/* Overlay gradient for better text visibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          
          {/* Title overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg">
              {scene.title}
            </h2>
          </div>
        </div>
      </div>

      {/* Quote Callouts - Positioned below the image */}
      <div className="mt-8 space-y-4 px-4 md:px-0">
        <div className="flex items-start gap-3 bg-love-light/90 backdrop-blur-sm rounded-2xl px-5 py-3 shadow-cute border border-love/30 max-w-md animate-float">
          <Heart className="w-5 h-5 text-love fill-love flex-shrink-0 mt-0.5" />
          <p className="text-sm md:text-base font-medium text-foreground leading-relaxed">
            {scene.quotes[0]}
          </p>
        </div>

        <div className="flex items-start gap-3 bg-accent/90 backdrop-blur-sm rounded-2xl px-5 py-3 shadow-cute border border-love/30 max-w-md ml-auto animate-float-delayed">
          <Sparkles className="w-5 h-5 text-love flex-shrink-0 mt-0.5" />
          <p className="text-sm md:text-base font-medium text-foreground leading-relaxed">
            {scene.quotes[1]}
          </p>
        </div>

        <div className="flex items-start gap-3 bg-secondary/90 backdrop-blur-sm rounded-2xl px-5 py-3 shadow-cute border border-love/30 max-w-md mx-auto animate-gentle-bounce">
          <Heart className="w-5 h-5 text-love fill-love flex-shrink-0 mt-0.5" />
          <p className="text-sm md:text-base font-medium text-foreground leading-relaxed">
            {scene.quotes[2]}
          </p>
        </div>
      </div>

      {/* Scene counter */}
      <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-cute border border-love/30">
        <p className="text-sm font-semibold text-foreground">
          {sceneNumber} / {totalScenes}
        </p>
      </div>
    </div>
  );
}
