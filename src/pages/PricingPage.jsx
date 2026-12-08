import Navbar from "../components/Navbar";
import PricingTable from "../components/PricingTable";

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="section-container pb-24 pt-32 md:pb-32 md:pt-40">
        <h1 className="section-title text-center">Pricing</h1>
        <PricingTable />
      </main>
    </>
  );
}
