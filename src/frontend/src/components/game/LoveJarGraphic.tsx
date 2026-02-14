interface LoveJarGraphicProps {
  fillLevel: number;
  totalLevels: number;
}

export default function LoveJarGraphic({ fillLevel, totalLevels }: LoveJarGraphicProps) {
  const fillPercentage = (fillLevel / totalLevels) * 100;

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative w-64 h-80 mx-auto">
        {/* Jar container */}
        <div className="absolute inset-0 flex items-end justify-center">
          <div className="relative w-48 h-64 bg-gradient-to-b from-transparent to-card/30 rounded-b-3xl border-4 border-love/40 overflow-hidden">
            {/* Fill animation */}
            <div
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-love to-love-light transition-all duration-1000 ease-out"
              style={{ height: `${fillPercentage}%` }}
            >
              {/* Sparkles in the jar */}
              {fillLevel > 0 && (
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute top-2 left-4 w-2 h-2 bg-white rounded-full animate-sparkle" />
                  <div className="absolute top-8 right-6 w-1.5 h-1.5 bg-white rounded-full animate-sparkle" style={{ animationDelay: '0.3s' }} />
                  <div className="absolute bottom-12 left-8 w-2 h-2 bg-white rounded-full animate-sparkle" style={{ animationDelay: '0.6s' }} />
                </div>
              )}
            </div>
            
            {/* Jar lid */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-love/60 rounded-t-xl border-4 border-love/40" />
          </div>
        </div>

        {/* Label */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-12 bg-card/90 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-cute border border-love/30">
          <p className="text-sm font-semibold text-foreground text-center">
            {fillLevel} / {totalLevels} Love Points
          </p>
        </div>
      </div>
    </div>
  );
}
