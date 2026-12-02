"use client";

import { useState, FormEvent, ChangeEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import toast from "react-hot-toast";

export default function ContactUS() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast.success("Message sent! We'll get back to you soon.");
      setForm({ name: "", email: "", phone: "", message: "" });
      setSubmitting(false);
    }, 600);
  };

  return (
    <section className="relative overflow-hidden bg-cream pt-32 pb-24 lg:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-grain" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center"
        >
          <span className="section-eyebrow justify-center">Get In Touch</span>
          <h1 className="font-display mt-5 text-4xl lg:text-5xl font-semibold text-[#241509]">
            Contact Us
          </h1>
        </motion.div>

        <div className="mt-16 grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 text-center lg:text-left"
          >
            <h2 className="font-display text-2xl lg:text-3xl font-semibold text-[#241509]">
              Let&apos;s Brew Something Exceptional
            </h2>
            <p className="mt-4 text-[#241509]/65">
              Have a question, collaboration idea, or feedback? Connect with{" "}
              <span className="font-semibold text-[#763919]">Nile Brew</span>{" "}
              where every conversation starts with great coffee.
            </p>

            <div className="mt-8 space-y-4 inline-block text-left">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#763919]/10 text-[#763919] shrink-0">
                  <Phone size={17} />
                </span>
                <span className="text-[#241509]/75 text-sm">+1-234-567-890</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#763919]/10 text-[#763919] shrink-0">
                  <Mail size={17} />
                </span>
                <span className="text-[#241509]/75 text-sm">contact@nilebrew.com</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#763919]/10 text-[#763919] shrink-0">
                  <MapPin size={17} />
                </span>
                <span className="text-[#241509]/75 text-sm">Open daily &middot; Dine-in &amp; Takeaway</span>
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 rounded-2xl bg-white border border-black/5 p-6 sm:p-8 space-y-5"
          >
            <div>
              <label htmlFor="name" className="text-sm font-medium text-[#241509]">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                className="mt-1.5 w-full px-4 py-2.5 border border-black/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#763919]"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-[#241509]">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="mt-1.5 w-full px-4 py-2.5 border border-black/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#763919]"
              />
            </div>
            <div>
              <label htmlFor="phone" className="text-sm font-medium text-[#241509]">
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="+234 800 000 0000"
                className="mt-1.5 w-full px-4 py-2.5 border border-black/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#763919]"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-medium text-[#241509]">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Your message..."
                className="mt-1.5 w-full px-4 py-3 border border-black/10 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#763919]"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#763919] text-white px-6 py-3.5 text-sm font-semibold hover:bg-[#5c2b12] transition disabled:opacity-60 cursor-pointer"
            >
              {submitting ? "Sending..." : "Send Message"} <Send size={15} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
