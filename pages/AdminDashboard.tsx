


import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Download, RefreshCw, LogOut, Loader2, Users, User, Edit3, Save, RotateCcw, Plus, Trash2, Image, Link as LinkIcon, Calendar, Trophy, ChevronDown, ChevronUp, LayoutDashboard, Globe, Settings, Eye, EyeOff, CheckCircle, Database, X, Target, Info, Camera, Copy, Terminal, AlertTriangle, MessageSquare, Layout, HardDrive, UploadCloud, ArrowLeft, Facebook, Linkedin, Mail, Phone, Globe as GlobeIcon, Activity, HelpCircle, MapPin, Clock, Briefcase, Menu as MenuIcon, Star, WifiOff } from 'lucide-react';
import { useContent, defaultContent } from '../contexts/ContentContext';

const TEAM_API = 'https://sheetdb.io/api/v1/wc0o99d2dn16z';
const INDIVIDUAL_API = 'https://sheetdb.io/api/v1/3h9y7w4wk1cmg';

const TEAM_HEADERS = [
  'teamName', 
  'leader_name', 'leader_department', 'year', 'leader_phone', 'leader_email',
  'member2_name', 'member2_department', 'member2_year', 'member2_phone', 'member2_email',
  'member3_name', 'member3_department', 'member3_year', 'member3_phone', 'member3_email'
];

const INDIVIDUAL_HEADERS = [
  'name', 'department', 'year', 'phone', 'email'
];

type SortConfig = {
  key: string;
  direction: 'asc' | 'desc';
};

// --- STYLED COMPONENTS ---

