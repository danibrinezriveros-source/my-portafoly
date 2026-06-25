import { ReactNode } from "react";
import { designTokens } from "@/lib/design-tokens";

interface SectionProps {
  id?: string;
  children: ReactNode;
}

export default function Section({
  id,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={designTokens.spacing.section}
    >
      {children}
    </section>
  );
}