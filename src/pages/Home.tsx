import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import SEO from "@/components/SEO";
import FadeIn from "@/components/FadeIn";
import ProgramCard from "@/components/ProgramCard";
import UpiDialog from "@/components/UpiDialog";
import { Button } from "@/components/ui/button";
import { PROGRAMS } from "@/data/programs";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const TESTIMONIALS = [
  {
    quote:
      "My daughter is the first in our family to finish Class 10. The school kit and the tuition support made it possible.",
    name: "Shabnam Khatoon",
    role: "Mother · Begusarai",
  },
  {
    quote:
      "We learnt tailoring and now run a small unit together. Earning my own income changed how my children see me.",
    name: "Rekha Devi",
    role: "Self-help group member · Munger",
  },
  {
    quote:
      "When the floods hit, the relief kit reached us in two days. They came back a month later with seeds for the next harvest.",
    name: "Mohammad Imran",
    role: "Farmer · Saharsa",
  },
];

interface Donor { id: string; display_name: string; city: string | null }

export default function Home() {
  const [donors, setDonors] = useState<Donor[]>([]);
  useEffect(() => {
    supabase
      .from("donor_wall")
      .select("id, display_name, city")
      .eq("show_on_wall", true)
      .order("created_at", { ascending: false })
      .then(({ data }) => setDonors((data as Donor[]) ?? []));
  }, []);

  const featured = PROGRAMS.slice(0, 4);

  return (
    <>
      <SEO
        title="Empowering lives, building a better tomorrow"
        description="IHBI Foundation works across education, women's empowerment, agriculture, senior-citizen support and relief — a registered public charitable trust based in Palghar, Maharashtra."
        path="/"
      />

      {/* HERO */}
      <section className="bg-muted">
        <div className="container-tight grid gap-10 py-20 md:grid-cols-[1.5fr_1fr] md:py-28">
          <div>
            <p className="eyebrow">IHBI Foundation · Est. 2014</p>
            <h1 className="mt-4 text-4xl tracking-tight sm:text-5xl md:text-6xl">
              Empowering lives, building a better tomorrow.
            </h1>
            <p className="mt-6 max-w-xl text-base text-muted-foreground">
              Named in honour of Izarul Haque and Bibi Husan Bano, our foundation works
              across education, women&apos;s empowerment, agriculture, senior-citizen support,
              employment generation, and cultural &amp; sports activities — with accounts
              audited annually.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/programs">
                  Our programs <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/contact">Get in touch</Link>
              </Button>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" /> Registered Trust · 80G &amp; 12A Registered
            </div>
          </div>

          <FadeIn>
            <aside className="rounded-card border border-border bg-background p-6">
              <p className="eyebrow">Founding spirit</p>
              <p className="mt-3 text-sm leading-7 text-foreground">
                &ldquo;Named in honour of Izarul Haque and Bibi Husan Bano — the foundation
                continues their belief that dignity, not charity, is what changes a life.&rdquo;
              </p>
              <p className="mt-4 border-t border-border pt-3 font-mono text-[11px] text-muted-foreground">
                Reg. No. E-1539/Palghar · 80G &amp; 12A
              </p>
            </aside>
          </FadeIn>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-border bg-background">
        <div className="container-tight grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            ["12,000+", "Lives reached"],
            ["18", "Active programs"],
            ["100%", "Audited transparency"],
          ].map(([n, l]) => (
            <div key={l} className="py-10 text-center">
              <p className="text-3xl font-medium tracking-tight">{n}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PROGRAMS */}
      <section className="bg-background">
        <div className="container-tight py-20">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Programs</p>
              <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">Where your support goes</h2>
            </div>
            <Link to="/programs" className="inline-flex shrink-0 items-center gap-1 text-sm text-primary hover:underline">
              See all programs <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {featured.map((p) => (
              <FadeIn key={p.slug}>
                <ProgramCard program={p} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-muted">
        <div className="container-tight py-20">
          <p className="eyebrow">In their words</p>
          <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">The people behind the numbers</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <FadeIn key={t.name}>
                <figure className="flex h-full flex-col rounded-card border border-border bg-background p-6">
                  <blockquote className="text-sm leading-7 text-foreground">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-5 border-t border-border pt-4 text-sm">
                    <p className="font-medium">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </figcaption>
                </figure>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* DONOR WALL */}
      <section className="bg-background">
        <div className="container-tight py-20">
          <p className="eyebrow">Donor wall</p>
          <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">Thank you for standing with us.</h2>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
            A few of the people and families who&apos;ve chosen to be named. Many more give
            quietly — every contribution is logged and accounted for.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-3 border-t border-border pt-6 sm:grid-cols-2 md:grid-cols-3">
            {donors.length > 0 ? (
              donors.map((d) => (
                <div key={d.id} className="border-b border-border/60 py-3 text-sm">
                  {d.display_name}
                  {d.city && <span className="text-muted-foreground"> · {d.city}</span>}
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">Loading…</p>
            )}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="bg-background pb-20">
        <div className="container-tight">
          <div className="flex flex-col items-start justify-between gap-6 rounded-card border border-border bg-accent p-10 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl tracking-tight sm:text-3xl">Support the mission, however you can.</h2>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                Every contribution is 80G exempt and tracked publicly in our annual reports.
                One-time or monthly — your choice.
              </p>
            </div>
            <UpiDialog.Trigger>
              <Button>
                Donate now <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </UpiDialog.Trigger>
          </div>
        </div>
      </section>
    </>
  );
}
