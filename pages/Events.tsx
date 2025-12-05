
import React from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../contexts/ContentContext';
import { Calendar, Camera, ArrowRight, MapPin, Clock, X, Info, ExternalLink, Activity } from 'lucide-react';

interface EventCardProps {
  event: any;
  index: number;
  isPast?: boolean;
  isOngoing?: boolean;
}

const EventCard: React.FC<EventCardProps> = ({ event, index, isPast = false, isOngoing = false }) => (
  <Link 
    to={`/events/${index}`}
    className={`bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 transition-all group hover:-translate-y-1 block 
      ${isPast ? 'opacity-80 hover:opacity-100 hover:bg-white/20 grayscale hover:grayscale-0' : 'hover:bg-white/15'}
      ${isOngoing ? 'ring-2 ring-green-400 shadow-[0_0_15px_rgba(74,222,128,0.3)]' : ''}
    `}
  >
       {event.image && (
         <div className="h-48 mb-6 rounded-2xl overflow-hidden relative">
            <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className={`absolute bottom-3 left-3 text-white text-xs font-bold px-3 py-1 rounded-lg shadow-sm 
               ${isPast ? 'bg-gray-600' : isOngoing ? 'bg-green-600' : 'bg-[#E4007C]'}`}>
              {isOngoing ? 'Happening Now' : event.date}
            </div>
         </div>
       )}
       {!event.image && (
         <div className="h-48 mb-6 rounded-2xl bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center border border-white/5 relative">
            <Calendar size={40} className="text-white/20" />
            <div className={`absolute bottom-3 left-3 text-white text-xs font-bold px-3 py-1 rounded-lg shadow-sm 
               ${isPast ? 'bg-gray-600' : isOngoing ? 'bg-green-600' : 'bg-[#E4007C]'}`}>
              {isOngoing ? 'Happening Now' : event.date}
            </div>
         </div>
       )}
       
       <h3 className="text-xl font-bold text-white mb-2 leading-tight">{event.title}</h3>
       
       <div className="flex items-center gap-4 text-white/60 text-xs mb-3 font-medium">
          {event.time && <span className="flex items-center gap-1"><Clock size={12} /> {event.time}</span>}
          {event.location && <span className="flex items-center gap-1"><MapPin size={12} /> {event.location}</span>}
       </div>

       <p className="text-white/70 text-sm mb-4 line-clamp-3 leading-relaxed">
         {event.shortDescription || (event.description ? (event.description.length > 100 ? event.description.substring(0, 100) + '...' : event.description) : "Click for details.")}
       </p>
       
       <span className={`inline-flex items-center gap-2 font-bold text-sm group-hover:text-white transition-colors ${isPast ? 'text-gray-400' : 'text-pink-300'}`}>
           {isPast ? 'View Details' : 'Read More'} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
       </span>
  </Link>
);

