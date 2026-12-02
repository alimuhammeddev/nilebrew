"use client";

import { Menu, ShoppingCart, User, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ClerkLoaded,
  ClerkLoading,
  SignInButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { cartCount } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white border-b border-black/10" : "bg-white/95"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18 py-2">
          {/* Logo */}
          <Link href="/" className="shrink-0 flex items-center">
            <Image
              src="/logo.png"
              alt="Nile Brew logo"
              width={140}
              height={46}
              priority
              className="h-10 w-auto sm:h-11"
            />
          </Link>

          {/* Links */}
          <div className="hidden md:flex items-center gap-1 flex-1 justify-center">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                    active
                      ? "text-[#763919]"
                      : "text-[#241509]/70 hover:text-[#763919]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute left-4 right-4 -bottom-0.5 h-0.5 rounded-full bg-[#763919]"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* icons */}
          <div className="flex items-center gap-4">
            <Link
              href="/cart"
              aria-label="Shopping cart"
              className="relative text-[#241509]/70 hover:text-[#763919] transition-colors"
            >
              <ShoppingCart size={21} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#763919] text-white text-[10px] font-semibold w-4.5 h-4.5 min-w-4.5 min-h-4.5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

            <div className="flex items-center">
              <ClerkLoading>
                <User size={20} className="text-gray-300" aria-label="Loading user profile" />
              </ClerkLoading>

              <ClerkLoaded>
                <SignedOut>
                  <SignInButton mode="modal">
                    <button
                      aria-label="Sign in"
                      className="text-[#241509]/70 hover:text-[#763919] transition-colors cursor-pointer"
                    >
                      <User size={20} />
                    </button>
                  </SignInButton>
                </SignedOut>

                <SignedIn>
                  <UserButton
                    appearance={{
                      elements: {
                        avatarBox: "w-7 h-7",
                      },
                    }}
                  />
                </SignedIn>
              </ClerkLoaded>
            </div>

            <Link
              href="/menu"
              className="hidden lg:inline-flex items-center rounded-full bg-[#763919] text-white text-sm font-semibold px-5 py-2.5 hover:bg-[#5c2b12] transition-all"
            >
              Order Now
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen((v) => !v)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className="md:hidden text-[#241509]/80 hover:text-[#763919] cursor-pointer"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-[#2b1710]"
          >
            <div className="px-6 pt-4 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block py-2.5 text-base font-medium border-b border-white/10 ${
                    pathname === link.href ? "text-[#e8c77c]" : "text-white/85"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/menu"
                className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#763919] text-white text-sm font-semibold px-5 py-3"
              >
                Order Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
