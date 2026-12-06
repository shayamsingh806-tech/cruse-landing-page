import { Check, MessageCircle, Sparkles } from "lucide-react";
import type { Experience } from "@/lib/site-data";
import { SITE_URL } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

const priceValue = (p?: string) => p?.replace(/,/g, "").match(/₹\s*(\d+)/)?.[1];

type Pkg = NonNullable<Experience["packages"]>[number];

function packageMessage(x: Experience, p: Pkg) {
  return [
    `Hi Canopus Marine! I'd like to book the *${p.name}* (${p.price}) — ${x.fullTitle ?? x.title}.`,
    `Link: ${SITE_URL}/experiences/${x.slug}#packages`,
    "",
    "Please share availability for my date.",
  ].join("\n");
}

/** Package cards (Silver / Gold / Platinum …) each with its own WhatsApp booking button. */
export function PackageCards({ x }: { x: Experience }) {
  if (!x.packages?.length) return null;
  return (
    <section id="packages" className="mt-12 scroll-mt-28">
      <h2 className="text-2xl font-bold md:text-3xl">🌹 Choose Your Romantic Package</h2>
      {x.packagesIntro?.map((line) => (
        <p key={line} className="mt-3 leading-7 text-muted-foreground">{line}</p>
      ))}
      <div className="mt-8 grid items-stretch gap-6 md:grid-cols-3">
        {x.packages.map((p) => (
          <div
            key={p.id}
            className={`relative flex flex-col rounded-2xl border bg-card p-6 shadow-sm ${p.featured ? "border-amber-400 shadow-lg ring-2 ring-amber-300 md:-translate-y-2" : "border-border"}`}
          >
            {p.featured && (
              <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-amber-400 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-950">
                <Sparkles className="size-3.5" /> Most popular
              </span>
            )}
            <h3 className="text-xl font-bold">
              <span className="mr-1" aria-hidden="true">{p.icon}</span>
              {p.name}
            </h3>
            <p className="mt-3 text-3xl font-bold text-primary">{p.price.replace(" per couple", "")}</p>
            <p className="text-sm font-semibold text-muted-foreground">per couple</p>
            {p.tagline && <p className="mt-3 text-sm font-bold text-amber-800">⭐ {p.tagline}</p>}
            <ul className="mt-5 flex-1 space-y-2.5">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm leading-6">
                  <Check className="mt-1 size-4 shrink-0 text-green-600" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a
              href={whatsappLink(packageMessage(x, p), x.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
              data-lead-source="package_button"
              data-lead-item={`${x.title} — ${p.name}`}
              data-lead-value={priceValue(p.price)}
              className={`mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-md px-5 font-bold text-white shadow-sm transition-colors ${p.featured ? "bg-[#25D366] hover:bg-[#1ebe5b]" : "bg-primary hover:bg-primary/90"}`}
            >
              <MessageCircle className="size-5" />
              Book {p.name.replace(" Package", "")}
            </a>
          </div>
        ))}
      </div>
      <p className="mt-6 text-center text-sm font-semibold text-muted-foreground">⏳ Limited private tables available per evening</p>
    </section>
  );
}
