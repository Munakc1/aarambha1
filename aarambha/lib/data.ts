export const phones = ["9801255799", "9801255790"];
export const email = "aarambhatransport@gmail.com";
export const address = "Kupondole, Lalitpur, Nepal";
export const wa = (text = "Hello Aarambha Courier") =>
  `https://wa.me/977${phones[0]}?text=${encodeURIComponent(text)}`;
export const nav = [["Home","/"],["Services","/services"],["Track","/track"],["Calculator","/calculator"],["Branches","/branches"],["Blog","/blog"],["About","/about"],["Contact","/contact"]];
export const services = ["E-commerce Logistics","Domestic Courier","COD Support (Same-day)","Pickup, Exchange & Return","International Courier"];
export const posts = [
  { title: "International Courier: What You Need to Know", date: "Dec 1, 2026", read: 5, img: "/blog1.jpg" },
  { title: "How to Pack Your Parcels Safely", date: "Nov 28, 2026", read: 4, img: "/blog2.jpg" },
  { title: "Track Your Shipment Easily", date: "Nov 26, 2026", read: 4, img: "/blog3.jpg" },
];
export const faqs = [
  ["Do you collect parcels from my shop?", "Yes, we offer pickup. Book a pickup and our team will confirm your area and time."],
  ["Can I get my COD the same day?", "We offer same-day COD support. Message us to confirm the conditions for your location."],
  ["Do you send parcels abroad?", "Yes, we offer international courier. Share the destination and weight for a quote."],
];
