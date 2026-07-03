import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import Logo from "@/components/Logo";
import UpiDialog from "@/components/UpiDialog";

const LINKS = [
  { to: "/about", label: "About" },
  { to: "/objectives", label: "Objectives" },
  { to: "/programs", label: "Programs" },
  { to: "/alumni", label: "Alumni" },
  { to: "/impact", label: "Impact" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="container-tight flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm transition-colors hover:text-primary ${
                  isActive ? "text-primary font-medium" : "text-muted-foreground"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden md:block">
          <UpiDialog.Trigger>
            <Button size="sm">Donate now</Button>
          </UpiDialog.Trigger>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-background">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <div className="mt-6 flex flex-col gap-1">
              {LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2 text-base hover:bg-accent ${
                      isActive ? "text-primary font-medium" : "text-foreground"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="mt-4 px-1">
                <UpiDialog.Trigger>
                  <Button className="w-full" onClick={() => setOpen(false)}>
                    Donate now
                  </Button>
                </UpiDialog.Trigger>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
