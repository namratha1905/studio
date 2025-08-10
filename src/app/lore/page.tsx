import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PageHeader } from "@/components/common/PageHeader";
import { PhoenixIcon } from "@/components/icons/PhoenixIcon";
import { DeathlyHallowsIcon } from "@/components/icons/DeathlyHallowsIcon";
import { WandIcon } from "@/components/icons/WandIcon";
import { HogwartsIcon } from "@/components/icons/HogwartsIcon";

export default function LorePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Deep Dive into Wizarding Lore"
        subtitle="Uncover the secrets and stories that shape the world of Harry Potter."
      />

      <Accordion type="single" collapsible className="w-full max-w-3xl mx-auto">
        <AccordionItem value="item-1">
          <AccordionTrigger className="font-headline text-lg hover:no-underline">
            <div className="flex items-center gap-4">
              <PhoenixIcon className="h-6 w-6 text-primary" />
              <span>The Order of the Phoenix</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="p-4 font-body text-base">
            The Order of the Phoenix was a secret society founded by Albus Dumbledore to oppose Lord Voldemort and his Death Eaters. The original Order was created in the 1970s. After Voldemort's first defeat, the Order disbanded. It was reformed in 1995 after Voldemort's return. The Order's headquarters was at Number 12, Grimmauld Place, the ancestral home of the Black family.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger className="font-headline text-lg hover:no-underline">
            <div className="flex items-center gap-4">
              <DeathlyHallowsIcon className="h-6 w-6 text-primary" />
              <span>The Godric's Hollow Tragedy</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="p-4 font-body text-base">
            On Halloween night in 1981, Lord Voldemort arrived at Godric's Hollow to kill the infant Harry Potter. He murdered James and Lily Potter, who died protecting their son. When Voldemort cast the Killing Curse on Harry, it rebounded due to Lily's loving sacrifice, vanquishing Voldemort's physical form and leaving Harry with his lightning-bolt scar. This event marked the end of the First Wizarding War.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger className="font-headline text-lg hover:no-underline">
            <div className="flex items-center gap-4">
              <WandIcon className="h-6 w-6 text-primary" />
              <span>The Story of Lord Voldemort</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="p-4 font-body text-base">
            Born Tom Marvolo Riddle, Lord Voldemort was the most powerful and dangerous Dark Wizard of all time. He was a half-blood, descended from Salazar Slytherin on his mother's side. Obsessed with purity of blood and achieving immortality, he split his soul into eight pieces, creating seven Horcruxes. His reign of terror defined two major conflicts in the wizarding world.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-4">
          <AccordionTrigger className="font-headline text-lg hover:no-underline">
            <div className="flex items-center gap-4">
              <HogwartsIcon className="h-6 w-6 text-primary" />
              <span>The Founding of Hogwarts</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="p-4 font-body text-base">
            Hogwarts School of Witchcraft and Wizardry was founded over a thousand years ago by four of the greatest witches and wizards of the age: Godric Gryffindor, Helga Hufflepuff, Rowena Ravenclaw, and Salazar Slytherin. They each created a house bearing their name. The founders' differing views on who should be admitted to the school, particularly Slytherin's belief in pure-blood supremacy, eventually led to a rift between them.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