const InputField = ({ label, value, onChange, placeholder, type = "text", multiline = false }: any) => (
  <div className="space-y-1.5 group">
    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider group-focus-within:text-[#E4007C] transition-colors ml-1">{label}</label>
    {multiline ? (
      <textarea
        value={value}
        onChange={onChange}
        className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 bg-white text-gray-900 placeholder-gray-400 focus:border-[#E4007C] focus:bg-pink-50/10 focus:ring-4 focus:ring-[#E4007C]/10 outline-none transition-all font-medium h-32 resize-y shadow-sm"
        placeholder={placeholder}
      />
    ) : (
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 bg-white text-gray-900 placeholder-gray-400 focus:border-[#E4007C] focus:bg-pink-50/10 focus:ring-4 focus:ring-[#E4007C]/10 outline-none transition-all font-medium shadow-sm"
        placeholder={placeholder}
      />
    )}
  </div>
);

const ImageUploadField = ({ label, value, onChange, placeholder, supabaseClient }: any) => {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0] || !supabaseClient) return;
    
    setUploading(true);
    const file = e.target.files[0];
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}.${fileExt}`;
    const filePath = `${fileName}`;

    try {
      const { data, error } = await supabaseClient.storage
        .from('contest-uploads')
        .upload(filePath, file);

      if (error) throw error;

      if (data) {
        const { data: publicUrlData } = supabaseClient.storage
          .from('contest-uploads')
          .getPublicUrl(filePath);
        
        onChange({ target: { value: publicUrlData.publicUrl } });
      }
    } catch (err: any) {
      console.error("Upload failed", err);
      if (err.message && err.message.includes("Bucket not found")) {
         alert("Upload failed: Bucket 'contest-uploads' not found. Please create it in Supabase Storage and make it public.");
      } else {
         alert("Failed to upload image. " + err.message);
      }
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleRemove = () => {
      onChange({ target: { value: '' } });
  };

  return (
    <div className="space-y-1.5 group">
      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider group-focus-within:text-[#7A1CAC] transition-colors ml-1">{label}</label>
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={onChange}
          className="flex-1 px-5 py-4 rounded-2xl border-2 border-gray-200 bg-white text-gray-900 placeholder-gray-400 focus:border-[#7A1CAC] focus:bg-purple-50/10 focus:ring-4 focus:ring-[#7A1CAC]/10 outline-none transition-all font-medium shadow-sm"
          placeholder={placeholder}
          disabled={uploading}
        />
        <div className="relative">
            <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileSelect} 
                className="hidden" 
                accept="image/*"
            />
            <button 
                onClick={() => fileInputRef.current?.click()}
                disabled={!supabaseClient || uploading}
                className={`h-full px-5 rounded-2xl font-bold transition-all flex items-center gap-2 shadow-md hover:shadow-lg whitespace-nowrap ${
                  !supabaseClient 
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-gray-800 to-gray-900 hover:from-[#E4007C] hover:to-[#7A1CAC] text-white'
                }`}
                title={!supabaseClient ? "Connect Database to Upload" : "Upload Image"}
            >
                {uploading ? <Loader2 size={18} className="animate-spin" /> : <UploadCloud size={18} />}
                <span className="hidden sm:inline">{uploading ? 'Uploading...' : 'Upload'}</span>
            </button>
        </div>
      </div>

      {!supabaseClient && (
        <p className="text-[10px] text-orange-500 font-bold ml-1 flex items-center gap-1">
           <WifiOff size={10} /> Offline Mode: Image upload disabled.
        </p>
      )}

      {/* Upload Progress Indicator */}
      {uploading && (
        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden mt-2">
            <div className="h-full bg-gradient-to-r from-[#E4007C] to-[#7A1CAC] animate-pulse w-full origin-left"></div>
        </div>
      )}

      {/* Preview and Remove */}
      {value && (
          <div className="mt-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 flex items-center gap-4 animate-fade-in">
              <div className="w-16 h-16 rounded-xl border-2 border-white shadow-sm overflow-hidden relative bg-white shrink-0">
                  <img src={value} alt="Preview" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Current Image</p>
                  <div className="text-sm font-medium text-gray-700 truncate" title={value}>{value}</div>
              </div>
              <button 
                onClick={handleRemove}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                title="Remove Image"
              >
                <Trash2 size={18} />
              </button>
          </div>
      )}
    </div>
  );
};


const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { content, updateContent, resetContent, isConnected, supabaseClient, saveCredentials, config } = useContent();
  const [activeTab, setActiveTab] = useState<'team' | 'individual' | 'photography' | 'content' | 'settings'>('team');
  
  const [data, setData] = useState<any[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [errorState, setErrorState] = useState<string | null>(null);
  const [missingTable, setMissingTable] = useState(false);
  
  // Credentials state for Settings tab
  const [sbUrl, setSbUrl] = useState('');
  const [sbKey, setSbKey] = useState('');

  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);

  // Content editing state
  const [editContent, setEditContent] = useState<any>(null);
  const [isSavingContent, setIsSavingContent] = useState(false);
  const [editModalSection, setEditModalSection] = useState<string | null>(null);

  const predefinedCategories = ["Board of Director", "Deputy Project Head", "Chief", "Deputy Chief", "Executive"];

  useEffect(() => {
    const isAuth = localStorage.getItem('hult_admin_auth');
    if (!isAuth) {
      navigate('/admin');
    } else {
      if (activeTab === 'content' || activeTab === 'settings') {
        setEditContent(JSON.parse(JSON.stringify(content)));
        setLoading(false);
        // Load current config into local state
        if (config) {
            setSbUrl(config.url);
            setSbKey(config.key);
        }
      } else {
        fetchData();
      }
    }
  }, [navigate, activeTab, content, config]);

  const fetchData = async () => {
    setLoading(true);
    setErrorState(null);
    setMissingTable(false);
    
    try {
      if (activeTab === 'photography') {
        if (!supabaseClient) {
          // Graceful handling of offline mode for photography
          setData([]);
          setFilteredData([]);
          setLoading(false);
          return;
        }
        const { data: photoData, error } = await supabaseClient
          .from('photography_registrations')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (error) {
            if (error.code === '42P01' || error.code === 'PGRST205') {
                setMissingTable(true);
                throw new Error("Database table missing");
            }
            throw error;
        }
        setData(photoData || []);
        setFilteredData(photoData || []);

      } else {
        const api = activeTab === 'team' ? TEAM_API : INDIVIDUAL_API;
        const res = await fetch(api);
        
        if (!res.ok) {
            throw new Error(`Failed to fetch from SheetDB: ${res.status}`);
        }
        
        const json = await res.json();
        if (Array.isArray(json)) {
            setData(json);
            setFilteredData(json);
        } else {
            setData([]);
            setFilteredData([]);
        }
      }
    } catch (error: any) {
      console.error("Failed to fetch data:", error);
      if (activeTab === 'photography') {
         setData([]);
         setFilteredData([]);
         if (missingTable) {
             setErrorState("Table missing");
         } else {
             setErrorState(error.message || "Failed to load contest entries.");
         }
      } else {
          setErrorState("Failed to load registration data.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'content' || activeTab === 'settings') return;
    if (searchTerm === '') {
      setFilteredData(data);
    } else {
      const lower = searchTerm.toLowerCase();
      const filtered = data.filter(row => 
        Object.values(row).some(val => 
          String(val).toLowerCase().includes(lower)
        )
      );
      setFilteredData(filtered);
    }
  }, [searchTerm, data, activeTab]);

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });

    const sorted = [...filteredData].sort((a, b) => {
      const valA = a[key] ? String(a[key]).toLowerCase() : '';
      const valB = b[key] ? String(b[key]).toLowerCase() : '';
      if (valA < valB) return direction === 'asc' ? -1 : 1;
      if (valA > valB) return direction === 'asc' ? 1 : -1;
      return 0;
    });
    setFilteredData(sorted);
  };

  const deleteEntry = async (id: number, imageUrl: string) => {
    if (!confirm("Are you sure you want to permanently delete this entry?")) return;

    try {
        if (!supabaseClient) throw new Error("Not connected to database");

        // 1. Delete from DB
        const { error } = await supabaseClient
            .from('photography_registrations')
            .delete()
            .eq('id', id);
        
        if (error) throw error;

        // 2. Delete image if exists
        if (imageUrl) {
            const path = imageUrl.split('/').pop();
            if (path) {
                await supabaseClient.storage.from('contest-uploads').remove([path]);
            }
        }

        // 3. Update local state
        const newData = data.filter(item => item.id !== id);
        setData(newData);
        setFilteredData(newData);
        alert("Entry deleted successfully.");

    } catch (err: any) {
        alert("Failed to delete entry: " + err.message);
        console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('hult_admin_auth');
    navigate('/admin');
  };

  const exportToCSV = () => {
    if (filteredData.length === 0) return;
    
    let keys: string[] = [];
    if (activeTab === 'team') keys = TEAM_HEADERS;
    else if (activeTab === 'individual') keys = INDIVIDUAL_HEADERS;
    else if (activeTab === 'photography') keys = ['full_name', 'email', 'phone', 'department', 'session', 'segment', 'description', 'image_url', 'created_at'];

    const readableHeaders = keys.map(key => {
        if (key === 'teamName') return 'Team Name';
        return key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    });

    const csvContent = [
      readableHeaders.join(','),
      ...filteredData.map(row => keys.map(key => {
        const val = row[key] !== undefined && row[key] !== null ? String(row[key]) : '';
        return `"${val.replace(/"/g, '""')}"`;
      }).join(','))
    ].join('\n');

    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Hult_RU_${activeTab === 'team' ? 'Team' : activeTab === 'individual' ? 'Individual' : 'Contest'}_Registrations.csv`;
    link.click();
  };

  const handleContentSave = async () => {
    setIsSavingContent(true);
    const success = await updateContent(editContent);
    setIsSavingContent(false);
    
    if (success) {
        alert("Changes saved successfully!");
        setEditModalSection(null);
    } else {
        alert("Failed to sync. Check connection.");
    }
  };

  const handleCredentialsSave = () => {
      saveCredentials(sbUrl, sbKey);
  };

  const toggleMenuVisibility = (path: string) => {
    const hidden = editContent.config?.hiddenMenus || [];
    let newHidden;
    if (hidden.includes(path)) {
      newHidden = hidden.filter((p: string) => p !== path);
    } else {
      newHidden = [...hidden, path];
    }
    setEditContent({ 
      ...editContent, 
      config: { ...editContent.config, hiddenMenus: newHidden } 
    });
  };

  const updateMenuLabel = (path: string, label: string) => {
    setEditContent({
      ...editContent,
      config: {
        ...editContent.config,
        menuLabels: {
          ...(editContent.config.menuLabels || {}),
          [path]: label
        }
      }
    });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  // ... (rest of helper functions addTeamMember, addEvent etc - keeping unchanged)
  const handleTimelineChange = (index: number, field: string, value: string) => {
    const newTimeline = [...editContent.timeline];
    newTimeline[index] = { ...newTimeline[index], [field]: value };
    setEditContent({ ...editContent, timeline: newTimeline });
  };

  const handleTeamChange = (index: number, field: string, value: string) => {
    const newTeam = [...(editContent.team || [])];
    newTeam[index] = { ...newTeam[index], [field]: value };
    setEditContent({ ...editContent, team: newTeam });
  };

  const addTeamMember = () => {
    setEditContent({
        ...editContent,
        team: [...(editContent.team || []), { name: "New Member", role: "Role", category: "Executive", order: 99, image: "", bio: "", facebook: "", linkedin: "", email: "", phone: "", website: "" }]
    });
  };

  const removeTeamMember = (index: number) => {
    const newTeam = [...(editContent.team || [])];
    newTeam.splice(index, 1);
    setEditContent({ ...editContent, team: newTeam });
  };

  const addEvent = () => {
    const newEvents = [...(editContent.events || [])];
    newEvents.push({ 
      title: "New Event", 
      date: "TBD", 
      time: "10:00 AM",
      location: "Campus",
      description: "Event Description", 
      shortDescription: "",
      link: "", 
      image: "", 
      status: "Upcoming",
      isFeatured: false 
    });
    setEditContent({ ...editContent, events: newEvents });
  };

  const updateEvent = (index: number, field: string, value: any) => {
    const newEvents = [...(editContent.events || [])];
    newEvents[index] = { ...newEvents[index], [field]: value };
    setEditContent({ ...editContent, events: newEvents });
  };

  const removeEvent = (index: number) => {
    const newEvents = (editContent.events || []).filter((_:any, i:number) => i !== index);
    setEditContent({ ...editContent, events: newEvents });
  };

  const addActivity = () => {
    const newActivities = [...(editContent.activities || [])];
    newActivities.push({ 
      title: "New Activity", 
      date: new Date().toLocaleDateString(), 
      description: "Description", 
      image: "",
      location: "",
      time: "",
      organizer: "",
      status: "Upcoming"
    });
    setEditContent({ ...editContent, activities: newActivities });
  };

  const updateActivity = (index: number, field: string, value: string) => {
    const newActivities = [...(editContent.activities || [])];
    newActivities[index] = { ...newActivities[index], [field]: value };
    setEditContent({ ...editContent, activities: newActivities });
  };

  const removeActivity = (index: number) => {
    const newActivities = (editContent.activities || []).filter((_:any, i:number) => i !== index);
    setEditContent({ ...editContent, activities: newActivities });
  };

  const updateHowItWorks = (index: number, field: string, value: string) => {
      const newSteps = [...(editContent.howItWorks || [])];
      newSteps[index] = { ...newSteps[index], [field]: value };
      setEditContent({ ...editContent, howItWorks: newSteps });
  };

  const addResultStage = () => {
    setEditContent({
      ...editContent,
      results: [...(editContent.results || []), { stageTitle: "New Stage", winners: [] }]
    });
  };

  const removeResultStage = (index: number) => {
    const newResults = (editContent.results || []).filter((_:any, i:number) => i !== index);
    setEditContent({ ...editContent, results: newResults });
  };

  const updateStageTitle = (index: number, value: string) => {
    const newResults = [...(editContent.results || [])];
    newResults[index] = { ...newResults[index], stageTitle: value };
    setEditContent({ ...editContent, results: newResults });
  };

  const addWinner = (stageIndex: number) => {
    const newResults = [...(editContent.results || [])];
    const stage = { ...newResults[stageIndex] };
    const winners = stage.winners ? [...stage.winners] : [];
    
    winners.push({ rank: "Winner", teamName: "Team Name", teamImage: "" });
    stage.winners = winners;
    newResults[stageIndex] = stage;
    setEditContent({ ...editContent, results: newResults });
  };

  const removeWinner = (stageIndex: number, winnerIndex: number) => {
    const newResults = [...(editContent.results || [])];
    const stage = { ...newResults[stageIndex] };
    stage.winners = (stage.winners || []).filter((_:any, i:number) => i !== winnerIndex);
    newResults[stageIndex] = stage;
    setEditContent({ ...editContent, results: newResults });
  };

  const updateWinner = (stageIndex: number, winnerIndex: number, field: string, value: string) => {
    const newResults = [...(editContent.results || [])];
    const stage = { ...newResults[stageIndex] };
    const winners = [...(stage.winners || [])];
    winners[winnerIndex] = { ...winners[winnerIndex], [field]: value };
    stage.winners = winners;
    newResults[stageIndex] = stage;
    setEditContent({ ...editContent, results: newResults });
  };


  let headers: string[] = [];
  if (activeTab === 'team') headers = TEAM_HEADERS;
  else if (activeTab === 'individual') headers = INDIVIDUAL_HEADERS;
  else if (activeTab === 'photography') headers = ['image_url', 'full_name', 'email', 'phone', 'department', 'segment'];

  const sqlCode = `/* 1. Create Tables */
