
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useContent } from '../contexts/ContentContext';
import { Calendar, Clock, MapPin, ArrowLeft, Info, ExternalLink, Share2 } from 'lucide-react';

const EventDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { content } = useContent();
  const events = content.events || [];
  
  const eventIndex = parseInt(id || '', 10);
  const event = events[eventIndex];

  if (!event) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 pt-20">
        <h2 className="text-3xl font-black text-white mb-4">Event Not Found</h2>
        <Link to="/events" className="text-white underline font-bold hover:text-pink-200 transition-colors">Back to Events</Link>
      </div>
    );
  }

  const isPast = event.status === 'Past';
  const isOngoing = event.status === 'Ongoing';

  return (
    <div className="min-h-screen pb-20">
       {/* Hero Image */}
       <div className="relative h-[50vh] w-full overflow-hidden">
          {event.image ? (
            <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#E4007C] to-[#7A1CAC] flex items-center justify-center">
               <Calendar size={100} className="text-white/20" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
          
          <div className="absolute top-24 left-4 sm:left-8 z-20">
             <Link to="/events" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold hover:bg-white/20 transition-all">
                <ArrowLeft size={16} /> Back to Events
             </Link>
          </div>

          <div className="absolute bottom-0 left-0 w-full p-4 sm:p-12 z-20">
             <div className="max-w-5xl mx-auto">
                 <div className="flex flex-wrap gap-4 mb-6">
                    <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${
                      isPast ? 'bg-gray-500 text-white' : 
                      isOngoing ? 'bg-green-600 text-white' : 
                      'bg-[#E4007C] text-white'
                    }`}>
                       {event.status || 'Upcoming'}
                    </span>
                    {event.isFeatured && (
                      <span className="px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest bg-yellow-400 text-black">
                        Featured
                      </span>
                    )}
                 </div>
                 <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-4 drop-shadow-lg">
                    {event.title}
                 </h1>
                 <div className="flex flex-wrap items-center gap-6 text-white/90 font-medium text-lg">
                    <div className="flex items-center gap-2">
                       <Calendar className="text-[#E4007C]" /> {event.date}
                    </div>
                    {event.time && (
                      <div className="flex items-center gap-2">
                         <Clock className="text-[#7A1CAC]" /> {event.time}
                      </div>
                    )}
                    {event.location && (
                      <div className="flex items-center gap-2">
                         <MapPin className="text-blue-400" /> {event.location}
                      </div>
                    )}
                 </div>
             </div>
          </div>
       </div>

       {/* Content */}
       <div className="max-w-5xl mx-auto px-4 sm:px-8 py-12 -mt-10 relative z-30">
          <div className="bg-white/95 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-white/50 text-gray-800 animate-fade-in">
             
             <div className="flex flex-col md:flex-row gap-12">
                <div className="flex-1">
                   <h2 className="text-2xl font-black mb-6 flex items-center gap-3 text-gray-900">
                      <Info className="text-[#E4007C]" /> About This Event
                   </h2>
                   <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed whitespace-pre-wrap">
                      {event.description || "No detailed description available."}
                   </div>
                </div>

                <div className="md:w-80 space-y-6 flex-shrink-0">
                    <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 sticky top-24">
                       <h3 className="font-bold text-gray-900 mb-4 text-lg">Event Actions</h3>
                       {event.link && !isPast ? (
                         <a 
                           href={event.link} 
                           target="_blank" 
                           rel="noopener noreferrer"
                           className="w-full py-4 bg-[#E4007C] text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#c9006b] transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 mb-4"
                         >
                           Register Now <ExternalLink size={18} />
                         </a>
                       ) : (
                         <button disabled className="w-full py-4 bg-gray-200 text-gray-400 rounded-xl font-bold flex items-center justify-center gap-2 cursor-not-allowed mb-4">
                           {isPast ? 'Event Ended' : 'No Registration Link'}
                         </button>
                       )}
                       
                       <button 
                         onClick={() => {
                           navigator.clipboard.writeText(window.location.href);
                           alert('Link copied to clipboard!');
                         }}
                         className="w-full py-3 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-bold flex items-center justify-center gap-2 hover:border-gray-300 hover:bg-gray-100 transition-all"
                       >
                         <Share2 size={18} /> Share Event
                       </button>
                    </div>
                </div>
             </div>

          </div>
       </div>
    </div>
  );
};

export default EventDetails;
