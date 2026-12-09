"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/data";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className={`z-20 m-0 bg-navy text-white ${
        path === "/"
          ? "inset-x-0 top-0 border-b border-white/20 lg:absolute lg:bg-transparent"
          : "sticky top-0"
      }`}
    >
      <div className="wrap flex flex-wrap items-center justify-between gap-3 py-3">
        <Link href="/">
          <img src="/logo.png" alt="Aarambha Courier" className="h-9" />
        </Link>

        <button
          className="lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

        <div
          className={`${
            open ? "flex" : "hidden"
          } w-full flex-col gap-4 lg:flex lg:w-auto lg:flex-1 lg:flex-row lg:items-center lg:justify-between lg:pl-8`}
        >
          <nav className="flex flex-col gap-3 text-sm font-semibold lg:flex-row lg:gap-5">
            {nav.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={close}
                className={`border-b-2 py-1 hover:text-gold ${
                  path === href
                    ? "border-gold text-gold"
                    : "border-transparent"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex gap-3">
            <Link
              href="/vendor-login"
              onClick={close}
              className="rounded-lg border border-white/50 px-4 py-2 text-sm font-bold"
            >
              Vendor Login
            </Link>
            <Link href="/book-pickup" onClick={close} className="btn py-2">
              Book Pickup →
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}