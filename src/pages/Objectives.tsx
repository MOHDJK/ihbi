import { Link } from "react-router-dom";
import { ChevronRight, ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import FadeIn from "@/components/FadeIn";
import { Button } from "@/components/ui/button";

const OBJECTIVES: string[] = [
  "To establish, maintain and run Schools, Colleges, Social Service Centres, Industrial Training Centres for minorities, S.C, S.T and Economically Weaker Sections.",
  "To establish Training Centres, allied education institutions and Agricultural Training and Research Centres for minorities, S.C, S.T and Economically Weaker Sections.",
  "To establish Cultural and Social Institutions for minorities, S.C, S.T and Economically Weaker Sections.",
  "To spread promotion of education and learning in all branches, more specifically in Science and Technology.",
  "To advance Indian Culture and Literature, Service of this Country for the benefit of our Nation.",
  "To train teachers and workers in ideals and practice of the true spirit of education and learning for minorities, S.C, S.T and Economically Weaker Sections.",
  "To establish research and training centres for the furtherance of education and learning in its various fields and branches.",
  "To undertake propaganda, training and education of the masses either of its own or in co-operation with similar Agencies working for the cause of all-round development of the Society.",
  "To bring, publish, sell and distribute books, periodicals, leaflets, brochures and papers and also to open and maintain libraries and reading rooms for the promotion of the objects of the Trust.",
  "To function as a Non-communal Trust and as a secular organization.",
  "To establish centres for employment generation.",
  "To acquire and maintain movable and immovable properties for achieving the said objects.",
  "To advance any other objects of general public utility.",
  "To confer titles on eminent personalities in the field of science, education, literature, and allied fields.",
  "Empowerment of Women: To assist women in educational, social, cultural and economical empowerment; to help women in all-round development of personality; to help women earn their own livelihood and live respectfully; and to provide accommodation in case of emergency.",
  "Home for the Aged: To assist senior citizens in education, social and cultural activities, and to help with the all-round fulfilment of their needs.",
  "Agricultural & Farmers: To educate on ultra-modern technology for harvesting and cultivation of crops for the betterment of the country and the farmer.",
  "To organise various sports and cultural activities for the wider community.",
];

const ROMAN = ["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII"];

export default function Objectives() {
  return (
    <>
      <SEO
        title="Our objectives — the 18-point object clause"
        description="The full eighteen-point object clause from the registered trust deed of Izarul Haque & Bibi Husan Bano Mission Foundation (Reg. No. E-1539/Palghar)."
        path="/objectives"
      />

      <section className="bg-muted">
        <div className="container-tight py-16 md:py-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-primary">Objectives</span>
          </nav>
          <p className="eyebrow mt-6">From the trust deed</p>
          <h1 className="mt-2 text-4xl tracking-tight sm:text-5xl md:text-6xl">Our objectives</h1>
          <p className="mt-6 max-w-2xl text-base text-muted-foreground">
            The full eighteen-point object clause from the registered trust deed of Izarul
            Haque &amp; Bibi Husan Bano Mission Foundation (Reg. No. E-1539/Palghar).
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-tight py-20">
          <ol className="grid gap-4 md:grid-cols-2">
            {OBJECTIVES.map((text, i) => (
              <li key={i} className="flex gap-4 rounded-card border border-border bg-card p-5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-border bg-accent font-mono text-[11px] text-primary">
                  {ROMAN[i]}
                </span>
                <p className="text-sm leading-6 text-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-muted pb-20">
        <div className="container-tight pt-10">
          <FadeIn>
            <div className="rounded-card border border-border bg-background p-8 md:p-10">
              <p className="eyebrow">Founding spirit</p>
              <h2 className="mt-3 text-2xl tracking-tight sm:text-3xl">
                Named in honour of Izarul Haque and Bibi Husan Bano.
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
                Every programme we run traces back to one of these eighteen objectives.
                See how that translates on the ground.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button asChild>
                  <Link to="/programs">
                    See our programs <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/impact">See our impact</Link>
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
