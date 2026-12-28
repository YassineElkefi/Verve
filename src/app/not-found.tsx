import type { Metadata } from "next";

import { NotFoundContent } from "@/components/layout/not-found-content";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page wandered off the map. Get back to your learning path.",
};

export default function NotFound() {
  return <NotFoundContent />;
}
