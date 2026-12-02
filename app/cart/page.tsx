import type { Metadata } from "next";
import CartPage from "@/components/cartpage";
import Footer from "@/components/footer";
import Loading from "@/components/loading";
import { Navbar } from "@/components/navbar";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Your Cart",
  description: "Review your order and checkout securely with Nile Brew.",
};

export default function Cart() {
  return (
    <main>
      <Navbar />
      <Suspense fallback={<Loading />}>
        <CartPage />
      </Suspense>
      <Footer />
    </main>
  );
}
