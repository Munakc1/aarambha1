"use client";
import { FormEvent } from "react";
import { wa } from "@/lib/data";

export default function WhatsAppForm({ title, fields, button = "Send on WhatsApp", initial = "" }: { title: string; fields: string[]; button?: string; initial?: string }) {
  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const lines = [...new FormData(e.currentTarget)].map(([k, v]) => `${k}: ${v}`);
    window.location.href = wa([title, ...lines].join("\n"));
  }
  return (
    <form onSubmit={send} className="grid max-w-xl gap-4">
      {fields.map((f) => <label key={f} className="text-sm font-semibold">{f}<input name={f} defaultValue={initial} required className="field mt-1" /></label>)}
      <button className="btn">{button}</button>
    </form>
  );
}