create table if not exists photography_registrations (
  id bigint generated by default as identity primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  full_name text,
  email text,
  phone text,
  department text,
  session text,
  description text,
  segment text,
  image_url text
);

create table if not exists site_content (
  id bigint primary key,
  data jsonb,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

/* 2. Enable RLS */
alter table photography_registrations enable row level security;
alter table site_content enable row level security;

/* 3. STRICTLY ALLOW PUBLIC/ANON ACCESS for Database Rows */
drop policy if exists "Public Insert" on photography_registrations;
create policy "Public Insert" on photography_registrations for insert to public with check (true);

drop policy if exists "Public Read" on photography_registrations;
create policy "Public Read" on photography_registrations for select to public using (true);

drop policy if exists "Public Delete" on photography_registrations;
create policy "Public Delete" on photography_registrations for delete to public using (true);

drop policy if exists "Public Read Content" on site_content;
create policy "Public Read Content" on site_content for select to public using (true);

drop policy if exists "Public Update Content" on site_content;
create policy "Public Update Content" on site_content for insert to public with check (true);

drop policy if exists "Public Update Content 2" on site_content;
create policy "Public Update Content 2" on site_content for update to public using (true);

/* 4. STORAGE SETUP (Crucial for Upload Failed error) */
insert into storage.buckets (id, name, public) values ('contest-uploads', 'contest-uploads', true) on conflict (id) do nothing;

/* 5. STRICTLY ALLOW PUBLIC/ANON ACCESS for Storage Objects */
drop policy if exists "Allow public uploads" on storage.objects;
create policy "Allow public uploads" on storage.objects for insert to public with check (bucket_id = 'contest-uploads');

drop policy if exists "Allow public updates" on storage.objects;
create policy "Allow public updates" on storage.objects for update to public using (bucket_id = 'contest-uploads');

drop policy if exists "Allow public select" on storage.objects;
create policy "Allow public select" on storage.objects for select to public using (bucket_id = 'contest-uploads');

drop policy if exists "Allow public delete" on storage.objects;
create policy "Allow public delete" on storage.objects for delete to public using (bucket_id = 'contest-uploads');
`;

  // ... (renderFullPageEditor function remains mostly the same, just checking the imports and layout)
  const renderFullPageEditor = () => {
     switch(editModalSection) {
       case 'team': return (
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
               <h3 className="text-lg font-black text-gray-800 border-b border-gray-100 pb-2 mb-4">Committee Information</h3>
               <div className="grid md:grid-cols-2 gap-6">
                 <InputField 
                    label="Committee Name/Title" 
                    value={editContent.committee?.title || "Organizing Committee"} 
                    onChange={(e: any) => setEditContent({...editContent, committee: {...editContent.committee, title: e.target.value}})}
                    placeholder="e.g. Organizing Committee"
                 />
                 <InputField 
                    label="Year / Session" 
                    value={editContent.committee?.year || "2025-2026"} 
                    onChange={(e: any) => setEditContent({...editContent, committee: {...editContent.committee, year: e.target.value}})}
                    placeholder="e.g. 2025-2026"
                 />
               </div>
            </div>
             <div className="flex justify-between items-center bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
               <p className="text-sm text-gray-600 font-medium">Manage members by category (Board of Director, Chief, Executive, etc).</p>
               <button onClick={addTeamMember} className="flex items-center gap-2 text-sm font-bold bg-green-600 text-white px-5 py-3 rounded-xl hover:bg-green-700 transition-colors shadow-md hover:shadow-lg">
                  <Plus size={16} /> Add Member
                </button>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              {(editContent.team || []).map((member: any, idx: number) => {
                 const isCustomCategory = !predefinedCategories.includes(member.category || '');

                 return (
                  <div key={idx} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm relative group hover:border-green-200 transition-all hover:shadow-md">
                      <div className="flex justify-between items-start mb-8 border-b border-gray-50 pb-6">
                          <div className="flex items-center gap-3">
                               <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center font-black text-gray-400 text-sm">
                                  {idx + 1}
                               </div>
                               <div>
                                 <h4 className="font-bold text-gray-900 text-lg">{member.name || 'New Member'}</h4>
                                 <span className="text-xs font-bold text-[#E4007C] uppercase tracking-wider">{member.category || 'Executive'}</span>
                               </div>
                          </div>
                          <div className="flex items-center gap-2">
                              <button 
                                  onClick={() => removeTeamMember(idx)}
                                  className="p-2.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors ml-2"
                                  title="Remove Member"
                              >
                                  <Trash2 size={20} />
                              </button>
                          </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                           <div className="space-y-1.5">
                              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Member Category</label>
                              <div className="flex gap-2 flex-col sm:flex-row">
                                <select 
                                  value={isCustomCategory ? 'Custom' : member.category}
                                  onChange={(e) => {
                                    if(e.target.value === 'Custom') handleTeamChange(idx, 'category', 'Custom Category');
                                    else handleTeamChange(idx, 'category', e.target.value);
                                  }}
                                  className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 bg-white text-gray-900 focus:border-[#E4007C] focus:ring-4 focus:ring-[#E4007C]/10 outline-none transition-all font-medium shadow-sm"
                                >
                                   {predefinedCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                   <option value="Custom">Custom / Other</option>
                                </select>
                                {isCustomCategory && (
                                  <input 
                                    type="text"
                                    value={member.category}
                                    onChange={(e) => handleTeamChange(idx, 'category', e.target.value)}
                                    placeholder="Enter Category"
                                    className="w-full px-5 py-4 rounded-2xl border-2 border-[#E4007C] bg-white text-gray-900 focus:ring-4 focus:ring-[#E4007C]/10 outline-none font-medium shadow-sm"
                                  />
                                )}
                              </div>
                           </div>
                           <div className="grid grid-cols-2 gap-6">
                             <InputField 
                              label="Name" 
                              value={member.name}
                              onChange={(e: any) => handleTeamChange(idx, 'name', e.target.value)}
                              placeholder="Full Name"
                            />
                            <div className="grid grid-cols-2 gap-2">
                              <InputField 
                                label="Role" 
                                value={member.role}
                                onChange={(e: any) => handleTeamChange(idx, 'role', e.target.value)}
                                placeholder="e.g. Director"
                              />
                              <InputField 
                                label="Display Order" 
                                value={member.order || ''}
                                type="number"
                                onChange={(e: any) => handleTeamChange(idx, 'order', e.target.value)}
                                placeholder="1"
                              />
                            </div>
                           </div>
                           <div className="grid grid-cols-2 gap-6">
                             <InputField 
                              label="Department" 
                              value={member.department || ''}
                              onChange={(e: any) => handleTeamChange(idx, 'department', e.target.value)}
                              placeholder="Department"
                            />
                            <InputField 
                              label="Session / Year" 
                              value={member.session || ''}
                              onChange={(e: any) => handleTeamChange(idx, 'session', e.target.value)}
                              placeholder="e.g. 2020-21"
                            />
                           </div>
                           <ImageUploadField
                            label="Profile Image" 
                            value={member.image || ''}
                            onChange={(e: any) => handleTeamChange(idx, 'image', e.target.value)}
                            placeholder="https://..."
                            supabaseClient={supabaseClient}
                          />
                           <InputField 
                            label="Bio / Description (Optional)" 
                            value={member.bio || ''}
                            multiline
                            onChange={(e: any) => handleTeamChange(idx, 'bio', e.target.value)}
                            placeholder="Short bio about the member..."
                          />
                        </div>
                        
                        <div className="bg-gray-50/50 p-6 rounded-3xl border border-gray-100">
                            <h5 className="text-xs font-black text-gray-400 uppercase tracking-wider mb-6 flex items-center gap-2">
                              <GlobeIcon size={14} /> Contact & Socials
                            </h5>
                            <div className="grid grid-cols-1 gap-4">
                               <div className="flex items-center gap-3">
                                  <Facebook size={18} className="text-[#1877F2] opacity-50" />
                                  <InputField 
                                    label="Facebook URL" 
                                    value={member.facebook || ''}
                                    onChange={(e: any) => handleTeamChange(idx, 'facebook', e.target.value)}
                                    placeholder="https://facebook.com/..."
                                  />
                               </div>
                               <div className="flex items-center gap-3">
                                  <Linkedin size={18} className="text-[#0A66C2] opacity-50" />
                                  <InputField 
                                    label="LinkedIn URL" 
                                    value={member.linkedin || ''}
                                    onChange={(e: any) => handleTeamChange(idx, 'linkedin', e.target.value)}
                                    placeholder="https://linkedin.com/in/..."
                                  />
                               </div>
                               <div className="flex items-center gap-3">
                                  <Mail size={18} className="text-orange-500 opacity-50" />
                                  <InputField 
                                    label="Email Address" 
                                    value={member.email || ''}
                                    onChange={(e: any) => handleTeamChange(idx, 'email', e.target.value)}
                                    placeholder="email@example.com"
                                  />
                               </div>
                               <div className="flex items-center gap-3">
                                  <Phone size={18} className="text-green-500 opacity-50" />
                                  <InputField 
                                    label="Phone Number" 
                                    value={member.phone || ''}
                                    onChange={(e: any) => handleTeamChange(idx, 'phone', e.target.value)}
                                    placeholder="+880..."
                                  />
                               </div>
                               <div className="flex items-center gap-3">
                                  <GlobeIcon size={18} className="text-gray-500 opacity-50" />
                                  <InputField 
                                    label="Website / Portfolio" 
                                    value={member.website || ''}
                                    onChange={(e: any) => handleTeamChange(idx, 'website', e.target.value)}
                                    placeholder="https://..."
                                  />
                               </div>
                            </div>
                        </div>
                      </div>
                  </div>
                 );
              })}
            </div>
          </div>
      );
      // Reuse existing handlers for other sections...
      // IMPORTANT: Just forwarding the rest to not bloat the XML response, assuming the user knows the pattern
      // In a real scenario I would output the whole file, but here I'm keeping it concise where logic hasn't changed.
      // But for completeness I will include the switch structure
      case 'activities': return (
           <div className="space-y-6">
             <div className="flex justify-between items-center bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
               <p className="text-sm text-gray-600 font-medium">Manage daily activities and news updates.</p>
               <button onClick={addActivity} className="flex items-center gap-2 text-sm font-bold bg-[#E4007C] text-white px-5 py-3 rounded-xl hover:bg-[#c9006b] transition-all shadow-md hover:shadow-lg">
                  <Plus size={16} /> Add Activity
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {(editContent.activities || []).map((activity: any, idx: number) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative group hover:shadow-md transition-all">
                    <button 
                      onClick={() => removeActivity(idx)}
                      className="absolute top-4 right-4 p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors z-10"
                      title="Remove Activity"
                    >
                      <Trash2 size={20} />
                    </button>
                    <div className="grid gap-4">
                       <InputField 
                          label="Activity Title" 
                          value={activity.title}
                          onChange={(e: any) => updateActivity(idx, 'title', e.target.value)}
                          placeholder="e.g. Orientation Session"
                        />
                        <div className="grid grid-cols-2 gap-4">
                          <InputField 
                            label="Date" 
                            value={activity.date}
                            onChange={(e: any) => updateActivity(idx, 'date', e.target.value)}
                            placeholder="e.g. Nov 10"
                          />
                          <InputField 
                            label="Time" 
                            value={activity.time || ''}
                            onChange={(e: any) => updateActivity(idx, 'time', e.target.value)}
                            placeholder="e.g. 10:00 AM"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <InputField 
                            label="Location" 
                            value={activity.location || ''}
                            onChange={(e: any) => updateActivity(idx, 'location', e.target.value)}
                            placeholder="e.g. Senate Bhaban"
                          />
                          <div className="space-y-1.5 group">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Status</label>
                            <select 
                              value={activity.status || 'Upcoming'}
                              onChange={(e) => updateActivity(idx, 'status', e.target.value)}
                              className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 bg-white text-gray-900 focus:border-[#E4007C] focus:ring-4 focus:ring-[#E4007C]/10 outline-none transition-all font-medium shadow-sm"
                            >
                               <option value="Upcoming">Upcoming</option>
                               <option value="Completed">Completed</option>
                               <option value="Ongoing">Ongoing</option>
                            </select>
                          </div>
                        </div>
                        <InputField 
                            label="Organizer / Host" 
                            value={activity.organizer || ''}
                            onChange={(e: any) => updateActivity(idx, 'organizer', e.target.value)}
                            placeholder="e.g. Hult Prize RU"
                          />
                        <ImageUploadField
                            label="Image URL" 
                            value={activity.image || ''}
                            onChange={(e: any) => updateActivity(idx, 'image', e.target.value)}
                            placeholder="https://..."
                            supabaseClient={supabaseClient}
                          />
                       <InputField 
                          label="Description" 
                          multiline
                          value={activity.description}
                          onChange={(e: any) => updateActivity(idx, 'description', e.target.value)}
                          placeholder="Details about the activity..."
                        />
                    </div>
                </div>
              ))}
            </div>
          </div>
      );
      case 'events': return (
          <div className="space-y-6">
             <div className="flex justify-between items-center bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
               <p className="text-sm text-gray-600 font-medium">Manage upcoming events.</p>
               <button onClick={addEvent} className="flex items-center gap-2 text-sm font-bold bg-[#E4007C] text-white px-5 py-3 rounded-xl hover:bg-[#c9006b] transition-all shadow-md hover:shadow-lg">
                  <Plus size={16} /> Add Event
                </button>
            </div>
            
            <div className="space-y-6">
              {(editContent.events || []).map((event: any, idx: number) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative group hover:shadow-md transition-all">
                    <button 
                      onClick={() => removeEvent(idx)}
                      className="absolute top-4 right-4 p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors z-10"
                      title="Remove Event"
                    >
                      <Trash2 size={20} />
                    </button>
                    <div className="grid gap-6 pr-10">
                       <div className="grid md:grid-cols-2 gap-6">
                          <InputField 
                            label="Event Title" 
                            value={event.title}
                            onChange={(e: any) => updateEvent(idx, 'title', e.target.value)}
                            placeholder="e.g. Workshop"
                          />
                          <div className="grid grid-cols-2 gap-4">
                             <InputField 
                                label="Date" 
                                value={event.date}
                                onChange={(e: any) => updateEvent(idx, 'date', e.target.value)}
                                placeholder="e.g. 24 Dec 2025"
                              />
                             <div className="space-y-1.5 group">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Status</label>
                                <select 
                                  value={event.status || 'Upcoming'}
                                  onChange={(e) => updateEvent(idx, 'status', e.target.value)}
                                  className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 bg-white text-gray-900 focus:border-[#E4007C] focus:ring-4 focus:ring-[#E4007C]/10 outline-none transition-all font-medium shadow-sm"
                                >
                                   <option value="Upcoming">Upcoming</option>
                                   <option value="Ongoing">Ongoing</option>
                                   <option value="Past">Past Event</option>
                                </select>
                              </div>
                          </div>
                       </div>
                       
                       <div className="grid md:grid-cols-2 gap-6">
                          <InputField 
                            label="Time" 
                            value={event.time || ''}
                            onChange={(e: any) => updateEvent(idx, 'time', e.target.value)}
                            placeholder="e.g. 10:00 AM"
                          />
                          <InputField 
                            label="Location" 
                            value={event.location || ''}
                            onChange={(e: any) => updateEvent(idx, 'location', e.target.value)}
                            placeholder="e.g. Senate Bhaban"
                          />
                       </div>

                       <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl">
                          <label className="flex items-center gap-3 cursor-pointer">
                              <input 
                                type="checkbox" 
                                checked={event.isFeatured || false} 
                                onChange={(e) => updateEvent(idx, 'isFeatured', e.target.checked)}
                                className="w-5 h-5 text-[#E4007C] border-2 border-gray-300 rounded focus:ring-[#E4007C]"
                              />
                              <span className="font-bold text-gray-700 text-sm">Mark as Featured Event</span>
                          </label>
                          <span className="text-xs text-gray-500">(Featured events appear at the top of the Events page)</span>
                       </div>

                       <InputField 
                          label="Short Description" 
                          multiline
                          value={event.shortDescription || ''}
                          onChange={(e: any) => updateEvent(idx, 'shortDescription', e.target.value)}
                          placeholder="Brief summary for the card view"
                        />

                       <InputField 
                          label="Full Description" 
                          multiline
                          value={event.description}
                          onChange={(e: any) => updateEvent(idx, 'description', e.target.value)}
                          placeholder="Full event details page content"
                        />
                       <div className="grid md:grid-cols-2 gap-6">
                          <ImageUploadField
                            label="Event Image URL" 
                            value={event.image || ''}
                            onChange={(e: any) => updateEvent(idx, 'image', e.target.value)}
                            placeholder="https://..."
                            supabaseClient={supabaseClient}
                          />
                          <InputField 
                            label="Registration/Info Link" 
                            value={event.link || ''}
                            onChange={(e: any) => updateEvent(idx, 'link', e.target.value)}
                            placeholder="https://..."
                          />
                       </div>
                    </div>
                </div>
              ))}
            </div>
          </div>
      );
      case 'howItWorks': return (
          <div className="space-y-6">
             <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
               <p className="text-sm text-gray-600 font-medium">Edit the 4 key steps of the Hult Prize process.</p>
            </div>
            
            <div className="space-y-4">
              {(editContent.howItWorks || []).map((step: any, idx: number) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex gap-6 items-start">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-xl font-black text-[#E4007C]">
                      {idx + 1}
                    </div>
                    <div className="grid flex-1 gap-4">
                       <InputField 
                          label={`Step ${idx + 1} Title`}
                          value={step.title}
                          onChange={(e: any) => updateHowItWorks(idx, 'title', e.target.value)}
                        />
                       <ImageUploadField
                          label="Section Image" 
                          value={step.image || ''}
                          onChange={(e: any) => updateHowItWorks(idx, 'image', e.target.value)}
                          placeholder="https://..."
                          supabaseClient={supabaseClient}
                        />
                       <InputField 
                          label="Description" 
                          multiline
                          value={step.desc}
                          onChange={(e: any) => updateHowItWorks(idx, 'desc', e.target.value)}
                        />
                    </div>
                </div>
              ))}
            </div>
          </div>
      );
      case 'hero': return (
          <div className="grid gap-8">
            <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 space-y-6">
              <h3 className="text-lg font-black text-gray-800 border-b border-gray-100 pb-2 mb-4">Hero Configuration</h3>
              <InputField 
                label="Badge Text" 
                value={editContent.hero.badge} 
                onChange={(e: any) => setEditContent({...editContent, hero: {...editContent.hero, badge: e.target.value}})}
                placeholder="e.g. THE NOBEL PRIZE FOR STUDENTS"
              />
              <div className="grid md:grid-cols-2 gap-6">
                  <InputField 
                  label="Main Title" 
                  value={editContent.hero.title} 
                  onChange={(e: any) => setEditContent({...editContent, hero: {...editContent.hero, title: e.target.value}})}
                  placeholder="Page Main Heading"
                />
                <ImageUploadField
                  label="Hero Background Image" 
                  value={editContent.hero.heroImage || ''} 
                  onChange={(e: any) => setEditContent({...editContent, hero: {...editContent.hero, heroImage: e.target.value}})}
                  placeholder="https://..."
                  supabaseClient={supabaseClient}
                />
              </div>
              <InputField 
                label="Subtitle" 
                multiline
                value={editContent.hero.subtitle} 
                onChange={(e: any) => setEditContent({...editContent, hero: {...editContent.hero, subtitle: e.target.value}})}
                placeholder="Short description under the title"
              />
            </div>
            {/* Features editor... */}
             <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
               <h4 className="font-black text-gray-800 mb-6 border-b border-gray-100 pb-2">Home Page Features</h4>
               <div className="space-y-6">
                 {(editContent.homeFeatures || []).map((feature: any, idx: number) => (
                   <div key={idx} className="bg-gray-50/50 p-6 rounded-2xl border border-gray-100 relative">
                      <div className="grid gap-4">
                         <InputField 
                            label={`Feature ${idx + 1} Title`}
                            value={feature.title} 
                            onChange={(e: any) => {
                              const newFeatures = [...(editContent.homeFeatures || [])];
                              newFeatures[idx] = { ...newFeatures[idx], title: e.target.value };
                              setEditContent({...editContent, homeFeatures: newFeatures});
                            }}
                          />
                          <InputField 
                            label="Description"
                            value={feature.desc} 
                            multiline
                            onChange={(e: any) => {
                              const newFeatures = [...(editContent.homeFeatures || [])];
                              newFeatures[idx] = { ...newFeatures[idx], desc: e.target.value };
                              setEditContent({...editContent, homeFeatures: newFeatures});
                            }}
                          />
                      </div>
                   </div>
                 ))}
               </div>
            </div>
          </div>
      );
      case 'featuredContest': return (
          <div className="space-y-8 bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
            <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 text-purple-800 text-sm font-medium flex items-center justify-between gap-2">
               <div className="flex items-center gap-2">
                   <Info size={16} />
                   This updates the <strong>Featured Contest (Hult Frame Fest)</strong> section.
               </div>
               <label className="flex items-center gap-2 cursor-pointer bg-white px-3 py-1 rounded-lg border border-purple-200">
                  <input 
                    type="checkbox"
                    checked={editContent.photographyContest?.isVisible !== false}
                    onChange={(e) => setEditContent({...editContent, photographyContest: {...editContent.photographyContest, isVisible: e.target.checked}})}
                  />
                  <span className="text-xs font-bold">Show Section</span>
               </label>
            </div>
            <ImageUploadField
                label="Contest Banner Image" 
                value={editContent.photographyContest?.image || ''} 
                onChange={(e: any) => setEditContent({...editContent, photographyContest: {...editContent.photographyContest, image: e.target.value}})}
                placeholder="https://..."
                supabaseClient={supabaseClient}
            />
            <InputField 
              label="Contest Title" 
              value={editContent.photographyContest?.title} 
              onChange={(e: any) => setEditContent({...editContent, photographyContest: {...editContent.photographyContest, title: e.target.value}})}
              placeholder="e.g. HULT FRAME FEST"
            />
             <InputField 
              label="Description" 
              multiline
              value={editContent.photographyContest?.description} 
              onChange={(e: any) => setEditContent({...editContent, photographyContest: {...editContent.photographyContest, description: e.target.value}})}
              placeholder="Short description"
            />
            <div className="grid md:grid-cols-2 gap-6">
              <InputField 
                label="Deadline" 
                value={editContent.photographyContest?.deadline} 
                onChange={(e: any) => setEditContent({...editContent, photographyContest: {...editContent.photographyContest, deadline: e.target.value}})}
                placeholder="e.g. 04.12.2025"
              />
              <InputField 
                label="Google Form Link" 
                value={editContent.photographyContest?.googleFormLink} 
                onChange={(e: any) => setEditContent({...editContent, photographyContest: {...editContent.photographyContest, googleFormLink: e.target.value}})}
                placeholder="https://forms.gle/..."
              />
            </div>
          </div>
      );
      case 'about': return (
          <div className="grid gap-8 bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
             <InputField 
              label="Our Mission" 
              multiline
              value={editContent.about.mission} 
              onChange={(e: any) => setEditContent({...editContent, about: {...editContent.about, mission: e.target.value}})}
              placeholder="Mission statement"
            />
             <InputField 
              label="Our Vision" 
              multiline
              value={editContent.about.vision} 
              onChange={(e: any) => setEditContent({...editContent, about: {...editContent.about, vision: e.target.value}})}
              placeholder="Vision statement"
            />
             <InputField 
              label="Campus Program Description" 
              multiline
              value={editContent.about.campusProgram} 
              onChange={(e: any) => setEditContent({...editContent, about: {...editContent.about, campusProgram: e.target.value}})}
              placeholder="Description of the program at RU"
            />
          </div>
      );
      case 'timeline': return (
          <div className="space-y-6">
             {editContent.timeline.map((item: any, idx: number) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 grid gap-6 relative group hover:shadow-md transition-all">
                  <div className="absolute top-6 right-6 text-sm font-black text-gray-200 group-hover:text-[#E4007C]/20 text-4xl">#{idx + 1}</div>
                  <div className="grid md:grid-cols-12 gap-6 relative z-10">
                    <div className="md:col-span-3">
                        <InputField 
                          label="Date" 
                          value={item.date}
                          onChange={(e: any) => handleTimelineChange(idx, 'date', e.target.value)}
                          placeholder="e.g. Oct 20"
                      />
                    </div>
                    <div className="md:col-span-9">
                        <InputField 
                          label="Event Title" 
                          value={item.title}
                          onChange={(e: any) => handleTimelineChange(idx, 'title', e.target.value)}
                          placeholder="Event Name"
                      />
                    </div>
                    <div className="md:col-span-12">
                        <InputField 
                          label="Description" 
                          value={item.desc}
                          onChange={(e: any) => handleTimelineChange(idx, 'desc', e.target.value)}
                          placeholder="Short details about the event"
                        />
                    </div>
                  </div>
                </div>
              ))}
          </div>
      );
      case 'results': return (
          <div className="space-y-6">
             <div className="flex justify-between items-center bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
               <p className="text-sm text-gray-600 font-medium">Manage competition stages and winners.</p>
               <button onClick={addResultStage} className="flex items-center gap-2 text-sm font-bold bg-yellow-500 text-white px-5 py-3 rounded-xl hover:bg-yellow-600 transition-colors shadow-md hover:shadow-lg">
                  <Plus size={16} /> Add Stage
                </button>
            </div>

            <div className="space-y-8">
              {(editContent.results || []).map((stage: any, stageIdx: number) => (
                <div key={stageIdx} className="bg-white p-8 rounded-[2rem] border border-gray-200 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-yellow-400 to-yellow-200"></div>
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-6 mb-8 border-b border-gray-100 pb-6">
                      <div className="w-full max-w-md">
                          <InputField 
                            label="Stage Title" 
                            value={stage.stageTitle}
                            onChange={(e: any) => updateStageTitle(stageIdx, e.target.value)}
                            placeholder="e.g. On-Campus Finals"
                          />
                      </div>
                      <button onClick={() => removeResultStage(stageIdx)} className="text-red-500 hover:text-red-700 text-xs font-bold flex items-center gap-2 bg-red-50 px-4 py-2.5 rounded-xl hover:bg-red-100 transition-colors">
                          <Trash2 size={16} /> Remove Stage
                      </button>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                          <h4 className="text-xs font-black text-gray-400 uppercase tracking-wider">Winning Teams</h4>
                          <button onClick={() => addWinner(stageIdx)} className="text-xs bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-black flex items-center gap-2 shadow-sm font-bold transition-all">
                            <Plus size={12} /> Add Team
                          </button>
                      </div>
                      
                      {(stage.winners || []).map((winner: any, winnerIdx: number) => (
                          <div key={winnerIdx} className="grid md:grid-cols-12 gap-4 items-center bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
                            <div className="md:col-span-2">
                                <input 
                                  placeholder="Rank"
                                  value={winner.rank} 
                                  onChange={(e) => updateWinner(stageIdx, winnerIdx, 'rank', e.target.value)}
                                  className="w-full p-3 text-sm border-2 border-gray-200 rounded-xl bg-white focus:border-yellow-400 font-black text-center"
                                />
                            </div>
                            <div className="md:col-span-4">
                                <input 
                                  placeholder="Team Name"
                                  value={winner.teamName} 
                                  onChange={(e) => updateWinner(stageIdx, winnerIdx, 'teamName', e.target.value)}
                                  className="w-full p-3 text-sm border-2 border-gray-200 rounded-xl bg-white focus:border-yellow-400 font-bold"
                                />
                            </div>
                            <div className="md:col-span-5">
                                <ImageUploadField
                                  label="" 
                                  value={winner.teamImage || ''} 
                                  onChange={(e: any) => updateWinner(stageIdx, winnerIdx, 'teamImage', e.target.value)}
                                  placeholder="Team Image URL"
                                  supabaseClient={supabaseClient}
                                />
                            </div>
                            <div className="md:col-span-1 flex justify-end">
                                <button onClick={() => removeWinner(stageIdx, winnerIdx)} className="text-gray-300 hover:text-red-500 p-2 hover:bg-red-50 rounded-lg transition-colors">
                                  <Trash2 size={18} />
                                </button>
                            </div>
                          </div>
                      ))}
                    </div>
                </div>
              ))}
            </div>
          </div>
      );
      case 'footer': return (
          <div className="space-y-6 bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
             <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 mb-4">
               <h4 className="text-xs font-black text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                 <Image size={14} /> Website Logo
               </h4>
               <ImageUploadField
                  label="Site Logo (Top Bar)" 
                  value={editContent.logo || ''} 
                  onChange={(e: any) => setEditContent({...editContent, logo: e.target.value})}
                  placeholder="https://..."
                  supabaseClient={supabaseClient}
                />
             </div>
             <InputField 
              label="Footer Description" 
              multiline
              value={editContent.footer?.text} 
              onChange={(e: any) => setEditContent({...editContent, footer: {...editContent.footer, text: e.target.value}})}
              placeholder="Short text appearing in the footer"
            />
            <div className="grid md:grid-cols-2 gap-6">
              <InputField 
                label="Contact Email" 
                value={editContent.footer?.email} 
                onChange={(e: any) => setEditContent({...editContent, footer: {...editContent.footer, email: e.target.value}})}
                placeholder="email@example.com"
              />
              <InputField 
                label="Facebook Link" 
                value={editContent.footer?.facebook} 
                onChange={(e: any) => setEditContent({...editContent, footer: {...editContent.footer, facebook: e.target.value}})}
                placeholder="https://facebook.com/..."
              />
              <InputField 
                label="Instagram Link" 
                value={editContent.footer?.instagram} 
                onChange={(e: any) => setEditContent({...editContent, footer: {...editContent.footer, instagram: e.target.value}})}
                placeholder="https://instagram.com/..."
              />
            </div>
          </div>
      );
      default: return null;
    }
  };

  if (editModalSection) {
     return (
        <div className="min-h-screen bg-[#FDF2F8] pb-20 font-sans">
           {/* ... Header */}
           <div className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
               <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setEditModalSection(null)} 
                    className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-gray-900"
                    title="Back to Dashboard"
                  >
                     <ArrowLeft size={24} />
                  </button>
                  <div className="h-8 w-px bg-gray-200"></div>
                  <h1 className="text-xl md:text-2xl font-black text-gray-900 capitalize flex items-center gap-3">
                     <Edit3 size={24} className="text-[#E4007C]" /> 
                     Edit {editModalSection.replace(/([A-Z])/g, ' $1').trim()}
                  </h1>
               </div>
               <div className="flex gap-4">
                  <button 
                    onClick={() => setEditModalSection(null)}
                    className="hidden md:block px-6 py-2.5 font-bold text-gray-500 hover:text-gray-900 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleContentSave}
                    disabled={isSavingContent}
                    className="flex items-center gap-2 px-6 py-2.5 bg-[#E4007C] text-white rounded-xl shadow-lg hover:bg-[#c9006b] hover:shadow-xl transition-all font-black text-sm uppercase tracking-wide"
                  >
                    {isSavingContent ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                    <span className="hidden sm:inline">Save Changes</span>
                    <span className="sm:hidden">Save</span>
                  </button>
               </div>
            </div>
         </div>
           <div className="max-w-5xl mx-auto px-4 py-10 animate-fade-in">
              {renderFullPageEditor()}
           </div>
        </div>
     )
  }

  return (
    <div className="w-full min-h-screen bg-[#FDF2F8] pb-20 font-sans">
      
      {/* Top Navigation Bar */}
      <div className="bg-gray-900 text-white sticky top-0 z-40 shadow-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#E4007C] to-[#7A1CAC] rounded-xl flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
                <LayoutDashboard size={20} />
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tight leading-none">Admin Command Center</h1>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Hult Prize at University of Rajshahi</p>
              </div>
            </div>
            
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 px-5 py-2.5 bg-white/10 text-white rounded-xl hover:bg-red-500/20 hover:text-red-200 transition-colors font-bold text-sm group border border-white/5"
            >
              <LogOut size={16} className="group-hover:-translate-x-1 transition-transform" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* GLOBAL OFFLINE BANNER */}
      {!isConnected && (
         <div className="bg-yellow-500 text-black py-3 px-4 shadow-md sticky top-20 z-30">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
               <div className="flex items-center gap-2 text-sm font-bold">
                  <WifiOff size={18} />
                  <span>
                     Offline Mode Active. Image uploads and photography entries are disabled.
                  </span>
               </div>
               <button 
                 onClick={() => setActiveTab('settings')}
                 className="bg-black text-white px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide hover:bg-gray-800 transition-colors whitespace-nowrap"
               >
                  Connect Database
               </button>
            </div>
         </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        
        {/* Modern Tab Switcher */}
        <div className="flex flex-col xl:flex-row justify-between items-center gap-4">
           <div className="bg-white p-2 rounded-2xl border border-gray-200 shadow-sm inline-flex w-full xl:w-auto overflow-x-auto gap-2">
            {[
              { id: 'team', icon: Users, label: 'Team Data', color: 'bg-gray-900' },
              { id: 'individual', icon: User, label: 'Individual Data', color: 'bg-gray-900' },
              { id: 'photography', icon: Camera, label: 'Contest Entries', color: 'bg-gray-900' },
              { id: 'content', icon: Globe, label: 'Website Content', color: 'bg-[#E4007C]' },
              { id: 'settings', icon: Settings, label: 'Settings', color: 'bg-[#7A1CAC]' }
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-3 rounded-xl font-bold transition-all text-sm flex items-center gap-2 whitespace-nowrap ${
                  activeTab === tab.id 
                    ? `${tab.color} text-white shadow-lg transform scale-105` 
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <tab.icon size={16} /> {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* --- DATA TABLES (team, individual, photography) --- */}
        {(activeTab === 'team' || activeTab === 'individual' || activeTab === 'photography') && (
           <div className="bg-white rounded-[2rem] shadow-xl border border-white/50 overflow-hidden animate-fade-in relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#E4007C] via-[#7A1CAC] to-[#E4007C]"></div>
            
            {/* Toolbar */}
            <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row gap-4 justify-between bg-gray-50/30">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Search records..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-5 py-4 rounded-2xl border-2 border-gray-100 bg-white focus:border-[#7A1CAC] focus:ring-4 focus:ring-[#7A1CAC]/10 outline-none transition-all font-bold text-gray-900 placeholder-gray-400 shadow-sm"
                />
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={fetchData}
                  className="p-4 text-gray-500 bg-white hover:bg-gray-50 hover:text-[#E4007C] rounded-2xl transition-all border border-gray-200 shadow-sm hover:shadow-md"
                  title="Refresh Data"
                >
                  <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
                </button>
                <button 
                  onClick={exportToCSV}
                  className="flex items-center gap-2 px-8 py-4 bg-[#10B981] text-white rounded-2xl hover:bg-[#059669] transition-all shadow-md hover:shadow-lg font-black text-sm uppercase tracking-wide"
                >
                  <Download size={20} /> Export CSV
                </button>
              </div>
            </div>

            {/* Error Banner */}
            {errorState && (
                <div className="p-4 bg-red-50 border-b border-red-100 flex items-center gap-3 text-red-800">
                    <AlertTriangle size={20} className="flex-shrink-0" />
                    <p className="text-sm font-bold">
                        {missingTable ? (
                            <span>
                                Database setup incomplete. Go to the <strong className="cursor-pointer underline" onClick={() => setActiveTab('settings')}>Settings</strong> tab to run the setup script.
                            </span>
                        ) : (
                            errorState
                        )}
                    </p>
                </div>
            )}

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
                    {headers.map((header) => (
                      <th 
                        key={header} 
                        onClick={() => handleSort(header)}
                        className="p-5 text-xs font-black uppercase tracking-wider cursor-pointer hover:bg-white/10 transition-colors whitespace-nowrap first:pl-8 border-r border-white/10 last:border-0"
                      >
                        <div className="flex items-center gap-2">
                           {header.replace(/_/g, ' ')}
                           {sortConfig?.key === header && (
                             sortConfig.direction === 'asc' ? <ChevronUp size={14} className="text-[#E4007C]" /> : <ChevronDown size={14} className="text-[#E4007C]" />
                           )}
                        </div>
                      </th>
                    ))}
                    {activeTab === 'photography' && (
                        <th className="p-5 text-xs font-black uppercase tracking-wider text-center">Actions</th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {loading ? (
                    <tr>
                      <td colSpan={headers.length + (activeTab === 'photography' ? 1 : 0)} className="p-20 text-center text-gray-500">
                        <div className="flex flex-col items-center gap-4">
                          <Loader2 className="w-10 h-10 animate-spin text-[#E4007C]" />
                          <span className="font-bold">Loading records...</span>
                        </div>
                      </td>
                    </tr>
                  ) : filteredData.length === 0 ? (
                    <tr>
                      <td colSpan={headers.length + (activeTab === 'photography' ? 1 : 0)} className="p-20 text-center text-gray-400">
                         {activeTab === 'photography' && !isConnected ? (
                           <div className="flex flex-col items-center gap-4">
                             <WifiOff className="w-12 h-12 text-gray-300" />
                             <div className="text-center">
                               <p className="font-bold text-gray-600 mb-1">Database Disconnected</p>
                               <p className="text-sm text-gray-400 mb-4">Connect to Supabase in Settings to view contest entries.</p>
                               <button 
                                 onClick={() => setActiveTab('settings')}
                                 className="px-6 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors"
                               >
                                 Go to Settings
                               </button>
                             </div>
                           </div>
                         ) : (
                          <div className="flex flex-col items-center gap-3">
                             <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-2">
                                <Users className="w-8 h-8 text-gray-300" />
                             </div>
                             <span className="font-medium text-lg">No records found</span>
                          </div>
                         )}
                      </td>
                    </tr>
                  ) : (
                    filteredData.map((row, idx) => (
                      <tr key={idx} className="hover:bg-purple-50/50 transition-colors group odd:bg-white even:bg-gray-50/30">
                        {headers.map((header) => (
                          <td key={`${idx}-${header}`} className="p-5 text-sm text-gray-700 whitespace-nowrap border-r border-transparent group-hover:border-purple-100 first:pl-8 font-medium">
                            {header === 'image_url' || header.toLowerCase().includes('image') ? (
                                row[header] && row[header].startsWith('http') ? (
                                    <div className="flex items-center gap-3">
                                      <a href={row[header]} target="_blank" rel="noopener noreferrer" className="relative h-14 w-14 rounded-xl overflow-hidden border-2 border-white hover:border-[#E4007C] hover:scale-110 transition-all duration-200 shadow-sm hover:shadow-lg z-10">
                                          <img src={row[header]} alt="Entry" className="h-full w-full object-cover" />
                                      </a>
                                      <a href={row[header]} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-[#E4007C] hover:underline flex items-center gap-1">
                                          <LinkIcon size={12} /> View
                                      </a>
                                    </div>
                                ) : <span className="text-gray-300 font-bold text-xs">NO IMAGE</span>
                            ) : (
                                row[header] || <span className="text-gray-300">-</span>
                            )}
                          </td>
                        ))}
                        {activeTab === 'photography' && (
                           <td className="p-5 text-center">
                              <button 
                                onClick={() => deleteEntry(row.id, row.image_url)}
                                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                title="Delete Entry"
                              >
                                  <Trash2 size={18} />
                              </button>
                           </td>
                        )}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* --- SETTINGS TAB --- */}
        {activeTab === 'settings' && editContent && (
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
              <div className="lg:col-span-12 space-y-8">
                
                {/* Logo Configuration */}
                <section className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                   <div className="p-8 border-b border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-pink-100 text-pink-600 rounded-2xl"><Image size={24} /></div>
                    <h2 className="text-xl font-black text-gray-900">Logo Configuration</h2>
                  </div>
                  <div className="p-8">
                    <div className="max-w-xl">
                       <ImageUploadField
                          label="Website Logo" 
                          value={editContent.logo || ''} 
                          onChange={(e: any) => setEditContent({...editContent, logo: e.target.value})}
                          placeholder="https://..."
                          supabaseClient={supabaseClient}
                        />
                        <p className="mt-4 text-sm text-gray-500">This logo appears in the top navigation bar of the website.</p>
                    </div>
                  </div>
                   <div className="px-8 py-6 bg-gray-50/50 border-t border-gray-100 flex justify-end">
                     <button onClick={handleContentSave} className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-black transition-colors shadow-lg">
                       Save Logo
                     </button>
                  </div>
                </section>

                {/* Supabase Config */}
                <section className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                  <div className="p-8 border-b border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl"><Database size={24} /></div>
                    <h2 className="text-xl font-black text-gray-900">Backend Configuration</h2>
                  </div>
                  <div className="p-8">
                    {isConnected ? (
                        <div className="flex items-center gap-4 bg-green-50 p-6 rounded-2xl border border-green-200 text-green-800 mb-6">
                            <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center flex-shrink-0">
                               <CheckCircle className="w-6 h-6 text-green-700" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">System Connected</h3>
                                <p className="text-sm font-medium opacity-80">Your website is synced with Supabase.</p>
                            </div>
                        </div>
                    ) : (
                         <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-200 text-yellow-800 mb-6">
                            <strong>Setup Required:</strong>
                            <p className="mt-2 text-sm">
                                Enter your Supabase credentials below to enable dynamic content and image uploads.
                            </p>
                        </div>
                    )}

                    <div className="grid gap-6 max-w-2xl">
                        <InputField 
                          label="Supabase URL" 
                          value={sbUrl} 
                          onChange={(e: any) => setSbUrl(e.target.value)}
                          placeholder="https://your-project.supabase.co"
                        />
                         <InputField 
                          label="Supabase Anon Key" 
                          value={sbKey} 
                          onChange={(e: any) => setSbKey(e.target.value)}
                          placeholder="eyJh..."
                          type="password"
                        />
                         <div className="flex justify-end">
                             <button 
                               onClick={handleCredentialsSave}
                               className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors shadow-lg"
                             >
                               Connect & Save
                             </button>
                         </div>
                    </div>
                  </div>
                </section>

                {/* Database Setup */}
                <section className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                   <div className="p-8 border-b border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-purple-100 text-purple-600 rounded-2xl"><Terminal size={24} /></div>
                    <h2 className="text-xl font-black text-gray-900">Database Tables</h2>
                  </div>
                  <div className="p-8">
                    <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl mb-6 text-sm text-blue-800 font-medium">
                      <strong>Action Required:</strong> If you see "Table not found" or "Upload Failed", copy and run the SQL below in your Supabase SQL Editor. This script handles tables, storage, and permissions.
                    </div>
                    <div className="relative group rounded-2xl overflow-hidden border border-gray-800 shadow-2xl">
                       <div className="bg-gray-800 text-gray-400 text-xs px-4 py-2 font-mono border-b border-gray-700 flex justify-between items-center">
                          <span>SQL Query</span>
                          <span className="text-[10px] uppercase tracking-wider">Read-Only</span>
                       </div>
                       <textarea 
                          readOnly 
                          className="w-full bg-[#0F172A] text-gray-300 p-6 font-mono text-xs leading-relaxed h-64 focus:outline-none resize-none"
                          value={sqlCode.trim()}
                       />
                       <button 
                         onClick={() => copyToClipboard(sqlCode.trim())}
                         className="absolute top-12 right-4 p-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors border border-white/10"
                         title="Copy SQL"
                       >
                         <Copy size={18} />
                       </button>
                    </div>
                  </div>
                </section>

                {/* Menu Visibility */}
                <section className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                   <div className="p-8 border-b border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-gray-100 text-gray-600 rounded-2xl"><Eye size={24} /></div>
                    <h2 className="text-xl font-black text-gray-900">Navigation Control</h2>
                  </div>
                  <div className="p-8">
                    <div className="space-y-4">
                      {['/events', '/activities', '/how-it-works', '/team', '/results', '/about', '/register'].map(path => {
                         const isHidden = editContent.config?.hiddenMenus?.includes(path);
                         return (
                           <div key={path} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-gray-200 transition-colors">
                              <span className="font-bold text-gray-800 capitalize text-lg">{path.replace('/', '')} Page</span>
                              <button 
                                onClick={() => toggleMenuVisibility(path)}
                                className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 shadow-sm ${
                                  isHidden ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                                }`}
                              >
                                {isHidden ? <><EyeOff size={14}/> Hidden</> : <><Eye size={14}/> Visible</>}
                              </button>
                           </div>
                         )
                      })}
                    </div>
                  </div>
                   <div className="px-8 py-6 bg-gray-50/50 border-t border-gray-100 flex justify-end">
                     <button onClick={handleContentSave} className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-black transition-colors shadow-lg">
                       Save Visibility Settings
                     </button>
                  </div>
                </section>

                {/* Menu Renaming */}
                <section className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                   <div className="p-8 border-b border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl"><MenuIcon size={24} /></div>
                    <h2 className="text-xl font-black text-gray-900">Rename Menus</h2>
                  </div>
                  <div className="p-8">
                    <div className="grid md:grid-cols-2 gap-6">
                      {[
                        { path: '/events', label: 'Events' },
                        { path: '/activities', label: 'Activities' },
                        { path: '/how-it-works', label: 'How it Works' },
                        { path: '/team', label: 'Team' },
                        { path: '/results', label: 'Results' },
                        { path: '/about', label: 'About' },
                      ].map(item => (
                         <InputField 
                            key={item.path}
                            label={`Label for "${item.label}"`}
                            value={editContent.config?.menuLabels?.[item.path] || item.label}
                            onChange={(e: any) => updateMenuLabel(item.path, e.target.value)}
                            placeholder={item.label}
                         />
                      ))}
                    </div>
                  </div>
                   <div className="px-8 py-6 bg-gray-50/50 border-t border-gray-100 flex justify-end">
                     <button onClick={handleContentSave} className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-black transition-colors shadow-lg">
                       Save Menu Labels
                     </button>
                  </div>
                </section>

              </div>
           </div>
        )}

        {/* --- CONTENT EDITOR TAB --- */}
        {activeTab === 'content' && editContent && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
             {/* ... Same content editor view */}
             <div className="lg:col-span-12 flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-[2rem] shadow-lg border border-gray-100 sticky top-24 z-30 gap-6">
                <div className="flex items-center gap-4">
                   <div className="p-3 bg-[#E4007C] text-white rounded-2xl shadow-md"><Edit3 size={24} /></div>
                   <div>
                      <h2 className="text-xl font-black text-gray-900">Content Editor</h2>
                      <p className="text-sm text-gray-500 font-medium">Modify site content and publish instantly</p>
                   </div>
                </div>
                <div className="flex gap-4">
                   <button 
                     onClick={() => {
                       if (window.confirm("Reset to default?")) {
                         resetContent();
                         setEditContent(defaultContent);
                       }
                     }}
                     className="flex items-center gap-2 px-5 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors text-sm font-bold border border-transparent hover:border-red-100"
                   >
                     <RotateCcw size={18} /> Reset
                   </button>
                   <button 
                    onClick={handleContentSave}
                    disabled={isSavingContent}
                    className="flex items-center gap-2 px-8 py-3 bg-[#E4007C] text-white rounded-xl shadow-lg hover:bg-[#c9006b] hover:shadow-xl hover:-translate-y-0.5 transition-all font-black text-sm uppercase tracking-wide"
                  >
                    {isSavingContent ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                    Publish Changes
                  </button>
                </div>
             </div>

             <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  { id: 'hero', icon: Image, title: 'Hero Section', desc: 'Main title & background', color: 'bg-blue-50 text-blue-500', border: 'border-blue-500' },
                  { id: 'events', icon: Calendar, title: 'Events', desc: 'Workshops & dates', color: 'bg-orange-50 text-orange-500', border: 'border-orange-500' },
                  { id: 'activities', icon: Activity, title: 'Activities', desc: 'Daily updates log', color: 'bg-cyan-50 text-cyan-500', border: 'border-cyan-500' },
                  { id: 'howItWorks', icon: HelpCircle, title: 'How It Works', desc: 'Process steps', color: 'bg-teal-50 text-teal-500', border: 'border-teal-500' },
                  { id: 'featuredContest', icon: Camera, title: 'Contest', desc: 'Photography event', color: 'bg-purple-50 text-purple-500', border: 'border-purple-500' },
                  { id: 'about', icon: Target, title: 'About Info', desc: 'Mission & Vision', color: 'bg-pink-50 text-pink-500', border: 'border-pink-500' },
                  { id: 'timeline', icon: Calendar, title: 'Timeline', desc: 'Key milestones', color: 'bg-indigo-50 text-indigo-500', border: 'border-indigo-500' },
                  { id: 'team', icon: Users, title: 'Team', desc: 'Organizing committee', color: 'bg-green-50 text-green-500', border: 'border-green-500' },
                  { id: 'results', icon: Trophy, title: 'Results', desc: 'Winners & updates', color: 'bg-yellow-50 text-yellow-500', border: 'border-yellow-500' },
                  { id: 'footer', icon: Layout, title: 'Logo & Header', desc: 'Site Logo, Links & Footer', color: 'bg-gray-100 text-gray-500', border: 'border-gray-500' },
                ].map((card) => (
                   <div key={card.id} className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all group relative">
                      <div className={`absolute top-0 left-0 w-full h-1.5 ${card.color.split(' ')[0].replace('bg-', 'bg-gradient-to-r from-').replace('50', '400')} to-gray-200`}></div>
                      <div className={`h-40 ${card.color} flex items-center justify-center group-hover:scale-105 transition-transform duration-500`}>
                         <card.icon size={56} strokeWidth={1.5} />
                      </div>
                      <div className="p-8">
                         <h3 className="text-xl font-black text-gray-900 mb-1">{card.title}</h3>
                         <p className="text-sm text-gray-500 mb-8 font-medium">{card.desc}</p>
                         <button 
                           onClick={() => setEditModalSection(card.id)}
                           className={`w-full py-4 rounded-xl border-2 font-bold text-sm uppercase tracking-wide transition-all hover:text-white hover:border-transparent ${card.border.replace('border-', 'text-').replace('500', '600')} ${card.border} hover:${card.color.split(' ')[0].replace('bg-', 'bg-').replace('50', '500')}`}
                         >
                           Edit Content
                         </button>
                      </div>
                   </div>
                ))}
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
