import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { SubscribeCluster } from "./EmailSubscribe";
import { DIRECTORY_LISTINGS } from "@/lib/directoryListings";
import { HUBS } from "@/lib/hubs";
import { SITE } from "@/lib/site";

/** Footer link picks. Short anchor text, chosen to describe the destination
 * rather than repeat the page title verbatim. */
const FOOTER_COLLECTIONS = [
  { slug: "sleepy-bedtime-stories", description: "Bedtime stories" },
  { slug: "animal-bedtime-stories", description: "Animal stories" },
  { slug: "kindness-stories-for-kids", description: "Kindness and sharing" },
  { slug: "patience-stories-for-kids", description: "Patience and waiting" },
] as const;

const FOOTER_GUIDES = [
  { slug: "bedtime-routine-for-toddlers", label: "Bedtime routines (ages 2–7)" },
  { slug: "read-aloud-to-toddlers", label: "How to read aloud" },
  { slug: "toddler-wont-stay-in-bed", label: "When they won't stay in bed" },
  { slug: "screen-time-before-bed", label: "Screen time before bed" },
  { slug: "lullabies-for-babies-and-toddlers", label: "Lullabies" },
  {
    slug: "what-time-should-a-toddler-go-to-bed",
    label: "What time should bedtime be?",
  },
  {
    slug: "how-to-make-up-a-bedtime-story",
    label: "Making up a bedtime story",
  },
  { slug: "scared-of-the-dark", label: "Scared of the dark" },
] as const;

