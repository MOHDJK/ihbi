import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const schema = z
  .object({
    email: z.string().trim().email("Enter a valid email").max(255).optional().or(z.literal("")),
    whatsapp: z.string().trim().min(7, "Enter a valid number").max(20).optional().or(z.literal("")),
  })
  .refine((d) => !!d.email || !!d.whatsapp, { message: "Provide email or WhatsApp" });

type Values = z.infer<typeof schema>;

// Persist across sessions so returning visitors don't see it again.
const FLAG = "ihbi-newsletter-prompt";

export default function WhatsappOptInModal() {
  const [open, setOpen] = useState(false);
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", whatsapp: "" },
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem(FLAG)) return;
    const t = setTimeout(() => setOpen(true), 30000);
    return () => clearTimeout(t);
  }, []);

  function markSeen() {
    try { localStorage.setItem(FLAG, "done"); } catch { /* noop */ }
  }

  async function onSubmit(values: Values) {
    try {
      const { error } = await supabase.functions.invoke("subscribe-newsletter", { body: values });
      if (error) throw error;
      toast.success("You're on the list. Thank you.");
      markSeen();
      setOpen(false);
    } catch (e) {
      console.error(e);
      toast.error("Couldn't subscribe just now. Please try again later.");
    }
  }

  function dismiss(o: boolean) {
    if (!o) markSeen();
    setOpen(o);
  }

  return (
    <Dialog open={open} onOpenChange={dismiss}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Quiet updates, a few times a year</DialogTitle>
          <DialogDescription>
            Join our WhatsApp broadcast or email list to hear about new programmes and
            annual reports — never used for fundraising spam.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
          <Label className="space-y-1.5">
            <span className="eyebrow">Email</span>
            <Input type="email" placeholder="you@example.com" {...form.register("email")} />
          </Label>
          <Label className="space-y-1.5">
            <span className="eyebrow">WhatsApp number</span>
            <Input placeholder="+91 …" {...form.register("whatsapp")} />
          </Label>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => dismiss(false)}>
              Not now
            </Button>
            <Button type="submit">Subscribe</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
