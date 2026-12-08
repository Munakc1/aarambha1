import Link from "next/link";
import { Package, Truck, ShieldCheck, ArrowLeftRight, Globe, MapPin, Zap, Headset, Briefcase, Handshake, Calendar, Plus } from "lucide-react";
import { services, posts, faqs, wa } from "@/lib/data";

const icons = [Package, Truck, ShieldCheck, ArrowLeftRight, Globe, MapPin];
const why = [[Zap, "On-Time Delivery Always"], [ShieldCheck, "Safe & Secure Handling"], [Headset, "Dedicated Support 24/7"], [Briefcase, "Business-Focused Solutions"]] as const;
const trust = [[ShieldCheck, "Fast Delivery Across Nepal"], [Handshake, "Trusted by Businesses"], [Headset, "Reliable Support"]] as const;
const eyebrow = "font-bold text-accent-orange";

export default function Home() {
  return (
    <>
      <section className="relative bg-navy text-white">
        <img src="/hero.jpg" alt="Aarambha courier carrying a parcel to a delivery van" className="h-64 w-full object-cover lg:absolute lg:right-0 lg:h-full lg:w-3/5" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-navy from-40% to-transparent to-70% lg:block" />
        <div className="wrap relative pt-10 pb-20 lg:pt-28">
          <div className="max-w-lg">
            <h1 className="text-4xl leading-tight md:text-5xl">Courier & Logistics Support for Growing Businesses <span className="text-gold">in Nepal</span></h1>
            <p className="my-5">Pickup, delivery, COD, tracking and exchange or return support for online sellers, businesses and everyday senders.</p>
            <div className="flex flex-wrap gap-4">
              <a href={wa()} className="btn rounded-full">Talk to Us on WhatsApp →</a>
              <Link href="/track" className="btn rounded-full border border-white/60 bg-transparent text-white">Track Shipment</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap relative z-10 -mt-10">
        <ul className="grid grid-cols-2 gap-y-5 rounded-2xl bg-white py-4 text-center text-sm shadow-xl sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-navy/10">
          {[...services, "Track Your Shipment"].map((s, i) => {
            const Icon = icons[i];
            return <li key={s}><Link href={i === 5 ? "/track" : "/services"} className="block px-3 hover:text-accent-orange"><Icon className="mx-auto mb-2 text-gold" />{s}</Link></li>;
          })}
        </ul>
      </div>

      <section className="wrap pt-5">
        <div className="grid overflow-hidden rounded-2xl bg-cream md:grid-cols-[3fr_2fr]">
          <div className="p-8">
            <h2 className="text-3xl">Track Your Shipment</h2>
            <p className="my-3 max-w-xs">Enter your tracking number to check the latest status of your shipment.</p>
            <form action="/track" className="flex flex-wrap gap-3">
              <input name="id" required aria-label="Tracking number" placeholder="Enter Tracking Number" className="field max-w-xs" />
              <button className="btn">Track Now →</button>
            </form>
          </div>
          <img src="/boxes.jpg" alt="" className="hidden h-full w-full object-cover md:block" />
        </div>
      </section>

      <section className="wrap grid items-center gap-8 py-6 lg:grid-cols-[2fr_2fr_1fr]">
        <img src="/van.jpg" alt="Aarambha Courier van" className="w-full rounded-2xl" />
        <div>
          <p className={eyebrow}>About Aarambha Courier</p>
          <h2 className="my-2 text-3xl">Fast. Reliable. Trusted.</h2>
          <p className="mb-4">Aarambha Courier and Transport Service Pvt. Ltd. is a leading courier and logistics provider in Nepal, committed to delivering your parcels safely and on time.</p>
          <Link href="/about" className="btn">Learn More →</Link>
        </div>
        <ul className="space-y-5 text-sm lg:border-l lg:border-navy/10 lg:pl-6">{trust.map(([Icon, t]) => <li key={t} className="flex items-center gap-3"><Icon className="size-8 shrink-0 text-gold" />{t}</li>)}</ul>
      </section>

      <section className="wrap text-center">
        <p className={eyebrow}>Why Choose Us</p>
        <h2 className="mb-5 text-3xl">Your Trusted Delivery Partner</h2>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">{why.map(([Icon, t]) => <li key={t} className="rounded-xl bg-navy/5 p-4 font-semibold"><Icon className="mx-auto mb-2 size-8 text-gold" />{t}</li>)}</ul>
      </section>

      <section className="wrap grid gap-6 py-6 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-2xl bg-navy p-6 text-white">
          <img src="/warehouse.jpg" alt="" className="absolute top-0 right-0 h-full w-1/2 object-cover opacity-40 sm:opacity-100" />
          <div className="relative">
            <h2 className="max-w-56 text-2xl">Need a Pickup or Bulk Shipment?</h2>
            <p className="my-3 text-sm">Let’s get your business moving.</p>
            <Link href="/book-pickup" className="btn">Book Pickup →</Link>
          </div>
        </div>
        <div>
          <div className="mb-3 flex justify-between"><h2 className="text-xl">Latest Updates</h2><Link href="/blog" className="text-sm">View All →</Link></div>
          <div className="grid gap-3 sm:grid-cols-3">
            {posts.map((p) => (
              <Link href="/blog" key={p.title} className="overflow-hidden rounded-lg border border-navy/10">
                <img src={p.img} alt="" className="h-20 w-full object-cover" />
                <div className="p-2"><h3 className="font-sans text-sm">{p.title}</h3><p className="mt-2 flex items-center gap-1 text-xs text-navy/60"><Calendar className="size-3" />{p.date}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap pb-6">
        <h2 className="mb-3 flex items-center gap-3 text-xl"><span className="h-0.5 w-10 bg-gold" />Common Questions</h2>
        {faqs.map(([q, a]) => (
          <details key={q} className="group border border-navy/10 px-4 py-2 text-sm">
            <summary className="flex cursor-pointer list-none justify-between">{q}<Plus className="size-4 shrink-0 group-open:rotate-45" /></summary>
            <p className="pt-2">{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
