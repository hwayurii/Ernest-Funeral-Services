import { useMemo } from "react";
import { useLocation } from "wouter";
import { PageHeader } from "@/components/layout/PageHeader";
import { Upload, Phone, Mail, Banknote } from "lucide-react";

export default function Inquiry() {
  const [location] = useLocation();
  const packageName = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("package") || "your selected package";
  }, [location]);

  return (
    <main className="flex-1 bg-background pb-24">
      <PageHeader
        id="inquiry-top"
        title="Payment / Inquiry"
        description={`For ${packageName}, please review the steps below.`}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-white p-8 md:p-10 rounded-xl border border-border shadow-sm space-y-10">
          <section>
            <h2 className="font-serif text-2xl text-primary mb-4">Payment instructions</h2>
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p><Banknote className="inline w-4 h-4 mr-2 text-accent" />Manual payment and GCash are accepted.</p>
              <p>After payment, please send proof of payment so we can confirm your arrangement promptly.</p>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-primary mb-4">Send proof of payment</h2>
            <div className="rounded-lg border border-dashed border-border bg-muted/20 p-6 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <Upload className="w-5 h-5 text-accent mt-0.5" />
                <p>Upload your receipt here or send a clear photo through email or message.</p>
              </div>
              <div className="mt-4 space-y-2">
                <p><Mail className="inline w-4 h-4 mr-2 text-accent" />ernestfuneralservices@yahoo.com</p>
                <p><Phone className="inline w-4 h-4 mr-2 text-accent" />+63 46 434 7689</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-primary mb-4">Confirmation</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Please contact us after sending proof of payment so we can verify the details and continue with your arrangement.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}