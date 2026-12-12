import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

/**
 * Crate's support page, for its App Store listing and the link in the
 * app's Settings. Out of the sitemap and search, like the privacy policy.
 */
export const metadata: Metadata = {
  title: "Crate support",
  description: "Help with Crate, the album player for iPhone.",
  robots: { index: false },
};

const textLink =
  "underline decoration-ink/30 underline-offset-[3px] transition-colors hover:text-orange-deep hover:decoration-orange-deep";

const heading = "font-display pt-4 text-[28px] leading-tight";

export default function CrateSupportPage() {
  return (
    <article className="mx-auto max-w-[640px] px-6 py-14 sm:px-8 sm:py-20">
      <h1 className="font-display text-[44px] leading-[1.08] sm:text-[64px]">
        Crate support
      </h1>

      <div className="mt-8 space-y-6 text-[19px] leading-[1.65]">
        <h2 className={heading}>Getting albums onto Crate</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>
            Open Crate and tap &ldquo;From your computer&rdquo; (or the menu
            at the top left, then &ldquo;From your computer&rdquo;).
          </li>
          <li>
            On a computer on the same Wi-Fi, open a web browser and type the
            address Crate shows, such as 192.168.1.23/4821.
          </li>
          <li>
            Drag album folders or zips onto the page, or choose the folder
            they&rsquo;re in. Keep Crate open on that screen until
            they&rsquo;re on your shelf.
          </li>
        </ol>

        <h2 className={heading}>Which files work?</h2>
        <p>
          MP3, AAC (M4A), FLAC, Apple Lossless, Ogg Vorbis, Opus, WAV and AIFF,
          loose or in a zip. Each folder or zip becomes one album. Covers,
          titles and track numbers come from the files&rsquo; tags, then from
          file and folder names.
        </p>

        <h2 className={heading}>The page won&rsquo;t open</h2>
        <p>
          Check that the phone and computer are on the same Wi-Fi network (not
          a guest network, which often keeps devices apart), that Crate is
          still showing the address, and that you typed the whole address,
          including the part after the slash. Turn off any VPN on the
          computer.
        </p>

        <h2 className={heading}>My browser says &ldquo;Not secure&rdquo;</h2>
        <p>
          The page comes straight from your phone over your own network,
          without the internet, so there is no certificate for it. Nothing you
          send leaves your Wi-Fi.
        </p>

        <h2 className={heading}>Where are my albums kept?</h2>
        <p>
          On your iPhone, inside Crate, and in your iPhone&rsquo;s backups.
          Deleting Crate deletes them.{" "}
          <Link href="/crate/privacy" className={textLink}>
            Privacy policy
          </Link>
          .
        </p>

        <h2 className={heading}>Contact</h2>
        <p>
          Something not working, or an idea? Email{" "}
          <a href={`mailto:${site.replyAddress}?subject=Crate`} className={textLink}>
            {site.replyAddress}
          </a>
          . I read everything.
        </p>
      </div>
    </article>
  );
}
