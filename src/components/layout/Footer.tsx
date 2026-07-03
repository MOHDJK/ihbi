import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import logo from "@/assets/ihbi-logo.jpg";

export default function Footer() {
  return (
    <footer className="bg-[hsl(var(--forest-dark))] text-[hsl(var(--primary-foreground))]">
      <div className="container-tight py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="IHBI Foundation seal"
                className="h-10 w-10 rounded-full bg-white/5 object-cover"
              />
              <span className="text-sm font-medium">IHBI Foundation</span>
            </div>
            <p className="mt-4 text-sm text-white/70">
              Named in honour of Izarul Haque and Bibi Husan Bano. A registered public
              charitable trust working in education, women&apos;s empowerment, agriculture,
              senior-citizen support, employment generation, and cultural &amp; sports
              activities.
            </p>
            <p className="mt-4 text-sm text-white/60">
              A-304, Samudri Apt., M.B. Estate, Datta Mandir Road,
              <br /> Virar (W), Palghar – 401303, Maharashtra
            </p>
            <a
              href="mailto:ihbimissionfoundation@gmail.com"
              className="mt-2 inline-block text-sm text-white/80 hover:text-white"
            >
              ihbimissionfoundation@gmail.com
            </a>
            <div className="mt-5 flex items-center gap-3 text-white/70">
              <a href="#" aria-label="Facebook" className="hover:text-white">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Instagram" className="hover:text-white">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" aria-label="LinkedIn" className="hover:text-white">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" aria-label="YouTube" className="hover:text-white">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="eyebrow text-white/60">Explore</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                ["About", "/about"],
                ["Objectives", "/objectives"],
                ["Programs", "/programs"],
                ["Trainees & Alumni", "/alumni"],
                ["Impact", "/impact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link to={href} className="text-white/80 hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow text-white/60">Trust details</h3>
            <ul className="mt-4 space-y-2 font-mono text-xs text-white/80">
              <li>Reg. No. E-1539/Palghar</li>
              <li>80G &amp; 12A Registered</li>
              <li>Bank of Baroda</li>
              <li>A/c 32840100009309</li>
              <li>IFSC BARB0UIRARW</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60 md:flex-row">
          <p>Registered Trust · 80G Exempt · Accounts audited annually</p>
          <p>© 2026 IHBI Foundation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
