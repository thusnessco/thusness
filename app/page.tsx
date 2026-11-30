import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

/** Sessions are paused. Send visitors straight to the Orient booklet. */
export default function Home() {
  redirect("/orient");
}
