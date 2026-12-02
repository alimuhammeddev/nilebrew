import type { Metadata } from "next";
import ContactUS from "@/components/contactus";
import Footer from "@/components/footer";
import { Navbar } from "@/components/navbar";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Nile Brew for questions, feedback, or collaboration ideas.",
};

export default function Contact() {
  return (
    <main>
      <Navbar />
      <ContactUS />
      <Footer />
    </main>
  );
}
