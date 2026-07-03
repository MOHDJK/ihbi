import { Link } from "react-router-dom";
import { ChevronRight, ArrowRight, Quote } from "lucide-react";
import SEO from "@/components/SEO";
import FadeIn from "@/components/FadeIn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Trainee = { name: string; track: string };
type Batch = { label: string; year: string; latest?: boolean; trainees: Trainee[] };

const BATCHES: Batch[] = [
  {
    label: "Latest pass-outs",
    year: "Batch 2025–26",
    latest: true,
    trainees: [
      { name: "Mohammed Junaid", track: "Vocational track" },
      { name: "Abdul Muqtadir", track: "Vocational track" },
      { name: "Hasan", track: "Vocational track" },
      { name: "Balaji", track: "Vocational track" },
    ],
  },
  {
    label: "Previous batch",
    year: "Batch 2024–25",
    trainees: [
      { name: "Rahul Sharma", track: "Vocational track" },
      { name: "Aisha Khan", track: "Academic support" },
      { name: "Vikram Patel", track: "Digital skills" },
      { name: "Sunita Devi", track: "Women's empowerment" },
    ],
  },
  {
    label: "Previous batch",
    year: "Batch 2023–24",
    trainees: [
      { name: "Arjun Mehta", track: "Vocational track" },
      { name: "Priya Singh", track: "Life skills" },
      { name: "Imran Qureshi", track: "Academic support" },
      { name: "Deepa Nair", track: "Digital skills" },
    ],
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase() ?? "")
    .join("");
}

export default function Alumni() {
  return (
    <>
      <SEO
        title="Trainees & Alumni"
        description="The students and trainees who came through IHBI Foundation programmes — each name is a year of effort, a family that believed, and a community that grew."
        path="/alumni"
      />

      <section className="bg-muted">
        <div className="container-tight py-16 md:py-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-primary">Trainees &amp; Alumni</span>
          </nav>
          <p className="eyebrow mt-6">Our people</p>
          <h1 className="mt-2 text-4xl tracking-tight sm:text-5xl md:text-6xl">
            Trainees &amp; Alumni
          </h1>
          <p className="mt-6 max-w-2xl text-base text-muted-foreground">
            Named in honour of Izarul Haque and Bibi Husan Bano. The students and trainees
            below are the heart of our work — each name is a year of effort, a family that
            believed, and a community that grew.
          </p>
        </div>
      </section>

      {BATCHES.map((batch, bi) => (
        <section
          key={batch.year}
          className={bi % 2 === 0 ? "bg-background" : "bg-muted"}
        >
          <div className="container-tight py-16 md:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">{batch.label}</p>
                <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">{batch.year}</h2>
              </div>
              {batch.latest && (
                <Badge className="rounded-full bg-primary text-primary-foreground hover:bg-primary">
                  ✦ Latest {batch.year}
                </Badge>
              )}
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {batch.trainees.map((t, i) => (
                <FadeIn key={t.name} delay={i * 0.04}>
                  <article className="group h-full rounded-card border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30">
                    <div className="grid h-12 w-12 place-items-center rounded-full border border-border bg-accent font-mono text-xs font-medium text-primary">
                      {initials(t.name)}
                    </div>
                    <div className="mt-5">
                      <p className="text-sm font-medium">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.track}</p>
                    </div>
                    {batch.latest && (
                      <p className="mt-4 inline-flex items-center gap-1 rounded-full border border-border bg-accent/60 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-primary">
                        ✦ Latest batch {batch.year.replace("Batch ", "")}
                      </p>
                    )}
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Quote */}
      <section className="bg-background">
        <div className="container-tight py-16">
          <FadeIn>
            <figure className="mx-auto max-w-3xl rounded-card border border-border bg-muted p-10 text-center">
              <Quote className="mx-auto h-6 w-6 text-primary" />
              <blockquote className="mt-4 text-lg leading-8 text-foreground sm:text-xl">
                &ldquo;Our trainees go on to become community leaders, educators, and
                entrepreneurs.&rdquo;
              </blockquote>
              <figcaption className="eyebrow mt-6">IHBI Foundation</figcaption>
            </figure>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-background pb-20">
        <div className="container-tight">
          <div className="flex flex-col items-start justify-between gap-6 rounded-card border border-border bg-accent p-8 md:flex-row md:items-center md:p-10">
            <div>
              <h2 className="text-2xl tracking-tight sm:text-3xl">Want to become a trainee?</h2>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                Admissions are open for our next cohort of vocational and education-support
                programmes. Get in touch and we&apos;ll guide you through the process.
              </p>
            </div>
            <Button asChild>
              <Link to="/contact">
                Become a trainee <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
