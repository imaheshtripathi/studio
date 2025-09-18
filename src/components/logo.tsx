import { cn } from '@/lib/utils';
import Image from 'next/image';

const Logo = ({ className, iconClassName }: { className?: string; iconClassName?: string }) => {
  return (
    <div className={cn('flex items-center gap-2 font-bold', className)}>
      <Image src="/logo.png" alt="JanMitra Digital Logo" width={180} height={50} className={cn(iconClassName)} />
    </div>
  );
};

export default Logo;
