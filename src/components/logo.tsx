import { Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

const Logo = ({ className, iconClassName }: { className?: string; iconClassName?: string }) => {
  return (
    <div className={cn('flex items-center gap-2 text-primary font-bold', className)}>
      <Leaf className={cn('h-6 w-6 text-foreground', iconClassName)} />
      <span className="text-xl font-headline">JanMitra Digital</span>
    </div>
  );
};

export default Logo;
