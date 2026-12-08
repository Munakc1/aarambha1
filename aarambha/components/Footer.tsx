import Link from "next/link";
import { Facebook, Youtube, Linkedin, Mail } from "lucide-react";
import { nav, phones, email, address, wa } from "@/lib/data";

export default function Footer() {
  const col = (title: string, items: string[][]) => (
    <div><h3 className="mb-3">{title}</h3>{items.map(([l, h]) => <Link key={h} href={h} className="block text-sm leading-7 hover:text-gold">{l}</Link>)}</div>
  );
  return (
    <>
    <section className="bg-gold">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 bg-navy py-4 text-white lg:bg-transparent lg:bg-[linear-gradient(130deg,var(--color-navy)_72%,transparent_72%)]">
        <div className="flex items-center gap-4"><Mail className="size-8 text-gold" /><div><h2 className="text-xl">Let’s Talk About Your Delivery Needs</h2><p className="text-xs">Built for today’s deliveries. Improving for tomorrow’s businesses.</p></div></div>
        <a href={wa()} className="btn border border-gold bg-navy text-white">Message on WhatsApp →</a>
      </div>
    </section>
    <footer className="border-b-4 border-gold bg-footer text-white">
      <div className="wrap grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div><img src="/logo.png" alt="Aarambha Courier" className="h-12" /><p className="mt-4 text-sm">Built for today’s deliveries.<br />Improving for tomorrow’s businesses.</p></div>
        {col("Quick Links", nav.slice(0, 4))}
        {col("Company", [["About Us", "/about"], ["Branches", "/branches"], ["Blog", "/blog"], ["Contact", "/contact"]])}
        <div className="space-y-2 text-sm">
          <h3 className="text-base">Contact Us</h3>
          <p>{phones.map((p, i) => <span key={p}>{i > 0 && " / "}<a href={`tel:+977${p}`}>{p}</a></span>)}</p>
          <a href={`mailto:${email}`} className="block break-all">{email}</a>
          <p>{address}</p>
          <div className="flex gap-4 pt-2">{([[Facebook, "Facebook"], [Youtube, "YouTube"], [Linkedin, "LinkedIn"]] as const).map(([Icon, name]) => <a key={name} href="#" aria-label={name}><Icon className="size-5" /></a>)}</div>
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-2 border-t border-white/15 py-4 text-xs">
        <p>© 2026 Aarambha Courier and Transport Service Pvt. Ltd. All rights reserved.</p>
        <p><Link href="/privacy">Privacy Policy</Link> | <Link href="/terms">Terms & Conditions</Link></p>
      </div>
    </footer>
    </>
  );
}
