import Link from "next/link"
import Image from "next/image"
import { IconArrowRight, IconLeaf, IconMapPin, IconShieldCheck } from "@tabler/icons-react"

import { PageShell } from "@/components/page-shell"
import { Button } from "@/components/ui/button"

const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80",
    alt: "Clean community park with pathways",
  },
  {
    src: "https://images.unsplash.com/photo-1492496913980-501348b61469?auto=format&fit=crop&w=1200&q=80",
    alt: "Citizens participating in cleanliness drive",
  },
  {
    src: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1200&q=80",
    alt: "Urban greenery and civic maintenance",
  },
]

const featureList = [
  "Report local sanitation issues with precise location details.",
  "Track transparent status flow from Pending to Solved.",
  "Highlight urgent reports so teams can prioritize action.",
]

const awarenessGallery = [
  {
    src: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80",
    caption: "Community plantations improve local health and cleanliness.",
  },
  {
    src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
    caption: "Clean public spaces improve safety and civic pride.",
  },
  {
    src: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=900&q=80",
    caption: "Citizens and officials collaborating for rapid resolution.",
  },
  {
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
    caption: "Data-led reporting enables better civic planning.",
  },
  {
    src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    caption: "Cleaner streets contribute to healthier neighborhoods.",
  },
  {
    src: "https://images.unsplash.com/photo-1489493585363-d69421e0edd3?auto=format&fit=crop&w=900&q=80",
    caption: "Public awareness drives long-term cleanliness outcomes.",
  },
]

export default function Home() {
  return (
    <PageShell
      title="Swachh Bharat Civic Issue Platform"
      metaDescription="Report and track civic cleanliness issues through a modern citizen-first experience."
      heroContent={
        <p className="rounded-lg bg-[hsl(140_60%_40%_/_0.1)] px-3 py-2 text-sm font-semibold text-[hsl(140_60%_30%)]">
          Swachh Bharat, Har Bharat
        </p>
      }
    >
      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="overflow-hidden rounded-xl border border-[hsl(210_20%_90%_/_0.8)] bg-card shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
          <Image
            src={heroImages[0].src}
            alt={heroImages[0].alt}
            width={1600}
            height={800}
            loading="eager"
            className="aspect-[16/8] w-full object-cover"
          />
          <div className="grid gap-3 p-4 sm:grid-cols-2">
            {heroImages.slice(1).map((image) => (
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={1200}
                height={800}
                className="aspect-[6/4] w-full rounded-lg object-cover"
              />
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[hsl(210_20%_90%_/_0.8)] bg-card p-5 shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
          <p className="text-sm leading-relaxed text-foreground/90">
            Swachh Bharat Civic Issues helps residents report street-level sanitation concerns in minutes.
            From overflowing bins to drain blockages, each report is captured with location context to
            enable faster field action.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-foreground/90">
            The platform gives citizens a transparent status timeline so communities can see how issues
            progress from Pending to In Progress and eventually Solved. Public visibility also helps
            prioritize urgent cases.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-foreground/90">
            Take action now: submit a new issue or review existing reports to avoid duplicates and strengthen
            civic coordination.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <Button asChild>
              <Link href="/problems">
                Browse Reports
                <IconArrowRight size={18} stroke={1.5} data-icon="inline-end" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/report">Submit a Problem</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {featureList.map((feature, index) => {
          const Icon = [IconMapPin, IconShieldCheck, IconLeaf][index]

          return (
            <article
              key={feature}
              className="rounded-xl border border-[hsl(210_20%_90%_/_0.8)] bg-card p-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-all duration-150 ease-in hover:-translate-y-[1px] hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)]"
            >
              <h2 className="inline-flex items-center gap-2 text-base font-bold">
                <Icon size={20} stroke={1.5} />
                Key Feature {index + 1}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">{feature}</p>
            </article>
          )
        })}
      </section>

      <section className="rounded-xl border border-[hsl(210_20%_90%_/_0.8)] bg-card p-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
        <h2 className="text-[clamp(1.125rem,2vw,1.5rem)] font-bold">Awareness Gallery</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Civic cleanliness awareness moments from communities and urban spaces.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {awarenessGallery.map((item) => (
            <figure key={item.src} className="overflow-hidden rounded-lg border border-[hsl(210_20%_90%_/_0.8)]">
              <Image
                src={item.src}
                alt={item.caption}
                width={900}
                height={675}
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="px-3 py-2 text-xs text-muted-foreground">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
