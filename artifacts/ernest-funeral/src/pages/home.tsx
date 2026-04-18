import { Link } from "wouter";
import { motion } from "framer-motion";
import { Heart, Shield, Clock, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";

export default function Home() {
  return (
    <main className="flex-1 bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-landscape.png`}
            alt="Peaceful landscape" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-white font-medium leading-tight mb-6">
                Because every family deserves a <span className="text-accent italic">heartfelt and affordable farewell</span>
              </h1>
              <p className="text-lg sm:text-xl text-white/90 mb-10 font-light leading-relaxed">
                Ernest Funeral Services — Honoring your loved ones with compassion and respect since 1996.<br />
                Serving families locally and abroad — with branches in Bacoor, Imus &amp; Kawit, Cavite.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/contact?type=immediate_need"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded bg-accent text-white hover:bg-accent/90 transition-all hover:shadow-lg"
                >
                  Immediate Need
                </Link>
                <Link 
                  href="/pre-planning"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded border border-white text-white hover:bg-white/10 transition-all"
                >
                  Plan Ahead
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-white border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-medium text-primary mb-2">Compassionate Care</h3>
              <p className="text-muted-foreground text-sm">Treating every family as if they were our own, with gentle guidance.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-medium text-primary mb-2">Decades of Trust</h3>
              <p className="text-muted-foreground text-sm">Over 40 years of dedicated service to our local community.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-medium text-primary mb-2">Available 24/7</h3>
              <p className="text-muted-foreground text-sm">We are always here when you need us, day or night.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Overview */}
      <section className="py-24 bg-background bg-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif text-primary font-medium mb-4">Our Services</h2>
            <div className="w-12 h-1 bg-accent mx-auto mb-6" />
            <p className="text-muted-foreground text-lg">
              We offer a range of customizable options to help you celebrate and honor the unique life of your loved one.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Hardcoded highlights for homepage, actual data is on /services */}
            {[
              {
                title: "Traditional Burial",
                desc: "Classic visitation, formal service, and graveside committal.",
                img: `${import.meta.env.BASE_URL}images/services-burial.png`
              },
              {
                title: "Cremation Options",
                desc: "Flexible choices from direct cremation to full memorial services.",
                img: `${import.meta.env.BASE_URL}images/services-cremation.png`
              },
              {
                title: "Memorial Ceremonies",
                desc: "Personalized celebrations of life focused on joyful memories.",
                img: `${import.meta.env.BASE_URL}images/services-memorial.png`
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-elegant transition-all border border-border/50"
              >
                <div className="h-64 overflow-hidden">
                  {/* landing page service example */}
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-8">
                  <h3 className="font-serif text-2xl text-primary mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.desc}</p>
                  <Link href="/services" className="inline-flex items-center text-accent font-medium hover:text-primary transition-colors">
                    Learn More <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link 
              href="/services"
              className="inline-flex px-8 py-3 border border-primary text-primary hover:bg-primary hover:text-white transition-colors rounded"
            >
              View All Packages
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6">Plan for Peace of Mind</h2>
          <p className="text-lg text-white/80 mb-10 font-light">
            Pre-planning your arrangements relieves your family of emotional and financial burdens during their time of grief. Start the conversation today.
          </p>
          <Link 
            href="/pre-planning"
            className="inline-block px-8 py-4 bg-accent text-white rounded font-medium hover:bg-white hover:text-primary transition-colors shadow-lg"
          >
            Start Pre-Planning
          </Link>
        </div>
      </section>
    </main>
  );
}
