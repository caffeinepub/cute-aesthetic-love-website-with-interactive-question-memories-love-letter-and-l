import { useNavigate } from '@tanstack/react-router';
import { ArrowLeft, Heart } from 'lucide-react';
import PrimaryButton from '../components/common/PrimaryButton';
import StickerPhrases from '../components/love-letter/StickerPhrases';
import { copy } from '../config/copy';

export default function LoveLetterPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-love-light/10 to-secondary/20 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Heart className="absolute top-10 right-10 text-love/10 w-20 h-20 animate-float" />
        <Heart className="absolute bottom-20 left-10 text-love/10 w-16 h-16 animate-float-delayed" />
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <div className="flex items-center mb-8">
          <PrimaryButton
            onClick={() => navigate({ to: '/blocks' })}
            variant="ghost"
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            {copy.loveLetter.backButton}
          </PrimaryButton>
        </div>

        {/* Letter Container */}
        <div className="max-w-3xl mx-auto relative">
          <StickerPhrases />

          <div className="bg-card/90 backdrop-blur-sm rounded-3xl shadow-cute-lg p-8 md:p-12 border-2 border-love/20 relative">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-love mb-2">
                {copy.loveLetter.heading}
              </h1>
              <p className="text-lg text-muted-foreground italic">
                {copy.loveLetter.subheading}
              </p>
            </div>

            <div className="prose prose-lg max-w-none text-foreground whitespace-pre-line leading-relaxed">
              {copy.loveLetter.content}
            </div>

            {/* Decorative hearts at bottom */}
            <div className="flex justify-center gap-2 mt-8">
              <Heart className="w-6 h-6 text-love fill-love animate-heart-beat" />
              <Heart className="w-6 h-6 text-love fill-love animate-heart-beat" style={{ animationDelay: '0.2s' }} />
              <Heart className="w-6 h-6 text-love fill-love animate-heart-beat" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
