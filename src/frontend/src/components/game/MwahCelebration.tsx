import { Heart, Sparkles } from 'lucide-react';
import { copy } from '../../config/copy';

interface MwahCelebrationProps {
  onClose: () => void;
}

export default function MwahCelebration({ onClose }: MwahCelebrationProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-slide-in-up">
      <div className="bg-gradient-to-br from-love/30 to-love-light/40 bg-card/95 backdrop-blur-md rounded-3xl shadow-cute-lg p-8 md:p-12 max-w-lg w-full border-2 border-love/30 relative overflow-hidden">
        {/* Floating hearts animation */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <Heart className="absolute top-10 left-10 text-love/30 w-8 h-8 animate-float" />
          <Heart className="absolute top-20 right-10 text-love/40 w-6 h-6 animate-float-delayed" />
          <Heart className="absolute bottom-20 left-20 text-love/30 w-10 h-10 animate-gentle-bounce" />
          <Sparkles className="absolute top-1/3 right-1/4 text-love/20 w-8 h-8 animate-sparkle" />
        </div>

        <div className="flex flex-col items-center text-center space-y-6 relative z-10">
          <div className="text-8xl animate-heart-beat">
            {copy.celebration.emoji}
          </div>
          
          <h2 className="text-4xl font-bold text-love animate-gentle-bounce">
            {copy.celebration.mwah}
          </h2>
          
          <p className="text-xl text-foreground whitespace-pre-line leading-relaxed">
            {copy.celebration.message}
          </p>

          <div className="flex gap-2 mt-4">
            <Heart className="w-6 h-6 text-love fill-love animate-heart-beat" />
            <Heart className="w-6 h-6 text-love fill-love animate-heart-beat" style={{ animationDelay: '0.2s' }} />
            <Heart className="w-6 h-6 text-love fill-love animate-heart-beat" style={{ animationDelay: '0.4s' }} />
          </div>

          <button
            onClick={onClose}
            className="mt-6 px-8 py-3 bg-love text-primary-foreground rounded-2xl font-semibold hover:bg-love/90 hover:scale-105 transition-all duration-300 shadow-cute"
          >
            {copy.celebration.closeButton}
          </button>
        </div>
      </div>
    </div>
  );
}
