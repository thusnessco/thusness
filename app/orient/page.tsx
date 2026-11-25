import type { Metadata } from "next";

import { OrientIndexPage } from "@/components/orient/OrientIndexPage";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Orient",
    description: "A map of the practice.",
    robots: { index: false, follow: false },
  };
}

export default function OrientPage() {
  return <OrientIndexPage />;
}
