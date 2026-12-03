import { notFound, redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function BookPage() {
  let destination: URL;
  try {
    destination = new URL(process.env.CAL_CONSULTATION_URL ?? "");
  } catch {
    notFound();
  }

  // Accept only a direct Cal.com event link, never its public profile.
  if (
    destination.origin !== "https://cal.com" ||
    destination.username ||
    destination.password ||
    !/^\/(?:sappcapital\/[^/]+|d\/[^/]+\/[^/]+)\/?$/.test(destination.pathname)
  ) notFound();

  redirect(destination.href);
}
