
import React, { useState, useRef } from 'react';
import { Camera, Send, CheckCircle, AlertCircle, UploadCloud, Loader2, Image as ImageIcon, User, Mail, Phone, Briefcase, GraduationCap, Type, ExternalLink } from 'lucide-react';
import { useContent } from '../contexts/ContentContext';

export default function EventRegistration() {
  const { content, supabaseClient, isConnected } = useContent();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  // Dynamic content
  const contestInfo = content.photographyContest || {};
  const contestTitle = contestInfo.title || "HULT FRAME FEST 2025–2026";
  const googleFormLink = contestInfo.googleFormLink;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Basic validation
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        setError("Image size must be less than 5MB");
        return;
      }
      
      setSelectedFile(file);
      setImagePreview(URL.createObjectURL(file));
      setError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    if (!isConnected || !supabaseClient) {
      setError("Database connection is not active. Please try again later or use the Google Form backup.");
      setIsSubmitting(false);
      return;
    }

    if (!selectedFile) {
      setError("Please upload an image for your entry.");
      setIsSubmitting(false);
      return;
    }

    const formData = new FormData(e.currentTarget);

    try {
      // 1. Upload Image to Supabase Storage
      const fileExt = selectedFile.name.split('.').pop();
      const fileName = `entry_${Date.now()}_${Math.random().toString(36).substr(2, 9)}.${fileExt}`;
      const filePath = `${fileName}`;

      const { data: uploadData, error: uploadError } = await supabaseClient.storage
        .from('contest-uploads')
        .upload(filePath, selectedFile);

      if (uploadError) {
        if (uploadError.message.includes("Bucket not found")) {
            throw new Error("System Error: Storage bucket 'contest-uploads' missing. Contact Admin.");
        }
        throw uploadError;
      }

      // 2. Get Public URL
      const { data: { publicUrl } } = supabaseClient.storage
        .from('contest-uploads')
        .getPublicUrl(filePath);

      // 3. Insert Record into Database
      const { error: dbError } = await supabaseClient
        .from('photography_registrations')
        .insert([{
            full_name: formData.get('fullName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            department: formData.get('department'),
            session: formData.get('session'),
            segment: formData.get('segment'),
            description: formData.get('description'),
            image_url: publicUrl
        }]);

      if (dbError) throw dbError;

      setSuccess(true);
      window.scrollTo(0, 0);

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to submit entry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const InputField = ({ label, name, type = "text", placeholder, required = false, icon: Icon }: any) => (
    <div className="space-y-1.5">
      <label className="text-sm font-bold text-gray-800 flex items-center gap-1 ml-1">
        {label} {required && <span className="text-[#E4007C]">*</span>}
      </label>
      <div className="relative group">
        {Icon && (
          <div className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-pink-100 text-[#E4007C] flex items-center justify-center transition-all group-focus-within:bg-[#E4007C] group-focus-within:text-white pointer-events-none z-10 shadow-sm">
            <Icon size={16} />
          </div>
        )}
        <input 
          required={required} 
          name={name} 
          type={type} 
          placeholder={placeholder} 
          className={`w-full ${Icon ? 'pl-12' : 'pl-4'} pr-4 py-4 rounded-xl border border-white/50 bg-white/50 text-gray-900 font-medium focus:bg-white focus:border-[#E4007C] focus:ring-4 focus:ring-[#E4007C]/20 outline-none transition-all placeholder:text-gray-400 shadow-inner`} 
        />
      </div>
    </div>
  );

  if (success) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div className="bg-white/90 backdrop-blur-2xl p-12 rounded-[2rem] text-center max-w-lg w-full animate-fade-in shadow-2xl relative overflow-hidden border border-white/60">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-green-600"></div>
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner ring-8 ring-green-50">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-3xl font-black mb-4 text-gray-900 tracking-tight">Submission Received!</h2>
          <p className="text-gray-600 mb-10 leading-relaxed font-medium text-lg">
            Thank you for participating in {contestTitle}. Your entry has been recorded successfully.
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="w-full px-8 py-4 bg-gradient-to-r from-[#E4007C] to-[#7A1CAC] text-white rounded-xl font-black transition-all shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] uppercase tracking-wide"
          >
            Submit Another Entry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 px-4 sm:px-6 relative min-h-screen">
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-6 shadow-xl ring-1 ring-white/10">
            <Camera size={18} className="text-[#E4007C]" />
            <span className="text-xs font-black tracking-widest uppercase text-white shadow-black drop-shadow-md">Photography Contest</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 drop-shadow-lg leading-tight">
            Submit Your Entry
          </h1>
          <p className="text-pink-100 max-w-2xl mx-auto text-lg font-medium drop-shadow-md">
            {contestTitle}
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white/85 backdrop-blur-3xl rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-white/50 animate-fade-in relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#E4007C] via-[#A855F7] to-[#7A1CAC]"></div>

           {error && (
            <div className="mb-8 bg-red-50/90 backdrop-blur-md text-red-700 p-4 rounded-xl flex items-center gap-3 border border-red-200 shadow-md">
              <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-500" />
              <span className="font-bold text-sm">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Personal Details Section */}
            <div>
               <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
                 <User size={20} className="text-[#E4007C]" /> Photographer Details
               </h3>
               <div className="grid md:grid-cols-2 gap-6">
                 <InputField label="Full Name" name="fullName" placeholder="Your Full Name" required icon={User} />
                 <InputField label="Email Address" name="email" type="email" placeholder="you@example.com" required icon={Mail} />
                 <InputField label="Phone Number" name="phone" type="tel" placeholder="017xxxxxxxx" required icon={Phone} />
                 <InputField label="Department" name="department" placeholder="Your Department" required icon={Briefcase} />
                 <InputField label="Session / Year" name="session" placeholder="e.g. 2020-21" required icon={GraduationCap} />
               </div>
            </div>

            <div className="h-px bg-gray-200/50 my-8"></div>

            {/* Entry Details Section */}
            <div>
               <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
                 <ImageIcon size={20} className="text-[#7A1CAC]" /> Entry Details
               </h3>
               
               <div className="space-y-6">
                 {/* Segment Selection */}
                 <div className="space-y-1.5">
                    <label className="text-sm font-bold text-gray-800 flex items-center gap-1 ml-1">
                      Contest Segment <span className="text-[#E4007C]">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                       <label className="cursor-pointer">
                         <input type="radio" name="segment" value="Mobile Photography" className="peer sr-only" required />
                         <div className="p-4 rounded-xl border-2 border-gray-200 bg-white hover:bg-gray-50 peer-checked:border-[#E4007C] peer-checked:bg-pink-50 transition-all text-center">
                            <span className="font-bold text-gray-700 peer-checked:text-[#E4007C]">Mobile Photography</span>
                         </div>
                       </label>
                       <label className="cursor-pointer">
                         <input type="radio" name="segment" value="Camera Photography" className="peer sr-only" required />
                         <div className="p-4 rounded-xl border-2 border-gray-200 bg-white hover:bg-gray-50 peer-checked:border-[#7A1CAC] peer-checked:bg-purple-50 transition-all text-center">
                            <span className="font-bold text-gray-700 peer-checked:text-[#7A1CAC]">Camera Photography</span>
                         </div>
                       </label>
                    </div>
                 </div>

                 {/* Description */}
                 <div className="space-y-1.5">
                    <label className="text-sm font-bold text-gray-800 flex items-center gap-1 ml-1">
                      Caption / Story <span className="text-[#E4007C]">*</span>
                    </label>
                    <div className="relative group">
                       <div className="absolute left-2 top-4 w-8 h-8 rounded-lg bg-pink-100 text-[#E4007C] flex items-center justify-center transition-all group-focus-within:bg-[#E4007C] group-focus-within:text-white pointer-events-none z-10 shadow-sm">
                         <Type size={16} />
                       </div>
                       <textarea 
                          name="description" 
                          required 
                          placeholder="Tell us the story behind this photo..." 
                          className="w-full pl-12 pr-4 py-4 rounded-xl border border-white/50 bg-white/50 text-gray-900 font-medium focus:bg-white focus:border-[#E4007C] focus:ring-4 focus:ring-[#E4007C]/20 outline-none transition-all placeholder:text-gray-400 shadow-inner min-h-[120px]"
                       />
                    </div>
                 </div>

                 {/* Image Upload Area */}
                 <div className="space-y-1.5">
                    <label className="text-sm font-bold text-gray-800 flex items-center gap-1 ml-1">
                      Upload Photo <span className="text-[#E4007C]">*</span>
                    </label>
                    
                    <div className={`relative border-2 border-dashed rounded-2xl p-8 transition-all text-center group ${imagePreview ? 'border-[#E4007C] bg-pink-50/30' : 'border-gray-300 hover:border-[#E4007C] hover:bg-white/60 bg-white/40'}`}>
                       <input 
                         type="file" 
                         name="image" 
                         accept="image/*" 
                         onChange={handleImageChange}
                         className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                       />
                       
                       {imagePreview ? (
                         <div className="relative z-0">
                            <img src={imagePreview} alt="Preview" className="max-h-64 mx-auto rounded-lg shadow-lg" />
                            <p className="mt-4 text-xs font-bold text-[#E4007C] uppercase tracking-wide">Click to change image</p>
                         </div>
                       ) : (
                         <div className="flex flex-col items-center justify-center py-6">
                            <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                               <UploadCloud className="w-8 h-8 text-gray-400 group-hover:text-[#E4007C] transition-colors" />
                            </div>
                            <p className="text-lg font-bold text-gray-700">Click to upload or drag and drop</p>
                            <p className="text-sm text-gray-500 mt-1">SVG, PNG, JPG or WEBP (Max 5MB)</p>
                         </div>
                       )}
                    </div>
                 </div>
               </div>
            </div>

            <div className="pt-4">
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="group relative w-full py-5 rounded-2xl bg-gradient-to-r from-[#E4007C] via-[#d6006f] to-[#c9006b] text-white font-black text-xl tracking-wide shadow-2xl hover:shadow-pink-500/50 hover:-translate-y-1 active:scale-[0.98] disabled:opacity-70 disabled:hover:translate-y-0 transition-all overflow-hidden border border-white/20"
              >
                <div className="absolute inset-0 bg-white/20 group-hover:translate-x-full transition-transform duration-700 ease-in-out skew-x-12 -translate-x-full"></div>
                <span className="relative flex items-center justify-center gap-3">
                  {isSubmitting ? <><Loader2 className="animate-spin w-6 h-6" /> Processing...</> : <><Send className="w-6 h-6" /> SUBMIT ENTRY</>}
                </span>
              </button>
              
              {googleFormLink && (
                  <div className="mt-6 text-center">
                    <p className="text-sm text-gray-500 mb-2">Having trouble?</p>
                    <a href={googleFormLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-bold text-[#7A1CAC] hover:underline">
                        Use Google Form backup <ExternalLink size={12} />
                    </a>
                  </div>
              )}
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
