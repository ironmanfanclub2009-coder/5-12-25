

import React from 'react';
import { useContent } from '../contexts/ContentContext';
import { Activity, Calendar, Image as ImageIcon, MapPin, Clock, User, CheckCircle } from 'lucide-react';

const Activities: React.FC = () => {
  const { content } = useContent();
  const activities = content.activities || [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 min-h-[80vh]">
      <div className="text-center mb-16 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-6 shadow-xl ring-1 ring-white/10">
           <Activity size={16} className="text-[#E4007C]" />
           <span className="text-xs font-bold tracking-widest uppercase text-white shadow-black drop-shadow-md">Daily Updates</span>
        </div>
        <h1 className="text-5xl font-black text-white mb-6 drop-shadow-md tracking-tight">Activities & Highlights</h1>
        <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed font-medium">
          Follow our journey and daily happenings at Hult Prize University of Rajshahi.
        </p>
      </div>

      {activities.length === 0 ? (
        <div className="text-center py-20 bg-white/5 backdrop-blur-lg rounded-[2rem] border border-white/10">
           <p className="text-white/60 text-lg">No activities posted yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((item: any, idx: number) => (
             <div key={idx} className="bg-white rounded-[2rem] overflow-hidden shadow-xl hover:-translate-y-2 transition-transform group animate-fade-in flex flex-col h-full border border-white/20">
                <div className="relative">
                  {item.image ? (
                     <div className="h-64 overflow-hidden relative">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                     </div>
                  ) : (
                     <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative">
                        <ImageIcon className="text-gray-300 w-16 h-16" />
                     </div>
                  )}
                  {/* Status Badge */}
                  <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide shadow-md ${
                      item.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                      item.status === 'Ongoing' ? 'bg-blue-100 text-blue-700' : 
                      'bg-white text-[#E4007C]'
                  }`}>
                      {item.status || 'Upcoming'}
                  </div>
                </div>
                
                <div className="p-8 flex-1 flex flex-col">
                   <div className="flex items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                      <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-lg border border-gray-100">
                        <Calendar size={12} /> {item.date}
                      </span>
                      {item.time && (
                        <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-lg border border-gray-100">
                           <Clock size={12} /> {item.time}
                        </span>
                      )}
                   </div>
                   
                   <h3 className="text-2xl font-black text-gray-900 mb-4 leading-tight">{item.title}</h3>
                   
                   <p className="text-gray-600 leading-relaxed font-medium mb-6 flex-1 text-sm border-b border-gray-100 pb-6">
                     {item.description}
                   </p>

                   <div className="flex flex-col gap-2 text-xs text-gray-500 font-bold uppercase tracking-wide">
                      {item.location && (
                        <div className="flex items-center gap-2">
                           <MapPin size={14} className="text-[#E4007C]" /> {item.location}
                        </div>
                      )}
                      {item.organizer && (
                        <div className="flex items-center gap-2">
                           <User size={14} className="text-[#7A1CAC]" /> {item.organizer}
                        </div>
                      )}
                   </div>
                </div>
             </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Activities;
