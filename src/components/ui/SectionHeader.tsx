import { GlowBadge } from "./GlowBadge";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  accent?: "violet" | "cyan" | "pink";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  accent = "cyan",
}: SectionHeaderProps) {
  return (
    <div className="mb-12 max-w-2xl md:mb-16">
      <GlowBadge accent={accent} className="mb-4">
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
        {eyebrow}
      </GlowBadge>
      <h2 className="font-heading text-3xl font-bold tracking-tight text-[#1C1917] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#57534E] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
