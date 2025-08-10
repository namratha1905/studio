import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FlyingBroom } from '@/components/FlyingBroom';
import { PageHeader } from '@/components/common/PageHeader';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <FlyingBroom />
      <PageHeader
        title="Welcome to the Wizarding World Gazette"
        subtitle="Your Ultimate Companion to the Harry Potter Universe"
      />

      <div className="grid gap-8 md:grid-cols-2">
        <Card className="hover:shadow-2xl transition-shadow duration-300">
          <CardHeader>
            <Image
              src="https://placehold.co/600x400.png"
              alt="Books"
              width={600}
              height={400}
              className="rounded-t-lg object-cover"
              data-ai-hint="books library"
            />
            <CardTitle className="mt-4 font-headline">The Books</CardTitle>
            <CardDescription>Explore the seven-book series that started it all.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-body">Delve into the magical world created by J.K. Rowling. Learn about the intricate plots, beloved characters, and the rich tapestry of the wizarding world woven through the pages of the Harry Potter books.</p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-2xl transition-shadow duration-300">
          <CardHeader>
            <Image
              src="https://placehold.co/600x400.png"
              alt="Movies"
              width={600}
              height={400}
              className="rounded-t-lg object-cover"
              data-ai-hint="movie film"
            />
            <CardTitle className="mt-4 font-headline">The Movies</CardTitle>
            <CardDescription>From the Sorcerer's Stone to the Deathly Hallows.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-body">Experience the magic on the big screen. Discover behind-the-scenes facts, cast information, and how the filmmakers brought the enchanting world of Harry Potter to life.</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-2xl transition-shadow duration-300">
          <CardHeader>
            <Image
              src="https://placehold.co/600x400.png"
              alt="Characters"
              width={600}
              height={400}
              className="rounded-t-lg object-cover"
              data-ai-hint="portrait gallery"
            />
            <CardTitle className="mt-4 font-headline">The Characters</CardTitle>
            <CardDescription>Meet the witches, wizards, and magical creatures.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-body">From the brave Harry Potter to the wise Albus Dumbledore and the sinister Lord Voldemort. Learn about the heroes, villains, and everyone in between.</p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-2xl transition-shadow duration-300">
          <CardHeader>
            <Image
              src="https://placehold.co/600x400.png"
              alt="Behind the Scenes"
              width={600}
              height={400}
              className="rounded-t-lg object-cover"
              data-ai-hint="film set"
            />
            <CardTitle className="mt-4 font-headline">Behind the Magic</CardTitle>
            <CardDescription>The making of a global phenomenon.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-body">Uncover the secrets of the filmmaking process, the creation of the books, and the author who imagined it all. Check out external resources for more info!</p>
            <Button asChild className="themed-button mt-4">
              <a href="https://www.wizardingworld.com/" target="_blank" rel="noopener noreferrer">
                Visit Wizarding World
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
