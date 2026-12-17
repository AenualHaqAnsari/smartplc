import type { Metadata } from "next";
import Link from "next/link";
import StoreHeader from "@/components/layout/StoreHeader";
import SiteFooter from "@/components/site/SiteFooter";

export const metadata: Metadata = {
  title: "SmartPLC Solutions | Industrial Automation & AI Solutions",
  description:
    "PLC, HMI, SCADA, VFD, servo and complete industrial automation solutions.",
  alternates: { canonical: "/" },

  openGraph: {
    type: "website",
    title: "SmartPLC Solutions | Industrial Automation & AI Solutions",
    description:
      "PLC, HMI, SCADA, VFD, servo and complete industrial automation solutions.",
    url: "https://smartplcsolutions.com/",
    images: [
      {
        url: "https://smartplcsolutions.com/og-smart-plc-v2.png",
        width: 1200,
        height: 630,
        alt: "SmartPLC Solutions - Industrial Automation and AI Solutions",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "SmartPLC Solutions | Industrial Automation & AI Solutions",
    description:
      "PLC, HMI, SCADA, VFD, servo and complete industrial automation solutions.",
    images: ["https://smartplcsolutions.com/og-smart-plc-v2.png"],
  },
};

const categories = [
  { title: "PLC & Controllers", slug: "plc", image: "plc-controller.webp" },
  { title: "HMI & SCADA", slug: "hmi", image: "hmi-scada.webp" },
  { title: "VFD & Motor Drives", slug: "vfd-drives", image: "vfd-drive.webp" },
  { title: "Servo Systems", slug: "servo-systems", image: "servo-system.webp" },
  { title: "I/O & Remote I/O", slug: "automation-components", image: "remote-io.webp" },
  { title: "Power & Control", slug: "control-panels", image: "power-control.webp" },
];

const services = [
  { title: "PLC Programming", detail: "(Delta, Siemens, etc.)", symbol: "▦", quote: "PLC Programming" },
  { title: "SCADA & HMI", detail: "Development", symbol: "▣", quote: "HMI & SCADA" },
  { title: "VFD & Servo", detail: "Integration", symbol: "∿", quote: "VFD & Servo Integration" },
  { title: "Machine & Process", detail: "Automation", symbol: "⌘", quote: "Machine Automation" },
  { title: "Control Panel", detail: "Engineering", symbol: "⚙", quote: "Control Panel Engineering" },
  { title: "Commissioning", detail: "& Support", symbol: "◉", quote: "Commissioning & Support" },
];

const aiItems = [
  { title: "WhatsApp", sub: "AI Agents", href: "/whatsapp-ai-agents", symbol: "◉" },
  { title: "AI Voice", sub: "Assistants", href: "/ai-voice-assistants", symbol: "♩" },
  { title: "Hotel & Restaurant", sub: "AI Agents", href: "/restaurant-ai-agents", symbol: "▥" },
  { title: "Clinic & Healthcare", sub: "AI Agents", href: "/clinic-ai-agents", symbol: "+" },
  { title: "School & Institute", sub: "AI Agents", href: "/school-ai-agents", symbol: "◇" },
  { title: "Custom Business", sub: "AI Agents", href: "/custom-business-ai-agents", symbol: "⚙" },
];

const trust = [
  { big: "10+ Years", small: "Industry Experience", icon: "♙" },
  { big: "5,000+", small: "Products & Spares", icon: "◇" },
  { big: "500+", small: "Automation Projects", icon: "▥" },
  { big: "Global Supply", small: "India, Saudi Arabia & Worldwide", icon: "◎" },
  { big: "Reliable Support", small: "Technical & After-Sales", icon: "✓" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#071b3b]">
      <StoreHeader />

      {/* Hero: same compact, cinematic composition as the approved reference */}
      <section className="relative isolate overflow-hidden bg-[#031b35] text-white">
        <img
          src="/images/homepage/factory-robot-hero.webp"
          alt="Robotic automation cell operating in a modern industrial factory"
          className="absolute inset-0 z-0 h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#031a34] via-[#031a34]/90 to-[#031a34]/15" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#031a34]/90 via-transparent to-[#031a34]/5" />
        <div className="relative z-20 mx-auto max-w-[1440px] px-5 pt-7 sm:px-8 lg:pt-8">
          <div className="max-w-[700px] pb-5">
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.2em] text-white sm:text-xs">
              Industrial Automation & AI Solutions <span className="h-[3px] w-10 bg-cyan-400" />
            </p>
            <h1 className="mt-3 text-[34px] font-black leading-[1.02] tracking-tight sm:text-5xl lg:text-[56px]">
              Automate Your Industry
              <span className="block">with <span className="text-cyan-400">SmartPLC</span> Solutions</span>
            </h1>
            <p className="mt-3 max-w-[590px] text-sm font-medium leading-5 text-slate-100 sm:text-base">
              PLC, HMI, SCADA, VFD, Servo & Complete Automation Solutions
              for Manufacturing, Process and Infrastructure Industries.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/products" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-600 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-blue-950/40 transition hover:-translate-y-0.5">
                <span aria-hidden="true">▣</span> Shop Automation Products
              </Link>
              <Link href="/services" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-white/80 bg-[#071d36]/40 px-5 py-2.5 text-sm font-extrabold text-white backdrop-blur transition hover:bg-white/10">
                <span aria-hidden="true">⚒</span> Our Engineering Services
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 border-t border-white/20 py-4 sm:grid-cols-4 sm:gap-5">
            {[
              ["♧", "Genuine Products", "Global Supply"],
              ["⬡", "Expert Engineering", "& Programming"],
              ["◉", "Technical Support", "& Project Assistance"],
              ["⚙", "Custom Automation", "& AI Solutions"],
            ].map(([icon, title, sub]) => (
              <div key={title} className="flex items-center gap-3 text-white">
                <span className="text-3xl font-light text-cyan-400">{icon}</span>
                <span className="text-xs font-semibold leading-4 sm:text-sm">{title}<span className="block font-normal text-slate-300">{sub}</span></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product categories */}
      <section className="bg-[#f4f8fd] py-5 sm:py-6">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="mb-3 flex items-end justify-between gap-4">
            <div className="border-l-4 border-sky-500 pl-3">
              <h2 className="text-xl font-black leading-tight tracking-tight sm:text-2xl">Explore Automation Products</h2>
              <p className="text-xs text-slate-700 sm:text-sm">Top-quality industrial automation products from leading brands for reliable and efficient operations.</p>
            </div>
            <Link href="/products" className="shrink-0 pb-1 text-xs font-extrabold text-blue-700 hover:text-sky-500 sm:text-sm">View All Products <span aria-hidden="true">→</span></Link>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((item) => (
              <Link key={item.slug} href={`/products?category=${item.slug}`} className="group overflow-hidden rounded-xl border border-[#d7e3f1] bg-white shadow-sm transition hover:-translate-y-1 hover:border-sky-400 hover:shadow-md">
                <div className="flex h-[88px] items-center justify-center bg-white p-2 sm:h-[104px]">
                  <img src={`/images/homepage/${item.image}`} alt={item.title} loading="lazy" className="h-full w-full object-contain transition duration-300 group-hover:scale-105" />
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 px-3 py-2">
                  <h3 className="text-[11px] font-extrabold leading-4 text-[#071b3b] sm:text-xs">{item.title}</h3>
                  <span className="ml-1 shrink-0 text-base font-bold text-blue-600">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering services: photo, compact services and project CTA panel */}
      <section className="bg-white py-5 sm:py-6">
        <div className="mx-auto grid max-w-[1440px] gap-5 px-5 sm:px-8 lg:grid-cols-[.95fr_1.35fr_.72fr] lg:items-stretch">
          <div className="relative min-h-[190px] overflow-hidden rounded-xl bg-[#092744] sm:min-h-[230px]">
            <img src="/images/homepage/engineer-control-panel.webp" alt="Automation engineer commissioning an industrial control panel" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061a31]/70 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 rounded-md bg-[#05264a]/80 px-3 py-1.5 text-xs font-black tracking-wide text-white backdrop-blur">SmartPLC Engineering</div>
          </div>
          <div className="py-1">
            <div className="border-l-4 border-sky-500 pl-3">
              <h2 className="text-2xl font-black tracking-tight">Our Engineering Services</h2>
              <p className="text-xs leading-5 text-slate-700 sm:text-sm">End-to-end industrial automation services to design, program and optimize your plant.</p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
              {services.map((service) => (
                <Link key={service.title} href={`/request-quote?service=${encodeURIComponent(service.quote)}`} className="group flex items-center gap-2.5">
                  <span className="w-8 shrink-0 text-center text-2xl font-light text-blue-600 transition group-hover:text-cyan-500">{service.symbol}</span>
                  <span className="text-[11px] font-extrabold leading-4 text-[#071b3b] sm:text-xs">{service.title}<span className="block font-medium text-slate-600">{service.detail}</span></span>
                </Link>
              ))}
            </div>
          </div>
          <div className="relative flex min-h-[190px] flex-col justify-center overflow-hidden rounded-xl border border-blue-100 bg-[#eaf4ff] p-4 sm:min-h-[230px]">
            <img src="/images/homepage/industrial-project.webp" alt="" aria-hidden="true" className="absolute inset-y-0 right-0 h-full w-[48%] object-cover opacity-35" />
            <div className="relative z-10">
              <ul className="space-y-2 text-xs font-bold text-[#071b3b]">
                {["Process Automation", "Machine Upgrades", "Energy Efficiency", "Turnkey Solutions"].map((v) => <li key={v} className="flex items-center gap-2"><span className="text-base text-blue-700">✓</span>{v}</li>)}
              </ul>
              <Link href="/request-quote" className="mt-4 inline-flex items-center rounded-lg bg-gradient-to-r from-sky-500 to-blue-700 px-4 py-2.5 text-xs font-extrabold text-white shadow-md hover:brightness-110">Get a Project Quote <span className="ml-2">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* AI feature strip with central chip artwork and six linked services */}
      <section className="relative overflow-hidden bg-[#031a35] py-7 text-white sm:py-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_50%,rgba(0,122,255,.25),transparent_45%)]" />
        <div className="relative mx-auto grid max-w-[1440px] items-center gap-5 px-5 sm:px-8 lg:grid-cols-[1.05fr_.8fr_1.05fr]">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-cyan-300">AI for Business Automation</p>
            <h2 className="mt-1 text-2xl font-black leading-tight sm:text-3xl">AI Agents & Automation Solutions</h2>
            <p className="mt-2 max-w-md text-xs leading-5 text-slate-200 sm:text-sm">Deploy custom AI agents, WhatsApp automation, voice assistants and industry-specific AI solutions to grow your business.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/ai-automation-solutions" className="rounded-lg bg-gradient-to-r from-cyan-400 to-blue-600 px-4 py-2.5 text-xs font-extrabold text-white">Explore AI Solutions <span className="ml-1">→</span></Link>
              <Link href="/it-services/ai-agent-development" className="rounded-lg border border-white/60 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-white/10">AI Agent Development</Link>
            </div>
          </div>
          <div className="relative mx-auto hidden w-full max-w-[330px] lg:block">
            <img src="/images/homepage/ai-chip.webp" alt="Glowing AI processor illustration" loading="lazy" className="w-full mix-blend-screen" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {aiItems.map((item) => (
              <Link key={item.title} href={item.href} className="flex min-h-[48px] items-center gap-2 rounded-full border border-cyan-400/50 bg-[#07345b]/80 px-3 py-2 transition hover:border-cyan-200 hover:bg-[#0b4778]">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-lg text-cyan-200">{item.symbol}</span>
                <span className="text-[10px] font-bold leading-4 sm:text-xs">{item.title}<span className="block font-normal text-slate-300">{item.sub}</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-slate-200 bg-white py-5">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-y-4 px-5 sm:px-8 md:grid-cols-3 lg:grid-cols-5">
          {trust.map((item, index) => (
            <div key={item.big} className={`flex items-center gap-3 px-3 ${index ? "lg:border-l lg:border-slate-300" : ""}`}>
              <span className="text-3xl font-light text-blue-600">{item.icon}</span>
              <span><strong className="block text-sm font-black leading-5 text-[#071b3b]">{item.big}</strong><span className="block text-[10px] leading-4 text-slate-600 sm:text-xs">{item.small}</span></span>
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
