import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Heart, BookHeart, Mail, Sparkles } from 'lucide-react';
import CuteCard from '../components/common/CuteCard';
import { copy } from '../config/copy';

export default function BlocksPage() {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user answered correctly
    const answered = sessionStorage.getItem('answered-correctly');
    if (!answered) {
      navigate({ to: '/' });
    }
  }, [navigate]);

  const blocks = [
    {
      title: copy.blocks.memories.title,
      description: copy.blocks.memories.description,
      icon: BookHeart,
      path: '/memories',
      gradient: 'from-love/20 to-love-light/30',
    },
    {
      title: copy.blocks.loveLetter.title,
      description: copy.blocks.loveLetter.description,
      icon: Mail,
      path: '/love-letter',
      gradient: 'from-accent/20 to-secondary/30',
    },
    {
      title: copy.blocks.game.title,
      description: copy.blocks.game.description,
      icon: Sparkles,
      path: '/game',
      gradient: 'from-primary/20 to-love/30',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-love-light/10 to-secondary/20 relative overflow-hidden">
      {/* Decorative hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Heart className="absolute top-10 left-10 text-love/10 w-16 h-16 animate-float" />
        <Heart className="absolute bottom-20 right-10 text-love/10 w-20 h-20 animate-float-delayed" />
        <Heart className="absolute top-1/2 left-1/4 text-love/5 w-24 h-24 animate-sparkle" />
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="text-center mb-12 animate-slide-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            {copy.blocks.heading}
          </h1>
          <p className="text-lg text-muted-foreground">
            {copy.blocks.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {blocks.map((block, index) => (
            <CuteCard
              key={block.path}
              onClick={() => navigate({ to: block.path })}
              className={`animate-slide-in-up cursor-pointer hover:scale-105 transition-transform duration-300`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`bg-gradient-to-br ${block.gradient} rounded-2xl p-8 h-full flex flex-col items-center justify-center text-center space-y-4`}>
                <div className="bg-card/80 backdrop-blur-sm rounded-full p-6 shadow-cute">
                  <block.icon className="w-12 h-12 text-love" />
                </div>
                <h2 className="text-2xl font-bold text-foreground">{block.title}</h2>
                <p className="text-muted-foreground">{block.description}</p>
              </div>
            </CuteCard>
          ))}
        </div>
      </div>
    </div>
  );
}
