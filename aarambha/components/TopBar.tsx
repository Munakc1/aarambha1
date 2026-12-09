import { MapPin, Clock, Phone, Mail } from "lucide-react";

export default function TopBar() {
  return (
    <div className="w-full border-b border-white/10 bg-[#111111] text-white">
      <div className="mx-auto flex max-w-[1640px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 lg:px-8">

        {/* Location */}
        <div className="hidden items-center gap-3 md:flex">
          <MapPin className="h-[18px] w-[18px] shrink-0 text-gold" />
          <span className="font-mono text-sm tracking-wide text-gray-200">
            Kupondole, Lalitpur, Nepal.
          </span>
        </div>

        {/* Business Hours */}
        <div className="hidden items-center gap-3 md:flex">
          <Clock className="h-[18px] w-[18px] shrink-0 text-gold" />
          <span className="font-mono text-sm tracking-wide text-gray-200">
            Mon - Sat : 9:00 AM - 6:00 PM.
          </span>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-3">
          <Phone className="h-[18px] w-[18px] shrink-0 text-gold" />
          <a
            href="tel:+9779801255799"
            className="font-mono text-sm tracking-wide text-gray-200 transition-colors hover:text-gold"
          >
            9801255799 / 9801255790.
          </a>
        </div>

        {/* Email */}
        <div className="flex items-center gap-3">
          <Mail className="h-[18px] w-[18px] shrink-0 text-gold" />
          <a
            href="mailto:aarambhatransport@gmail.com"
            className="font-mono text-sm tracking-wide text-gray-200 transition-colors hover:text-gold"
          >
            aarambhatransport@gmail.com.
          </a>
        </div>

      </div>
    </div>
  );
}