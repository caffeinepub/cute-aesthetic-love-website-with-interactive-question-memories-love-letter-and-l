import { Heart, Sparkles, Star } from 'lucide-react';
import { copy } from '../../config/copy';

export default function StickerPhrases() {
  const stickers = copy.loveLetter.stickers;
  
  const stickerConfigs = [
    { position: 'top-4 left-4', rotation: '-rotate-6', icon: Heart },
    { position: 'top-12 right-8', rotation: 'rotate-12', icon: Heart },
    { position: 'top-32 left-12', rotation: 'rotate-6', icon: Sparkles },
    { position: 'bottom-32 right-4', rotation: '-rotate-12', icon: Star },
    { position: 'bottom-12 left-8', rotation: 'rotate-3', icon: Heart },
    { position: 'top-48 right-16', rotation: '-rotate-6', icon: Sparkles },
    { position: 'bottom-48 left-16', rotation: 'rotate-12', icon: Star },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none">
      {stickers.map((text, index) => {
        const config = stickerConfigs[index % stickerConfigs.length];
        const Icon = config.icon;
        
        return (
          <div
            key={index}
            className={`absolute ${config.position} ${config.rotation} animate-float hidden md:block`}
            style={{ animationDelay: `${index * 0.3}s` }}
          >
            <div className="bg-love/90 text-primary-foreground px-3 py-2 rounded-2xl shadow-cute text-sm font-semibold flex items-center gap-2 border-2 border-love-light">
              <Icon className="w-4 h-4" />
              {text}
            </div>
          </div>
        );
      })}
    </div>
  );
}
