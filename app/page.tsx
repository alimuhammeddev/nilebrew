import { Navbar } from "../components/navbar";
import Hero from "../components/hero";
import HomeProduct from "../components/homeproduct";
import Process from "@/components/process";
import FeaturedProduct from "@/components/featuredproduct";
import CTA from "@/components/cta";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Process />
      <HomeProduct />
      <FeaturedProduct />
      <CTA />
      <Footer />
    </main>
  );
}
