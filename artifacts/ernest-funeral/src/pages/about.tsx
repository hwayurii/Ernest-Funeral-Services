import { PageHeader } from "@/components/layout/PageHeader";

export default function About() {
  return (
    <main className="flex-1 bg-background pb-24">
      <PageHeader 
        title="Our History & Family" 
        description="Serving the community with dignity for generations."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-primary mb-6">Our Story</h2>
            <div className="w-12 h-1 bg-accent mb-8" />
            <div className="prose prose-slate text-foreground/80 leading-relaxed">
              <p>
                Founded in 1982 by William and Margaret Ernest, our funeral home was built on a simple premise: treat every family that walks through our doors as an extension of our own.
              </p>
              <p>
                Over the past four decades, we have remained family-owned and operated. We believe that independent ownership allows us to be more flexible, more attentive, and deeply rooted in the community we serve.
              </p>
              <p>
                Today, the second generation of the Ernest family continues this legacy. We continually update our practices to offer modern options like green burials and celebration-of-life events, while fiercely protecting the traditional standards of respect and professionalism our founders established.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-accent translate-x-4 translate-y-4 rounded-xl -z-10" />
            <img 
              src={`${import.meta.env.BASE_URL}images/about-building.png`} 
              alt="Ernest Funeral Home Building" 
              className="w-full h-auto rounded-xl shadow-elegant z-10 relative object-cover"
            />
          </div>
        </div>

        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl text-primary mb-4">Our Commitment</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We promise to provide transparent pricing, unwavering ethical standards, and genuine compassion to every family.
          </p>
        </div>

        {/* Team Placeholders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { name: "Robert Ernest", role: "Managing Director", yrs: "20+ years" },
            { name: "Sarah Ernest-Miller", role: "Funeral Director", yrs: "15+ years" },
            { name: "David Chen", role: "Pre-Planning Advisor", yrs: "10+ years" },
            { name: "Elena Rossi", role: "Grief Counselor", yrs: "8+ years" },
          ].map((member, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-border text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-24 h-24 bg-muted rounded-full mx-auto mb-4 border-2 border-accent flex items-center justify-center text-primary text-2xl font-serif">
                {member.name.charAt(0)}
              </div>
              <h3 className="font-serif text-xl text-primary mb-1">{member.name}</h3>
              <p className="text-accent text-sm font-medium mb-2">{member.role}</p>
              <p className="text-xs text-muted-foreground">{member.yrs} experience</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
