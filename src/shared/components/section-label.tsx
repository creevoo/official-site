type SectionLabelProps = {
  children: React.ReactNode;
};

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <span className="hover:-translate-y-1 flex cursor-pointer items-center gap-3 rounded-full border-2 border-border border-dashed px-4 py-2 text-foreground/60 text-sm transition-all duration-300 hover:border-accent hover:text-foreground">
      {children}
    </span>
  );
}
