import { ReactNode } from "react";
import { designTokens } from "@/lib/design-tokens";

interface ContainerProps {
  children: ReactNode;
}

export default function Container({
  children,
}: ContainerProps) {
  return (
    <div
      className={`
        mx-auto
        ${designTokens.layout.maxWidth}
        ${designTokens.spacing.container}
      `}
    >
      {children}
    </div>
  );
}