import { PageHeader } from "@/components/layout/PageHeader";
import { Phone, Mail, Banknote, FileText } from "lucide-react";

export default function Inquiry() {
  const lguRequirements = {
    Bacoor: [
      "Valid government-issued ID",
      "Certified copy of death certificate",
      "Barangay certificate of indigency or referral",
      "Funeral service quotation or billing statement",
    ],
    Imus: [
      "Valid government-issued ID",
      "Death certificate or hospital record",
      "Barangay certificate or certification of residence",
      "Official funeral estimate or statement of account",
    ],
    Kawit: [
      "Valid government-issued ID",
      "Death certificate",
      "Barangay certificate, if requested by the LGU",
      "Supporting funeral documents from the family or funeral home",
    ],
  };

  return (
    <main className="flex-1 bg-background pb-24">
      <PageHeader
        title="Payment and Arrangements"
        description="Please review the payment steps and guarantee letter information below."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-16">
        <section className="bg-white p-8 md:p-10 rounded-xl border border-border shadow-sm space-y-8">
          <h2 className="font-serif text-3xl text-primary">Payment Section</h2>
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p><Banknote className="inline w-4 h-4 mr-2 text-accent" />We accept manual payment and GCash.</p>
            <p>After payment, kindly send proof of payment for confirmation.</p>
            <p><Mail className="inline w-4 h-4 mr-2 text-accent" />ernestfuneralservices@yahoo.com</p>
            <p><Phone className="inline w-4 h-4 mr-2 text-accent" />+63 46 434 7689</p>
          </div>

          <div className="rounded-lg border border-dashed border-border bg-muted/20 p-6">
            <h3 className="font-medium text-primary mb-3">Steps for sending proof of payment</h3>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-muted-foreground">
              <li>Take a clear photo or screenshot of the receipt.</li>
              <li>Send it through email or message.</li>
              <li>Wait for confirmation from our team.</li>
            </ol>
          </div>
        </section>

        <section className="bg-white p-8 md:p-10 rounded-xl border border-border shadow-sm space-y-8">
          <h2 className="font-serif text-3xl text-primary">Guarantee Letter Information</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            A Guarantee Letter is a written assurance from an LGU or authorized office that funeral assistance will be paid or settled on behalf of the family, subject to approval and available funds.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            This is typically handled under local social welfare assistance programs and other LGU funeral assistance processes in the Philippines.
          </p>

          <div className="rounded-lg border border-border bg-secondary/30 p-5 text-sm text-muted-foreground">
            <FileText className="inline w-4 h-4 mr-2 text-accent" />
            For legal reference, funeral assistance is commonly processed under local government social welfare programs rather than a single dedicated Republic Act for guarantee letters.
          </div>
        </section>

        <section className="space-y-8">
          <div>
            <h2 className="font-serif text-3xl text-primary mb-2">LGU Requirements per Location</h2>
            <div className="w-12 h-1 bg-accent" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {Object.entries(lguRequirements).map(([location, requirements]) => (
              <div key={location} className="bg-white p-6 rounded-xl border border-border shadow-sm">
                <h3 className="font-serif text-2xl text-primary mb-4">{location}</h3>
                <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
                  {requirements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}