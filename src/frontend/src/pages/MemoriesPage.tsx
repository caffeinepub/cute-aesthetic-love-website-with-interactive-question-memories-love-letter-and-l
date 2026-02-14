import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import PrimaryButton from '../components/common/PrimaryButton';
import MemoriesCarousel from '../components/memories/MemoriesCarousel';
import { copy } from '../config/copy';

export default function MemoriesPage() {
  const navigate = useNavigate();
  const [currentScene, setCurrentScene] = useState(0);

  const scenes = [
    {
      image: '/assets/generated/memory-01-beach.dim_1600x900.png',
      title: copy.memories.scenes[0].title,
      quotes: copy.memories.scenes[0].quotes,
    },
    {
      image: '/assets/generated/memory-02-road.dim_1600x900.png',
      title: copy.memories.scenes[1].title,
      quotes: copy.memories.scenes[1].quotes,
    },
    {
      image: '/assets/generated/memory-03-textile.dim_1600x900.png',
      title: copy.memories.scenes[2].title,
      quotes: copy.memories.scenes[2].quotes,
    },
  ];

  const handlePrevious = () => {
    setCurrentScene((prev) => (prev > 0 ? prev - 1 : scenes.length - 1));
  };

  const handleNext = () => {
    setCurrentScene((prev) => (prev < scenes.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-love-light/10 to-accent/10">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <PrimaryButton
            onClick={() => navigate({ to: '/blocks' })}
            variant="ghost"
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            {copy.memories.backButton}
          </PrimaryButton>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            {copy.memories.heading}
          </h1>
          <div className="w-20" /> {/* Spacer for centering */}
        </div>

        {/* Carousel */}
        <MemoriesCarousel
          scene={scenes[currentScene]}
          sceneNumber={currentScene + 1}
          totalScenes={scenes.length}
        />

        {/* Navigation Controls */}
        <div className="flex items-center justify-center gap-4 mt-12">
          <PrimaryButton
            onClick={handlePrevious}
            variant="secondary"
            className="rounded-full w-12 h-12 p-0"
          >
            <ChevronLeft className="w-6 h-6" />
          </PrimaryButton>

          <div className="flex gap-2">
            {scenes.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentScene(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentScene
                    ? 'bg-love w-8'
                    : 'bg-muted hover:bg-love/50'
                }`}
                aria-label={`Go to scene ${index + 1}`}
              />
            ))}
          </div>

          <PrimaryButton
            onClick={handleNext}
            variant="secondary"
            className="rounded-full w-12 h-12 p-0"
          >
            <ChevronRight className="w-6 h-6" />
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}