const Events: React.FC = () => {
  const { content } = useContent();
  const events = content.events || [];
  const photoContest = content.photographyContest || {};

  // Attach original index to keep links correct after filtering
  const eventsWithIndex = events.map((e: any, i: number) => ({ ...e, originalIndex: i }));

  // Filter events
  const featuredEvents = eventsWithIndex.filter((e: any) => e.isFeatured === true);
  // Ongoing events (Explicitly marked as 'Ongoing')
  const ongoingEvents = eventsWithIndex.filter((e: any) => e.status === 'Ongoing' && e.isFeatured !== true);
  // Upcoming events (Default or Explicit 'Upcoming') - exclude Featured and Ongoing
  const upcomingEvents = eventsWithIndex.filter((e: any) => 
    (e.status === 'Upcoming' || !e.status) && e.isFeatured !== true
  );
  // Past events
  const pastEvents = eventsWithIndex.filter((e: any) => e.status === 'Past' && e.isFeatured !== true);

  return (
    <div className="min-h-[80vh] space-y-20 pb-20">
      
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 pt-16 text-center animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-6 shadow-xl ring-1 ring-white/10">
           <Calendar size={16} className="text-[#E4007C]" />
           <span className="text-xs font-bold tracking-widest uppercase text-white shadow-black drop-shadow-md">Campus Activities</span>
        </div>
        <h1 className="text-5xl font-black text-white mb-6 drop-shadow-md tracking-tight">Events & Competitions</h1>
        <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed font-medium">
          Participate in workshops, competitions, and sessions designed to spark your creativity and entrepreneurial spirit.
        </p>
      </div>

      {/* FEATURED EVENTS SECTION (Full Width Breakout) */}
      {featuredEvents.length > 0 && (
        <section className="space-y-8 animate-fade-in w-full px-4 lg:px-8">
           <div className="max-w-7xl mx-auto flex items-center gap-4">
              <div className="h-px flex-1 bg-white/20"></div>
              <h2 className="text-2xl font-black text-white uppercase tracking-widest">Featured Events</h2>
              <div className="h-px flex-1 bg-white/20"></div>
           </div>
           
           <div className="flex flex-col gap-12 max-w-[1600px] mx-auto">
              {featuredEvents.map((event: any) => (
                 <Link to={`/events/${event.originalIndex}`} key={event.originalIndex} className="bg-white rounded-[2rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row group w-full hover:shadow-3xl transition-all border border-white/10 h-auto min-h-[500px]">
                    <div className="lg:w-7/12 relative overflow-hidden h-64 lg:h-auto">
                       {event.image ? (
                         <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                       ) : (
                         <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                            <Calendar size={64} className="text-gray-300" />
                         </div>
                       )}
                       <div className="absolute top-6 left-6 bg-[#E4007C] text-white px-4 py-1.5 rounded-lg text-sm font-black uppercase tracking-wider shadow-lg">
                          Featured Event
                       </div>
                    </div>
                    <div className="lg:w-5/12 p-8 lg:p-16 flex flex-col justify-center bg-white relative">
                       <div className="flex items-center gap-6 text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 border-b border-gray-100 pb-4">
                          <span className="flex items-center gap-2 text-[#E4007C]"><Calendar size={16} /> {event.date}</span>
                          {event.time && <span className="flex items-center gap-2"><Clock size={16} /> {event.time}</span>}
                       </div>
                       <h3 className="text-3xl lg:text-4xl font-black text-gray-900 mb-6 leading-tight group-hover:text-[#E4007C] transition-colors">{event.title}</h3>
                       <p className="text-gray-600 mb-8 leading-relaxed font-medium text-lg">
                          {event.shortDescription || event.description}
                       </p>
                       <span 
                         className="self-start px-8 py-4 rounded-xl bg-gray-900 text-white font-bold text-sm group-hover:bg-[#E4007C] transition-colors shadow-lg flex items-center gap-2"
                       >
                          View Full Details <ArrowRight size={16} />
                       </span>
                    </div>
                 </Link>
              ))}
           </div>
        </section>
      )}

      {/* SPECIAL: HULT FRAME FEST (Featured Contest) */}
      {photoContest.isVisible !== false && (
        <section className="max-w-7xl mx-auto px-4">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-purple-900/50 to-black/50 backdrop-blur-xl border border-white/20 shadow-2xl animate-fade-in">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[#E4007C]/10 blur-[100px]"></div>
            <div className="grid md:grid-cols-2 gap-10 p-10 md:p-16 relative z-10">
              <div className="space-y-6">
                 <div className="inline-block px-4 py-1 bg-yellow-400 text-black font-black text-xs uppercase tracking-widest rounded-full">
                   Featured Contest
                 </div>
                 <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
                   {photoContest.title || "HULT FRAME FEST 2025–2026"}
                 </h2>
                 
                 <p className="text-white/80 leading-relaxed text-lg">
                   {photoContest.description || "Capture how a single frame can narrate inspiration, emotion, impact, and change. Let your photographs speak louder than words!"}
                 </p>
                 
                 <div className="flex flex-col gap-3 text-white/70 font-medium">
                   <div className="flex items-center gap-3">
                     <Clock className="w-5 h-5 text-[#E4007C]" /> 
                     <span>Deadline: <strong className="text-white">{photoContest.deadline || "04.12.2025"}</strong></span>
                   </div>
                   <div className="flex items-center gap-3">
                     <Camera className="w-5 h-5 text-[#7A1CAC]" /> 
                     <span>Segments: <strong>Mobile & Camera</strong></span>
                   </div>
                 </div>

                 <div className="pt-6">
                   <Link 
                     to="/events/register" 
                     className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#E4007C] rounded-xl font-black text-lg hover:bg-gray-100 hover:scale-105 transition-all shadow-lg"
                   >
                     Submit Your Entry <ArrowRight size={20} />
                   </Link>
                 </div>
              </div>
              
              <div className="flex items-center justify-center">
                 <div className="relative w-full aspect-video md:aspect-square bg-gradient-to-tr from-white/10 to-transparent rounded-3xl border border-white/10 flex items-center justify-center overflow-hidden group">
                    {/* Contest Image Logic */}
                    {photoContest.image ? (
                       <img 
                         src={photoContest.image} 
                         alt="Contest Banner" 
                         className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                       />
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-[#E4007C]/20 mix-blend-overlay"></div>
                        <Camera size={80} className="text-white/20 group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute bottom-6 left-6 right-6">
                          <div className="bg-black/40 backdrop-blur-md p-4 rounded-xl border border-white/10">
                              <p className="text-white font-bold text-center">"Visual storytelling and creative brilliance"</p>
                          </div>
                        </div>
                      </>
                    )}
                 </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Ongoing Events List */}
      {ongoingEvents.length > 0 && (
        <section className="space-y-8 animate-fade-in max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
             <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <h2 className="text-3xl font-black text-white">Ongoing Events</h2>
             </div>
             <div className="h-px flex-1 bg-white/20 ml-8"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ongoingEvents.map((event: any) => (
              <EventCard key={event.originalIndex} event={event} index={event.originalIndex} isOngoing={true} />
            ))}
          </div>
        </section>
      )}

      {/* Upcoming Events List */}
      <section className="space-y-8 animate-fade-in max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between">
           <h2 className="text-3xl font-black text-white">Upcoming Events</h2>
           <div className="h-px flex-1 bg-white/20 ml-8"></div>
        </div>

        {upcomingEvents.length === 0 ? (
          <div className="text-center py-16 bg-white/5 backdrop-blur-lg rounded-[2rem] border border-white/10">
            <p className="text-white/50 text-lg">No upcoming events scheduled.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event: any) => (
              <EventCard key={event.originalIndex} event={event} index={event.originalIndex} />
            ))}
          </div>
        )}
      </section>

      {/* Past Events List */}
      {pastEvents.length > 0 && (
        <section className="space-y-8 animate-fade-in opacity-90 max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
             <h2 className="text-3xl font-black text-white/60">Past Events</h2>
             <div className="h-px flex-1 bg-white/10 ml-8"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pastEvents.map((event: any) => (
              <EventCard key={event.originalIndex} event={event} index={event.originalIndex} isPast={true} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};

export default Events;
