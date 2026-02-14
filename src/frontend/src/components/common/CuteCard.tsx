import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface CuteCardProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

const CuteCard = forwardRef<HTMLDivElement, CuteCardProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'bg-card/80 backdrop-blur-sm rounded-3xl shadow-cute border-2 border-love/10 hover:shadow-cute-lg hover:border-love/30 transition-all duration-300',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CuteCard.displayName = 'CuteCard';

export default CuteCard;
