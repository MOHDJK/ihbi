import { Link } from "react-router-dom";
import { ChevronRight, Mail, MapPin, Phone, MessageCircle, ExternalLink } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

const SUBJECTS = [
  "General enquiry",
  "Donation",
  "CSR partnership",
  "Volunteering",
  "Media",
];

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  subject: z.string().min(1),
  message: z.string().trim().min(5, "Please write a short message").max(1500),
});

type Values = z.infer<typeof schema>;

const ADDRESS = "A-304, Samudri Apt., M.B. Estate, Datta Mandir Road, Virar (W), Palghar – 401303, Maharashtra";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;
const MAPS_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
const WHATSAPP_URL = "https://wa.me/919130054398";

export default function Contact() {
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", subject: SUBJECTS[0], message: "" },
  });

  async function onSubmit(values: Values) {
    try {
      const { error } = await supabase.functions.invoke("submit-contact", { body: values });
      if (error) throw error;
      toast.success("Message sent. We'll reply soon.");
      form.reset();
    } catch (e) {
      console.error(e);
      toast.error("Couldn't send. Please try again or email us directly.");
    }
  }

  return (
    <>
      <SEO
        title="Get in touch"
        description="For donations, CSR partnerships, volunteering or media enquiries — IHBI Foundation, Virar (W), Palghar."
        path="/contact"
      />

      <section className="bg-muted">
        <div className="container-tight py-16 md:py-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-primary">Contact</span>
          </nav>
          <h1 className="mt-6 text-4xl tracking-tight sm:text-5xl md:text-6xl">Get in touch.</h1>
          <p className="mt-6 max-w-2xl text-base text-muted-foreground">
            For donations, CSR partnerships, volunteering, or media — we read every message.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-tight grid gap-10 py-20 md:grid-cols-[1.4fr_1fr]">
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="rounded-card border border-border bg-card p-6 md:p-8"
          >
            <h2 className="text-lg font-medium">Send a message</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Label className="space-y-1.5">
                <span className="eyebrow">Full name</span>
                <Input {...form.register("name")} />
                {form.formState.errors.name && (
                  <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
                )}
              </Label>
              <Label className="space-y-1.5">
                <span className="eyebrow">Email</span>
                <Input type="email" {...form.register("email")} />
                {form.formState.errors.email && (
                  <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
                )}
              </Label>
              <Label className="space-y-1.5">
                <span className="eyebrow">Phone (optional)</span>
                <Input {...form.register("phone")} />
              </Label>
              <Label className="space-y-1.5">
                <span className="eyebrow">Subject</span>
                <select
                  {...form.register("subject")}
                  className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  {SUBJECTS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </Label>
            </div>
            <Label className="mt-4 block space-y-1.5">
              <span className="eyebrow">Message</span>
              <Textarea rows={6} {...form.register("message")} />
              {form.formState.errors.message && (
                <p className="text-xs text-destructive">{form.formState.errors.message.message}</p>
              )}
            </Label>
            <div className="mt-6">
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Sending…" : "Send message"}
              </Button>
            </div>
          </form>

          <aside className="space-y-5">
            <div className="rounded-card border border-border bg-accent p-6">
              <h2 className="text-lg font-medium">Reach us</h2>
              <ul className="mt-4 space-y-4 text-sm">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{ADDRESS}</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <a href="tel:+919130054398" className="font-mono">+91 91300 54398</a>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="flex flex-col gap-1 font-mono text-xs">
                    <a href="mailto:ihbimissionfoundation@gmail.com" className="hover:text-primary">ihbimissionfoundation@gmail.com</a>
                    <a href="mailto:ajazul_741@rediffmail.com" className="hover:text-primary">ajazul_741@rediffmail.com</a>
                  </span>
                </li>
              </ul>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-sm hover:bg-muted"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
            </div>

            <div className="rounded-card border border-border bg-card p-6">
              <h2 className="text-sm font-medium">Visit our office</h2>
              <div className="mt-3 overflow-hidden rounded-md border border-border">
                <iframe
                  title="IHBI Foundation office on Google Maps"
                  src={MAPS_EMBED}
                  width="100%"
                  height="240"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{ border: 0 }}
                />
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm text-primary hover:underline"
              >
                Open in Google Maps <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
