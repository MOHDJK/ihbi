import { Link, useParams } from "react-router-dom";
import { ChevronRight, ArrowLeft } from "lucide-react";
import SEO from "@/components/SEO";
import UpiDialog from "@/components/UpiDialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PROGRAMS } from "@/data/programs";
import NotFound from "./NotFound";

export default function ProgramDetail() {
  const { slug } = useParams();
  const program = PROGRAMS.find((p) => p.slug === slug);
  if (!program) return <NotFound />;
  const Icon = program.icon;

  return (
    <>
      <SEO
        title={program.title}
        description={program.blurb}
        path={`/programs/${program.slug}`}
      />

      <section className="bg-muted">
        <div className="container-tight py-16 md:py-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/programs" className="hover:text-foreground">Programs</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-primary">{program.title}</span>
          </nav>
          <div className="mt-6 flex items-start gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-md border border-border bg-background text-primary">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <Badge variant="outline" className="text-[10px] uppercase tracking-wider">
                {program.category}
              </Badge>
              <h1 className="mt-3 text-3xl tracking-tight sm:text-4xl md:text-5xl">{program.title}</h1>
              <p className="mt-4 max-w-2xl text-base text-muted-foreground">{program.blurb}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-tight grid gap-12 py-16 md:grid-cols-[1.6fr_1fr]">
          <div className="space-y-5 text-sm leading-7 text-muted-foreground">
            <h2 className="text-2xl tracking-tight text-foreground">About this programme</h2>
            <p>{program.longDescription}</p>
            <Link to="/programs" className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
              <ArrowLeft className="h-3 w-3" /> All programmes
            </Link>
          </div>

          <aside className="space-y-5">
            <div className="rounded-card border border-border bg-card p-5">
              <p className="eyebrow">Funding</p>
              <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-muted">
                <div className="h-full bg-primary" style={{ width: `${program.funded}%` }} />
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                {program.funded}% funded · {program.beneficiaries}
              </p>
            </div>
            <div className="rounded-card border border-border bg-accent p-5">
              <p className="eyebrow">Support this programme</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Pay via UPI or bank transfer and notify us so we can earmark your gift to
                this programme in the annual report.
              </p>
              <div className="mt-4">
                <UpiDialog.Trigger>
                  <Button>Donate to this programme</Button>
                </UpiDialog.Trigger>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
