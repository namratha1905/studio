import { PageHeader } from "@/components/common/PageHeader";
import { QAComponent } from "@/components/QAComponent";
import { WandIcon } from "@/components/icons/WandIcon";

export default function QAPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Ask the Oracle"
        subtitle="Have a question about the obscurities of the Harry Potter universe? The Oracle has answers."
      />
      <div className="flex justify-center">
        <div className="w-full max-w-3xl flex flex-col items-center">
          <WandIcon className="w-16 h-16 text-primary mb-6" />
          <QAComponent />
        </div>
      </div>
    </div>
  );
}
