import type { SVGProps } from "react";

type NoamLogoProps = SVGProps<SVGSVGElement> & {
  variant?: "wordmark" | "isotipo";
};

// The external paths inherit currentColor and are cached across pages.
export function NoamLogo({ variant = "wordmark", className = "", ...props }: NoamLogoProps) {
  const enso = variant === "isotipo";
  return (
    <svg
      viewBox={enso ? "0 0 600 600" : "0 0 404 105"}
      role="img"
      aria-label="NOAM"
      className={`${enso ? "noam-enso" : "noam-logo"} ${className}`.trim()}
      {...props}
    >
      <use href={enso ? "/noam-enso.svg#enso" : "/wordmark.svg#wordmark"} />
    </svg>
  );
}
