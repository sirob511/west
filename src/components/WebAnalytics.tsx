"use client";

import { Analytics } from "@vercel/analytics/next";

export function WebAnalytics() {
  return (
    <Analytics
      beforeSend={(event) =>
        window.location.hostname.toLowerCase().replace(/\.$/, "").endsWith(".vercel.app") ? null : event
      }
    />
  );
}
