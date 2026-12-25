import type { AriaAttributes } from "react";

type NoamLogoProps = AriaAttributes & {
  variant?: "wordmark" | "isotipo";
  className?: string;
};

export function NoamLogo({ variant = "wordmark", className = "", ...props }: NoamLogoProps) {
  const enso = <use href="/noam-enso.svg#enso" />;
  if (variant === "isotipo") {
    return (
      <svg viewBox="0 0 600 600" role="img" aria-label="NOAM" className={`noam-enso ${className}`.trim()} {...props}>
        {enso}
      </svg>
    );
  }

  // Place the SVG before the hidden O to preserve the original O-A kerning.
  return (
    <span role="img" aria-label="NOAM" className={`noam-logo ${className}`.trim()} {...props}>
      N<span className="noam-logo__o">
        <svg viewBox="26 26 548 548" aria-hidden="true">{enso}</svg>
        <span>O</span>
      </span>AM
    </span>
  );
}
