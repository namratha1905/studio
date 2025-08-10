import { PageHeader } from "@/components/common/PageHeader";
import { Quiz } from "@/components/Quiz";

export default function GamesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Magical Games & Puzzles"
        subtitle="Test your knowledge and skill!"
      />
      <div className="flex flex-col items-center gap-12">
        <div className="w-full max-w-2xl">
          <h2 className="font-headline text-2xl font-bold text-center mb-6">Wizarding World Quiz</h2>
          <Quiz />
        </div>
        
        <div className="text-center p-8 border-dashed border-2 rounded-lg">
          <h2 className="font-headline text-2xl font-bold mb-4">Flying Practice</h2>
          <p className="text-muted-foreground">More magical games and interactive experiences coming soon!</p>
          <p className="mt-2 text-sm">Did you spot the flying broom on our homepage? We're working on making it an interactive game!</p>
        </div>
      </div>
    </div>
  );
}
