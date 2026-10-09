import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { JerseyShowcase } from "@/components/jersey-showcase";

export default function ProductsPage() {
  return (
    <>
      <SiteHeader />
      <main className="page-main product-page">
        <JerseyShowcase />
      </main>
      <SiteFooter />
    </>
  );
}
