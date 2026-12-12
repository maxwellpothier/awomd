import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * Crate's privacy policy, for its App Store listing and the link in the
 * app's Settings (`CRATE_WEBSITE` in the crate repo points at /crate).
 * Crate is Max's iPhone app, not part of the newsletter, so this page
 * stays out of the sitemap and search.
 */
export const metadata: Metadata = {
  title: "Crate privacy policy",
  description: "Crate collects nothing about you.",
  robots: { index: false },
};

const textLink =
  "underline decoration-ink/30 underline-offset-[3px] transition-colors hover:text-orange-deep hover:decoration-orange-deep";

export default function CratePrivacyPage() {
  return (
    <article className="mx-auto max-w-[640px] px-6 py-14 sm:px-8 sm:py-20">
      <h1 className="font-display text-[44px] leading-[1.08] sm:text-[64px]">
        Crate privacy policy
      </h1>
      <p className="mt-4 text-[15px] text-ink-muted">Last updated December 12, 2026</p>

      <div className="mt-8 space-y-6 text-[19px] leading-[1.65]">
        <p>
          Crate is a music player for iPhone, made by Max Pothier. This policy
          covers the Crate app on the App Store.
        </p>

        <h2 className="font-display pt-4 text-[28px] leading-tight">What Crate collects: nothing</h2>
        <p>
          Crate has no account, no ads, no analytics and no tracking. It
          contains no third-party code that collects data, and it sends
          nothing about you or your music to anyone, including me.
        </p>

        <h2 className="font-display pt-4 text-[28px] leading-tight">Your albums</h2>
        <p>
          Albums you add are stored on your iPhone, inside Crate, and are
          included in your iPhone&rsquo;s backups (iCloud or computer) if you
          have backups turned on. Deleting Crate deletes them from the phone.
        </p>

        <h2 className="font-display pt-4 text-[28px] leading-tight">Sending albums from a computer</h2>
        <p>
          When you open &ldquo;From your computer&rdquo;, your iPhone runs a
          small web page on your Wi-Fi network for as long as that screen is
          open. Files you drop onto it travel directly from your
          computer&rsquo;s browser to your phone over that network. They do
          not pass through the internet or any server of mine. The
          page&rsquo;s address includes a code that changes each time Crate
          starts, so other devices on the network can&rsquo;t reach it by
          guessing.
        </p>

        <h2 className="font-display pt-4 text-[28px] leading-tight">Settings</h2>
        <p>
          Crate remembers small preferences on your phone, such as the album
          the shelf was last turned to. These never leave the phone.
        </p>

        <h2 className="font-display pt-4 text-[28px] leading-tight">Children</h2>
        <p>Crate collects nothing from anyone, children included.</p>

        <h2 className="font-display pt-4 text-[28px] leading-tight">Changes</h2>
        <p>
          If this policy changes, the new version will be posted here with a
          new date.
        </p>

        <h2 className="font-display pt-4 text-[28px] leading-tight">Contact</h2>
        <p>
          Questions? Email{" "}
          <a href={`mailto:${site.replyAddress}?subject=Crate`} className={textLink}>
            {site.replyAddress}
          </a>
          .
        </p>
      </div>
    </article>
  );
}
