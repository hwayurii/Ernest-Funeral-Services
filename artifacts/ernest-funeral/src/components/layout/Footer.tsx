import { Link } from "wouter";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8 border-t-4 border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <div className="flex flex-col mb-6">
              <span className="font-serif text-3xl font-semibold text-white tracking-tight">
                Ernest
              </span>
              <span className="font-sans text-xs tracking-[0.2em] text-accent uppercase mt-0.5">
                Funeral Services
              </span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed mb-6">
              Ernest Funeral Services — Honoring your loved ones with compassion and respect since 1996.
              <br />
              Serving families locally and abroad — with branches in Bacoor, Imus &amp; Kawit, Cavite.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-medium text-white mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm text-primary-foreground/80">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-accent mr-3 shrink-0" />
                <span>Bacoor, Imus &amp; Kawit, Cavite</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-accent mr-3 shrink-0" />
                <span>+63 46 434 7689</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-accent mr-3 shrink-0" />
                <span>ernestfuneralservices@yahoo.com</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-accent mr-3 shrink-0" />
                <span>Ernest Funeral Services (Facebook)</span>
              </li>
              <li className="flex items-start">
                <Clock className="w-5 h-5 text-accent mr-3 shrink-0" />
                <span>Available 24 Hours a Day<br />7 Days a Week</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-medium text-white mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/services" className="text-primary-foreground/80 hover:text-accent transition-colors">Our Services</Link></li>
              <li><Link href="/packages" className="text-primary-foreground/80 hover:text-accent transition-colors">Funeral Packages</Link></li>
              <li><Link href="/obituaries" className="text-primary-foreground/80 hover:text-accent transition-colors">Obituaries &amp; Tributes</Link></li>
              <li><Link href="/pre-planning" className="text-primary-foreground/80 hover:text-accent transition-colors">Pre-Planning Guide</Link></li>
              <li><Link href="/about" className="text-primary-foreground/80 hover:text-accent transition-colors">About Our Family</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-serif text-lg font-medium text-white mb-6">Grief Support</h3>
            <p className="text-primary-foreground/80 text-sm mb-4">
              We offer compassionate guidance, payment support, and arrangements for immediate needs or future planning.
            </p>
            <Link 
              href="/contact" 
              className="inline-block border border-accent text-accent hover:bg-accent hover:text-primary px-4 py-2 text-sm font-medium transition-colors"
            >
              Reach Out
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Ernest Funeral Services. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
