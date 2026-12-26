import type { AriaAttributes } from "react";

type NoamLogoProps = AriaAttributes & {
  variant?: "wordmark" | "isotipo" | "navigation";
  className?: string;
};

export function NoamLogo({ variant = "wordmark", className = "", ...props }: NoamLogoProps) {
  if (variant === "navigation") {
    return (
      <span className={`noam-brand-nav ${className}`.trim()} {...props}>
        <NoamLogo variant="wordmark" />
        <NoamLogo variant="isotipo" />
      </span>
    );
  }

  const icon = variant === "isotipo";
  return (
    <svg
      role="img"
      aria-label="NOAM"
      focusable="false"
      viewBox={icon ? "0 0 56 56" : "0 0 242 56"}
      className={`${icon ? "noam-enso" : "noam-logo"} ${className}`.trim()}
      {...props}
    >
      <use href={icon ? "/wordmark.svg#enso" : "/wordmark.svg#wordmark"} />
    </svg>
  );
}
