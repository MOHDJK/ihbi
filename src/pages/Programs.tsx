import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import SEO from "@/components/SEO";
import ProgramCard from "@/components/ProgramCard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PROGRAMS, type ProgramCategory } from "@/data/programs";

const CATS: ("All" | ProgramCategory)[] = ["All", "Education", "Women", "Health", "Relief"];

export default function Programs() {
  return (
    <>
      <SEO
        title="Programmes built for the long term"
        description="Education, women's empowerment, health and relief programmes — reviewed annually by the trustees and reported publicly."
        path="/programs"
      />

      <section className="bg-muted">
        <div className="container-tight py-16 md:py-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-primary">Programs</span>
          </nav>
          <h1 className="mt-6 text-4xl tracking-tight sm:text-5xl md:text-6xl">
            Programmes built for the long term.
          </h1>
          <p className="mt-6 max-w-2xl text-base text-muted-foreground">
            We choose fewer villages and stay for years. Every programme below is reviewed
            annually by the trustees and reported publicly.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-tight py-20">
          <Tabs defaultValue="All">
            <TabsList className="h-auto justify-start gap-2 bg-transparent p-0">
              {CATS.map((c) => (
                <TabsTrigger
                  key={c}
                  value={c}
                  className="rounded-md border border-transparent px-3 py-1.5 text-sm data-[state=active]:border-border data-[state=active]:bg-accent data-[state=active]:text-primary data-[state=active]:shadow-none"
                >
                  {c}
                </TabsTrigger>
              ))}
            </TabsList>
            <div className="mt-2 border-b border-border" />
            {CATS.map((cat) => {
              const list = cat === "All" ? PROGRAMS : PROGRAMS.filter((p) => p.category === cat);
              return (
                <TabsContent key={cat} value={cat} className="mt-8">
                  <div className="grid gap-6 md:grid-cols-2">
                    {list.map((p) => (
                      <ProgramCard key={p.slug} program={p} />
                    ))}
                  </div>
                </TabsContent>
              );
            })}
          </Tabs>
        </div>
      </section>
    </>
  );
}
