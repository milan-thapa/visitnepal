import NavbarWrapper from "@/components/public/NavbarWrapper";
import FooterWrapper from "@/components/public/FooterWrapper";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <NavbarWrapper />
      {/* id="main-content" is the skip-to-content target in the Navbar */}
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <FooterWrapper />
    </>
  );
}
