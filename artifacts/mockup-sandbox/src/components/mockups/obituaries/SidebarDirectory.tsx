import React from 'react';
import { Search, Plus, Calendar, ArrowRight, Phone, Check } from 'lucide-react';

const OBITUARIES = [
  {
    id: 1,
    name: "Margaret Rose Thompson",
    years: "1935–2026",
    service: "Service: March 14, 2026 at 2:00 PM",
    bio: "A devoted mother and nurse who served the community for over 40 years. She is survived by her three children and seven grandchildren.",
    initial: "M"
  },
  {
    id: 2,
    name: "Robert \"Bob\" Eugene Wallace",
    years: "1948–2026",
    service: "Service: March 13, 2026 at 10:00 AM",
    bio: "Retired teacher and coach known for his contagious laughter and lifelong love of baseball. He is deeply missed by his family and students.",
    initial: "R"
  },
  {
    id: 3,
    name: "Eleanor \"Ellie\" Marie Donovan",
    years: "1942–2026",
    service: "Service: March 7, 2026 at 11:00 AM",
    bio: "Artist and community organizer who dedicated her life to bringing beauty and hope to the people of Cavite.",
    initial: "E"
  },
  {
    id: 4,
    name: "Jose \"Tatay\" Reyes Santos",
    years: "1940–2026",
    service: "Service: February 28, 2026 at 9:00 AM",
    bio: "Loving patriarch of a large family. A skilled carpenter who built homes for neighbors and friends without asking for anything in return.",
    initial: "J"
  },
  {
    id: 5,
    name: "Corazon Villanueva Cruz",
    years: "1955–2026",
    service: "Service: February 20, 2026 at 2:00 PM",
    bio: "Known to everyone as 'Ate Cora', she ran the local sari-sari store for 30 years and was a pillar of her barangay.",
    initial: "C"
  }
];

export function SidebarDirectory() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#FBF9F5] text-[hsl(220,45%,22%)] font-sans">
      {/* LEFT SIDEBAR */}
      <aside className="w-72 flex flex-col h-full bg-[hsl(220,45%,22%)] text-[#FBF9F5] p-8 overflow-y-auto shrink-0">
        <div className="mb-10">
          <h1 className="font-['Playfair_Display'] text-2xl font-semibold leading-tight">
            Ernest<br />Funeral<br />Services
          </h1>
        </div>

        <div className="flex-1">
          <h2 className="text-xs uppercase tracking-widest text-[#FBF9F5]/70 mb-4 font-semibold">Find a Tribute</h2>
          
          <div className="relative mb-8">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#FBF9F5]/50" />
            <input 
              type="text" 
              placeholder="Search by name..." 
              className="w-full bg-black/20 border border-[#FBF9F5]/20 rounded-md py-2 pl-9 pr-4 text-sm placeholder:text-[#FBF9F5]/50 focus:outline-none focus:border-[hsl(40,40%,60%)] transition-colors"
            />
          </div>

          <h2 className="text-xs uppercase tracking-widest text-[#FBF9F5]/70 mb-3 font-semibold">Browse by Month</h2>
          <div className="space-y-2 mb-10">
            <button className="w-full flex items-center justify-between px-4 py-2 bg-[hsl(40,40%,60%)] text-[hsl(220,45%,22%)] font-medium rounded text-sm transition-colors">
              <span>January 2026</span>
              <Check className="h-4 w-4" />
            </button>
            <button className="w-full flex items-center justify-between px-4 py-2 hover:bg-white/5 text-[#FBF9F5]/80 font-medium rounded text-sm transition-colors">
              <span>February 2026</span>
            </button>
            <button className="w-full flex items-center justify-between px-4 py-2 hover:bg-white/5 text-[#FBF9F5]/80 font-medium rounded text-sm transition-colors">
              <span>March 2026</span>
            </button>
          </div>

          <div className="h-px bg-white/10 w-full mb-8"></div>

          <button className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-[hsl(40,40%,60%)] text-[hsl(40,40%,60%)] rounded font-medium text-sm hover:bg-[hsl(40,40%,60%)]/10 transition-colors">
            <Plus className="h-4 w-4" />
            Submit an Obituary
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10">
          <p className="text-xs italic text-[#FBF9F5]/60 flex items-center gap-2">
            <Phone className="h-3 w-3" />
            Available 24 hrs. Call 1-800-555-ERNEST
          </p>
        </div>
      </aside>

      {/* RIGHT MAIN AREA */}
      <main className="flex-1 h-full overflow-y-auto px-10 py-12 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col">
            {OBITUARIES.map((obit) => (
              <article key={obit.id} className="flex flex-col sm:flex-row gap-6 py-10 border-b border-[hsl(40,40%,60%)]/30 last:border-0 group">
                <div className="w-[100px] h-[100px] shrink-0 bg-[hsl(220,45%,22%)] text-[#FBF9F5] flex items-center justify-center text-4xl font-['Playfair_Display'] rounded shadow-sm">
                  {obit.initial}
                </div>
                
                <div className="flex-1 flex flex-col justify-center">
                  <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                    <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[hsl(220,45%,22%)]">
                      {obit.name}
                    </h3>
                    <span className="text-sm text-[hsl(220,45%,22%)]/60 font-medium mt-1 md:mt-0">
                      {obit.years}
                    </span>
                  </div>
                  
                  <p className="text-[hsl(220,45%,22%)]/80 leading-relaxed mb-4 line-clamp-2">
                    {obit.bio}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-auto">
                    <div className="flex items-center gap-2 text-sm font-medium text-[hsl(220,45%,22%)]">
                      <Calendar className="h-4 w-4 text-[hsl(40,40%,60%)]" />
                      {obit.service}
                    </div>
                    
                    <a href="#" className="inline-flex items-center gap-1.5 text-sm font-bold text-[hsl(220,45%,22%)] hover:text-[hsl(40,40%,60%)] transition-colors border-b-2 border-transparent hover:border-[hsl(40,40%,60%)] pb-0.5 self-start sm:self-auto">
                      View Full Tribute <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <button className="px-6 py-3 bg-[hsl(220,45%,22%)] text-[#FBF9F5] rounded font-medium text-sm hover:bg-[hsl(220,45%,22%)]/90 transition-colors shadow-sm">
              Load More Tributes
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default SidebarDirectory;
