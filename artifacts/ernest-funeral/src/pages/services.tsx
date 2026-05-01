import { useListServices } from "@workspace/api-client-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Link } from "wouter";
import specialCasketImage from "@assets/pexels-pavel-danilyuk-7317683_1777603836907.jpg";
import starletStucoImage from "@assets/Rosor,_calla,_prärieklocka,_slöja__1777604060388.jpg";
import yorkJuniorImage from "@assets/pexels-cottonbro-10485372_1777603858631.jpg";
import scoutSeniorImage from "@assets/pexels-mario-wallner-107470762-12393546_1777603863559.jpg";
import metalCasketImage from "@assets/pexels-mario-wallner-107470762-12403535_1777604367121.jpg";
import semiMetalImage from "@assets/pexels-mario-wallner-107470762-12393700_1777604135349.jpg";
import cremationImage from "@assets/Memoriam_LLC_offers_a_curated_selection_of_urns_in…_1777608839984.jpg";

export default function Services() {
  const { data: services, isLoading, error } = useListServices();

  const packageDeals = [
    {
      title: "Special Casket",
      subtitle: "Casket for kids",
      amount: "Service amount depends on negotiation or agreement",
      items: [],
      image: specialCasketImage,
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
      image: starletStucoImage,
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
      image: yorkJuniorImage,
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
      image: scoutSeniorImage,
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
      image: semiMetalImage,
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
      image: metalCasketImage,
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

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8 items-stretch">
            {packageDeals.map((deal) => (
              <div key={deal.title} className="group bg-white border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-elegant transition-all h-full flex flex-col">
                <div className="aspect-[4/3] bg-muted overflow-hidden">
                  <img
                    src={deal.image}
                    alt={deal.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 md:p-7 flex-1 flex flex-col">
                  <div className="text-center mb-5">
                    <h3 className="font-serif text-2xl font-semibold text-primary mb-2">{deal.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{deal.subtitle}</p>
                  </div>
                  <div className="space-y-5 text-left flex-1">
                    <div>
                      <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">Service Amount</div>
                      <div className="text-sm text-foreground leading-relaxed">{deal.amount}</div>
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">Package Deal</div>
                      {deal.items.length > 0 ? (
                        <ul className="space-y-2 text-sm text-foreground leading-relaxed list-disc pl-5">
                          {deal.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-muted-foreground leading-relaxed"> </p>
                      )}
                    </div>
                  </div>
                  <Link
                    href={`/inquiry?package=${encodeURIComponent(deal.title)}`}
                    className="inline-block mt-6 text-sm text-primary/80 underline underline-offset-4 hover:text-primary transition-colors self-start"
                  >
                    Inquire
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <div className="group bg-white border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-elegant transition-all h-full flex flex-col max-w-3xl mx-auto">
              <div className="aspect-[4/3] bg-muted overflow-hidden">
                <img
                  src={cremationImage}
                  alt="Available Package Deals for Cremation Services"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 md:p-7 text-center flex-1 flex flex-col justify-center">
                <h3 className="font-serif text-2xl font-semibold text-primary mb-2">Available Package Deals for Cremation Services</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">₱30,000</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
