import React from "react";
import { isExternalHttpUrl, sanitizeHref } from "@/lib/security";

interface SafeExternalLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
}

/**
 * Renders an anchor tag whose href is protocol-validated.
 * External HTTP(S) links automatically open in a new tab with `noopener noreferrer`.
 */
export function SafeExternalLink({
  href,
  children,
  rel,
  target,
  ...rest
}: SafeExternalLinkProps) {
  const safeHref = sanitizeHref(href);
  const external = isExternalHttpUrl(safeHref);

  return (
    <a
      href={safeHref}
      target={external ? target ?? "_blank" : target}
      rel={external ? rel ?? "noopener noreferrer" : rel}
      {...rest}
    >
      {children}
    </a>
  );
}
