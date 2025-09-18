import { cn } from '@/lib/utils';

const Logo = ({ className }: { className?: string; iconClassName?: string }) => {
  return (
    <div className={cn('flex items-center gap-2 font-bold text-2xl text-primary', className)}>
      <span>Janmitra</span>
    </div>
  );
};

export default Logo;