export function Footer() {
  return (
    <footer className="mt-auto bg-night-top text-night-ink">
      <div className="page-gutter mx-auto max-w-6xl py-10 sm:py-14">
        <div className="border-b border-white/10 pb-8 sm:pb-10">
          <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-8">
            <div className="min-w-0">
              <BrandMark href="/" size="lg" tone="night" />
              <p className="mt-4 max-w-md text-sm text-night-muted sm:max-w-lg sm:text-base">
                Bedtime stories for little ones — original, beautifully
                illustrated, and read in a voice they know.
              </p>
            </div>
            <SubscribeCluster
              tone="night"
              inputId="moonpage-footer-email"
              igSize="lg"
              className="w-full shrink-0 justify-end self-start sm:w-auto sm:justify-self-end"
            />
          </div>
        </div>

        {/* Five equal-width columns from md up: Stories is three of them
            (its own list renders as three sub-columns), For parents and
            Company one each — so every column on the row is the same width.
            This block is the site's deepest internal linking, and it's how
            the collection and guide pages get crawled from every page on
            the site. */}
        <div className="grid gap-6 pt-6 text-xs text-night-muted sm:gap-8 sm:pt-8 sm:text-sm md:grid-cols-5">
          <nav aria-label="Stories" className="md:col-span-3">
            <p className="font-semibold text-night-ink">Stories</p>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 sm:gap-x-8 md:grid-cols-3">
              {/* Driven by lib/hubs.ts so a new hub can never be forgotten
                  here — see the note in that file. */}
              {HUBS.map((h) => (
                <li key={h.path}>
                  <Link href={h.path} className="hover:text-white">
                    {h.footerLabel}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/stories" className="hover:text-white">
                  Browse bedtime stories
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-white">
                  Search the site
                </Link>
              </li>
              {FOOTER_COLLECTIONS.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/collections/${c.slug}`}
                    className="hover:text-white"
                  >
                    {c.description}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/collections" className="hover:text-white">
                  All themes
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="For parents">
            <p className="font-semibold text-night-ink">For parents</p>
            <ul className="mt-2 space-y-1.5">
              {FOOTER_GUIDES.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="hover:text-white">
                    {g.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/guides" className="hover:text-white">
                  All guides
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white">
                  FAQ
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Company">
            <p className="font-semibold text-night-ink">MoonPage</p>
            <ul className="mt-2 space-y-1.5">
              <li>
                <Link href="/about" className="hover:text-white">
                  About MoonPage
                </Link>
              </li>
              <li>
                <Link href="/press" className="hover:text-white">
                  Press &amp; media kit
                </Link>
              </li>
              <li>
                <Link href="/sitemap" className="hover:text-white">
                  Site map
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-white">
                  Support
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/privacy-choices" className="hover:text-white">
                  Privacy Choices
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">
                  Terms of Use
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.contactEmail}`}
                  className="break-all hover:text-white sm:break-normal"
                >
                  {SITE.contactEmail}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* Directory badges and plain links. See lib/directoryListings.ts for
            the gate: only verified or badge-swap listings get artwork; entries
            without a confirmed listing render as neutral text, never as a
            "Featured on" endorsement we cannot back up. */}
        {DIRECTORY_LISTINGS.length > 0 && (
          <div className="mt-8 border-t border-white/10 pt-6 sm:mt-10 sm:pt-8">
            <p className="text-xs font-semibold text-night-ink">
              Find MoonPage on
            </p>
            <ul className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
              {DIRECTORY_LISTINGS.map((d) => (
                <li key={d.href}>
                  <a
                    href={d.href}
                    target="_blank"
                    rel={d.nofollow ? "nofollow noopener" : "noopener"}
                  >
                    {d.badge ? (
                      // Remote SVG/PNG at its own aspect ratio. The footer is
                      // dark, so a badge with a light background needs no plate.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={d.badge.src}
                        alt={d.name}
                        width={d.badge.width}
                        height={d.badge.height}
                        style={{ height: d.badge.displayHeight, width: "auto" }}
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <span className="text-xs text-night-muted underline decoration-white/25 underline-offset-2 hover:text-white sm:text-sm">
                        {d.textLabel ?? d.name}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Sister products by the same studio. */}
        <div className="mt-8 border-t border-white/10 pt-6 sm:mt-10 sm:pt-8">
          <p className="text-xs font-semibold text-night-ink">
            More from us
          </p>
          <ul className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
            <li>
              <a href="https://murdermysteryai.com/" target="_blank" rel="noopener">
                <span className="text-xs text-night-muted underline decoration-white/25 underline-offset-2 hover:text-white sm:text-sm">
                  Missing Witness — free online murder mystery games
                </span>
              </a>
            </li>
            <li>
              <a href="https://viralbean.com/" target="_blank" rel="noopener">
                <span className="text-xs text-night-muted underline decoration-white/25 underline-offset-2 hover:text-white sm:text-sm">
                  ViralBean — viral videos for your brand, made by AI
                </span>
              </a>
            </li>
            <li>
              <a href="https://whatyouinherit.com/" target="_blank" rel="noopener">
                <span className="text-xs text-night-muted underline decoration-white/25 underline-offset-2 hover:text-white sm:text-sm">
                  What You Inherit — inherited disease risk from family history
                </span>
              </a>
            </li>
          </ul>
        </div>

      </div>
    </footer>
  );
}

/** Stripped-down footer for the /get ad landing page — legal links only, no
 * navigation away from the single conversion goal (see plan §2, /get spec). */
export function MinimalFooter() {
  return (
    <footer className="mt-auto border-t border-wood/20 bg-cream-deep/60">
      <div className="page-gutter mx-auto flex max-w-6xl flex-col items-center gap-2 py-5 text-center text-xs text-ink-muted sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-2 sm:py-6 sm:text-sm">
        <Link href="/support" className="hover:text-ink">
          Support
        </Link>
        <Link href="/privacy" className="hover:text-ink">
          Privacy Policy
        </Link>
        <Link href="/terms" className="hover:text-ink">
          Terms of Use
        </Link>
        <a
          href={`mailto:${SITE.contactEmail}`}
          className="break-all text-sm font-medium text-ink hover:underline sm:break-normal sm:text-base"
        >
          {SITE.contactEmail}
        </a>
      </div>
    </footer>
  );
}
