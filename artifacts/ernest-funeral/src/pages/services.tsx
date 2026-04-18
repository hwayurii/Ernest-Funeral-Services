import { useListServices } from "@workspace/api-client-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Check } from "lucide-react";

export default function Services() {
  const { data: services, isLoading, error } = useListServices();

  const packageDeals = [
    {
      title: "Special Casket",
      subtitle: "Casket for kids",
      amount: "Service amount depends on negotiation or agreement",
      items: [],
    },
    {
      title: "Starlet / Stuco",
      subtitle: "Casket, half glass",
      amount: "₱35,000",
      items: [
        "Free 4 pieces candle",
        "Free flower arrangement: one at the top of the casket and one at the bottom center",
        "Water dispenser for use during services until burial day",
        "Free 15 pieces (5 gallon) mineral water",
        "Free 25 pieces chairs for use during services",
      ],
    },
    {
      title: "York / Junior",
      subtitle: "Casket, full glass",
      amount: "₱55,000",
      items: [
        "Free 4 pieces candle",
        "Free flower arrangement garden style",
        "Water dispenser during services until burial day",
        "Free 20 pieces (5 gallon) mineral water",
        "Free 25 pieces chairs for use during services",
      ],
    },
    {
      title: "Scout / Senior",
      subtitle: "Casket, full glass",
      amount: "₱95,000",
      items: [
        "Free 4 pieces candle",
        "Free flower arrangement garden style",
        "Water dispenser provided during services until burial day",
        "Free 25 pieces (5 gallon) mineral water",
        "Free 30 pieces chairs for use during services",
        "Free 1 piece table for use during services",
      ],
    },
    {
      title: "Semi-metal",
      subtitle: "Casket",
      amount: "₱150,000",
      items: [
        "Free 6 pieces candle",
        "Free flower arrangement garden style",
        "Water dispenser provided during services until burial day",
        "Free 30 pieces (5 gallon) mineral water",
        "Free 40 pieces chairs for use during services",
        "Free 2 pieces tables for use during services",
      ],
    },
    {
      title: "Metal Casket",
      subtitle: "Imported",
      amount: "₱200,000 - ₱250,000 / ₱300,000 - ₱380,000",
      items: [
        "Free candle (unlimited)",
        "Free flower arrangement",
        "Water dispenser provided during services until burial day",
        "Free mineral water (5 gallon, unlimited)",
        "Free picture frame",
        "Free 4 pieces tables for use during services",
      ],
    },
  ];

  const packageGallery = packageDeals.map((deal) => ({
    title: deal.title,
    image: `${import.meta.env.BASE_URL}images/services-burial.png`,
  }));

  return (
    <main className="flex-1 bg-background pb-24">
      <PageHeader 
        id="services-top"
        title="Our Services" 
        description="Thoughtfully curated packages to honor your loved one."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <section id="package-deals" className="mb-16 scroll-mt-28">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-3xl lg:text-4xl font-serif text-primary font-medium mb-4">Package Deals</h2>
            <div className="w-12 h-1 bg-accent mx-auto mb-6" />
            <p className="text-muted-foreground text-lg">Available package deals for traditional services.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {packageDeals.map((deal) => (
              <a key={deal.title} href="#payment-section" className="bg-white border border-border rounded-2xl p-6 shadow-sm block hover:shadow-elegant transition-shadow">
                <div className="flex flex-col gap-2 mb-4">
                  <h3 className="font-serif text-2xl text-primary">{deal.title}</h3>
                  <p className="text-sm text-muted-foreground">{deal.subtitle}</p>
                  <p className="text-lg font-semibold text-primary">{deal.amount}</p>
                </div>
                {deal.items.length > 0 && (
                  <ul className="space-y-3">
                    {deal.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                        <Check className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {!deal.items.length && (
                  <p className="text-sm text-muted-foreground">Pricing depends on negotiation or agreement.</p>
                )}
              </a>
            ))}
          </div>
        </section>

        {isLoading ? (
          <div className="text-center py-20 text-muted-foreground">Loading services...</div>
        ) : error ? (
          <div className="text-center py-20 text-destructive">
            Failed to load services. Please try again later.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {packageGallery.map((deal) => (
              <div key={deal.title} className="flex flex-col items-center text-center">
                <div className="w-full aspect-[4/3] bg-white border border-border rounded-2xl shadow-sm overflow-hidden mb-4">
                  <img
                    src={deal.image}
                    alt={deal.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-serif text-xl text-primary">{deal.title}</h3>
              </div>
            ))}
          </div>
        )}

        <section id="payment-section" className="mt-20 scroll-mt-28">
          <div className="max-w-3xl mx-auto bg-white border border-border rounded-2xl p-8 shadow-sm">
            <h2 className="font-serif text-3xl text-primary mb-3">Payment</h2>
            <p className="text-muted-foreground mb-6">You can pay here for your selected package.</p>
            <div className="space-y-4 text-sm text-foreground">
              <div>
                <strong className="block text-primary mb-1">Cash</strong>
                <span>Accepted on-site.</span>
              </div>
              <div>
                <strong className="block text-primary mb-1">GCash</strong>
                <span>Supported through our contact page if needed.</span>
              </div>
              <div>
                <strong className="block text-primary mb-1">Guarantee Letter</strong>
                <span>Must be issued by the LGU and addressed to Ernest Funeral Services.</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
