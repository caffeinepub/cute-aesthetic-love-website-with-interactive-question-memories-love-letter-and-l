import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Heart } from 'lucide-react';
import HeroScene from '../components/home/HeroScene';
import MessageOverlay from '../components/common/MessageOverlay';
import PrimaryButton from '../components/common/PrimaryButton';
import { copy } from '../config/copy';

export default function HomePage() {
  const navigate = useNavigate();
  const [showMessage, setShowMessage] = useState(false);
  const [messageType, setMessageType] = useState<'ronaldo' | 'you'>('you');

  const handleChoice = (choice: 'ronaldo' | 'you') => {
    setMessageType(choice);
    setShowMessage(true);
  };

  const handleMessageClose = () => {
    setShowMessage(false);
    if (messageType === 'you') {
      // Set session flag and navigate
      sessionStorage.setItem('answered-correctly', 'true');
      setTimeout(() => {
        navigate({ to: '/blocks' });
      }, 500);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-love-light via-background to-secondary relative overflow-hidden">
      {/* Floating hearts decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Heart className="absolute top-20 left-10 text-love/20 w-8 h-8 animate-float" />
        <Heart className="absolute top-40 right-20 text-love/30 w-6 h-6 animate-float-delayed" />
        <Heart className="absolute bottom-32 left-1/4 text-love/20 w-10 h-10 animate-gentle-bounce" />
        <Heart className="absolute top-1/3 right-1/3 text-love/15 w-12 h-12 animate-sparkle" />
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Hero Animation */}
        <HeroScene />

        {/* Question Section */}
        <div className="max-w-2xl mx-auto mt-12 animate-slide-in-up">
          <div className="bg-card/80 backdrop-blur-sm rounded-3xl shadow-cute-lg p-8 md:p-12 border-2 border-love/20">
            <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-foreground">
              {copy.home.question}
            </h1>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <PrimaryButton
                onClick={() => handleChoice('you')}
                variant="primary"
                className="w-full sm:w-auto"
              >
                <Heart className="w-5 h-5 mr-2" />
                {copy.home.buttonYou}
              </PrimaryButton>

              <PrimaryButton
                onClick={() => handleChoice('ronaldo')}
                variant="secondary"
                className="w-full sm:w-auto"
              >
                {copy.home.buttonRonaldo}
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>

      {/* Message Overlay */}
      <MessageOverlay
        isOpen={showMessage}
        onClose={handleMessageClose}
        type={messageType}
      />
    </div>
  );
}
