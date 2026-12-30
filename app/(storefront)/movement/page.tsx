import type { Metadata } from 'next'
import Link from 'next/link'
import { LookbookGallery } from '@/components/storefront/LookbookGallery'
import { PageHero, SectionTitle } from '@/components/storefront/PageHero'
import { siteConfig } from '@/lib/site-config'

// Source: docs/approved/URBANOVA_Movement.md (v1.0) and docs/approved/URBANOVA_Foundation_Phases.md (v1.0).
// Internal planning content (structure, funding, money rules, sponsor levels, roadmap, budget, risks) is deliberately not published (Reference H.4).

export const metadata: Metadata = {
  title: 'The Movement',
  description:
    'URBANOVA is a streetwear brand and youth movement that helps young people be themselves and build their own ventures.',
}

// Lookbook shots supplied by the founder; everyone pictured agreed to appear on the site.
const GALLERY = [
  { src: '/movement/lookbook-03.webp', alt: 'Three crew members: two in "No Risk No Story" tees either side of the "Rise Above" back print' },
  { src: '/movement/lookbook-06.webp', alt: 'Three crew members in "The Strong Survive" and "Chase Your Dreams" tees' },
  { src: '/movement/lookbook-04.webp', alt: 'Two crew members in black and white "Dreams Not Excuses" tees' },
  { src: '/movement/lookbook-01.webp', alt: 'Crew member in the black "Rise Above" long-sleeve walking down a tree-lined road' },
  { src: '/movement/lookbook-18.webp', alt: 'Two crew members walking through a courtyard in the brown logo tee and the "Chase Your Dreams" tee' },
  { src: '/movement/crew-front.webp', alt: 'Two URBANOVA crew members in black and brown tees standing on a city street' },
  { src: '/movement/lookbook-09.webp', alt: 'Portrait in the black "No Risk No Story" tee' },
  { src: '/movement/lookbook-13.webp', alt: 'Three crew members holding URBANOVA "Own the Street" shopping bags' },
  { src: '/movement/lookbook-11.webp', alt: 'Back print of the white "The Strong Survive" tee' },
  { src: '/movement/lookbook-20.webp', alt: 'Crew member seated at a café table in the cream "URBANOVA Worldwide" angel tee' },
  { src: '/movement/lookbook-15.webp', alt: 'Two crew members on stone steps in "Dreams Not Excuses" tees' },
  { src: '/movement/lookbook-05.webp', alt: 'Crew member in the black "No Risk No Story" tee carrying a bag' },
  { src: '/movement/crew-temple.webp', alt: 'URBANOVA brown tee with temple back print, worn beside the black logo tee' },
  { src: '/movement/lookbook-14.webp', alt: 'Brown "The Strong Survive" tee with the "Chase Your Dreams" tee behind' },
  { src: '/movement/lookbook-12.webp', alt: 'Portrait in the black "Dreams Not Excuses" tee' },
  { src: '/movement/lookbook-19.webp', alt: 'Two crew members walking under a timber canopy in URBANOVA tees' },
  { src: '/movement/lookbook-07.webp', alt: '"Rise Above" back print between two "No Risk No Story" tees' },
  { src: '/movement/lookbook-02.webp', alt: 'Back view of the "Rise Above" long-sleeve on a tree-lined road' },
  { src: '/movement/lookbook-21.webp', alt: 'Crew member in sunglasses seated in the cream "URBANOVA Worldwide" angel tee' },
  { src: '/movement/lookbook-10.webp', alt: 'Two crew members leaning on a stone wall in "Dreams Not Excuses" tees' },
  { src: '/movement/crew-back.webp', alt: 'Back prints of the URBANOVA "Believe in Yourself" black tee and the brown temple tee' },
  { src: '/movement/lookbook-08.webp', alt: 'Crew member looking down in the "No Risk No Story" tee' },
  { src: '/movement/lookbook-16.webp', alt: 'Crew member in the "No Risk No Story" tee under a frangipani tree' },
  { src: '/movement/lookbook-17.webp', alt: 'Three crew members in "No Risk No Story" and "Rise Above" tees under a tree' },
]

const PROGRAMS = [
  {
    name: 'Nova Spotlight',
    what: 'Features young founders and creatives on the URBANOVA website and social channels: profile, story, photos and a link to their shop or page.',
    who: 'Any member with a real project, product or service.',
  },
  {
    name: 'Nova Market',
    what: 'A section of the site where member businesses can list products.',
    who: 'Member founders with something to sell.',
  },
  {
    name: 'Nova Mentors',
    what: 'Matches members with experienced business owners and partner staff for guidance sessions.',
    who: 'Members starting or growing a venture.',
  },
  {
    name: 'Nova Starter Fund',
    what: 'Small grants or in-kind help (equipment, materials, training), awarded through a transparent process.',
    who: 'Members with a plan and a need.',
  },
  {
    name: 'Nova Nights',
    what: 'Events: pop-up markets, pitch evenings, workshops, drops and meet-ups with partners.',
    who: 'Members, partners and the public.',
  },
]

