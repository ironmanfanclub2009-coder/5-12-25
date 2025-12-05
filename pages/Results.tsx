import React from 'react';
import { useContent } from '../contexts/ContentContext';
import { Trophy, Medal, Award, Star } from 'lucide-react';

const Results: React.FC = () => {
  const { content } = useContent();
  const results = content.results || [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 min-h-[80vh]">
      {/* Header */}
      <div className="text-center mb-16 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-6 shadow-xl ring-1 ring-white/10">
           <Trophy size={16} className="text-yellow-400" />
           <span className="text-xs font-bold tracking-widest uppercase text-white shadow-black drop-shadow-md">Competition Updates</span>
        </div>
        <h1 className="text-5xl font-black text-white mb-6 drop-shadow-md tracking-tight">Event Results</h1>
        <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed font-medium">
          Celebrating the innovators and changemakers of Hult Prize at University of Rajshahi.
        </p>
        <div className="h-1.5 w-24 bg-yellow-400 mx-auto rounded-full mt-8 shadow-[0_0_15px_rgba(250,204,21,0.5)]"></div>
      </div>

      {results.length === 0 ? (
        <div className="text-center py-24 bg-white/5 backdrop-blur-lg rounded-[2rem] border border-white/10 max-w-3xl mx-auto animate-fade-in">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full flex items-center justify-center mx-auto mb-8 ring-1 ring-white/20">
            <Trophy className="w-12 h-12 text-white/40" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Results Coming Soon</h2>
          <p className="text-white/60 text-lg max-w-md mx-auto">
            The competition is ongoing. Stay tuned for the announcement of our finalists and winners!
          </p>
        </div>
      ) : (
        <div className="space-y-16">
          {results.map((stage: any, stageIdx: number) => (
            <div key={stageIdx} className="animate-fade-in">
               <div className="flex items-center gap-4 mb-8">
                  <div className="h-px flex-grow bg-gradient-to-r from-transparent to-white/30"></div>
                  <h2 className="text-3xl font-black text-white uppercase tracking-wider drop-shadow-sm text-center px-4 py-2 border border-white/20 rounded-xl bg-white/5 backdrop-blur-sm">
                    {stage.stageTitle}
                  </h2>
                  <div className="h-px flex-grow bg-gradient-to-l from-transparent to-white/30"></div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
                  {stage.winners && stage.winners.map((team: any, teamIdx: number) => (
                    <div 
                      key={teamIdx} 
                      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] p-8 text-center shadow-xl hover:-translate-y-2 transition-transform group relative overflow-hidden flex flex-col items-center"
                    >
                      {/* Rank Badge */}
                      <div className={`absolute top-0 left-0 w-full h-2 ${
                        teamIdx === 0 ? 'bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300' :
                        teamIdx === 1 ? 'bg-gradient-to-r from-gray-300 via-gray-400 to-gray-300' :
                        teamIdx === 2 ? 'bg-gradient-to-r from-orange-300 via-orange-500 to-orange-300' :
                        'bg-gradient-to-r from-[#E4007C] to-[#7A1CAC]'
                      }`}></div>
                      
                      {/* Team Image with Fallback */}
                      {team.teamImage ? (
                        <div className="w-32 h-32 mb-6 rounded-full p-1 bg-gradient-to-br from-white/20 to-white/5 shadow-2xl relative">
                            <img 
                              src={team.teamImage} 
                              alt={team.teamName} 
                              className="w-full h-full object-cover rounded-full border-2 border-white/20"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                e.currentTarget.parentElement?.classList.add('hidden');
                                e.currentTarget.parentElement?.nextElementSibling?.classList.remove('hidden');
                              }}
                            />
                            <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-2 shadow-lg z-10">
                                {teamIdx === 0 ? <Trophy size={20} className="text-yellow-500" /> :
                                 teamIdx === 1 ? <Medal size={20} className="text-gray-400" /> :
                                 teamIdx === 2 ? <Medal size={20} className="text-orange-500" /> :
                                 <Award size={20} className="text-pink-500" />
                                }
                            </div>
                        </div>
                      ) : null}

                      {/* Fallback Icon - Visible if no image or image error */}
                      <div className={`mb-6 inline-flex p-4 rounded-full bg-gradient-to-br from-white/10 to-transparent border border-white/10 shadow-lg relative ${team.teamImage ? 'hidden' : ''}`}>
                         {teamIdx === 0 ? <Trophy className="w-10 h-10 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" /> :
                          teamIdx === 1 ? <Medal className="w-10 h-10 text-gray-300" /> :
                          teamIdx === 2 ? <Medal className="w-10 h-10 text-orange-400" /> :
                          <Award className="w-10 h-10 text-pink-400" />
                         }
                      </div>
                      
                      <div className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4 shadow-sm ${
                        teamIdx === 0 ? 'bg-yellow-500 text-white' : 
                        teamIdx === 1 ? 'bg-gray-400 text-white' :
                        teamIdx === 2 ? 'bg-orange-500 text-white' :
                        'bg-[#E4007C] text-white'
                      }`}>
                         {team.rank}
                      </div>

                      <h3 className="text-2xl font-black text-white mb-2">{team.teamName}</h3>
                      <div className="flex justify-center gap-1 mt-4">
                        {[...Array(3)].map((_, i) => (
                           <Star key={i} size={12} className="text-white/20 fill-white/20" />
                        ))}
                      </div>
                    </div>
                  ))}
               </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Results;