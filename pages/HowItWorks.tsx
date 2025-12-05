
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Rocket, 
  Globe, 
  Users, 
  Trophy, 
  Lightbulb, 
  Calendar, 
  ArrowRight, 
  Target, 
  Award, 
  HelpCircle,
  MapPin,
  Briefcase
} from 'lucide-react';

const HowItWorks: React.FC = () => {
  return (
    <div className="min-h-screen font-sans pb-20">
      
      {/* 1. HERO SECTION */}
      <div className="relative pt-24 pb-20 px-4 text-center overflow-hidden">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-8 shadow-2xl ring-1 ring-white/10 animate-fade-in">
             <Rocket size={18} className="text-[#E4007C]" />
             <span className="text-xs font-black tracking-widest uppercase text-white shadow-black drop-shadow-md">The Road to $1M</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight drop-shadow-xl leading-tight animate-fade-in">
            How It Works
          </h1>
          <p className="text-xl md:text-2xl text-pink-100 max-w-3xl mx-auto font-medium leading-relaxed drop-shadow-md mb-10 animate-fade-in">
            Your step-by-step journey from a student at <span className="text-white underline decoration-[#E4007C] decoration-4 underline-offset-4">Rajshahi University</span> to the global stage.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-5 animate-fade-in">
            <Link 
              to="/register" 
              className="px-10 py-4 rounded-xl bg-white text-[#E4007C] font-black text-lg shadow-xl hover:shadow-2xl hover:bg-gray-50 hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              Register Your Team <ArrowRight size={20} />
            </Link>
            <a 
              href="#journey" 
              className="px-10 py-4 rounded-xl bg-transparent text-white border-2 border-white/30 font-bold text-lg hover:bg-white/10 hover:border-white transition-all shadow-md flex items-center justify-center"
            >
              Learn the Process
            </a>
          </div>
        </div>
      </div>

      {/* 2. OVERVIEW SECTION (Macro Stages) */}
      <div className="max-w-7xl mx-auto px-4 mb-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
           {[
             { title: "On Campus", desc: "Win at University of Rajshahi", icon: MapPin, color: "bg-[#E4007C]" },
             { title: "Regional Summit", desc: "Compete against Asia's best", icon: Globe, color: "bg-[#7A1CAC]" },
             { title: "Accelerator", desc: "Refine your business in London", icon: Rocket, color: "bg-black" },
             { title: "Global Finals", desc: "Pitch for $1,000,000 USD", icon: Trophy, color: "bg-yellow-500" },
           ].map((stage, i) => (
             <div key={i} className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl text-center hover:bg-white/20 transition-all group">
                <div className={`w-16 h-16 ${stage.color} rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg transform rotate-3 group-hover:rotate-0 transition-all`}>
                   <stage.icon className="text-white w-8 h-8" />
                </div>
                <h3 className="text-xl font-black text-white mb-2">{stage.title}</h3>
                <p className="text-white/70 text-sm font-medium">{stage.desc}</p>
             </div>
           ))}
        </div>
      </div>

      {/* 3. STEP-BY-STEP TIMELINE */}
      <div id="journey" className="max-w-5xl mx-auto px-4 py-10 relative z-10 mb-24">
         <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">Your Journey Starts Here</h2>
            <div className="h-1.5 w-20 bg-white/30 mx-auto rounded-full"></div>
         </div>

         <div className="space-y-4">
            {[
              { step: 1, title: "Form Your Team", desc: "Gather 2-3 students from RU. Mix majors for better skills.", icon: Users },
              { step: 2, title: "Register Online", desc: "Submit your team details through our portal before the deadline.", icon: Briefcase },
              { step: 3, title: "Workshops & Mentoring", desc: "Attend campus sessions to refine your problem statement and solution.", icon: Lightbulb },
              { step: 4, title: "Campus Finals", desc: "Pitch your idea to judges at Rajshahi University.", icon: Award },
              { step: 5, title: "Regional Summits", desc: "Winners advance to compete in cities like Dhaka, Bangkok, or Nairobi.", icon: Globe },
              { step: 6, title: "Global Accelerator", desc: "Top teams spend 6 weeks being mentored by world-class experts.", icon: Rocket },
              { step: 7, title: "Global Finals", desc: "The top 6 teams pitch at the UN/London for the $1M prize.", icon: Trophy },
            ].map((item, idx) => (
               <div key={idx} className="flex group">
                  {/* Timeline Line */}
                  <div className="flex flex-col items-center mr-8">
                     <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-lg shadow-lg z-10 transition-colors ${
                        idx % 2 === 0 ? 'bg-white text-[#E4007C]' : 'bg-[#E4007C] text-white'
                     }`}>
                        {item.step}
                     </div>
                     {idx !== 6 && <div className="h-full w-1 bg-white/20 group-hover:bg-white/40 transition-colors my-2 rounded-full"></div>}
                  </div>
                  
                  {/* Content Card */}
                  <div className="pb-12 flex-1">
                     <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-all flex items-start gap-6 shadow-sm hover:translate-x-2">
                        <div className="hidden sm:flex h-12 w-12 bg-white/10 rounded-xl items-center justify-center flex-shrink-0">
                           <item.icon className="text-pink-200 w-6 h-6" />
                        </div>
                        <div>
                           <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                           <p className="text-white/70 leading-relaxed">{item.desc}</p>
                        </div>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </div>

      {/* 4. CAMPUS ROUND DETAIL */}
      <section className="max-w-7xl mx-auto px-4 mb-24">
         <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row">
            <div className="md:w-1/2 bg-gray-100 relative min-h-[400px]">
               <img 
                 src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=1000" 
                 alt="Students at Campus" 
                 className="absolute inset-0 w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-r from-[#E4007C]/80 to-transparent mix-blend-multiply"></div>
               <div className="absolute bottom-8 left-8 text-white z-10">
                  <span className="bg-white text-[#E4007C] text-xs font-black px-3 py-1 rounded-md uppercase tracking-widest mb-2 inline-block">Phase 1</span>
                  <h3 className="text-3xl font-black">On Campus</h3>
               </div>
            </div>
            <div className="md:w-1/2 p-10 md:p-16 flex flex-col justify-center">
               <h3 className="text-3xl font-black text-gray-900 mb-6">The RU Campus Round</h3>
               <p className="text-gray-600 mb-6 leading-relaxed font-medium">
                  The Hult Prize On Campus program allows student leaders at Rajshahi University to organize their own local competition. This is the first phase of the global competition.
               </p>
               <ul className="space-y-4 mb-8">
                  {[
                    "Form a team of 2-3 current RU students",
                    "Choose a social issue aligned with this year's theme",
                    "Pitch your solution to industry judges",
                    "Winning team fast-tracks to the Regional Summit"
                  ].map((pt, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700 font-medium">
                       <CheckCircleIcon className="w-5 h-5 text-[#E4007C] flex-shrink-0 mt-0.5" />
                       {pt}
                    </li>
                  ))}
               </ul>
            </div>
         </div>
      </section>

      {/* 5. REGIONAL SUMMIT */}
      <section className="max-w-7xl mx-auto px-4 mb-24">
         <div className="bg-gradient-to-br from-[#2D1B4E] to-[#1a1030] rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row-reverse border border-white/10">
            <div className="md:w-1/2 bg-gray-900 relative min-h-[400px]">
               <img 
                 src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=1000" 
                 alt="Regional Summit" 
                 className="absolute inset-0 w-full h-full object-cover opacity-80"
               />
               <div className="absolute inset-0 bg-gradient-to-l from-[#7A1CAC]/80 to-transparent mix-blend-color"></div>
                <div className="absolute bottom-8 left-8 text-white z-10">
                  <span className="bg-[#7A1CAC] text-white text-xs font-black px-3 py-1 rounded-md uppercase tracking-widest mb-2 inline-block">Phase 2</span>
                  <h3 className="text-3xl font-black">Regional Summits</h3>
               </div>
            </div>
            <div className="md:w-1/2 p-10 md:p-16 flex flex-col justify-center text-white">
               <h3 className="text-3xl font-black mb-6">Going Global</h3>
               <p className="text-white/80 mb-6 leading-relaxed font-medium">
                  Winners from the Rajshahi University campus round advance to one of the Regional Summits. These are hosted in major cities like Dhaka, Bangkok, Nairobi, and more.
               </p>
               <p className="text-white/80 leading-relaxed font-medium">
                  Here, you will pitch against top student teams from other universities across the region. It's an opportunity to network, learn, and showcase Bangladesh on an international platform.
               </p>
            </div>
         </div>
      </section>

      {/* 6. ACCELERATOR & FINALS GRID */}
      <section className="max-w-7xl mx-auto px-4 mb-24 grid md:grid-cols-2 gap-8">
         {/* Accelerator */}
         <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-[2.5rem] hover:-translate-y-2 transition-transform">
             <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mb-8 shadow-xl">
                <Rocket className="text-white w-8 h-8" />
             </div>
             <h3 className="text-3xl font-black text-white mb-4">Global Accelerator</h3>
             <p className="text-white/70 leading-relaxed mb-6">
                A world-class 6-week program where the top startups from around the world converge. Teams receive mentorship, business training, and opportunities to pilot their ideas.
             </p>
             <div className="flex gap-2 text-sm font-bold text-white/50 uppercase tracking-widest">
                <span>London</span> • <span>Boston</span> • <span>Ashridge</span>
             </div>
         </div>

         {/* Finals */}
         <div className="bg-gradient-to-br from-yellow-500 to-orange-500 p-10 rounded-[2.5rem] shadow-2xl text-white hover:-translate-y-2 transition-transform">
             <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-8 shadow-inner">
                <Trophy className="text-white w-8 h-8" />
             </div>
             <h3 className="text-3xl font-black mb-4">Global Finals</h3>
             <p className="text-white/90 leading-relaxed mb-6 font-medium">
                The final 6 teams pitch at the United Nations Headquarters or in London to a panel of distinguished judges for the grand prize.
             </p>
             <div className="text-4xl font-black text-white mt-auto">
                $1,000,000 USD
             </div>
             <span className="text-xs font-bold uppercase tracking-widest opacity-80">Seed Capital</span>
         </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 mb-24">
         <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-white mb-4">Frequently Asked Questions</h2>
            <div className="h-1 w-20 bg-white/30 mx-auto rounded-full"></div>
         </div>

         <div className="space-y-4">
            {[
              { q: "Who can participate?", a: "Any current student at University of Rajshahi (Undergraduate, Masters, or PhD) is eligible to participate." },
              { q: "What is the team size?", a: "Teams must consist of 2 to 3 members. All members must be from Rajshahi University." },
              { q: "Do we need a fully operational startup?", a: "No. You can start with just an idea. The competition is designed to help you build and refine your business model." },
              { q: "Is there a registration fee?", a: "No, participation in the Hult Prize On-Campus program is completely free." },
              { q: "Can we change team members later?", a: "Generally, teams should stay consistent, but minor changes might be allowed before the Regional Summit with approval." },
              { q: "What is this year's theme?", a: "The theme changes every year (e.g., Redesigning Fashion, Food for Good). Check the home page or official Hult Prize website for the current Call to Action." }
            ].map((item, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                 <h4 className="text-lg font-bold text-white mb-2 flex items-start gap-3">
                   <HelpCircle className="w-5 h-5 text-[#E4007C] flex-shrink-0 mt-1" />
                   {item.q}
                 </h4>
                 <p className="text-white/70 ml-8 leading-relaxed">
                   {item.a}
                 </p>
              </div>
            ))}
         </div>
      </section>

      {/* 8. CTA SECTION */}
      <div className="max-w-5xl mx-auto px-4 text-center">
        <div className="relative overflow-hidden bg-white rounded-[3rem] p-12 md:p-20 shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">
              Ready to change the world?
            </h2>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
               The journey of a thousand miles begins with a single step. Join the movement at University of Rajshahi.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
               <Link to="/register" className="inline-block bg-[#E4007C] text-white px-10 py-4 rounded-xl font-black text-xl hover:bg-[#c9006b] hover:shadow-lg transition-all">
                  Register Now
               </Link>
               <a href="mailto:hultprize.ru2026@gmail.com" className="inline-block bg-gray-100 text-gray-900 px-10 py-4 rounded-xl font-bold text-xl hover:bg-gray-200 transition-all">
                  Contact Director
               </a>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

// Helper Icon for list
const CheckCircleIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
  </svg>
);

export default HowItWorks;
