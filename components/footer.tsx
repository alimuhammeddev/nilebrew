import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#2b1710] text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-white/10">
          <div className="md:col-span-5">
            <div className="inline-flex items-center rounded-lg bg-white px-4 py-2">
              <Image
                src="/logo.png"
                alt="Nile Brew logo"
                width={140}
                height={46}
                className="h-9 w-auto"
              />
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/55 max-w-sm">
              <span className="font-semibold text-white">Nile Brew</span> is a
              cozy coffee destination crafted for true coffee lovers. We
              source quality beans, brew with passion, and serve every cup
              with care—whether you&apos;re here for your morning boost, a
              relaxed meeting, or a quiet moment.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Company
            </h3>
            <ul className="mt-5 text-sm space-y-3">
              <li>
                <Link className="hover:text-[#e8c77c] transition-colors" href="/">
                  Home
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#e8c77c] transition-colors" href="/menu">
                  Menu
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#e8c77c] transition-colors" href="/about">
                  About us
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#e8c77c] transition-colors" href="/gallery">
                  Gallery
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#e8c77c] transition-colors" href="/contact">
                  Contact us
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Get in touch
            </h3>
            <ul className="mt-5 text-sm space-y-3.5">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#e8c77c] shrink-0" />
                <span>+1-234-567-890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#e8c77c] shrink-0" />
                <span>contact@nilebrew.com</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-[#e8c77c] shrink-0" />
                <span>Open daily &middot; Dine-in &amp; Takeaway</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>Copyright 2026 &copy; Nile Brew. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-[#e8c77c] transition-colors">
              Privacy policy
            </Link>
            <Link href="/contact" className="hover:text-[#e8c77c] transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
