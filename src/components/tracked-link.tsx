"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackEvent, type AnalyticsEventName } from "@/lib/analytics";

interface TrackedLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  eventName: AnalyticsEventName;
  params?: Record<string, string | number>;
  external?: boolean;
  target?: string;
  rel?: string;
}

export function TrackedLink({
  href,
  children,
  className,
  eventName,
  params = {},
  external = false,
  target,
  rel,
}: TrackedLinkProps) {
  const handleClick = () => {
    trackEvent(eventName, params);
  };

  if (external) {
    return (
      <a
        href={href}
        className={className}
        target={target ?? "_blank"}
        rel={rel ?? "noopener noreferrer"}
        onClick={handleClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}

interface TrackedButtonProps {
  children: ReactNode;
  className?: string;
  eventName: AnalyticsEventName;
  params?: Record<string, string | number>;
  type?: "button" | "submit";
  disabled?: boolean;
}

export function TrackedButton({
  children,
  className,
  eventName,
  params = {},
  type = "button",
  disabled,
}: TrackedButtonProps) {
  return (
    <button
      type={type}
      className={className}
      disabled={disabled}
      onClick={() => trackEvent(eventName, params)}
    >
      {children}
    </button>
  );
}
