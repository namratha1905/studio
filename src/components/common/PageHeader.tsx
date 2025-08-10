interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="text-center my-8 md:my-12">
      <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">{title}</h1>
      {subtitle && <p className="mt-4 text-lg md:text-xl text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
