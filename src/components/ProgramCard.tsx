import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Program } from "@/data/programs";
import { Badge } from "@/components/ui/badge";

export default function ProgramCard({ program }: { program: Program }) {
  const Icon = program.icon;
  return (
    <article className="group flex h-full flex-col rounded-card border border-border bg-card p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-primary/30">
      <div className="flex items-start justify-between">
        <span className="grid h-10 w-10 place-items-center rounded-md border border-border bg-accent text-primary">
          <Icon className="h-4 w-4" />
        </span>
        <Badge variant="outline" className="text-[10px] uppercase tracking-wider">
          {program.category}
        </Badge>
      </div>
      <h3 className="mt-5 text-lg font-medium">{program.title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{program.blurb}</p>

      <div className="mt-5">
        <div className="h-[3px] w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full bg-primary" style={{ width: `${program.funded}%` }} />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
        <span>
          {program.funded}% funded · {program.beneficiaries}
        </span>
        <Link
          to={`/programs/${program.slug}`}
          className="inline-flex items-center gap-1 text-primary hover:underline"
        >
          Learn more <ArrowUpRight className="h-3 w-3" />
        </Link>
      </div>
    </article>
  );
}
