import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found" description="The page you're looking for doesn't exist." />
      <section className="container-tight grid min-h-[60vh] place-items-center py-20 text-center">
        <div>
          <p className="eyebrow">404</p>
          <h1 className="mt-4 text-4xl tracking-tight sm:text-5xl">Page not found</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="mt-6">
            <Button asChild>
              <Link to="/">Go home</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
