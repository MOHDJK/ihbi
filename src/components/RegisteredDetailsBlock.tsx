export default function RegisteredDetailsBlock() {
  const rows: [string, string, boolean?][] = [
    ["Trust name", "Izarul Haque & Bibi Husan Bano Mission Foundation"],
    ["Registration no.", "E-1539/Palghar", true],
    ["Tax status", "80G & 12A Registered"],
    ["Bank", "Bank of Baroda"],
    ["Account no.", "32840100009309", true],
    ["IFSC", "BARB0UIRARW", true],
    ["Registered office", "A-304, Samudri Apt., M.B. Estate, Datta Mandir Road, Virar (W), Palghar – 401303"],
    ["Email", "ihbimissionfoundation@gmail.com"],
  ];
  return (
    <div className="rounded-card border border-border bg-muted/60 p-6">
      <div className="border-b border-border pb-3">
        <p className="eyebrow">Registered details</p>
        <p className="mt-1 text-sm text-muted-foreground">
          For verification by donors, CSR partners and auditors.
        </p>
      </div>
      <dl className="divide-y divide-border text-sm">
        {rows.map(([label, value, mono]) => (
          <div key={label} className="grid gap-1 py-3 sm:grid-cols-[180px_1fr] sm:items-center sm:gap-6">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className={mono ? "font-mono text-foreground" : "text-foreground"}>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
