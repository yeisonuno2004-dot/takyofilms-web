import { CustomCursor } from "@/components/layout/CustomCursor";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Preloader } from "@/components/layout/Preloader";
import { SiteProviders } from "@/components/layout/SiteProviders";

/** Layout del sitio público (el Studio en /studio no lo usa). */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <SiteProviders>
      <Preloader />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <CustomCursor />
    </SiteProviders>
  );
}
