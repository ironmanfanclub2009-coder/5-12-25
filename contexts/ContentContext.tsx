

import React, { createContext, useContext, useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

// Default / Fallback Constants
const DEFAULT_URL = 'https://zuwagfyhjliethjvpkcd.supabase.co';
// Valid Anon Key provided by user
const DEFAULT_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp1d2FnZnloamxpZXRoanZwa2NkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ5MTk5NDcsImV4cCI6MjA4MDQ5NTk0N30.DueX3YPGxTnssbrhRsm5viokIg1dSOhyqDiVG3AHG5k'; 

// Local Storage Keys
const STORAGE_KEY_URL = 'hult_supabase_url';
const STORAGE_KEY_KEY = 'hult_supabase_key';

// Default content structure
export const defaultContent = {
  logo: "https://ik.imagekit.io/98jduiccr/craiyon_115508_image.png",
  hero: {
    badge: "🚀 THE NOBEL PRIZE FOR STUDENTS",
    title: "Leading a Generation to Change the World",
    subtitle: "Join the Hult Prize at University of Rajshahi 2025 on-campus program and turn your idea into a startup.",
    ctaRegister: "Register Your Team",
    ctaLearn: "Learn More",
    heroImage: "https://ik.imagekit.io/98jduiccr/filters_quality(70).webp"
  },
  committee: {
    title: "Organizing Committee",
    year: "2025-2026"
  },
  homeFeatures: [
    { title: "Launch a Startup", desc: "Transform your idea into a real business with mentorship and support from industry experts.", icon: "Lightbulb", color: "pink" },
    { title: "Global Network", desc: "Connect with changemakers from around the world and become part of the global Hult Prize community.", icon: "Globe", color: "purple" },
    { title: "$1M Prize", desc: "Compete for the chance to win $1,000,000 in seed capital to scale your social enterprise.", icon: "Rocket", color: "black" }
  ],
  timeline: [
    { date: "Oct 20, 2024", title: "Registration Opens", desc: "Form your teams of 2-3 students and register." },
    { date: "Nov 15, 2024", title: "Registration Closes", desc: "Last day to submit your team details." },
    { date: "Dec 01, 2024", title: "On-Campus Finals", desc: "Pitch your idea to judges at University of Rajshahi." }
  ],
  about: {
    mission: "The Hult Prize challenges young people to solve the world's most pressing issues through social entrepreneurship. Every year, one winning team receives $1M USD in seed capital to launch their startup.",
    vision: "To create a world where young people are the leaders of change, building sustainable businesses that impact millions of lives.",
    campusProgram: "At University of Rajshahi, we bring this global movement to our campus, providing training, mentorship, and a platform for students to showcase their innovative ideas."
  },
  howItWorks: [
    { title: "Qualifiers", desc: "Teams compete in On-Campus programs to advance to the next round. This is where your journey begins.", step: "01", image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1000" },
    { title: "Regionals", desc: "Winners from qualifiers compete in Regional Summits around the world, pitching against the best student entrepreneurs.", step: "02", image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=1000" },
    { title: "Accelerator", desc: "Top teams join the Global Accelerator in London/Boston for mentorship, refining their business models.", step: "03", image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1000" },
    { title: "Global Finals", desc: "6 Finalists pitch for $1M USD at the United Nations HQ in front of world leaders.", step: "04", image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=1000" }
  ],
  team: [
    // --- BOARD OF DIRECTORS ---
    {
      name: "Nishan Rahman",
      role: "Campus Director",
      category: "Board of Director",
      department: "Marketing",
      session: "2020-21",
      order: 1, 
      image: "https://ik.imagekit.io/98jduiccr/Team/profile-photo-DeDj5D89-Bangladesh(Passport)(4x5cm).jpg?updatedAt=1764485535676",
      bio: "Leading the Hult Prize movement at RU.",
      facebook: "https://www.facebook.com/nishanrahman.2002",
      linkedin: "https://www.linkedin.com/in/md-nishan-rahman-8b03732a3/",
      website: "https://portfolionishan.netlify.app/",
      email: "mdnishanrahman2002@gmail.com",
      phone: "01748845209"
    },
    {
      name: "Digonto Dey",
      role: "Project Head",
      category: "Board of Director",
      email: "deydigonto@gmail.com",
      phone: "01674625717",
      facebook: "https://www.facebook.com/share/1CMUBwi81B/?mibextid=wwXIfr",
      linkedin: "https://www.linkedin.com/in/digontodey",
      image: "https://drive.google.com/uc?export=view&id=1e5N-xP8PfqFVBMA-tjXv1xry9TZEzYVl",
      order: 2
    },
    {
      name: "Abdullah Al Faruk",
      role: "Deputy Campus Director",
      category: "Board of Director",
      email: "abdullahphenom1@gmail.com",
      phone: "01787958822",
      facebook: "https://www.facebook.com/abdullahphenom1",
      image: "https://drive.google.com/uc?export=view&id=1YdJYzi6zWOxwUm_89ekSPHaSvQ04E6e-",
      order: 3
    },
    {
      name: "Jamil H. Khandakar",
      role: "Deputy Campus Director",
      category: "Board of Director",
      email: "jamilkhandakar98@gmail.com",
      phone: "01877673330",
      facebook: "https://www.facebook.com/share/16TQMF4Amo/",
      image: "https://drive.google.com/uc?export=view&id=10sgW6aWthJDRFRYwv0BYjH0aHQAZaZGw",
      order: 4
    },

    // --- DEPUTY PROJECT HEADS ---
    {
      name: "Rakin Ishtiak Prodhan",
      role: "Deputy Project Head",
      category: "Deputy Project Head",
      email: "ayonrakin2005@gmail.com",
      phone: "01718317642",
      facebook: "https://www.facebook.com/share/1HjDv9CqRb/?mibextid=wwXIfr",
      image: "https://drive.google.com/uc?export=view&id=198i6uyl03TxKR5B_f2r3MrbsRMFxDKCH",
      order: 5
    },
    {
      name: "Tufajjul Hosen Arman",
      role: "Deputy Project Head",
      category: "Deputy Project Head",
      email: "hossainarman47822@gmail.com",
      phone: "01317304710",
      facebook: "https://www.facebook.com/share/1DDBBV35ev/",
      image: "https://drive.google.com/uc?export=view&id=1_Aeo7nw5g7XxvpPDw68mPJV6DHGL6Gqy",
      order: 6
    },

    // --- CHIEFS ---
    { 
      name: "Md. Jasem Uddin", 
      role: "Chief of Branding and Production", 
      category: "Chief", 
      department: "IBA", 
      session: "22-23", 
      email: "shkjisam@gmail.com", 
      phone: "01867625514", 
      facebook: "https://www.facebook.com/share/1BrnN9FKHc/?mibextid=wwXIfr", 
      linkedin: "https://www.linkedin.com/in/md-jasem-uddin-46b165239", 
      image: "https://drive.google.com/uc?export=view&id=1ZFJr-BjBQ9Q30CjTwsGgZR_Q53sVVtPB",
      bio: "A hardworking and passionate BBA Student at IBA, R.U.",
      order: 10 
    },
    { 
      name: "Ashfiqur Alam Famim", 
      role: "Chief of Branding and Production", 
      category: "Chief", 
      department: "Information Science and Library Management", 
      session: "22-23", 
      email: "miahfamim87@gmail.com", 
      phone: "01989235210", 
      facebook: "https://www.facebook.com/share/1CzKencpJR/?mibextid=wwXIfr", 
      linkedin: "https://www.linkedin.com/in/ashfiqur-alam-famim-424b66339",
      image: "https://drive.google.com/uc?export=view&id=1votNkkhAPj9dOXF0stqTmuYjhhAkuu8l",
      order: 11 
    },
    { 
      name: "Md. Byazid Hossen", 
      role: "Chief of Event Management", 
      category: "Chief", 
      department: "Tourism & Hospitality Management", 
      session: "2022-23", 
      email: "mdbyazidhossen@gmail.com", 
      phone: "01342036142", 
      facebook: "https://www.facebook.com/mdbyazid.hossen.1",
      linkedin: "https://www.linkedin.com/in/md-byazid-hossen-65b6a627a",
      image: "https://drive.google.com/uc?export=view&id=1dy2ZP4bntuawm7Yp-59gWeZE1uqxxyov",
      order: 12 
    },
    { 
      name: "Mohaimenul Islam", 
      role: "Chief of Event Management", 
      category: "Chief", 
      department: "IBA", 
      session: "2022-2023", 
      email: "mohaimenulislam106@gmail.com", 
      phone: "01782928452", 
      facebook: "https://www.facebook.com/share/15NF7CBjTpo/",
      linkedin: "https://www.linkedin.com/in/mohaimenul-islam-510733335",
      image: "https://drive.google.com/uc?export=view&id=1VmHM3IAHQVYSsDc1Y0SJPbkNWoUaSxmw",
      order: 13 
    },
    { 
      name: "Mrinmoy Saha", 
      role: "Chief of External Affairs", 
      category: "Chief", 
      department: "Marketing", 
      session: "2022-2023", 
      email: "mrinmoysaha842@gmail.com", 
      phone: "01624496211", 
      facebook: "https://www.facebook.com/share/14LfyoBdegb/",
      linkedin: "https://www.linkedin.com/in/mrinmoy-saha-92415628a",
      image: "https://drive.google.com/uc?export=view&id=15Nxm4byUf5gbEKlKFjRg6z1gGV7aKn5",
      bio: "Marketing session 2022-2023",
      order: 14 
    },
    { 
      name: "Jannatul Maoya Prova", 
      role: "Chief of External Affairs", 
      category: "Chief", 
      department: "Philosophy", 
      session: "2022-2023", 
      email: "provazannat5@gmail.com", 
      phone: "01306042676", 
      facebook: "https://m.facebook.com/prova.rahman.982/",
      linkedin: "http://linkedin.com/in/prova-zannat-6a5a87352",
      image: "https://drive.google.com/uc?export=view&id=1Xq33rK5zYR-mqnGz5Bu4DA9Orq_qaV7h",
      order: 15 
    },
    { 
      name: "Md. Tanvir", 
      role: "Chief of Graphic and Design", 
      category: "Chief", 
      department: "IBA", 
      session: "2022-2023", 
      email: "tanvire180@gmail.com", 
      phone: "01790877132", 
      facebook: "https://www.facebook.com/profile.php?id=61576214794936",
      linkedin: "https://www.linkedin.com/in/md-tanvir-24b683295",
      image: "https://drive.google.com/uc?export=view&id=1lGy_rW7Hjn_P7mF5PXDtRR2ar8kKWSGV",
      bio: "Committed to learning, growing, and delivering value through dedication and discipline.",
      order: 16 
    },
    { 
      name: "Arafat Hasan Siam", 
      role: "Chief of Graphics and Visuals", 
      category: "Chief", 
      department: "IBA", 
      session: "2022-23", 
      email: "arafathasansiam20@gmail.com", 
      phone: "01912918606", 
      image: "https://drive.google.com/uc?export=view&id=1wfHJDURiyF3mxNUddaDa9ivQoUc-Mrfr",
      order: 17 
    },
    { 
      name: "Hamid Hossain Eashan", 
      role: "Chief of Human Resources Management", 
      category: "Chief", 
      department: "Marketing", 
      session: "2022-23", 
      email: "eashansheikh49@gmail.com", 
      phone: "01870584262", 
      facebook: "https://www.facebook.com/share/1AZNiwtNvm/j",
      linkedin: "https://www.linkedin.com/in/hamid-hossain-eashan-a4a8142ab",
      image: "https://drive.google.com/uc?export=view&id=1tDqcbrGyoNsrUkRNBNBzvpeWfu0Dz3yQ",
      order: 18 
    },
    { 
      name: "Muhammad Ahnaf Jishan", 
      role: "Chief of IT & Administration", 
      category: "Chief", 
      department: "Marketing", 
      session: "2022-2023", 
      email: "juhayarahnaf@gmail.com", 
      phone: "01622283093", 
      facebook: "https://www.facebook.com/ahnaf2020",
      linkedin: "https://www.linkedin.com/in/muhammad-juhayar-ahanaf-jishan-26954b309",
      image: "https://drive.google.com/uc?export=view&id=1t05-KmKMh7C76E8opPypeXbmux29xDLo",
      order: 19 
    },

    // --- DEPUTY CHIEFS ---
    { 
      name: "Maruf Hasan Murad", 
      role: "Deputy Chief of Branding and Production", 
      category: "Deputy Chief", 
      department: "IBA", 
      session: "23-24", 
      email: "marufhasanmurad2005@gmail.com", 
      phone: "01983596481", 
      facebook: "https://www.facebook.com/share/1CqT1ygMxe/",
      image: "https://drive.google.com/uc?export=view&id=1bUoonG7BlY30cSM3PsP1wRQ6_z37o7vB",
      order: 30 
    },
    { 
      name: "Md Ekhlas Ahmed", 
      role: "Deputy Chief of Branding and Production", 
      category: "Deputy Chief", 
      department: "Marketing", 
      session: "23-24", 
      email: "ekhlasahmed396@gmail.com", 
      phone: "01775601857", 
      facebook: "https://www.facebook.com/ekhlasahmed396",
      linkedin: "https://www.linkedin.com/ekhlasahmed",
      image: "https://drive.google.com/uc?export=view&id=1Psj9hzNknx5rQBTFy3VKRiSUNWmYUglb",
      bio: "I am a BBA Marketing student, content creator, and storyteller. I aim to grow in the corporate world.",
      order: 31 
    },
    { 
      name: "Anthoy Nath", 
      role: "Deputy Chief of Media and Documentation", 
      category: "Deputy Chief", 
      department: "Management Studies", 
      session: "2023-2024", 
      email: "anthoydev@gmail.com", 
      phone: "01866901525", 
      facebook: "https://www.facebook.com/share/1CucAEQmxn/",
      linkedin: "https://www.linkedin.com/in/anthoy-nath-7968ab353",
      image: "https://drive.google.com/uc?export=view&id=1LjvJx9_P3dB9K4tA0m7G6-hmDVH3rxtJ",
      order: 32 
    },
    { 
      name: "Md. Rayhan Sheikh", 
      role: "Deputy Chief of Event Management", 
      category: "Deputy Chief", 
      department: "Accounting and Information Systems", 
      session: "2023-2024", 
      email: "ahadrayhan9193@gmail.com", 
      phone: "01303041234", 
      facebook: "https://www.facebook.com/share/1BgJimByru/",
      image: "https://drive.google.com/uc?export=view&id=15lm8-plXsSZrZYXRwnX4Rcuy6bnB4DfR",
      order: 33 
    },
    { 
      name: "Md. Tousif Kamal", 
      role: "Deputy Chief of Event Management", 
      category: "Deputy Chief", 
      department: "Management Studies", 
      session: "2023-2024", 
      email: "mtousif607@gmail.com", 
      phone: "01827729378", 
      facebook: "https://www.facebook.com/share/1781EkEa1R/",
      linkedin: "https://www.linkedin.com/in/md-tousif-kamal-b35312319",
      image: "https://drive.google.com/uc?export=view&id=1FeDZD2B42gUdXEOly0QuBj_JgzNgC161",
      order: 34 
    },
    { 
      name: "Tahia Binte Ahad", 
      role: "Deputy Chief of External Affairs", 
      category: "Deputy Chief", 
      department: "Banking and Insurance", 
      session: "2023-24", 
      email: "tahiabinteahad@gmail.com", 
      phone: "01822084067", 
      facebook: "https://www.facebook.com/tahiabinteahad",
      image: "https://drive.google.com/uc?export=view&id=1ejDg6v2T2AIDZ3U1dO2EmIvRgDFvuZ3O",
      order: 35 
    },
    { 
      name: "Lamia Zaman Athoy", 
      role: "Deputy Chief of Graphics and Visuals", 
      category: "Deputy Chief", 
      department: "Marketing", 
      session: "2023-24", 
      email: "lamiazamanathoy@gmail.com", 
      phone: "01760688964", 
      facebook: "https://www.facebook.com/share/17gdP7tk9A/",
      linkedin: "https://www.linkedin.com/in/lamia-zaman-athoy-a95625346",
      image: "https://drive.google.com/uc?export=view&id=1QOEkcZrOhmPypj_yaRenIYJM3rD-G_LW",
      order: 36 
    },
    { 
      name: "Md. Ali Ahnaf Nabil", 
      role: "Deputy Chief of Graphics and Visuals", 
      category: "Deputy Chief", 
      department: "IBA", 
      session: "23-24", 
      email: "n.ahnaf.546@gmail.com", 
      phone: "01301055014", 
      facebook: "https://web.facebook.com/nabil.ahnaf.5602/",
      image: "https://drive.google.com/uc?export=view&id=1D-nQTHJaRTJBe6vKBQDN1TfGIrFzMLUN",
      order: 37 
    },
    { 
      name: "Md. Rubayed Shadik", 
      role: "Deputy Chief of Graphics and Visuals", 
      category: "Deputy Chief", 
      department: "IBA", 
      session: "2023-2024", 
      email: "rubayedshadik@gmail.com", 
      phone: "01575602902", 
      facebook: "https://www.facebook.com/share/16HMi7gkzM/?mibextid=wwXIfr",
      linkedin: "https://www.linkedin.com/in/rubayed-shadik-3a1a54354",
      image: "https://drive.google.com/uc?export=view&id=1t00PzYAz6q9Wo-EE2JELT3K28STqNd4U",
      bio: "Md Rubayed Shadik is a dedicated BBA student and an active junior member of the Rajshahi University Career Club. Known for his discipline and teamwork.",
      order: 38 
    },
    { 
      name: "Suborna Ray Sona", 
      role: "Deputy Chief of HRM", 
      category: "Deputy Chief", 
      department: "IBA", 
      session: "2023-2024", 
      email: "subornaraysona@gmail.com", 
      phone: "01795685588", 
      facebook: "https://www.facebook.com/share/1Dxrjjwfdo/",
      image: "https://drive.google.com/uc?export=view&id=1lbyFM86PfBaM0LgaFZ_rODwkvV2Si_K9",
      bio: "IBA, RU",
      order: 39 
    },
    { 
      name: "Rifah Sanjida Ahona", 
      role: "Deputy Chief of HRM", 
      category: "Deputy Chief", 
      department: "Marketing", 
      session: "2023-24", 
      email: "rifahsanjidaahona@gmail.com", 
      phone: "01908509459", 
      facebook: "https://www.facebook.com/rifah.sanjida.ahona",
      linkedin: "https://www.linkedin.com/in/rifah-sanjida-ahona-34b9a6338",
      image: "https://drive.google.com/uc?export=view&id=1WPHstBnzkWyniS-BiR6hQIXnFKNOE4lW",
      order: 40 
    },
    { 
      name: "Musfikur Rahman Sohan", 
      role: "Deputy Chief of HRM", 
      category: "Deputy Chief", 
      department: "Banking and Insurance", 
      session: "2023-24", 
      email: "musfikurrahman687@gmail.com", 
      phone: "01312690378", 
      facebook: "https://www.facebook.com/share/16m4G9n2u2/",
      image: "https://drive.google.com/uc?export=view&id=1Qd_qMwYy0LCWU6Yk_R8S4slOH8oWTZvd",
      order: 41 
    },
    { 
      name: "Sagor Khandker", 
      role: "Deputy Chief of IT & Administration", 
      category: "Deputy Chief", 
      department: "IBA", 
      session: "23-24", 
      email: "sagorkhandker2@gmail.com", 
      phone: "01602419446", 
      facebook: "https://www.facebook.com/profile.php?id=61578054302924",
      linkedin: "https://www.linkedin.com/in/sagor-hossain-1b0489318",
      image: "https://drive.google.com/uc?export=view&id=1ep3U7Q7v2OgT6pwDRZ_Q53sVVtPB",
      order: 42 
    },
    { 
      name: "Mehrab Hossain Mohammad Abir", 
      role: "Deputy Chief of Media and Documentation", 
      category: "Deputy Chief", 
      department: "Finance", 
      session: "2023-2024", 
      email: "mehrababir2005@gmail.com", 
      phone: "+8801518619621", 
      facebook: "https://www.facebook.com/m.h.mohammad.abir",
      linkedin: "https://www.linkedin.com/in/m-h-mohammad-abir-b8a246316",
      image: "https://drive.google.com/uc?export=view&id=1tZ4NE9oLW3zh2fx-StsQcYoNzdh7eQqe",
      order: 43 
    },
    { 
      name: "Fatin Fuad Wasif", 
      role: "Deputy Chief of Media and Documentation", 
      category: "Deputy Chief", 
      department: "IBA", 
      session: "2023-2024", 
      email: "fatinfuad700@gmail.com", 
      phone: "01302306987", 
      facebook: "https://www.facebook.com/share/1CF4EVzJVt/?mibextid=wwXIfr",
      linkedin: "https://www.linkedin.com/in/fuad-wasif-80797b311",
      image: "https://drive.google.com/uc?export=view&id=1cOCbxTtBb7fQDqfOqjcdvNnKuEdxII69",
      order: 44 
    },
    { 
      name: "Mahfuzur Rahman", 
      role: "Deputy Chief of IT & Administration", 
      category: "Deputy Chief", 
      department: "Public Administration", 
      session: "2023-2024", 
      email: "mahfuzurarafat8@gmail.com", 
      phone: "01996053169", 
      linkedin: "https://www.linkedin.com/in/mahfuzur-arafat-4bb617342",
      image: "https://drive.google.com/uc?export=view&id=1HKFJeqBuMkY9Q8f1Ep0xIMEcFLqyyAnC",
      order: 45 
    },
    { 
      name: "Sadman Hossain Zarif", 
      role: "Deputy Chief of External Affairs", 
      category: "Deputy Chief", 
      department: "Finance", 
      session: "2023-24", 
      email: "sh.zarif05@gmail.com", 
      phone: "01608879266", 
      order: 46
    },
    { 
      name: "Ahsan Arif", 
      role: "Deputy Chief of External Affairs", 
      category: "Deputy Chief", 
      department: "Marketing", 
      session: "2023-24", 
      email: "ahsan.arif4002@gmail.com", 
      phone: "01886444346", 
      order: 47
    },
    { 
      name: "Anannya Labony Hiya", 
      role: "Deputy Chief of Branding and Promotion", 
      category: "Deputy Chief", 
      department: "Marketing", 
      session: "2023-24", 
      email: "anannyalabonyhiya@gmail.com", 
      phone: "01792674767", 
      order: 48
    },
    { 
      name: "Tanzid Ahmed Chowdhury", 
      role: "Deputy Chief of IT & Administration", 
      category: "Deputy Chief", 
      department: "IBA", 
      session: "23-24", 
      email: "tanzidchowdhury02@gmail.com", 
      phone: "01731108441", 
      facebook: "https://www.facebook.com/share/17YgD1eed7/",
      linkedin: "https://www.linkedin.com/in/tanzid-ahmed-chowdhury",
      image: "https://drive.google.com/uc?export=view&id=1P_o87fUac9Qu5eI-ZuyOaF3D9wgfBXW_",
      order: 49 
    },

    // --- EXECUTIVES ---
    { 
      name: "Niloy Hosen", 
      role: "Executive of Branding and Production", 
      category: "Executive", 
      department: "Marketing", 
      session: "2024-25", 
      email: "neloym58@gmail.com", 
      phone: "01764212574", 
      facebook: "https://www.facebook.com/share/17ZbJ95oN1/",
      linkedin: "https://www.linkedin.com/in/niloy-hosen-3b2732388",
      image: "https://drive.google.com/uc?export=view&id=1NchWghGXl9ZxfOhv6VKQ8jvwsWRUS7h_",
      bio: "I like video editing.",
      order: 60 
    },
    { 
      name: "Tahmid Sobhan", 
      role: "Executive of Event Management", 
      category: "Executive", 
      department: "Marketing", 
      session: "2024-25", 
      email: "tahmidsami31135@gmail.com", 
      phone: "01764962538", 
      facebook: "https://www.facebook.com/share/17LiyyF2F3/?mibextid=wwXIfr",
      linkedin: "https://www.linkedin.com/in/tahmid-sobhan-444696295",
      image: "https://drive.google.com/uc?export=view&id=1ScLf6McmMnG1WpKsyxUZXtUKPCHRLjWV",
      bio: "Passionate about event management, team work, and creating impactful experiences on campus",
      order: 61 
    },
    { 
      name: "Md Yusuf Sheikh", 
      role: "Executive of External Affairs", 
      category: "Executive", 
      department: "Marketing", 
      session: "2024-25", 
      email: "mdyusufsheikhru@gmail.com", 
      phone: "01522117133", 
      facebook: "https://www.facebook.com/yusufsheikh.681929",
      linkedin: "https://www.linkedin.com/in/md-yusuf-sheikh-956964256",
      image: "https://drive.google.com/uc?export=view&id=1G9MoCToh9tMy3kLVR6g8kLQ41AoI5aPn",
      bio: "Explorer | Bookworm | Good Communicator | Lifelong Learner",
      order: 62 
    },
    { 
      name: "Mahathir Mohammad Taseen", 
      role: "Executive of Graphics and Visuals", 
      category: "Executive", 
      department: "IBA", 
      session: "2024-25", 
      email: "mahathirmohammadtaseen@gmail.com", 
      phone: "01792096967", 
      facebook: "https://www.facebook.com/share/14QCTiBKGNq/",
      linkedin: "https://www.linkedin.com/in/mahathir-mohammad-taseen-12ba7a388",
      image: "https://drive.google.com/uc?export=view&id=1C-7sRVFvMEwz7BC8AWfdq1UuB9rf-jgW",
      bio: "A first-year student at IBA, Rajshahi University, exploring the world of business with enthusiasm and ambition.",
      order: 63 
    },
    { 
      name: "Mehajabin Risat Mrittika", 
      role: "Executive of HRM", 
      category: "Executive", 
      department: "Management Studies", 
      session: "2024-2025", 
      email: "risatmrittika@gmail.com", 
      phone: "01410195998", 
      facebook: "https://www.facebook.com/share/19qHrf6ogM/",
      linkedin: "https://www.linkedin.com/in/mrittika-risat-2730a0388",
      image: "https://drive.google.com/uc?export=view&id=1J8YJWJC6CiKn8I-vu3KeNzecxvhesKBK",
      order: 64 
    },
    { 
      name: "Zannatul Ferdous Nabid", 
      role: "Executive of IT & Administration", 
      category: "Executive", 
      department: "IBA", 
      session: "2024-25", 
      email: "zannatulferdous1108@gmail.com", 
      phone: "01300641360", 
      facebook: "https://www.facebook.com/zfn.ferdous",
      linkedin: "https://www.linkedin.com/in/zannatul-ferdous-nabid-2b41b8381",
      image: "https://drive.google.com/uc?export=view&id=1IAAWjlPOWcYaYvZcDK6WaBEcGk2xrPKc",
      bio: "A student driven by curiosity, consistency, and a genuine love for learning.",
      order: 65 
    },
    { 
      name: "Zareef Daian", 
      role: "Executive of Media & Documentation", 
      category: "Executive", 
      department: "Marketing", 
      session: "2024-25", 
      email: "zareefdaian011@gmail.com", 
      phone: "01836969427", 
      facebook: "https://www.facebook.com/share/1HSdcEEVtK/",
      image: "https://drive.google.com/uc?export=view&id=1HGIfbsuKUgbxabumoVGgRfTbPo06p1MB",
      bio: "I am a relentless overthinker, wandering through cities, pages, scenes, and crises.",
      order: 66 
    },
    {
      name: "Md. Abid Hasan Badhon",
      role: "Deputy Chief of Event Management",
      category: "Deputy Chief",
      department: "Management Studies",
      session: "2023-24",
      email: "s2410934148@ru.ac.bd",
      phone: "01540360551",
      order: 67
    },
    {
      name: "Md. Nazmul Hoda",
      role: "Chief of Media and Documentation",
      category: "Chief",
      department: "Tourism And Hospitality Management",
      session: "2022-23",
      email: "nazmulhoda388@gmail.com",
      phone: "01634406736",
      order: 68
    },
    {
      name: "Md. Mobarak Hossain",
      role: "Chief of Media and Documentation",
      category: "Chief",
      department: "Marketing",
      session: "2022-2023",
      email: "mobarakhossen466@gmail.com",
      phone: "01643259181",
      order: 69
    }
  ], 
  activities: [
    { 
      title: "Orientation Session", 
      date: "Nov 10, 2025", 
      description: "Welcoming the new cohort of changemakers.", 
      image: "",
      location: "Senate Bhaban",
      time: "10:00 AM",
      organizer: "Hult Prize RU",
      status: "Upcoming"
    }
  ],
  results: [],
  events: [], 
  photographyContest: {
    title: "HULT FRAME FEST 2025–2026 : From Shutter to Story",
    description: "Capture how a single frame can narrate inspiration, emotion, impact, and change.",
    deadline: "04.12.2025",
    googleFormLink: "https://forms.gle/8WgabsaUKkTXMJQX9",
    image: "" 
  },
  footer: {
    text: "Leading a generation to change the world. The official Hult Prize On-Campus program at University of Rajshahi.",
    email: "hultprize.ru2026@gmail.com",
    facebook: "https://www.facebook.com/hultprize.rajshahiuniversity",
    instagram: "https://www.instagram.com/hultprize.ru/"
  },
  config: {
    hiddenMenus: [],
    googleDriveScript: "",
    menuLabels: {
      '/': 'Home',
      '/events': 'Events',
      '/activities': 'Activities',
      '/how-it-works': 'How it Works',
      '/team': 'Team',
      '/about': 'About',
      '/results': 'Results'
    }
  }
};

const ContentContext = createContext<any>(null);

export const ContentProvider = ({ children }: any) => {
  const [content, setContent] = useState(defaultContent);
  const [supabaseClient, setSupabaseClient] = useState<any>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [config, setConfig] = useState({ url: DEFAULT_URL, key: DEFAULT_KEY });

  // Initialize Supabase
  useEffect(() => {
    const initSupabase = async () => {
      // 1. Load credentials from Storage or Default
      const storedUrl = localStorage.getItem(STORAGE_KEY_URL) || DEFAULT_URL;
      const storedKey = localStorage.getItem(STORAGE_KEY_KEY) || DEFAULT_KEY;
      
      setConfig({ url: storedUrl, key: storedKey });

      try {
        // Validation check: 
        // Supabase anon keys MUST be JWTs (start with 'ey'). 
        // If the key is a placeholder or invalid format, attempting to fetch will crash the app.
        const isKeyValid = storedKey && storedKey.startsWith('ey');

        if (storedUrl && isKeyValid) {
          const client = createClient(storedUrl, storedKey);
          setSupabaseClient(client);
          
          // Fetch initial content
          const { data, error } = await client
            .from('site_content')
            .select('data')
            .eq('id', 1)
            .single();

          if (error) {
            console.warn("Supabase Fetch Error (Content):", error.message);
          } else if (data && data.data) {
            // Merge remote data with default structure
            const merged = {
                ...defaultContent,
                ...data.data,
                hero: { ...defaultContent.hero, ...data.data.hero },
                committee: { ...defaultContent.committee, ...data.data.committee },
                homeFeatures: data.data.homeFeatures || defaultContent.homeFeatures,
                team: Array.isArray(data.data.team) ? data.data.team : defaultContent.team,
                activities: data.data.activities || [],
                howItWorks: data.data.howItWorks || defaultContent.howItWorks,
                results: data.data.results || [],
                events: data.data.events || [],
                photographyContest: { ...defaultContent.photographyContest, ...data.data.photographyContest },
                footer: { ...defaultContent.footer, ...data.data.footer },
                config: { 
                  ...defaultContent.config, 
                  ...data.data.config,
                  menuLabels: { ...defaultContent.config.menuLabels, ...data.data.config?.menuLabels }
                }
            };
            setContent(merged);
            setIsConnected(true);
          }
        } else {
            console.info("Supabase Key invalid or missing. Running in offline/demo mode.");
        }
      } catch (e) {
        console.error("Supabase Initialization Failed", e);
      } finally {
        setIsLoading(false);
      }
    };

    initSupabase();
  }, []);

  const saveCredentials = (url: string, key: string) => {
    if (url) localStorage.setItem(STORAGE_KEY_URL, url);
    if (key) localStorage.setItem(STORAGE_KEY_KEY, key);
    // Reload to apply changes
    window.location.reload(); 
  };

  const updateContent = async (newContent: any): Promise<boolean> => {
    setContent(newContent);

    if (supabaseClient) {
      try {
        const { error } = await supabaseClient
          .from('site_content')
          .upsert({ id: 1, data: newContent });

        if (error) {
          console.error("Supabase Save Error:", error.message);
          return false;
        }
        console.log("Saved to Supabase successfully");
        return true;
      } catch (e) {
        console.error("Unexpected error saving to Supabase", e);
        return false;
      }
    } else {
      console.warn("No Supabase client connected. Content updated locally only.");
      return true;
    }
  };

  const resetContent = () => {
    setContent(defaultContent);
    if (supabaseClient) {
      updateContent(defaultContent);
    }
  };

  if (isLoading) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#E4007C]"></div>
        </div>
    );
  }

  return (
    <ContentContext.Provider value={{ 
      content, 
      updateContent, 
      resetContent, 
      saveCredentials,
      isConnected,
      isLoading,
      supabaseClient, 
      config // Expose config so settings page can show current values
    }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => useContext(ContentContext);
