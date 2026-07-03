import { Link } from "react-router-dom";
import { ChevronRight, Phone } from "lucide-react";
import SEO from "@/components/SEO";
import FadeIn from "@/components/FadeIn";
import RegisteredDetailsBlock from "@/components/RegisteredDetailsBlock";

const TIMELINE: Array<[string, string]> = [
  ["2014", "Trust registered as E-1539/Palghar in memory of Izarul Haque and Bibi Husan Bano."],
  ["2016", "First educational and skill-training initiatives launched for weaker sections."],
  ["2018", "Women's empowerment programmes expand across the Palghar–Virar belt."],
  ["2020", "Community relief work during the pandemic — ration and medical support."],
  ["Latest", "Senior-citizen support and agricultural training programmes added."],
];

const TRUSTEES = [
  { name: "Dr. Ajazul Haque", role: "Managing Trustee", phone: "+91 91300 54398" },
  { name: "Md. Tawarak", role: "Trustee" },
  { name: "Dr. J. C. Jain", role: "Trustee", phone: "+91 97689 49708" },
  { name: "Md. Imtaiyazul Haque", role: "Trustee" },
  { name: "Md. Faiyazul Haque", role: "Trustee" },
  { name: "Ramashanker Prajapati", role: "Trustee" },
];

export default function About() {
  return (
    <>
      <SEO
        title="About — A foundation named in honour of two lives lived well"
        description="The story of the Izarul Haque & Bibi Husan Bano Mission Foundation — registered at Palghar in 2014, working with weaker sections across education, women's empowerment, agriculture and relief."
        path="/about"
      />

      <section className="bg-muted">
        <div className="container-tight py-16 md:py-20">
          <Breadcrumb here="About" />
          <h1 className="mt-6 text-4xl tracking-tight sm:text-5xl md:text-6xl">
            A foundation named in honour of two ordinary lives, lived well.
          </h1>
          <p className="mt-6 max-w-2xl text-base text-muted-foreground">
            Izarul Haque &amp; Bibi Husan Bano Mission Foundation is a registered public
            charitable trust committed to social justice and quality education for the
            weaker sections of society.
          </p>
        </div>
      </section>

      {/* NAME STORY */}
      <section className="bg-background">
        <div className="container-tight py-20">
          <div className="mx-auto max-w-3xl space-y-5 text-sm leading-7 text-muted-foreground">
            <h2 className="text-2xl tracking-tight text-foreground sm:text-3xl">Where the name comes from</h2>
            <p>
              The Trust is named in loving memory of Izarul Haque and Bibi Husan Bano,
              whose lifelong belief was simple — that no child should be left behind for
              want of schooling, and no family should be left without a fair chance.
            </p>
            <p>
              In 2014, the family formalised that promise by registering the Trust at
              Palghar (Reg. No. E-1539/Palghar). The work began with small commitments —
              supporting a handful of students and a few families — and has grown
              patiently from there.
            </p>
            <p>
              Today the Foundation runs programmes across education, women&apos;s
              empowerment, agriculture, senior-citizen support, employment generation,
              and cultural &amp; sports activities — always with the same unit of trust:
              the family, the community, the long horizon.
            </p>
          </div>
        </div>
      </section>



      {/* MISSION / VISION / VALUES */}
      <section className="bg-muted">
        <div className="container-tight py-20">
          <p className="eyebrow">What we stand for</p>
          <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">Mission, vision, values</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[
              {
                t: "Mission",
                d: "Promote social justice and quality education among the weaker classes of society.",
              },
              {
                t: "Vision",
                d: "To implement suitable programmes that improve the quality of education, holistic growth, productivity of society, and enhancement of patriotism towards the nation.",
              },
            ].map((c) => (
              <FadeIn key={c.t}>
                <div className="h-full rounded-card border border-border bg-background p-6">
                  <h3 className="text-lg font-medium">{c.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {[
              ["Dignity first", "Programmes are designed with the people they serve. No saviour narratives, no posed photos."],
              ["Public accounts", "Accounts are audited annually and shared with donors, partners and the community on request."],
              ["Long horizon", "We choose fewer locations and stay for years. Trust is the most expensive thing to rebuild."],
            ].map(([t, d]) => (
              <FadeIn key={t}>
                <div className="h-full rounded-card border border-border bg-background/60 p-5">
                  <p className="eyebrow">{t}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{d}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Read the full 18-point object clause from the trust deed on our{" "}
            <Link to="/objectives" className="text-primary hover:underline">
              Objectives page
            </Link>
            .
          </p>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="bg-background">
        <div className="container-tight py-20">
          <p className="eyebrow">Timeline</p>
          <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">A decade of small commitments, kept.</h2>
          <ol className="mt-10 divide-y divide-border border-y border-border">
            {TIMELINE.map(([year, text]) => (
              <li key={year} className="grid gap-2 py-5 sm:grid-cols-[120px_1fr] sm:items-baseline sm:gap-8">
                <p className="font-mono text-sm text-primary">{year}</p>
                <p className="text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-muted-foreground">
            Older annual reports are available on request — email{" "}
            <a href="mailto:ihbimissionfoundation@gmail.com" className="text-primary hover:underline">
              ihbimissionfoundation@gmail.com
            </a>
            .
          </p>
        </div>
      </section>

      {/* TRUSTEES */}
      <section className="bg-muted">
        <div className="container-tight py-20">
          <p className="eyebrow">Leadership</p>
          <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">Board of trustees</h2>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
            Our trustees give their time on an honorary basis and are directly reachable
            for any question on programmes, accounts, or partnerships.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-4">
            {TRUSTEES.map((t) => (
              <FadeIn key={t.name}>
                <div className="h-full rounded-card border border-border bg-background p-5">
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{t.role}</p>
                  {t.phone && (
                    <p className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                      <Phone className="h-3 w-3" /> {t.phone}
                    </p>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>

        </div>
      </section>

      {/* REGISTERED DETAILS */}
      <section className="bg-background pb-20 pt-10">
        <div className="container-tight">
          <RegisteredDetailsBlock />
        </div>
      </section>
    </>
  );
}

function Breadcrumb({ here }: { here: string }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-muted-foreground">
      <Link to="/" className="hover:text-foreground">Home</Link>
      <ChevronRight className="h-3 w-3" />
      <span className="text-primary">{here}</span>
    </nav>
  );
}
