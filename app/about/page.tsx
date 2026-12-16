import Image from "next/image";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CalendlyButton } from "@/components/CalendlyButton";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About Emily Preble | Austin Benefit Auctioneer, BAS",
  description:
    "Meet Emily Preble, a Benefit Auctioneer Specialist (BAS) based in Austin, TX, partnering with nonprofits across Austin, Houston, San Antonio, and Dallas.",
  absoluteTitle: true,
});

export default function About() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#emily`,
    name: "Emily Preble",
    jobTitle: "Benefit Auctioneer & Fundraising Consultant",
    award: "Benefit Auctioneer Specialist (BAS)",
    worksFor: { "@id": `${site.url}/#business` },
    address: { "@type": "PostalAddress", addressLocality: "Austin", addressRegion: "TX", addressCountry: "US" },
    sameAs: [site.socials.instagram, site.socials.linkedin, site.profiles.naa],
    image: `${site.url}/images/emily-about.jpg`,
    url: `${site.url}/about`,
    description:
      "Emily Preble is a Benefit Auctioneer Specialist (BAS) and Texas-licensed auctioneer based in Austin, TX. A former Division I softball captain and catcher, journalist, and brand strategist, she helps nonprofits raise more at galas and fundraising events.",
    birthPlace: { "@type": "Place", name: "Portland, Oregon" },
    knowsLanguage: "English",
    // Machine-readable credentials: what search engines and AI assistants
    // check when someone asks "is she certified?" or "is she licensed?"
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "Benefit Auctioneer Specialist (BAS)",
        credentialCategory: "Professional certification",
        recognizedBy: {
          "@type": "Organization",
          name: "National Auction Association",
          url: "https://www.auctioneers.org",
        },
      },
      ...site.licenses.map((l) => ({
        "@type": "EducationalOccupationalCredential",
        name: `${l.state} Auctioneer License`,
        credentialCategory: "License",
        identifier: l.number,
        recognizedBy: { "@type": "GovernmentOrganization", name: l.issuer, url: l.issuerUrl },
      })),
    ],
    memberOf: { "@type": "Organization", name: "National Auction Association", url: "https://www.auctioneers.org" },
    knowsAbout: [
      "Benefit auctions",
      "Charity auctioneering",
      "Fund-a-need and paddle raise strategy",
      "Nonprofit gala fundraising",
      "Live auction procurement",
      "Donor psychology",
      "Pre-committed giving",
      "Underbid analysis",
      "Donor stewardship",
      "Event emceeing",
      "Run-of-show development",
      "Fundraising scriptwriting",
      "Mobile bidding platforms",
    ],
    areaServed: ["Austin, TX", "Houston, TX", "San Antonio, TX", "Dallas, TX", "South Texas", "United States"],
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "About", item: `${site.url}/about` },
    ],
  };

  return (
    <>
      <JsonLd data={[personSchema, breadcrumb]} />

      <div className="bg-olive">
        {/* INTRO CARD: cream card with photo left + text right, sitting on olive */}
        <section className="mx-auto max-w-6xl px-6 pt-16 pb-10">
          <div className="grid bg-cream md:grid-cols-2">
            <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[520px]">
              <Image
                src="/images/emily-about.jpg"
                alt="Emily Preble"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="px-10 py-16 md:px-14 md:py-20">
              <h1 className="display-headline text-5xl text-plum md:text-6xl">
                <span className="not-italic">Hi, I&apos;m </span>
                <em className="italic">Emily.</em>
              </h1>
              <p className="mt-8 text-base leading-relaxed text-plum">
                A Portland, Oregon native, I&apos;m now proudly situated in the sunny, twang-filled city of Austin, Texas. I&apos;m a Benefit Auctioneer Specialist (BAS) and licensed auctioneer who firmly believes that with the right energy and the help of a well-timed joke, there&apos;s no limit to what a group of likeminded people can achieve.
              </p>
              <div className="mt-10">
                <CalendlyButton variant="coral">Let&apos;s Talk</CalendlyButton>
              </div>
            </div>
          </div>
        </section>

        {/* STORY CARD: cream card with long-form body */}
        <section className="mx-auto max-w-6xl px-6 pb-10">
          <div className="bg-cream px-10 py-20 md:px-24 md:py-24">
            <h2 className="display-headline text-4xl text-plum md:text-5xl">
              <span className="not-italic">My </span>
              <em className="italic">Story</em>
            </h2>

            <div className="mt-10 space-y-6 text-base leading-relaxed text-plum">
              <p>
                For as long as I can remember, I&rsquo;ve believed in the magic of a well-told story. Everything is more compelling with a beginning, a middle, and an appropriately dramatic ending, right? My passion for storytelling began with humble roots (just ask my family; 10-year-old Emily could spin <em className="italic">quite</em>{" "}the yarn at the dinner table about my day&rsquo;s adventures). Over time, that passion became a practiced skill I now wield on behalf of missions that inspire me.
              </p>
              <p>
                As a Division I softball captain (and a catcher, to boot!) I learned to command the field and motivate a team with energy and presence. My training as a professional journalist sharpened my ability to ask the right questions and craft narratives that inform, inspire, and entertain. Now, as a brand strategist, designer, and fundraising consultant, I bring leadership, curiosity, charisma, and creativity together to uncover the through-line that <em className="italic">connects audiences to purpose</em>. I believe heart and humor are the foundations of every great story; laughter unites us, invites empathy, and persuades us to care and connect.
              </p>
              <p>
                If your cause has a story to tell and a mission worth rallying around, let&rsquo;s bring it to life, together.
              </p>
            </div>
          </div>
        </section>

        {/* EVENT PHOTOS: Emily and her team on event night, then the payoff */}
        <section className="mx-auto max-w-6xl px-6 pb-10">
          <div className="relative aspect-[3/2] overflow-hidden bg-plum md:aspect-[2/1]">
            <Image
              src="/images/events/luminarium-team-close.jpg"
              alt="Emily Preble in a cowboy hat and green polka dot dress with her event team at an outdoor gala"
              fill
              quality={85}
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover"
            />
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="relative aspect-[3/2] overflow-hidden bg-plum">
              <Image
                src="/images/events/luminarium-ringman.jpg"
                alt="A ringman in a cowboy hat cheers and points to a winning bidder as guests at a gala table celebrate"
                fill
                quality={85}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/2] overflow-hidden bg-plum">
              <Image
                src="/images/events/live-auction-paddle-38.jpg"
                alt="A gala guest cheers and holds paddle 38 high as her table celebrates a winning live auction bid under a glowing tent"
                fill
                quality={85}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* CONNECT CARD */}
        <section className="mx-auto max-w-6xl px-6 pb-20">
          <div className="grid bg-cream gap-10 px-6 py-16 sm:px-10 md:grid-cols-2 md:items-center md:px-20 md:py-20">
            <div>
              <h2 className="display-headline text-4xl text-plum md:text-5xl">
                <span className="not-italic">Let&apos;s </span>
                <em className="italic">connect!</em>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-plum">
                If you&apos;re ready to take your fundraising to the next level, I&apos;d love to chat more. Book a free strategy call and let&apos;s work together to elevate your impact.
              </p>
            </div>
            <div className="flex flex-col gap-4 md:items-end">
              <CalendlyButton variant="coral">Book a Free Strategy Call</CalendlyButton>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center justify-center rounded-full border border-plum px-7 py-4 sm:px-10 text-center text-sm font-semibold uppercase tracking-wider text-plum transition-colors hover:bg-plum hover:text-cream"
              >
                Connect with Me via Email
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
