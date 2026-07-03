import { Link } from "react-router-dom";
import logo from "@/assets/ihbi-logo.jpg";

export default function Logo({ withWordmark = true }: { withWordmark?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="IHBI Foundation home">
      <img
        src={logo}
        alt="IHBI Foundation seal"
        className="h-10 w-10 shrink-0 rounded-full object-cover"
      />
      {withWordmark && (
        <span className="leading-tight">
          <span className="block text-sm font-medium text-foreground">IHBI Foundation</span>
          <span className="block text-[11px] text-muted-foreground">
            Izarul Haque &amp; Bibi Husan Bano Mission
          </span>
        </span>
      )}
    </Link>
  );
}
