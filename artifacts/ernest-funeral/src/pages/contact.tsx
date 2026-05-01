import { useState } from "react";
import { Link } from "wouter";
import { PageHeader } from "@/components/layout/PageHeader";
import { MapPin, Phone, Mail, Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ fullName: "", contact: "", message: "" });

  const branches = [
    "102 Gen. Evangelista St., Sinbanali, Bacoor, Cavite",
    "General Yengco St, Medicion 1D, Imus, 4103 Cavite",
    "Terona St, Putol, Kawit, 4104 Cavite",
  ];

  return (
    <main className="flex-1 bg-background pb-24">
      <PageHeader
        title="Contact and Inquiry"
        description="Reach us for questions, branch locations, and general inquiries."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-16">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-xl border border-border shadow-sm">
            <h2 className="font-serif text-3xl text-primary mb-6">Contact Information</h2>
            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <strong className="block text-foreground">Ernest Funeral Services</strong>
                  <span className="text-muted-foreground">+63 46 434 7689</span>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <strong className="block text-foreground">Email Address</strong>
                  <span className="text-muted-foreground">ernestfuneralservices@yahoo.com</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl border border-border shadow-sm">
            <h2 className="font-serif text-3xl text-primary mb-6">Inquiry Form</h2>
            <p className="text-sm text-muted-foreground mb-6">For general questions only, not for payments.</p>
            <form className="space-y-4">
              <input placeholder="Full Name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="w-full p-3 border rounded-md" />
              <input placeholder="Contact Number / Email" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} className="w-full p-3 border rounded-md" />
              <textarea placeholder="Message / Inquiry" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full p-3 border rounded-md" />
              <button type="button" className="inline-flex items-center gap-2 text-sm text-primary underline underline-offset-4">
                <Send className="w-4 h-4" />
                Submit
              </button>
            </form>
            <p className="mt-4 text-xs text-muted-foreground">For urgent matters, please call directly.</p>
          </div>
        </section>

        <section>
          <div className="max-w-3xl mb-8">
            <h2 className="font-serif text-3xl text-primary mb-2">Branch Locations</h2>
            <div className="w-12 h-1 bg-accent" />
          </div>
          <div className="grid grid-cols-1 gap-8">
            {branches.map((address, index) => {
              const mapSrc = [
                "https://www.google.com/maps?q=102+Gen.+Evangelista+St.,+Sinbanali,+Bacoor,+Cavite&output=embed",
                "https://www.google.com/maps?q=General+Yengco+St,+Medicion+1D,+Imus,+4103+Cavite&output=embed",
                "https://www.google.com/maps?q=Terona+St,+Putol,+Kawit,+4104+Cavite&output=embed",
              ][index];
              return (
                <div key={address} className="bg-white p-6 rounded-xl border border-border shadow-sm">
                  <div className="flex items-start gap-3 mb-4">
                    <MapPin className="w-5 h-5 text-accent mt-0.5" />
                    <strong className="text-foreground text-sm">{address}</strong>
                  </div>
                  <div className="aspect-[16/9] overflow-hidden rounded-lg border border-border">
                    <iframe title={address} src={mapSrc} className="w-full h-full" loading="lazy" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}