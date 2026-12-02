"use client";

import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { useUser } from "@clerk/nextjs";
import Loading from "./loading";
import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

export default function CartPage() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    subtotal,
    deliveryFee,
    total,
  } = useCart();

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const searchParams = useSearchParams();
  const reference = searchParams.get("reference");
  const { clearCart } = useCart();
  const hasClearedCart = useRef(false);

  useEffect(() => {
    if (reference && !hasClearedCart.current) {
      hasClearedCart.current = true;
      clearCart();
      toast.success("Payment successful! Order placed.");
    }
  }, [reference, clearCart]);

  const { isSignedIn } = useUser();

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    if (!isSignedIn) {
      toast.error("Please sign in to proceed to checkout");
      return;
    }

    if (!email || !phone || !address) {
      toast.error("Please fill in all delivery details before checkout");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/paystack/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: total * 100,
          email: email,
        }),
      });

      const data = await res.json();

      if (data.status) {
        window.location.href = data.data.authorization_url;
      } else {
        toast.error(`Payment failed: ${data.message || "Unknown error"}`);
        setIsLoading(false);
      }
    } catch (err) {
      console.error(err);
      toast.error("Payment initialization error");
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <section className="relative bg-cream pt-32 pb-24 lg:pt-40 min-h-screen">
      <div className="pointer-events-none absolute inset-0 bg-grain" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl lg:text-4xl font-semibold text-[#241509] mb-10">
          Your <span className="text-[#763919]">Nile Brew</span> Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-5">
            {cart.length === 0 && (
              <div className="rounded-2xl bg-white border border-black/5 p-14 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#763919]/10 text-[#763919] mb-5">
                  <ShoppingBag size={24} />
                </div>
                <p className="text-lg font-semibold text-[#241509]">Your cart is empty</p>
                <p className="text-sm mt-2 text-[#241509]/55">
                  Add products from the menu to see them here.
                </p>
                <Link
                  href="/menu"
                  className="mt-6 inline-flex items-center justify-center rounded-full bg-[#763919] text-white px-6 py-3 text-sm font-semibold hover:bg-[#5c2b12] transition"
                >
                  Browse Menu
                </Link>
              </div>
            )}

            {cart.length > 0 &&
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-5 rounded-2xl bg-white border border-black/5 p-5"
                >
                  <div className="w-24 h-24 relative shrink-0 rounded-xl overflow-hidden">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-[#241509] truncate">
                      {item.name}
                    </h3>

                    <div className="flex justify-between items-center mt-3">
                      <div className="flex items-center gap-3 rounded-full bg-[#f3e9da] px-2 py-1">
                        <button
                          onClick={() => decreaseQty(item.id)}
                          aria-label="Decrease quantity"
                          className="h-7 w-7 flex items-center justify-center bg-[#763919] text-white rounded-full cursor-pointer hover:bg-[#5c2b12]"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => increaseQty(item.id)}
                          aria-label="Increase quantity"
                          className="h-7 w-7 flex items-center justify-center bg-[#763919] text-white rounded-full cursor-pointer hover:bg-[#5c2b12]"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <p className="font-semibold text-[#763919]">
                        ₦{(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="flex items-center gap-1.5 text-sm text-[#241509]/50 hover:text-red-600 cursor-pointer font-medium mt-3 transition-colors"
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
              ))}
          </div>

          {/* Delivery Information */}
          <div className="rounded-2xl bg-white border border-black/5 p-6 h-fit">
            <h2 className="font-display text-xl font-semibold text-[#241509] mb-6">
              Delivery Information
            </h2>

            <div className="space-y-4 mb-8">
              <div>
                <label className="text-sm font-medium text-[#241509]">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="mt-1.5 w-full rounded-lg border border-black/10 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#763919]"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-[#241509]">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 800 000 0000"
                  required
                  className="mt-1.5 w-full rounded-lg border border-black/10 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#763919]"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-[#241509]">Delivery Address</label>
                <textarea
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street, city, state"
                  required
                  className="mt-1.5 w-full rounded-lg border border-black/10 px-4 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#763919]"
                />
              </div>
            </div>

            <div className="space-y-3 border-t border-black/5 pt-6">
              <div className="flex justify-between text-sm text-[#241509]/70">
                <span>Subtotal</span>
                <span className="font-medium">₦{subtotal.toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-sm text-[#241509]/70">
                <span>Delivery Fee</span>
                <span className="font-medium">₦{deliveryFee.toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-base font-semibold text-[#241509] pt-2 border-t border-black/5">
                <span>Total</span>
                <span className="text-[#763919]">₦{total.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className={`mt-8 w-full py-3.5 rounded-full font-semibold text-sm transition ${
                cart.length === 0
                  ? "bg-black/10 text-[#241509]/40 cursor-not-allowed"
                  : "bg-[#763919] text-white hover:bg-[#5c2b12] cursor-pointer"
              }`}
            >
              Proceed to Checkout
            </button>

            <p className="text-xs text-[#241509]/45 text-center mt-4">
              Secure checkout &middot; Fast delivery
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
