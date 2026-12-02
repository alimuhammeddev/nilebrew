import type { Metadata } from "next";
import Footer from "@/components/footer";
import MenuProduct from "@/components/menuproduct";
import { Navbar } from "@/components/navbar";

export const metadata: Metadata = {
  title: "Menu",
  description: "Browse Nile Brew's full coffee menu and order your favorite blend online.",
};

export default function Menu() {
  return (
    <main>
      <Navbar />
      <MenuProduct />
      <Footer />
    </main>
  );
}