export default function MovementPage() {
  const partnerMail = `mailto:${siteConfig.partnerEmail}?subject=${encodeURIComponent('Partnering with URBANOVA')}`

  return (
    <div>
      <PageHero
        eyebrow="The Movement"
        title="Be yourself, loudly. Build something of your own."
        lead="URBANOVA is a streetwear brand and youth movement that helps young people be themselves and build their own ventures: a community of bold young people, backed by partner businesses."
        background={{
          src: '/movement/lookbook-17.webp',
          alt: 'Three URBANOVA crew members in "No Risk No Story" and "Rise Above" tees under a tree',
        }}
        actions={[
          { label: 'Our Vision & Mission', href: '/vision-mission' },
          { label: 'Shop Now', href: '/shop', variant: 'ghost' },
        ]}
      />

      {/* In the city — copy: Reference B.3 voice line + Vision & Mission s.2.1 */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20">
        <SectionTitle lead="Every URBANOVA purchase supports the movement. Every member of the movement carries the brand forward.">
          Wear the version of you that isn&apos;t afraid.
        </SectionTitle>
        <LookbookGallery
          items={[
            {
              type: 'video',
              src: '/movement/crew-video.mp4',
              poster: '/movement/crew-video-poster.webp',
              alt: 'URBANOVA crew in the city',
            },
            ...GALLERY.map((g) => ({ type: 'image' as const, ...g })),
          ]}
        />
      </section>

      {/* What we believe */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
        <SectionTitle>What We Believe</SectionTitle>
        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-6">
          {[
            { t: 'Be yourself, loudly.', b: 'Young people should never have to shrink to fit. Boldness is the starting point, not the risk.' },
            { t: 'Courage is a team sport.', b: 'No one builds alone. The movement connects people with mentors, customers and each other.' },
            { t: 'Visibility is power.', b: 'A good idea nobody sees goes nowhere. We help young founders get seen.' },
            { t: 'Help is part of the job.', b: 'A share of what we earn goes back to young people who need a hand.' },
            { t: 'Straight dealing.', b: 'We are open about where money comes from and where it goes.' },
          ].map((b) => (
            <div key={b.t}>
              <h3 className="font-headline text-xl uppercase tracking-widest text-brand-black mb-1">{b.t}</h3>
              <p className="font-body text-sm text-brand-black/60 leading-relaxed">{b.b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Programs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
        <SectionTitle lead="Five programs, designed to start small and grow.">
          What the Movement Does
        </SectionTitle>
        <div className="grid sm:grid-cols-2 gap-6">
          {PROGRAMS.map((p) => (
            <div key={p.name} className="border border-brand-black/10 p-6">
              <h3 className="font-headline text-xl uppercase tracking-widest text-brand-black mb-2">{p.name}</h3>
              <p className="font-body text-sm text-brand-black/70 leading-relaxed mb-3">{p.what}</p>
              <p className="font-body text-xs uppercase tracking-widest text-brand-black/40">For: {p.who}</p>
            </div>
          ))}
        </div>
        <p className="font-body text-sm text-brand-black/60 mt-8 leading-relaxed max-w-2xl">
          Joining will be free. Members accept a short community code, then can apply for Spotlight, Mentors, Market listing
          or the Starter Fund. Anyone under 18 needs a parent or guardian&apos;s consent for anything that publishes their image
          or details.
        </p>
      </section>

      {/* Partners */}
      <section id="partners" className="bg-brand-black/5 py-20 px-4 scroll-mt-20">
        <div className="max-w-4xl mx-auto">
          <SectionTitle lead="Partners are businesses and organisations that want to back young people and reach the audience URBANOVA is building.">
            Partner With Us
          </SectionTitle>
          <p className="font-body text-sm text-brand-black/70 leading-relaxed">Get in touch and we send a short partner pack.</p>
          <a
            href={partnerMail}
            className="inline-block mt-10 bg-brand-red text-white font-body text-sm uppercase tracking-widest px-10 py-4 hover:bg-brand-red/80 transition-colors"
          >
            Become a Partner
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center">
        <h2 className="font-headline text-display-md uppercase tracking-widest text-brand-black mb-4">Every piece backs the movement.</h2>
        <p className="font-body text-brand-black/60 mb-8 max-w-md mx-auto">
          Shop the collection and be part of it.
        </p>
        <Link href="/shop" className="inline-block bg-brand-red text-white font-body text-sm uppercase tracking-widest px-10 py-4 hover:bg-brand-red/80 transition-colors">
          Shop Now
        </Link>
      </section>
    </div>
  )
}
