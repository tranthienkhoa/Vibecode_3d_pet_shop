import Image from "next/image";
import Link from "next/link";
import { ArrowDown, BadgeCheck, Camera } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 lg:pt-10 lg:pb-14">
      <div className="grid grid-cols-1 items-center overflow-hidden rounded-3xl border border-border bg-card shadow-sm lg:grid-cols-12">
        <div className="flex flex-col gap-6 p-6 sm:p-10 lg:col-span-6 lg:p-12">
          <div className="inline-flex items-center gap-2 self-start rounded-full bg-primary-container px-3.5 py-1.5 text-[13px] font-semibold text-on-primary-container">
            <BadgeCheck className="size-4 shrink-0" />
            <span>{siteConfig.heroBadge}</span>
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              {siteConfig.heroTitle}
            </h1>
            <p className="max-w-prose text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              {siteConfig.heroDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#shop"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-[15px] font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
            >
              <span>{siteConfig.heroPrimaryCta}</span>
              <ArrowDown className="size-4" />
            </a>
            <Link
              href="/custom"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-[15px] font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              <Camera className="size-4" />
              <span>{siteConfig.heroSecondaryCta}</span>
            </Link>
          </div>
        </div>

        <div className="p-4 sm:p-6 lg:col-span-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-secondary lg:aspect-[4/3]">
            <Image
              src={siteConfig.heroImage}
              alt={siteConfig.heroImageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
