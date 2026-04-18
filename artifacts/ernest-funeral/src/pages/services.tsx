import { useState } from "react";
import { useListServices } from "@workspace/api-client-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Loader2, Check, CalendarDays, Sparkles, Waves, Armchair, GlassWater, ClipboardList } from "lucide-react";

export default function Services() {
  const { data: services, isLoading, error } = useListServices();
  const [filter, setFilter] = useState<string>("all");

  const categories = ["all", "burial", "cremation"];

  const filteredServices = services?.filter(s => 
    filter === "all" ? true : s.category === filter
  );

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
              <div key={deal.title} className="bg-white border border-border rounded-2xl p-6 shadow-sm">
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
              </div>
            ))}
          </div>
        </section>
        
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === cat 
                  ? "bg-primary text-white shadow-md" 
                  : "bg-white text-primary border border-border hover:bg-muted"
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-accent" />
          </div>
        ) : error ? (
          <div className="text-center py-20 text-destructive">
            Failed to load services. Please try again later.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredServices?.map((service) => (
              <div 
                key={service.id}
                className="bg-white border border-border/60 rounded-xl overflow-hidden shadow-sm hover:shadow-elegant transition-all flex flex-col relative"
              >
                {service.isPopular && (
                  <div className="absolute top-0 right-0 bg-accent text-white text-xs font-bold px-4 py-1 rounded-bl-lg z-10">
                    Most Chosen
                  </div>
                )}
                
                <div className="p-8 flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-xs font-bold tracking-wider text-accent uppercase mb-2 block">
                        {service.category}
                      </span>
                      <h3 className="font-serif text-2xl text-primary font-medium">{service.name}</h3>
                    </div>
                    <div className="text-right">
                      <span className="block text-sm text-muted-foreground">Starting from</span>
                      <span className="text-2xl font-bold text-primary">${service.priceFrom.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="space-y-3">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-start">
                        <Check className="w-5 h-5 text-accent mr-3 shrink-0" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-muted/30 p-6 border-t border-border mt-auto flex justify-between items-center">
                  <span className="text-sm text-muted-foreground font-medium italic">
                    Customization available
                  </span>
                  <a 
                    href={`/contact?type=${service.category}`} 
                    className="text-primary hover:text-accent font-medium text-sm transition-colors"
                  >
                    Inquire about this package &rarr;
                  </a>
                </div>
              </div>
            ))}
            
            {filteredServices?.length === 0 && (
              <div className="col-span-full text-center py-20 text-muted-foreground">
                No services found for this category.
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
