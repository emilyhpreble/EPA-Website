import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

// Copy matches the live Wix statement (/blank-1, which now redirects here).
// It describes ongoing efforts rather than claiming formal WCAG conformance.
export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "Emily Preble Auctions' accessibility statement, outlining our commitment to an inclusive website experience for all visitors.",
  alternates: { canonical: "/accessibility" },
  openGraph: { url: "/accessibility", title: "Accessibility Statement" },
};

export default function Accessibility() {
  return (
    <section className="bg-cream py-24">
      <article className="mx-auto max-w-3xl px-10">
        <h1 className="display-headline text-5xl text-plum md:text-6xl">
          <em className="italic">Accessibility Statement</em>
        </h1>
        <p className="mt-4 text-sm text-plum/70">This statement was last updated in 2026.</p>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-plum">
          <p>
            {site.name} is committed to making our website accessible to everyone, including people
            with disabilities. We&apos;re continuing to improve the experience for all site visitors
            and welcome feedback on how we can do better.
          </p>

          <h2 className="display-headline pt-4 text-2xl text-plum italic">What web accessibility is</h2>
          <p>
            An accessible site allows visitors with disabilities to browse with the same ease and
            enjoyment as other visitors, using the capabilities of their device and any assistive
            technology they rely on, such as screen readers, keyboard navigation, or voice control.
          </p>

          <h2 className="display-headline pt-4 text-2xl text-plum italic">Accessibility adjustments on this site</h2>
          <p>
            This site provides a number of accessibility features and we aim to follow web
            accessibility best practices as we continue to update the site. Ongoing efforts include:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Clear heading structure across pages, so screen readers and other assistive tools can navigate content logically</li>
            <li>Descriptive alt text on meaningful images</li>
            <li>Sufficient color contrast between text and backgrounds</li>
            <li>Keyboard-navigable menus and links</li>
            <li>Avoiding unnecessary motion or flashing content</li>
          </ul>
          <p>
            Accessibility is an ongoing process, not a one-time fix, and we&apos;re continuing to
            review and improve over time.
          </p>

          <h2 className="display-headline pt-4 text-2xl text-plum italic">Feedback</h2>
          <p>
            If you encounter any barrier while using this site, or have suggestions for how we can
            improve accessibility, please reach out. I&apos;d truly like to know. You can contact me
            through the{" "}
            <Link href="/contact" className="text-coral underline hover:text-plum">
              Contact page
            </Link>{" "}
            or by emailing{" "}
            <a href="mailto:emily@emilyprebleauctions.com" className="text-coral underline hover:text-plum">
              emily@emilyprebleauctions.com
            </a>
            .
          </p>
        </div>
      </article>
    </section>
  );
}
