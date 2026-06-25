import { ReactNode } from "react";
import { designTokens } from "@/lib/design-tokens";

interface CardProps {
  children: ReactNode;
}

export default function Card({
  children,
}: CardProps) {
  return (
    <div
      className={`
        bg-white
        p-6
        ${designTokens.radius.card}
        ${designTokens.shadow.soft}
      `}
    >
      {children}
    </div>
  );
}