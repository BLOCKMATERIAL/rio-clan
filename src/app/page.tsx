import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Navbar } from "@/components/navbar";
import { Separator } from "@/components/ui/separator";
import { GallerySection } from "@/components/sections/gallery-section";
import { VideosSection } from "@/components/sections/video-section";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "Клан RIO — офіційна сторінка | PvP, рейди, ком’юніті",
  description:
    "Клан RIO: дисципліна, командна гра, PvP та організовані рейди. Приєднуйся — авторизація через Steam і подача заявки займає 1 хвилину.",
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "RIO Clan",
    title: "Клан RIO — офіційна сторінка",
    description:
      "Ком’юніті гравців RIO: PvP, рейди, івенти. Приєднуйся зараз.",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "RIO Clan — офіційна сторінка",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Клан RIO — офіційна сторінка",
    description:
      "Ком’юніті гравців RIO: PvP, рейди, івенти. Приєднуйся зараз.",
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "RIO Clan",
  url: SITE_URL,
  logo: `${SITE_URL}/rio-logo.png`,
  sameAs: [],
};

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "RIO Clan",
  url: SITE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/search?q={query}`,
    "query-input": "required name=query",
  },
};

export default function HomePage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />

      <Navbar />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Клан RIO — офіційна сторінка
            </h1>
            <p className="mt-4 text-zinc-300">
              <strong>RIO</strong> — комʼюніті гравців, що цінують дисципліну,
              командну взаємодію та повагу. Наш фокус — <em>PvP</em>,
              організовані рейди та регулярні івенти. Приєднуйся зараз —
              авторизація через Steam і заявка займають одну хвилину.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <Link
                href="/sign-in"
                className="inline-flex items-center rounded-md bg-white px-4 py-2 text-sm font-medium text-black hover:bg-white/90"
                aria-label="Вступити до клану RIO"
              >
                Вступити
              </Link>
              <Link
                href="#gallery"
                className="text-sm text-zinc-300 hover:text-white"
              >
                Дивитися галерею
              </Link>
            </div>

            <ul className="mt-6 grid gap-2 text-sm text-zinc-300">
              <li>• PvP, рейди, саппорт-ролі, економіка сервера</li>
              <li>• Комунікація: Discord та Steam</li>
              <li>• Таймзона: GMT+2/+3 (UA/EU)</li>
            </ul>
          </div>

          <div className="relative h-64 w-full overflow-hidden rounded-xl border border-white/10 bg-white/5 lg:h-96">
            <Image
              src="/hero.jpg"
              alt="RIO Clan — PvP та рейди"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-6xl bg-white/10" />

      <GallerySection />

      <Separator className="mx-auto max-w-6xl bg-white/10" />

      <VideosSection />
    </main>
  );
}