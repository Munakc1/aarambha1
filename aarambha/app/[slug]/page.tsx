import { notFound } from "next/navigation";
import WhatsAppForm from "@/components/WhatsAppForm";
import { services, posts, address, phones, email } from "@/lib/data";

const pages: Record<string, [string, React.ReactNode]> = {
  services: ["Our Services", <ul key="s" className="space-y-3">{services.map((s) => <li key={s} className="rounded-lg border p-4 font-semibold">{s}</li>)}</ul>],
  calculator: ["Get a Delivery Rate", <WhatsAppForm key="c" title="Rate request" fields={["From", "To", "Weight (kg)"]} button="Ask for rate on WhatsApp" />],
  branches: ["Branches", <p key="b">{address}<br />Phone: {phones.join(" / ")}</p>],
  blog: ["Blog", <ul key="bl" className="space-y-3">{posts.map((p) => <li key={p.title}><h2>{p.title}</h2><p className="text-sm">{p.date}. Full article coming soon.</p></li>)}</ul>],
  about: ["About Us", <p key="a">Aarambha Courier and Transport Service Pvt. Ltd. is a courier and logistics provider in Nepal, committed to delivering your parcels safely and on time.</p>],
  contact: ["Contact Us", <div key="co"><p className="mb-6">{address}<br />{phones.join(" / ")}<br />{email}</p><WhatsAppForm title="Enquiry" fields={["Name", "Phone", "Message"]} /></div>],
  "book-pickup": ["Book a Pickup", <WhatsAppForm key="p" title="Pickup request" fields={["Name", "Phone", "Pickup address", "Delivery address", "Parcel details"]} />],
  "vendor-login": ["Vendor Login", <p key="v">Online vendor accounts are not available here yet. Call {phones[0]} for help with your account.</p>],
  privacy: ["Privacy Policy", <p key="pr">Our privacy policy is being prepared. Email {email} with any questions.</p>],
  terms: ["Terms & Conditions", <p key="t">Our terms are being prepared. Email {email} with any questions.</p>],
};

export default async function Page({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ id?: string }> }) {
  const { slug } = await params;
  const { id } = await searchParams;
  const page: [string, React.ReactNode] | undefined = slug === "track"
    ? ["Track Your Shipment", <div key="tr">
        {id && <p className="mb-5 rounded-lg bg-cream p-4">Live tracking is not connected yet. Send number <b>{id}</b> to us below for its status.</p>}
        <WhatsAppForm key={id} initial={id} title="Tracking request" fields={["Tracking number"]} button="Ask for status on WhatsApp" />
      </div>]
    : pages[slug];
  if (!page) notFound();
  return <section className="wrap min-h-[50vh] py-12"><h1 className="mb-6 text-4xl">{page[0]}</h1>{page[1]}</section>;
}
