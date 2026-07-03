import { useState, type ReactNode } from "react";
import { Copy, Check, QrCode } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";

const ACCOUNT_NO = "32840100009309";
const IFSC = "BARB0UIRARW";
const BANK = "Bank of Baroda";

function Trigger({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  function copy(value: string, label: string) {
    navigator.clipboard.writeText(value);
    setCopied(label);
    toast.success(`${label} copied`);
    setTimeout(() => setCopied(null), 1500);
  }

  const details = `${BANK} · A/c ${ACCOUNT_NO} · IFSC ${IFSC}`;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader className="space-y-1">
          <DialogTitle className="text-center">Pay via UPI</DialogTitle>
          <DialogDescription className="text-center">
            Scan with any UPI app
          </DialogDescription>
        </DialogHeader>

        {/* Compact QR */}
        <div className="flex flex-col items-center gap-3 py-2">
          <div
            aria-label="UPI QR code placeholder"
            className="flex h-40 w-40 items-center justify-center rounded-xl border border-border bg-muted/60"
          >
            <div className="flex flex-col items-center gap-1.5 text-muted-foreground">
              <QrCode className="h-8 w-8 opacity-60" />
              <span className="text-[10px] uppercase tracking-wider">QR pending</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => copy(details, "Bank details")}
            className="group flex w-full max-w-[16rem] items-center justify-between gap-2 rounded-lg border border-border bg-muted/50 px-3 py-2.5 text-left font-mono text-[11px] text-foreground transition-colors hover:border-primary/30"
          >
            <span className="truncate">
              {BANK} &middot; {ACCOUNT_NO}
            </span>
            {copied === "Bank details" ? (
              <Check className="h-3.5 w-3.5 shrink-0 text-primary" />
            ) : (
              <Copy className="h-3.5 w-3.5 shrink-0 text-muted-foreground group-hover:text-primary" />
            )}
          </button>
        </div>

        <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
          80G exempt. WhatsApp screenshot to{" "}
          <a className="text-primary hover:underline" href="mailto:ihbimissionfoundation@gmail.com">
            ihbimissionfoundation@gmail.com
          </a>{" "}
          for receipt.
        </p>
      </DialogContent>
    </Dialog>
  );
}

function FloatingButton() {
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-30">
      <Trigger>
        <button
          type="button"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-border bg-background/95 px-4 py-2 text-sm font-medium text-foreground backdrop-blur transition-colors hover:bg-accent hover:text-primary"
        >
          <QrCode className="h-4 w-4" />
          Pay via UPI
        </button>
      </Trigger>
    </div>
  );
}

const UpiDialog = { Trigger, FloatingButton };
export default UpiDialog;
