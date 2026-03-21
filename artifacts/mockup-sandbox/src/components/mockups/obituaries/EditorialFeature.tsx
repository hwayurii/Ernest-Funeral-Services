import React from "react";
import { Search, Plus, Calendar, ArrowRight } from "lucide-react";

export function EditorialFeature() {
  const featuredEntry = {
    id: 1,
    name: "Margaret Rose Thompson",
    initial: "M",
    years: "1935–2026",
    service: "Service: March 14, 2026 at 2:00 PM",
    bio: "A devoted mother and nurse who served the community for over 40 years. She is survived by her three children and seven grandchildren.",
  };

  const otherEntries = [
    {
      id: 2,
      name: "Robert \"Bob\" Eugene Wallace",
      initial: "R",
      years: "1948–2026",
      service: "Service: March 13, 2026 at 10:00 AM",
      bio: "Retired teacher and coach known for his contagious laughter and lifelong love of baseball.",
    },
    {
      id: 3,
      name: "Eleanor \"Ellie\" Marie Donovan",
      initial: "E",
      years: "1942–2026",
      service: "Service: March 7, 2026 at 11:00 AM",
      bio: "Artist and community organizer who dedicated her life to bringing beauty and hope to the people of Cavite.",
    },
    {
      id: 4,
      name: "Jose \"Tatay\" Reyes Santos",
      initial: "J",
      years: "1940–2026",
      service: "Service: February 28, 2026 at 9:00 AM",
      bio: "Loving patriarch. A skilled carpenter who built homes for neighbors and friends.",
    },
    {
      id: 5,
      name: "Corazon Villanueva Cruz",
      initial: "C",
      years: "1955–2026",
      service: "Service: February 20, 2026 at 2:00 PM",
      bio: "Known as 'Ate Cora', she ran the local sari-sari store for 30 years and was a pillar of her barangay.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FBF9F5] font-sans text-gray-800">
      {/* Page Header */}
      <div className="w-full bg-[hsl(220,45%,22%)] text-[#FBF9F5] py-16 px-6 text-center border-b border-[hsl(40,40%,60%)]">
        <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl lg:text-6xl mb-4">
          Obituaries & Tributes
        </h1>
        <p className="text-[#FBF9F5]/80 text-lg md:text-xl font-light">
          Honoring the memory of those we've lost.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 pb-16 pt-8">
        
        {/* Toolbar Row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-12">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded bg-white focus:outline-none focus:border-[hsl(220,45%,22%)] focus:ring-1 focus:ring-[hsl(220,45%,22%)]"
            />
          </div>
          <button className="w-full md:w-auto flex items-center justify-center gap-2 bg-[hsl(220,45%,22%)] text-white px-6 py-2 rounded hover:bg-[hsl(220,45%,18%)] transition-colors font-medium">
            <Plus className="w-4 h-4" />
            Submit an Obituary
          </button>
        </div>

        {/* Featured Entry */}
        <div className="bg-[#FBF9F5] rounded shadow-sm hover:shadow-md transition-shadow duration-300 border-l-4 border-[hsl(220,45%,22%)] border-y border-r border-gray-200 overflow-hidden mb-16">
          <div className="flex flex-col md:flex-row">
            {/* Left Col - Image Placeholder */}
            <div className="md:w-[45%] aspect-square bg-[hsl(220,45%,22%)] flex items-center justify-center">
              <span className="font-['Playfair_Display'] text-[80px] text-[#FBF9F5]">
                {featuredEntry.initial}
              </span>
            </div>
            
            {/* Right Col - Content */}
            <div className="md:w-[55%] p-8 md:p-12 flex flex-col justify-center">
              <span className="text-[hsl(40,40%,60%)] text-xs font-bold uppercase tracking-widest mb-4">
                Recently Added
              </span>
              
              <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl lg:text-5xl text-[hsl(220,45%,22%)] mb-2 leading-tight">
                {featuredEntry.name}
              </h2>
              
              <p className="text-gray-500 italic mb-6 text-lg">
                {featuredEntry.years}
              </p>
              
              <div className="w-16 h-px bg-[hsl(40,40%,60%)] mb-6"></div>
              
              <p className="text-gray-700 text-sm leading-relaxed mb-8 line-clamp-3">
                {featuredEntry.bio}
              </p>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mt-auto">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{featuredEntry.service}</span>
                </div>
                
                <button className="flex items-center gap-2 bg-[hsl(220,45%,22%)] text-[#FBF9F5] px-5 py-2.5 rounded-full hover:bg-[hsl(220,45%,18%)] transition-colors whitespace-nowrap text-sm font-medium group">
                  Read Full Tribute
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Grid Section */}
        <div>
          <h3 className="text-[hsl(220,45%,22%)] text-sm font-bold uppercase tracking-widest mb-6 border-b border-gray-200 pb-2">
            More Tributes
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherEntries.map((entry) => (
              <div 
                key={entry.id}
                className="bg-white border border-gray-200 rounded p-5 flex items-start gap-4 hover:shadow-md transition-shadow group cursor-pointer"
              >
                <div className="w-16 h-16 shrink-0 bg-gray-100 flex items-center justify-center rounded bg-[hsl(220,45%,22%)]/5">
                  <span className="font-['Playfair_Display'] text-2xl text-[hsl(220,45%,22%)]">
                    {entry.initial}
                  </span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="font-['Playfair_Display'] text-lg text-[hsl(220,45%,22%)] font-medium truncate mb-1">
                    {entry.name}
                  </h4>
                  <p className="text-gray-500 text-sm italic mb-2">
                    {entry.years}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-gray-500 line-clamp-1">
                      {entry.service}
                    </p>
                    <ArrowRight className="w-4 h-4 text-[hsl(40,40%,60%)] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </div>
  );
}

export default EditorialFeature;