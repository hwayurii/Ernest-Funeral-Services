import { PageHeader } from "@/components/layout/PageHeader";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <main className="flex-1 bg-background pb-24">
      <PageHeader
        id="contact-top"
        title="Contact & Arrangements"
        description="We are here to assist you 24 hours a day, 7 days a week."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-white p-8 md:p-10 rounded-xl border border-border shadow-sm">
          <h2 className="font-serif text-3xl text-primary mb-8">Ernest Funeral Services</h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-accent" />
              </div>
              <div>
                <strong className="block text-foreground mb-1">Phone Number</strong>
                <span className="text-muted-foreground text-sm">+63 46 434 7689</span>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-accent" />
              </div>
              <div>
                <strong className="block text-foreground mb-1">Email Address</strong>
                <span className="text-muted-foreground text-sm">ernestfuneralservices@yahoo.com</span>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <div>
                <strong className="block text-foreground mb-1">Physical Address</strong>
                <span className="text-muted-foreground text-sm">Bacoor, Imus &amp; Kawit, Cavite</span>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-accent" />
              </div>
              <div>
                <strong className="block text-foreground mb-1">Office Hours</strong>
                <span className="text-muted-foreground text-sm">Available 24/7 for arrangements and inquiries</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}