import { useListPackages } from "@workspace/api-client-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Loader2, Check, Star } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

const tierOrder = { essential: 0, standard: 1, premium: 2 };
const tierLabel = { essential: "Essential", standard: "Standard", premium: "Premium" };
const tierAccent = {
  essential: "border-border",
  standard: "border-accent ring-2 ring-accent/30",
  premium: "border-primary",
};
const tierBadgeBg = {
  essential: "bg-muted text-muted-foreground",
  standard: "bg-accent text-white",
  premium: "bg-primary text-white",
};

const packageLayout = {
  essential: {
    title: "Traditional Burial",
    priceLabel: "₱20,000",
    image: `${import.meta.env.BASE_URL}images/services-burial.png`,
    blurb: "A dignified, practical arrangement for families who prefer a traditional service.",
  },
  standard: {
    title: "Cremation Options",
    priceLabel: "₱35,000",
    image: `${import.meta.env.BASE_URL}images/services-cremation.png`,
    blurb: "Flexible cremation arrangements with memorial service options and careful guidance.",
  },
  premium: {
    title: "Memorial Ceremonies",
    priceLabel: "₱55,000",
    image: `${import.meta.env.BASE_URL}images/services-memorial.png`,
    blurb: "A refined, personalized tribute service designed around your family’s wishes.",
  },
} as const;

export default function Packages() {
  const { data: packages, isLoading, error } = useListPackages();

  const sorted = packages
    ? [...packages].sort(
        (a, b) =>
          (tierOrder[a.tier as keyof typeof tierOrder] ?? 99) -
          (tierOrder[b.tier as keyof typeof tierOrder] ?? 99)
      )
    : [];

  return (
    <main className="flex-1 bg-background pb-24">
      <PageHeader
        title="Funeral Packages"
        description="Simple, transparent pricing — everything your family needs in one package."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {isLoading ? (
          <div className="flex justify-center py-24">
            <Loader2 className="w-8 h-8 animate-spin text-accent" />
          </div>
        ) : error ? (
          <div className="text-center py-24 text-destructive">
            Unable to load packages. Please try again later.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              {sorted.map((pkg, i) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`relative bg-white rounded-2xl border-2 overflow-hidden flex flex-col shadow-sm hover:shadow-elegant transition-all ${
                    tierAccent[pkg.tier as keyof typeof tierAccent] ?? "border-border"
                  }`}
                >
                  {pkg.isFeatured && (
                    <div className="absolute top-4 right-4 flex items-center gap-1 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                      <Star className="w-3 h-3" />
                      Most Popular
                    </div>
                  )}

                  <div className="p-8 flex-1">
                    <span
                      className={`inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-4 ${
                        tierBadgeBg[pkg.tier as keyof typeof tierBadgeBg] ?? "bg-muted text-muted-foreground"
                      }`}
                    >
                      {tierLabel[pkg.tier as keyof typeof tierLabel] ?? pkg.tier}
                    </span>

                    <h2 className="font-serif text-2xl text-primary font-semibold mb-2">
                      {packageLayout[pkg.tier as keyof typeof packageLayout]?.title ?? pkg.name}
                    </h2>

                    <div className="mb-4">
                      <span className="text-4xl font-bold text-primary">
                        {packageLayout[pkg.tier as keyof typeof packageLayout]?.priceLabel ?? `₱${pkg.price.toLocaleString()}`}
                      </span>
                      <span className="text-sm text-muted-foreground ml-1">flat rate</span>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                      {packageLayout[pkg.tier as keyof typeof packageLayout]?.blurb ?? pkg.description}
                    </p>

                    <div className="h-[1px] bg-border mb-6" />

                    <div className="space-y-3">
                      {pkg.includedServices.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <Check className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                          <span className="text-sm text-foreground">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 border-t border-border bg-muted/20">
                    <Link
                      href={`/contact?type=preplanning&package=${encodeURIComponent(pkg.name)}`}
                      className={`block w-full text-center py-3 rounded-lg font-medium text-sm transition-all ${
                        pkg.isFeatured
                          ? "bg-accent text-white hover:bg-accent/90 shadow-md"
                          : pkg.tier === "premium"
                          ? "bg-primary text-white hover:bg-primary/90 shadow-md"
                          : "border border-primary text-primary hover:bg-primary/5"
                      }`}
                    >
                      Inquire About This Package
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-16 text-center bg-white border border-border rounded-2xl p-10">
              <h3 className="font-serif text-2xl text-primary mb-3">Need something tailored?</h3>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto text-sm leading-relaxed">
                Every family is unique. Our team will work with you to create a custom arrangement that
                fits both your wishes and your budget.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-all shadow-md"
              >
                Contact Us for a Custom Quote
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
