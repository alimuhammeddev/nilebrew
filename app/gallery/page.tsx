import type { Metadata } from "next";
import Footer from "@/components/footer";
import GallerySection from "@/components/gallerysection";
import { Navbar } from "@/components/navbar";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A look inside Nile Brew—our drinks, our space, and the moments shared over coffee.",
};

export default function Gallery() {
  return (
    <main>
      <Navbar />
      <GallerySection />
      <Footer />
    </main>
  );
}
