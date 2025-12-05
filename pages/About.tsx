
import React from 'react';
import { useContent } from '../contexts/ContentContext';
import { Target, Globe } from 'lucide-react';

const About: React.FC = () => {
  const { content } = useContent();

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 space-y-24">
      
      {/* Mission & Vision */}
      <section className="text-center max-w-4xl mx-auto animate-fade-in">
        <span className="text-white/80 font-bold tracking-widest uppercase text-sm mb-4 block">Who We Are</span>
        <h1 className="text-4xl md:text-5xl font-black mb-8 text-white drop-shadow-md">Our Mission</h1>
        <p className="text-xl text-white/90 leading-relaxed mb-16 font-medium drop-shadow-sm">
          {content.about.mission}
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/10 backdrop-blur-md p-10 rounded-[2rem] text-left shadow-xl border border-white/20 hover:bg-white/20 transition-all">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#E4007C] mb-6 shadow-lg">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold mb-4 text-white">Vision</h2>
            <p className="text-white/80 leading-relaxed">
              {content.about.vision}
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-10 rounded-[2rem] text-left shadow-xl border border-white/20 hover:bg-white/20 transition-all">
             <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#7A1CAC] mb-6 shadow-lg">
              <Globe className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold mb-4 text-white">RU Campus Program</h2>
            <p className="text-white/80 leading-relaxed">
              {content.about.campusProgram}
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto bg-black/20 backdrop-blur-lg rounded-[2.5rem] p-8 md:p-12 border border-white/10">
        <h2 className="text-3xl font-black text-center mb-10 text-white">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="bg-white/95 p-6 rounded-2xl shadow-sm">
            <h3 className="font-bold text-lg mb-2 text-[#E4007C]">Who can participate?</h3>
            <p className="text-gray-700">Any current student of University of Rajshahi (Undergrad, Masters, or PhD) can participate.</p>
          </div>
          <div className="bg-white/95 p-6 rounded-2xl shadow-sm">
            <h3 className="font-bold text-lg mb-2 text-[#E4007C]">Do I need a startup idea to register?</h3>
            <p className="text-gray-700">It is recommended to have a basic idea, but you can refine it later. You need a team of 2-3 members.</p>
          </div>
          <div className="bg-white/95 p-6 rounded-2xl shadow-sm">
            <h3 className="font-bold text-lg mb-2 text-[#E4007C]">Is there a registration fee?</h3>
            <p className="text-gray-700">No, participation in the Hult Prize On-Campus program is completely free.</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;