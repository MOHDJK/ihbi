import { Link } from "react-router-dom";
import { ChevronRight, MapPin, ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import FadeIn from "@/components/FadeIn";
import { Button } from "@/components/ui/button";
import img1 from "@/assets/impact-1.jpg";
import img2 from "@/assets/impact-2.jpg";
import img3 from "@/assets/impact-3.jpg";
import img4 from "@/assets/impact-4.jpg";

const LOCATION = "Limra English School & Jr. College, Mukundabag, Nalasopara (E), Palghar – 401303";

const GALLERY = [
  { src: img1, title: "Career Guidance Program", caption: "Charting your path to success in the digital age." },
  { src: img2, title: "Unlock the Power of Modern Technology", caption: "Students attending the technology awareness session." },
  { src: img3, title: "Session in progress", caption: "Boys and girls joining the awareness programme together." },
  { src: img4, title: "Full hall, full attention", caption: "Students of Limra English School during the event." },
];

export default function Impact() {
  return (
    <>
      <SEO
        title="Moments from the field"
        description="A few honest photos from our recent programmes — career guidance and technology awareness sessions held with school and college students."
        path="/impact"
      />

      <section className="bg-muted">
        <div className="container-tight py-16 md:py-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-primary">Impact</span>
          </nav>
          <h1 className="mt-6 text-4xl tracking-tight sm:text-5xl md:text-6xl">
            Moments from the field.
          </h1>
          <p className="mt-6 max-w-2xl text-base text-muted-foreground">
            A few honest photos from our recent programmes — career guidance and technology
            awareness sessions held with school and college students.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-tight py-20">
          <div className="grid gap-6 md:grid-cols-2">
            {GALLERY.map((g, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <figure className="group overflow-hidden rounded-card border border-border bg-card transition-colors hover:border-primary/30">
                  <div className="aspect-[4/3] overflow-hidden bg-muted">
                    <img
                      src={g.src}
                      alt={g.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <figcaption className="p-5">
                    <p className="text-sm font-medium">{g.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{g.caption}</p>
                    <p className="mt-3 inline-flex items-start gap-1 text-xs text-primary">
                      <MapPin className="mt-0.5 h-3 w-3 shrink-0" /> {LOCATION}
                    </p>
                  </figcaption>
                </figure>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted pb-20">
        <div className="container-tight pt-10">
          <div className="flex flex-col items-start justify-between gap-6 rounded-card border border-border bg-background p-8 md:flex-row md:items-center md:p-10">
            <div>
              <h2 className="text-2xl tracking-tight sm:text-3xl">More sessions on the way.</h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                Want to host a career guidance or technology awareness session at your
                school or college? Reach out — we&apos;ll travel.
              </p>
            </div>
            <Button asChild>
              <Link to="/contact">
                Get in touch <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
