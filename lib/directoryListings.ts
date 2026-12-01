/**
 * Directory links in the site footer.
 *
 * Two kinds of entry live here:
 *
 * 1. `badge` entries — a real free listing exists (or is a badge swap that the
 *    directory activates once it re-crawls and finds our badge). These show the
 *    directory's own artwork. The badge *is* the payment for the free tier, so
 *    removing it silently drops our listing on several of these sites.
 * 2. `badge: null` entries — a plain text link with neutral wording. We have no
 *    verified listing there yet, so the text deliberately does NOT say
 *    "Featured on X". Claiming an endorsement we do not have is the same class
 *    of bug as the stale "Free on Google Play" copy. These become badges once
 *    the listing is confirmed (see the action list in the docs).
 *
 * 🔴 These are OUTBOUND links from our site. They do not build our authority;
 * the value is the directory's link back to us. Every entry is `nofollow` by
 * default so we do not pass PageRank to a low-value directory — with one
 * exception: CurlShip's free listing only turns dofollow if our backlink is
 * NOT marked nofollow/ugc/sponsored, so its entry is `nofollow: false` (see
 * the comment on that entry). Keeping 21 outbound links in a global footer
 * is a reciprocal-link footprint — acceptable alongside real listings, but
 * do not add more without a listing or a good reason.
 *
 * Rules for upgrading a text link to a badge:
 * 1. The `href` must point at OUR listing page, not their homepage.
 * 2. Confirm the listing page renders `moonpageapp.com`:
 *    curl -sL "<listing url>" | grep -c moonpageapp.com   → must be > 0
 * 3. Use the directory's own badge asset and its native aspect ratio.
 *
 * 📄 Submission pack: docs/目录站免费提交执行包_2026-11-30.md
 * 📄 Live status:    docs/目录站外链状态_2026-11-30.md
 */

export type DirectoryListing = {
  /** Display name, matching the badge artwork's own wording where it has one. */
  name: string;
  /** Our listing page where one exists; otherwise the directory's own site. */
  href: string;
  /** Their official badge image, or null for a neutral text-only link. */
  badge: {
    src: string;
    width: number;
    height: number;
    /** Native pixel height at which the artwork stays legible. */
    displayHeight: number;
  } | null;
  /** Text for a badge-less entry. Never claims an unverified endorsement. */
  textLabel?: string;
  /**
   * Footer directory links are nofollow by default: our outbound link should
   * not pass PageRank to a directory, even where the swap earns us a dofollow
   * back. One exception: CurlShip (`nofollow: false`) — its free listing only
   * turns dofollow if our backlink is NOT marked nofollow/ugc/sponsored.
   */
  nofollow: boolean;
};

/**
 * Badge swaps first (real free listings), then neutral text links ordered by
 * how close each one is to activation.
 */
