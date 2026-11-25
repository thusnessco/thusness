import type { Metadata } from "next";

import { OrientIndexPage } from "@/components/orient/OrientIndexPage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Thusness",
  description: "A map of the practice.",
};

/** Sessions are paused. The public home is the Orient booklet until a schedule returns. */
export default function Home() {
  return <OrientIndexPage />;
}
