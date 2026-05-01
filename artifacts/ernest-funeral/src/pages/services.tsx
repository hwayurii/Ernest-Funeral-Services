import { useListServices } from "@workspace/api-client-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Link } from "wouter";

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
    description: deal.subtitle,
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {packageDeals.map((deal) => (
              <div key={deal.title} className="group bg-white border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-elegant transition-all">
                <div className="aspect-[4/3] bg-muted overflow-hidden">
                  <img
                    src={`${import.meta.env.BASE_URL}images/services-burial.png`}
                    alt={deal.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-serif text-2xl font-semibold text-primary mb-2">{deal.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{deal.subtitle}</p>
                  <Link
                    href={`/inquiry?package=${encodeURIComponent(deal.title)}`}
                    className="inline-block mt-5 text-sm text-primary/80 underline underline-offset-4 hover:text-primary transition-colors"
                  >
                    Inquire
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-20">
          {isLoading ? (
            <div className="text-center py-20 text-muted-foreground">Loading services...</div>
          ) : error ? (
            <div className="text-center py-20 text-destructive">
              Failed to load services. Please try again later.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {packageGallery.map((deal) => (
                <div key={deal.title} className="bg-white border border-border rounded-2xl overflow-hidden shadow-sm">
                  <div className="aspect-[4/3] bg-muted overflow-hidden">
                    <img
                      src={deal.image}
                      alt={deal.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="font-serif text-2xl font-semibold text-primary mb-2">{deal.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{deal.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