export const DIRECTORY_LISTINGS: DirectoryListing[] = [
  // ── Verified / activated badge swaps ──────────────────────────────────────
  {
    name: "DodoDirectory",
    href: "https://dododirectory.com/item/moonpage",
    badge: {
      src: "https://dododirectory.com/badge-dark.png",
      width: 834,
      height: 226,
      // 44px tall keeps the wordmark legible while sitting quietly under the
      // link columns. The artwork's own aspect ratio gives ~161px wide.
      displayHeight: 44,
    },
    nofollow: true,
  },
  // The five sites below share one operator and one form. Free listings were
  // submitted 2026-11-30 with the exact badge URLs below; each goes live when
  // the operator re-crawls moonpageapp.com and finds its badge. Until then
  // /product/moonpage/ returns 404 — expected for a badge swap, not a dead link.
  {
    name: "TheSaaSDir",
    href: "https://thesaasdir.com/product/moonpage/?ref=badge",
    badge: {
      src: "https://thesaasdir.com/badge/moonpage.svg",
      width: 182,
      height: 46,
      displayHeight: 34,
    },
    nofollow: true,
  },
  {
    name: "SaaSLineup",
    href: "https://saaslineup.com/product/moonpage/?ref=badge",
    badge: {
      src: "https://saaslineup.com/badge/moonpage.svg",
      width: 182,
      height: 46,
      displayHeight: 34,
    },
    nofollow: true,
  },
  {
    name: "TheAIToolsDir",
    href: "https://theaitoolsdir.com/product/moonpage/?ref=badge",
    badge: {
      src: "https://theaitoolsdir.com/badge/moonpage.svg",
      width: 182,
      height: 46,
      displayHeight: 34,
    },
    nofollow: true,
  },
  {
    name: "IndieLineup",
    href: "https://indielineup.com/product/moonpage/?ref=badge",
    badge: {
      src: "https://indielineup.com/badge/moonpage.svg",
      width: 182,
      height: 46,
      displayHeight: 34,
    },
    nofollow: true,
  },
  {
    name: "TheMicroSaaSDir",
    href: "https://themicrosaasdir.com/product/moonpage/?ref=badge",
    badge: {
      src: "https://themicrosaasdir.com/badge/moonpage.svg",
      width: 182,
      height: 46,
      displayHeight: 34,
    },
    nofollow: true,
  },
  // Three more badge swaps submitted 2026-11-30. Their badge codes point at
  // the directory homepage (not a listing page) by their own design; that is
  // the contract they gave us, so we follow it exactly.
  {
    name: "Twelve Tools",
    href: "https://twelve.tools/moonpageapp",
    badge: {
      // Dark artwork on the night footer. Twelve Tools offers four variants;
      // badge2-dark.svg is the one that keeps legible contrast here.
      src: "https://twelve.tools/badge2-dark.svg",
      width: 148,
      height: 40,
      displayHeight: 32,
    },
    nofollow: true,
  },
  {
    name: "SumoDir",
    href: "https://sumodir.com/",
    badge: {
      src: "https://sumodir.com/badge.png",
      width: 200,
      height: 54,
      displayHeight: 34,
    },
    nofollow: true,
  },
  {
    name: "SaaSBison",
    href: "https://saasbison.com/",
    badge: {
      src: "https://saasbison.com/badge.png",
      width: 200,
      height: 54,
      displayHeight: 34,
    },
    nofollow: true,
  },
  // CurlShip listing verified live at https://curlship.com/l/12553 (FREE).
  // CurlShip's terms require the backlink NOT be marked nofollow/ugc/
  // sponsored for the free listing to turn dofollow, so this is the one
  // exception to the nofollow rule above: nofollow: false renders
  // rel="noopener" only.
  {
    name: "CurlShip",
    href: "https://curlship.com/l/12553",
    badge: {
      src: "https://curlship.com/badge",
      width: 120,
      height: 20,
      displayHeight: 20,
    },
    nofollow: false,
  },
  // Tool List has no official badge image; its verifier accepts any link to
  // the directory domain in raw/server-rendered HTML. The reserved listing
  // URL 404s until the directory re-crawls and finds the backlink — expected,
  // same pattern as the TheSaaSDir farm entries above.
  {
    name: "Tool List",
    href: "https://tool-list.dev/mobile/moonpage",
    badge: null,
    textLabel: "Tool List",
    nofollow: true,
  },
  // Sky Launch has no official badge image; its verifier accepts any link to
  // the directory domain in raw/server-rendered HTML. The reserved listing
  // URL 404s until the directory re-crawls and finds the backlink — expected,
  // same pattern as the TheSaaSDir farm entries above.
  {
    name: "Sky Launch",
    href: "https://skylaun.ch/education/moonpage",
    badge: null,
    textLabel: "Sky Launch",
    nofollow: true,
  },

  // ── Neutral text links (no verified listing yet) ──────────────────────────
  // Each has a free tier, but activation needs a login, an email code or a
  // human-verification challenge that cannot be completed on Hao's behalf.
  // Add the badge only after the listing is confirmed.
  {
    name: "neeed.directory",
    href: "https://neeed.directory/",
    badge: null,
    textLabel: "neeed.directory",
    nofollow: true,
  },
  {
    name: "IndieTools",
    href: "https://www.indietools.app/",
    badge: null,
    textLabel: "IndieTools",
    nofollow: true,
  },
  {
    name: "Fazier",
    href: "https://fazier.com/",
    badge: null,
    textLabel: "Fazier",
    nofollow: true,
  },
  {
    name: "Findly.tools",
    href: "https://findly.tools/",
    badge: null,
    textLabel: "Findly.tools",
    nofollow: true,
  },
  // OnTopList listing submitted 2026-12-01 (Parenting category). Their free
  // review starts once this exact badge — with the listing-specific id — is
  // live on our site, so upgrade the neutral link to the official badge.
  {
    name: "OnTopList",
    href: "https://www.ontoplist.com/best-parenting-blogs/",
    badge: {
      src: "https://www.ontoplist.com/images/ontoplist31.png?id=6b0e4b063e96e",
      width: 115,
      height: 30,
      displayHeight: 30,
    },
    nofollow: true,
  },
  {
    name: "Smol Launch",
    href: "https://smollaunch.com/",
    badge: null,
    textLabel: "Smol Launch",
    nofollow: true,
  },
  {
    name: "OpenHunts",
    href: "https://openhunts.com/",
    badge: null,
    textLabel: "OpenHunts",
    nofollow: true,
  },
  {
    name: "StartupBase",
    href: "https://startupbase.io/",
    badge: null,
    textLabel: "StartupBase",
    nofollow: true,
  },
  {
    name: "Startup Fame",
    href: "https://startupfa.me/",
    badge: null,
    textLabel: "Startup Fame",
    nofollow: true,
  },
  {
    name: "ShinyLaunch",
    href: "https://shinylaunch.com/",
    badge: null,
    textLabel: "ShinyLaunch",
    nofollow: true,
  },
  {
    name: "LaunchClash",
    href: "https://launchclash.com/",
    badge: null,
    textLabel: "LaunchClash",
    nofollow: true,
  },
  {
    name: "LaunchVault",
    href: "https://www.launchvault.dev/",
    badge: null,
    textLabel: "LaunchVault",
    nofollow: true,
  },
];
