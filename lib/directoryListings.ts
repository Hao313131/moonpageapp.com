/**
 * Directories that have actually listed MoonPage.
 *
 * ⚠️ This file is the single gate for directory badges in the footer. Nothing
 * gets added here until the listing exists and the link back has been checked.
 *
 * Why the strictness: the badge says "Featured on X". Putting that on the site
 * when X has no listing for us is a false claim about a third-party endorsement
 * — the same class of bug as the stale "Free on Google Play" copy. Several
 * directories also re-scan the site on a schedule and silently drop the listing
 * if the badge disappears, so a badge here is a long-term commitment, not a
 * decoration.
 *
 * Rules for adding an entry:
 * 1. The `href` must point at OUR listing page on that site, not their homepage.
 *    A homepage link proves nothing and gives them a free outbound link.
 * 2. Confirm the listing page renders `moonpageapp.com`:
 *    curl -sL "<listing url>" | grep -c moonpageapp.com   → must be > 0
 * 3. Keep `note` to one line stating where the listing lives.
 *
 * 📄 Full submission pack: docs/目录站免费提交执行包_2026-11-30.md
 */

export type DirectoryListing = {
  /** Display name, matching the badge artwork's own wording where it has one. */
  name: string;
  /** Our listing page on that directory — never their homepage. */
  href: string;
  /** Their official badge image, or null for a text-only entry. */
  badge: {
    src: string;
    width: number;
    height: number;
    /** Native pixel height at which the artwork stays legible. */
    displayHeight: number;
  } | null;
  /**
   * Most of these links are reciprocated badge swaps. Whether the directory
   * gives *us* a dofollow back is out of our control, but our own outbound
   * link should not pass PageRank to a low-value directory, so these default
   * to nofollow. Flip to false only if we ever decide the directory earns it.
   */
  nofollow: boolean;
};

/**
 * Ordered by value, not by submission date. Keep this short — three or four
 * verified entries read as credibility; twenty read as a link farm.
 */
export const DIRECTORY_LISTINGS: DirectoryListing[] = [
  {
    name: "DodoDirectory",
    href: "https://dododirectory.com/moonpageapp",
    badge: {
      src: "https://dododirectory.com/badge-dark.png",
      width: 834,
      height: 226,
      // 44px tall keeps the wordmark legible while sitting quietly under the
      // link columns. The artwork's own aspect ratio (226/834) gives ~161px wide.
      displayHeight: 44,
    },
    // Their free tier is a badge swap: we link to them, they link back. Our
    // outbound link is reciprocated and the directory is a general business
    // list, so it does not earn our PageRank.
    nofollow: true,
  },
];
