import { Heart, AlertTriangle } from 'lucide-react';
import { copy } from '../../config/copy';

interface MessageOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'ronaldo' | 'you';
}

export default function MessageOverlay({ isOpen, onClose, type }: MessageOverlayProps) {
  if (!isOpen) return null;

  const messages = {
    ronaldo: {
      title: copy.overlay.ronaldo.title,
      message: copy.overlay.ronaldo.message,
      icon: AlertTriangle,
      iconColor: 'text-destructive',
      bgColor: 'from-destructive/20 to-destructive/10',
      button: copy.overlay.ronaldo.button,
      textColor: 'text-white',
    },
    you: {
      title: copy.overlay.you.title,
      message: copy.overlay.you.message,
      icon: Heart,
      iconColor: 'text-love',
      bgColor: 'from-love/20 to-love-light/30',
      button: copy.overlay.you.button,
      textColor: 'text-foreground',
    },
  };

  const config = messages[type];
  const Icon = config.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-slide-in-up">
      <div
        className={`bg-gradient-to-br ${config.bgColor} bg-card/95 backdrop-blur-md rounded-3xl shadow-cute-lg p-8 md:p-12 max-w-md w-full border-2 border-love/20 animate-gentle-bounce`}
      >
        <div className="flex flex-col items-center text-center space-y-6">
          <div className={`${config.iconColor} animate-heart-beat`}>
            <Icon className="w-20 h-20" />
          </div>
          <h2 className={`text-3xl font-bold ${config.textColor}`}>{config.title}</h2>
          <p className={`text-xl ${config.textColor}`}>{config.message}</p>
          <button
            onClick={onClose}
            className="mt-4 px-8 py-3 bg-love text-primary-foreground rounded-2xl font-semibold hover:bg-love/90 hover:scale-105 transition-all duration-300 shadow-cute"
          >
            {config.button}
          </button>
        </div>
      </div>
    </div>
  );
}
