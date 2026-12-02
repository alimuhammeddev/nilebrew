import type { Metadata } from "next";
import AboutUs from "@/components/aboutus";
import Footer from "@/components/footer";
import { Navbar } from "@/components/navbar";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story behind Nile Brew—our coffee, our space, our people, and the craft behind every cup.",
};

export default function About() {
  return (
    <main>
      <Navbar />
      <AboutUs />
      <Footer />
    </main>
  );
}
