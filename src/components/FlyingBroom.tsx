import { BroomIcon } from '@/components/icons/BroomIcon';

export function FlyingBroom() {
  return (
    <div className="absolute top-1/4 left-0 w-20 h-20 flying-broom-animation opacity-60 pointer-events-none z-0">
      <BroomIcon className="w-full h-full text-foreground/50 -rotate-45" />
    </div>
  );
}
