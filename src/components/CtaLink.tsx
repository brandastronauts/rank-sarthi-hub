import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { isLinkable, relFor, type Destination } from "@/content/destinations";
import { attributionSearch, buildRankUpHandoff } from "@/lib/acquisition";
import { emitAcquisitionEvent } from "@/lib/acquisition-analytics";

/**
 * Single CTA contract for the whole site.
 * A destination is live, external, disabled (with an honest reason) or hidden.
 * There is no placeholder page and no /coming-soon fallback.
 */
export function CtaLink({
  d,
  className = "",
  disabledClassName = "",
  children,
}: {
  d: Destination;
  className?: string;
  disabledClassName?: string;
  children?: ReactNode;
}) {
  if (d.kind === "hidden") return null;

  const content = children ?? ("label" in d ? d.label : null);

  if (d.kind === "disabled") {
    return (
      <span
        aria-disabled="true"
        title={d.reason}
        className={`${className} ${disabledClassName} cursor-not-allowed opacity-80`}
      >
        {content}
      </span>
    );
  }

  if (!isLinkable(d)) return null;

  // In-page anchors are plain anchors: the router has no route for "/#id".
  if (d.href.includes("#")) {
    return (
      <a href={d.href} className={className}>
        {content}
      </a>
    );
  }

  if (d.kind === "external" && d.handoff) {
    const { exam, cta } = d.handoff;
    // Same tab, like the exam chooser; the href is rebuilt before the browser
    // follows it so the entry path and inbound attribution are real.
    const rebuild = (anchor: HTMLAnchorElement) => {
      const entryPath = window.location.pathname;
      anchor.href = buildRankUpHandoff({ exam, search: attributionSearch(), entryPath, cta });
      return entryPath;
    };
    return (
      <a
        href={d.href}
        className={className}
        // New-tab and copy-link routes get the same attributed address as a click.
        onAuxClick={(event) => void rebuild(event.currentTarget)}
        onContextMenu={(event) => void rebuild(event.currentTarget)}
        onClick={(event) => {
          const entryPath = rebuild(event.currentTarget);
          emitAcquisitionEvent("rankup_handoff", {
            exam,
            entry_path: entryPath,
            cta,
            intent: "start",
            destination_origin: new URL(d.href).origin,
            destination_path: new URL(d.href).pathname,
          });
        }}
      >
        {content}
      </a>
    );
  }

  if (d.kind === "external") {
    return (
      <a href={d.href} rel={relFor(d)} target="_blank" className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link to={d.href} rel={relFor(d)} className={className}>
      {content}
    </Link>
  );
}

/** Inline text link used inside prose, nav lists and footers. */
export function NavLinkOrText({ d, className = "" }: { d: Destination; className?: string }) {
  if (d.kind === "hidden") return null;
  if (d.kind === "disabled") {
    return (
      <span title={d.reason} className={`${className} cursor-default opacity-70`}>
        {d.label}
      </span>
    );
  }
  return <CtaLink d={d} className={className} />;
}
