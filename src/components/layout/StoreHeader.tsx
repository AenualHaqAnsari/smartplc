"use client";

import { useState } from "react";
import Link from "next/link";
import CartButton from "@/components/cart/CartButton";
import CurrencySelector from "@/components/currency/CurrencySelector";

const productCategories = [
  ["PLC & Controllers", "plc"],
  ["HMI & SCADA", "hmi"],
  ["VFD & Drives", "vfd-drives"],
  ["Servo Systems", "servo-systems"],
  ["I/O & Remote I/O", "automation-components"],
  ["Power & Control", "control-panels"],
];
const serviceLinks = [
  ["PLC Programming", "PLC Programming"],
  ["SCADA & HMI", "HMI & SCADA"],
  ["VFD & Servo Integration", "VFD & Servo Integration"],
  ["Machine Automation", "Machine Automation"],
];

export default function StoreHeader() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<"products" | "services" | "ai" | null>(null);
  const close = () => { setOpen(false); setMenu(null); };

  return (
    <>
      <div className="hidden bg-[#061a34] text-white md:block">
        <div className="mx-auto flex h-7 max-w-[1440px] items-center justify-between px-5 text-[10px] font-semibold tracking-wide sm:px-8">
          <div className="flex items-center gap-5"><span>⚙ Industrial Automation</span><span className="text-white/40">|</span><span>PLC Programming</span><span className="text-white/40">|</span><span>SCADA & HMI</span><span className="text-white/40">|</span><span>Machine Automation</span><span className="text-white/40">|</span><span>AI Solutions</span></div>
          <div className="flex items-center gap-4 text-slate-200"><span>⌖ India & Saudi Arabia</span><span className="text-white/40">|</span><span>◎ Worldwide Supply</span></div>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex min-h-[66px] max-w-[1440px] items-center gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" onClick={close} className="flex min-w-0 shrink-0 items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-sky-600 text-2xl font-black leading-none text-sky-600">⚙</span>
            <span className="leading-[1.05]"><span className="block text-xl font-black tracking-tight text-[#09284b]">Smart<span className="text-sky-600">PLC</span></span><span className="block text-[9px] font-bold text-slate-700">Solutions</span><span className="hidden text-[8px] text-slate-500 sm:block">Industrial Automation & AI Solutions</span></span>
          </Link>

          <nav className="ml-auto hidden items-center gap-4 text-[11px] font-extrabold text-[#101d37] xl:flex 2xl:gap-5">
            <Link href="/" className="border-b-2 border-sky-500 py-2 text-blue-700">Home</Link>
            <div className="group relative py-5"><button type="button" onClick={() => setMenu(menu === "products" ? null : "products")} className="hover:text-blue-700">Products⌄</button>
              <div className="invisible absolute left-0 top-full z-50 w-56 rounded-lg border border-slate-200 bg-white p-2 opacity-0 shadow-xl group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">{productCategories.map(([name, slug]) => <Link key={slug} href={`/products?category=${slug}`} className="block rounded px-3 py-2.5 hover:bg-blue-50 hover:text-blue-700">{name}</Link>)}</div>
            </div>
            <div className="group relative py-5"><Link href="/services" className="hover:text-blue-700">Services⌄</Link>
              <div className="invisible absolute left-0 top-full z-50 w-60 rounded-lg border border-slate-200 bg-white p-2 opacity-0 shadow-xl group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">{serviceLinks.map(([name, service]) => <Link key={service} href={`/request-quote?service=${encodeURIComponent(service)}`} className="block rounded px-3 py-2.5 hover:bg-blue-50 hover:text-blue-700">{name}</Link>)}</div>
            </div>
            <div className="group relative py-5"><Link href="/ai-automation-solutions" className="hover:text-blue-700">AI Solutions⌄</Link>
              <div className="invisible absolute left-0 top-full z-50 w-56 rounded-lg border border-slate-200 bg-white p-2 opacity-0 shadow-xl group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">{[["WhatsApp AI Agents","/whatsapp-ai-agents"],["AI Voice Assistants","/ai-voice-assistants"],["Custom AI Agents","/custom-business-ai-agents"]].map(([n,h]) => <Link key={h} href={h} className="block rounded px-3 py-2.5 hover:bg-blue-50 hover:text-blue-700">{n}</Link>)}</div>
            </div>
            <Link href="/applications" className="hover:text-blue-700">Applications</Link>
            <Link href="/faq" className="hover:text-blue-700">Resources</Link>
            <Link href="/about" className="hover:text-blue-700">About</Link>
            <Link href="/contact" className="hover:text-blue-700">Contact</Link>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2 xl:ml-2">
            <Link href="/account" aria-label="Account" className="hidden px-1 text-lg text-[#10243e] hover:text-sky-600 sm:block">♙</Link>
            <span className="hidden sm:block"><CurrencySelector /></span>
            <CartButton />
            <Link href="/request-quote" className="hidden rounded-lg bg-gradient-to-r from-sky-500 to-blue-700 px-4 py-2.5 text-[11px] font-extrabold text-white shadow-md transition hover:brightness-110 sm:inline-flex">Request a Quote</Link>
            <button type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 text-xl text-slate-800 xl:hidden">{open ? "×" : "☰"}</button>
          </div>
        </div>
        {open && <nav className="max-h-[75vh] overflow-auto border-t border-slate-200 bg-white px-5 py-3 xl:hidden">
          {[["Home","/"],["Products","/products"],["Engineering Services","/services"],["AI Solutions","/ai-automation-solutions"],["Applications","/applications"],["Resources","/faq"],["About","/about"],["Contact","/contact"],["Request a Quote","/request-quote"],["Account","/account"]].map(([n,h]) => <Link key={h} href={h} onClick={close} className="block border-b border-slate-100 py-3 text-sm font-bold text-[#10243e]">{n}</Link>)}
          <div className="py-3"><CurrencySelector /></div>
        </nav>}
      </header>
    </>
  );
}
