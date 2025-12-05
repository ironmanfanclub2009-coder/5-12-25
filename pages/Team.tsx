
import React from 'react';
import { useContent } from '../contexts/ContentContext';
import { Users, Facebook, Linkedin, Globe, Mail, Phone } from 'lucide-react';

const Team: React.FC = () => {
  const { content } = useContent();
  const team = content.team || [];
  const committeeInfo = content.committee || { title: "Organizing Committee", year: "2025-2026" };

  // Helper to get unique categories and sort them
  const getCategories = () => {
    // Standard order for predefined categories
    const standardOrder = ["Board of Director", "Deputy Project Head", "Chief", "Deputy Chief", "Executive"];
    
    // Get all unique categories from team members
    const allCategories = Array.from(new Set(team.map((m: any) => m.category || "Executive")));
    
    // Sort categories: put standard ones first in order, then others alphabetically or by their appearance
    return allCategories.sort((a: any, b: any) => {
      const idxA = standardOrder.indexOf(a);
      const idxB = standardOrder.indexOf(b);
      
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.localeCompare(b);
    });
  };

  const categories = getCategories();

  // Helper to filter team members by segment AND SORT THEM
  const getMembersBySegment = (segmentKey: string) => {
    return team
      .filter((m: any) => (m.category || "Executive") === segmentKey)
      .sort((a: any, b: any) => (parseInt(a.order || 99) - parseInt(b.order || 99)));
  };

  // Helper to format category titles (Pluralization)
  const formatCategoryTitle = (cat: string) => {
    switch(cat) {
      case "Board of Director": return "Board of Directors";
      case "Deputy Project Head": return "Deputy Project Heads";
      case "Chief": return "Department Chiefs";
      case "Deputy Chief": return "Deputy Chiefs";
      case "Executive": return "Executives";
      default: return cat;
    }
  };

  // Helper to determine optimal grid columns based on member count
  const getGridClass = (count: number, category: string) => {
    // Center single items
    if (count === 1) return 'grid-cols-1 max-w-sm mx-auto';
    
    // Center pairs
    if (count === 2) return 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto';
    
    // For all other groups (3 or more), use a maximum of 3 columns as requested
    // This removes the previous 4-column layout for Board/Large groups
    return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'; 
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 min-h-[80vh]">
      <div className="text-center mb-16 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-6 shadow-xl ring-1 ring-white/10">
           <Users size={16} className="text-[#E4007C]" />
           <span className="text-xs font-bold tracking-widest uppercase text-white shadow-black drop-shadow-md">{committeeInfo.title}</span>
        </div>
        <h1 className="text-5xl font-black text-white mb-6 drop-shadow-md tracking-tight">Hult Prize {committeeInfo.year}</h1>
        <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed font-medium">
          The dedicated individuals working behind the scenes to make the Hult Prize at University of Rajshahi a success.
        </p>
        <div className="h-1.5 w-24 bg-[#E4007C] mx-auto rounded-full mt-8"></div>
      </div>

      {!team || team.length === 0 ? (
        <div className="text-center py-20 bg-white/5 backdrop-blur-lg rounded-[2rem] border border-white/10">
          <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Users className="w-10 h-10 text-white/50" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Coming Soon</h2>
          <p className="text-white/60">The organizing committee will be announced shortly.</p>
        </div>
      ) : (
        <div className="space-y-20">
          {categories.map((category: any) => {
            const members = getMembersBySegment(category);
            if (members.length === 0) return null;

            return (
              <div key={category} className="animate-fade-in">
                <div className="flex items-center justify-center gap-4 mb-10">
                    <div className="h-px w-12 bg-white/20"></div>
                    <h2 className="text-2xl md:text-3xl font-black text-white text-center uppercase tracking-widest opacity-90">
                        {formatCategoryTitle(category)}
                    </h2>
                    <div className="h-px w-12 bg-white/20"></div>
                </div>
                
                <div className={`grid gap-8 ${getGridClass(members.length, category)}`}>
                  {members.map((member: any, idx: number) => (
                    <div key={idx} className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[2.5rem] text-center shadow-2xl hover:-translate-y-2 transition-transform duration-300 group flex flex-col items-center relative overflow-hidden hover:bg-white/15 hover:border-white/30">
                      
                      {/* Hover Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                      {/* Image Container with Gradient Ring */}
                      <div className="relative mb-6">
                        <div className="w-40 h-40 md:w-44 md:h-44 rounded-full p-1.5 bg-gradient-to-b from-[#E4007C] to-[#7A1CAC] shadow-xl mx-auto group-hover:scale-105 transition-transform duration-500">
                           <div className="w-full h-full rounded-full border-4 border-white/20 overflow-hidden bg-white/5 backdrop-blur-sm relative z-10">
                                {member.image ? (
                                    <img 
                                    src={member.image} 
                                    alt={member.name} 
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        e.currentTarget.style.display = 'none';
                                        e.currentTarget.parentElement?.classList.add('hidden');
                                        e.currentTarget.parentElement?.parentElement?.nextElementSibling?.classList.remove('hidden');
                                    }}
                                    />
                                ) : null}
                           </div>
                        </div>

                        {/* Fallback Icon */}
                        <div className={`absolute inset-0 flex items-center justify-center pointer-events-none ${member.image ? 'hidden' : ''}`}>
                             <div className="w-40 h-40 md:w-44 md:h-44 rounded-full bg-white/5 flex items-center justify-center border-2 border-white/10">
                                <Users size={48} className="opacity-50 text-white" />
                             </div>
                        </div>
                      </div>

                      {/* Name */}
                      <h3 className="text-2xl md:text-3xl font-black text-white mb-3 tracking-tight leading-none drop-shadow-md">
                        {member.name}
                      </h3>
                      
                      {/* Role Pill */}
                      <div className="mb-6">
                         <span className="inline-block px-6 py-2.5 rounded-full bg-white/15 border border-white/10 text-pink-100 text-[10px] md:text-xs font-black uppercase tracking-[0.2em] shadow-sm backdrop-blur-md group-hover:bg-white/25 transition-colors">
                            {member.role === category || member.role === formatCategoryTitle(category) ? member.role : member.role.replace('Chief of ', '').replace('Executive of ', '')}
                         </span>
                      </div>

                      {/* Department Info - Subtle */}
                       {(member.department || member.session) && (
                         <p className="text-white/50 text-[10px] font-bold uppercase tracking-wider mb-6">
                            {member.department} {member.session ? `• ${member.session}` : ''}
                         </p>
                      )}

                      {/* Social Media Circular Buttons */}
                      <div className="flex gap-4 justify-center mt-auto">
                        {member.facebook && (
                          <a href={member.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#1877F2] hover:text-white text-white/70 transition-all duration-300 hover:scale-110 shadow-sm border border-white/5" title="Facebook">
                            <Facebook size={18} />
                          </a>
                        )}
                        {member.linkedin && (
                          <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#0A66C2] hover:text-white text-white/70 transition-all duration-300 hover:scale-110 shadow-sm border border-white/5" title="LinkedIn">
                            <Linkedin size={18} />
                          </a>
                        )}
                        {member.website && (
                          <a href={member.website} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#E4007C] hover:text-white text-white/70 transition-all duration-300 hover:scale-110 shadow-sm border border-white/5" title="Website">
                            <Globe size={18} />
                          </a>
                        )}
                        {member.email && (
                           <a href={`mailto:${member.email}`} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 hover:text-white text-white/70 transition-all duration-300 hover:scale-110 shadow-sm border border-white/5" title="Email">
                            <Mail size={18} />
                          </a>
                        )}
                        {member.phone && (
                           <a href={`tel:${member.phone}`} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-500 hover:text-white text-white/70 transition-all duration-300 hover:scale-110 shadow-sm border border-white/5" title="Call">
                            <Phone size={18} />
                          </a>
                        )}
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Team;
