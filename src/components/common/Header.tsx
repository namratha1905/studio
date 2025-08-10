import Link from 'next/link';
import { LightningBoltIcon } from '@/components/icons/LightningBoltIcon';
import { WandIcon } from '@/components/icons/WandIcon';
import { HogwartsIcon } from '@/components/icons/HogwartsIcon';
import { PhoenixIcon } from '@/components/icons/PhoenixIcon';
import { SnitchIcon } from '@/components/icons/SnitchIcon';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2 mr-6">
          <LightningBoltIcon className="h-8 w-8 text-primary" />
          <span className="font-headline text-xl font-bold tracking-wider">Wizarding World Gazette</span>
        </Link>
        <nav className="hidden md:flex items-center gap-2">
          <Button asChild variant="ghost" className="themed-button !bg-transparent !shadow-none !hover:scale-105 !active:scale-100">
            <Link href="/">
              <HogwartsIcon className="themed-button-icon mr-2" />
              Home
            </Link>
          </Button>
          <Button asChild variant="ghost" className="themed-button !bg-transparent !shadow-none !hover:scale-105 !active:scale-100">
            <Link href="/lore">
              <PhoenixIcon className="themed-button-icon mr-2" />
              Lore
            </Link>
          </Button>
          <Button asChild variant="ghost" className="themed-button !bg-transparent !shadow-none !hover:scale-105 !active:scale-100">
            <Link href="/games">
              <SnitchIcon className="themed-button-icon mr-2" />
              Games
            </Link>
          </Button>
          <Button asChild variant="ghost" className="themed-button !bg-transparent !shadow-none !hover:scale-105 !active:scale-100">
            <Link href="/qa">
              <WandIcon className="themed-button-icon mr-2" />
              Ask the Oracle
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
