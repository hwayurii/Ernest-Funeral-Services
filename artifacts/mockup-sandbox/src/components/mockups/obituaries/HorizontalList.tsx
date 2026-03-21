import React from 'react';
import { Search, Plus, Calendar, ArrowRight } from 'lucide-react';

const OBITUARIES = [
  {
    name: 'Margaret Rose Thompson',
    years: '1935–2026',
    service: 'March 14, 2026 at 2:00 PM',
    bio: 'A devoted mother and nurse who served the community for over 40 years. She is survived by her three children and seven grandchildren.',
    initial: 'M'
  },
  {
    name: 'Robert "Bob" Eugene Wallace',
    years: '1948–2026',
    service: 'March 13, 2026 at 10:00 AM',
    bio: 'Retired teacher and coach known for his contagious laughter and lifelong love of baseball. He is deeply missed by his family and students.',
    initial: 'R'
  },
  {
    name: 'Eleanor "Ellie" Marie Donovan',
    years: '1942–2026',
    service: 'March 7, 2026 at 11:00 AM',
    bio: 'Artist and community organizer who dedicated her life to bringing beauty and hope to the people of Cavite.',
    initial: 'E'
  },
  {
    name: 'Jose "Tatay" Reyes Santos',
    years: '1940–2026',
    service: 'February 28, 2026 at 9:00 AM',
    bio: 'Loving patriarch of a large family. A skilled carpenter who built homes for neighbors and friends without asking for anything in return.',
    initial: 'J'
  },
  {
    name: 'Corazon Villanueva Cruz',
    years: '1955–2026',
    service: 'February 20, 2026 at 2:00 PM',
    bio: "Known to everyone as 'Ate Cora', she ran the local sari-sari store for 30 years and was a pillar of her barangay.",
    initial: 'C'
  }
];

export default function HorizontalList() {
  return (
    <div className="min-h-screen bg-[#FBF9F5] font-sans text-gray-800">
      {/* Page Header Strip */}
      <div className="bg-[hsl(220,45%,22%)] text-[#FBF9F5] py-12 px-6 shadow-sm">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-['Playfair_Display'] text-4xl font-semibold mb-3 text-[#FBF9F5]">Obituaries & Tributes</h1>
          <p className="text-[#FBF9F5]/80 text-lg font-light">Honoring the lives and legacies of those we love.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 pt-8 pb-16">
        {/* Toolbar */}
        <div className="flex justify-between items-center mb-6">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by name..." 
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-md bg-white text-sm focus:outline-none focus:ring-1 focus:ring-[hsl(40,40%,60%)] focus:border-[hsl(40,40%,60%)] transition-colors"
            />
          </div>
          <button className="flex items-center gap-2 bg-[hsl(220,45%,22%)] hover:bg-[hsl(220,45%,18%)] text-[#FBF9F5] px-5 py-2 rounded-md transition-colors text-sm font-medium shadow-sm">
            <Plus className="w-4 h-4" />
            Submit an Obituary
          </button>
        </div>

        {/* List */}
        <div className="flex flex-col border-t border-gray-200">
          {OBITUARIES.map((item, index) => (
            <div 
              key={index}
              className="group flex flex-row items-center py-5 border-b border-gray-200 hover:bg-white transition-colors relative cursor-pointer"
            >
              {/* Left Hover Border Accent */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[hsl(40,40%,60%)] opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex flex-row w-full items-center pl-6 pr-4">
                {/* LEFT: Thumbnail (80x80) */}
                <div className="flex-shrink-0 mr-6">
                  <div className="w-[80px] h-[80px] bg-[hsl(220,45%,22%)] text-[#FBF9F5] flex items-center justify-center text-[36px] font-['Playfair_Display']">
                    {item.initial}
                  </div>
                </div>

                {/* CENTER-LEFT: Name, Years, Service */}
                <div className="flex flex-col w-[260px] flex-shrink-0 mr-6">
                  <h3 className="font-['Playfair_Display'] text-[18px] text-[hsl(220,45%,22%)] font-semibold leading-tight mb-1 group-hover:text-[hsl(40,40%,60%)] transition-colors">
                    {item.name}
                  </h3>
                  <div className="text-sm text-gray-500 mb-1.5">{item.years}</div>
                  <div className="flex items-center text-xs text-gray-500 gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[hsl(40,40%,60%)]" />
                    <span>{item.service}</span>
                  </div>
                </div>

                {/* CENTER-RIGHT: Bio Excerpt */}
                <div className="flex-grow pr-8 border-l border-gray-200 pl-6 h-[72px] flex items-center">
                  <p className="text-[13px] text-gray-500 line-clamp-2 leading-relaxed">
                    {item.bio}
                  </p>
                </div>

                {/* RIGHT: Action Link */}
                <div className="flex-shrink-0 flex items-center justify-end w-[120px]">
                  <span className="inline-flex items-center text-sm font-medium text-[hsl(40,40%,60%)] group-hover:text-[hsl(40,40%,50%)] transition-colors group/link">
                    View Tribute
                    <ArrowRight className="w-4 h-4 ml-1 transform group-hover/link:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
