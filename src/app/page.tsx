import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Signup, type SignupState } from "@/components/site/Signup";
import { issues } from "@/content/issues";
import { alternatesFor } from "@/content/seo";
import { signupEmailCookie } from "@/content/site";

export const metadata: Metadata = {
  alternates: alternatesFor("/"),
};

/**
 * Home is the signup form. This is the link that gets handed around.
 *
 * `?sent=1` and `?confirmed=1` show the two later steps of double opt-in, and
 * `?error=1` a failure; `/api/subscribe` and `/subscribe/confirm` redirect
 * here with them.
 */
export default async function Home({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const state: SignupState =
    params.error !== undefined
      ? "error"
      : params.confirmed !== undefined
        ? "confirmed"
        : params.sent !== undefined
          ? "sent"
          : "form";
  // Set by /api/subscribe so "check your email" can name the address.
  const email =
    state === "sent" ? (await cookies()).get(signupEmailCookie)?.value : undefined;
  return <Signup state={state} email={email} issues={issues} />;
}
