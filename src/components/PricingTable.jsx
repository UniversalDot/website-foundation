const services = [
  ["Responsive website", true, true, true],
  ["Basic SEO & contact form", true, true, true],
  ["Business email & hosting", false, true, true],
  ["Ongoing maintenance & support", false, false, true],
  ["Payment", "One-time", "Setup + annual", "Setup + monthly"],
];

export default function PricingTable() {
  return (
    <>
      <p className="section-subtitle mx-auto mb-16 text-center">All packages are tailored to the agreed scope.</p>
      <div className="overflow-x-auto rounded-3xl border border-apple-border bg-gradient-to-br from-white/[0.08] to-white/[0.01] shadow-2xl">
        <table aria-label="Website package comparison" className="w-full min-w-[32rem] table-fixed font-apple text-sm leading-relaxed text-apple-text">
          <thead className="text-center text-apple-secondary">
            <tr>
              {["Included service", "Essential", "Professional", "Premium"].map((name) => (
                <th key={name} scope="col" className="px-3 py-5 font-semibold first:w-[37%] first:pl-6 first:text-left">{name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {services.map(([service, ...values]) => (
              <tr key={service} className="border-t border-apple-border">
                <th scope="row" className="py-4 pl-6 pr-3 text-left font-medium">{service}</th>
                {values.map((value, index) => (
                  <td key={index} className="px-3 py-4 text-center align-middle">
                    {typeof value === "boolean" ? (
                      <>
                        <span aria-hidden="true">{value ? "✓" : "—"}</span>
                        <span className="sr-only">{value ? "Included" : "Not included"}</span>
                      </>
                    ) : value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
