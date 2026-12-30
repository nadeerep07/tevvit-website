"use client";

import React from "react";
import { trackEvent } from "@/lib/analytics";

interface TrackedContactLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  channel: "whatsapp" | "phone" | "email";
  location: string;
}

export function TrackedContactLink({
  channel,
  location,
  onClick,
  ...props
}: TrackedContactLinkProps) {
  return (
    <a
      {...props}
      onClick={(event) => {
        trackEvent("contact_action", { channel, location });
        onClick?.(event);
      }}
    />
  );
}
