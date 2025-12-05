
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, Instagram, Facebook, Mail } from 'lucide-react';
import { useContent } from '../contexts/ContentContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { content } = useContent();

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);

  const isActive = (path: string) => location.pathname === path;

  // Admin dashboard should remain light for readability
  const isAdminDashboard = location.pathname.startsWith('/admin/dashboard');

  // Official Hult Prize Logo from content or default
  const LOGO_URL = content.logo || "https://ik.imagekit.io/98jduiccr/craiyon_115508_image.png";

  const hiddenMenus = content.config?.hiddenMenus || [];
  const menuLabels = content.config?.menuLabels || {};
  const footer = content.footer || {};

  // Define default labels if not present in config
  const getMenuLabel = (path: string, defaultLabel: string) => {
    return menuLabels[path] || defaultLabel;
  };

  return (
    <div className={`min-h-screen w-full flex flex-col font-sans relative selection:bg-pink-100 selection:text-[#E4007C] ${
      isAdminDashboard 
        ? 'bg-gray-50 text-gray-900' 
        : 'bg-gradient-to-br from-[#E4007C] via-[#A855F7] to-[#7A1CAC] text-white' /* Lighter Vibrant Gradient */
    }`}>
      
      {/* GLOBAL DYNAMIC BACKGROUND IMAGE (Non-Admin Pages) */}
      {!isAdminDashboard && content.hero.heroImage && (
        <div 
          className="absolute top-0 left-0 w-full h-[130vh] z-0 pointer-events-none overflow-hidden"
          style={{ 
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%)', 
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%)' 
          }}
        >
            <img 
              src={content.hero.heroImage} 
              alt="Background Visual" 
              className="w-full h-full object-cover opacity-[0.25] animate-ken-burns"
            />
            {/* Lighter Gradient Overlay for Image Tinting */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#7A1CAC]/40 via-[#A855F7]/20 to-[#E4007C]/10 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#7A1CAC]/10 to-[#7A1CAC]/30"></div>
        </div>
      )}

      {/* Navigation */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        isAdminDashboard ? 'bg-white shadow-sm' : 'bg-black/10 backdrop-blur-xl border-b border-white/10'
      }`}>
        {isAdminDashboard && <div className="h-1 bg-gradient-to-r from-[#E4007C] via-[#7A1CAC] to-[#E4007C]"></div>}
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 md:h-20">
            {/* Google AI Studio Style Header: [Logo] | [Project Name] */}
            <Link to="/" className="flex-shrink-0 flex items-center gap-4 group">
              {/* Logo */}
              <img 
                src={LOGO_URL}
                alt="Hult Prize Logo" 
                className={`h-12 w-auto object-contain transition-all ${
                  isAdminDashboard 
                    ? 'invert filter' // Invert white logo to black for white admin background
                    : '' // Keep white for dark background
                }`}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
              {/* Fallback Text */}
              <span className={`hidden text-xl font-bold tracking-tight ${isAdminDashboard ? 'text-gray-900' : 'text-white'}`}>HULT PRIZE</span>
              
              {/* Divider */}
              <div className={`h-8 w-px ${isAdminDashboard ? 'bg-gray-300' : 'bg-white/40'}`}></div>

              {/* University Name (Project Style) */}
              <span className={`font-medium text-lg md:text-xl tracking-tight leading-none ${isAdminDashboard ? 'text-gray-600' : 'text-white/90'}`}>
                University of Rajshahi
              </span>
            </Link>
            
            <div className="hidden lg:block">
              <div className="ml-10 flex items-center space-x-1">
                {[
                  { path: '/', label: 'Home' },
                  { path: '/how-it-works', label: 'How it Works' },
                  { path: '/events', label: 'Events' },
                  { path: '/activities', label: 'Activities' },
                  { path: '/team', label: 'Team' },
                  { path: '/about', label: 'About' },
                  { path: '/results', label: 'Results' },
                ].map(item => (
                  !hiddenMenus.includes(item.path) && (
                    <Link 
                      key={item.path}
                      to={item.path} 
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        isActive(item.path) 
                          ? (isAdminDashboard ? 'text-[#E4007C] bg-pink-50' : 'bg-white/10 text-white') 
                          : (isAdminDashboard ? 'text-gray-600 hover:text-[#E4007C]' : 'text-white/80 hover:text-white hover:bg-white/5')
                      }`}
                    >
                      {getMenuLabel(item.path, item.label)}
                    </Link>
                  )
                ))}

                {!isAdminDashboard && !hiddenMenus.includes('/register') && (
                  <Link 
                    to="/register" 
                    className={`ml-4 px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5 ${
                      isActive('/register') 
                        ? 'bg-[#E4007C] text-white ring-4 ring-[#E4007C]/30' 
                        : 'bg-[#E4007C] text-white hover:bg-[#c9006b]'
                    }`}
                  >
                    Register Now
                  </Link>
                )}
                {isAdminDashboard && (
                   <Link to="/" className="ml-4 px-6 py-2 rounded-full text-sm font-bold border border-gray-300 hover:bg-gray-100 text-gray-700">
                     View Site
                   </Link>
                )}
              </div>
            </div>

            <div className="-mr-2 flex lg:hidden">
              <button
                onClick={toggleMenu}
                className={`inline-flex items-center justify-center p-2 rounded-md focus:outline-none transition-colors ${
                  isAdminDashboard ? 'text-gray-600 hover:bg-gray-100' : 'text-white hover:bg-white/10'
                }`}
              >
                {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className={`lg:hidden absolute w-full z-50 shadow-2xl animate-fade-in ${
            isAdminDashboard ? 'bg-white border-b border-gray-200' : 'bg-[#7A1CAC]/95 backdrop-blur-xl border-b border-white/10'
          }`}>
            <div className="px-4 pt-4 pb-6 space-y-2">
              {[
                  { path: '/', label: 'Home' },
                  { path: '/how-it-works', label: 'How it Works' },
                  { path: '/events', label: 'Events' },
                  { path: '/activities', label: 'Activities' },
                  { path: '/team', label: 'Team' },
                  { path: '/about', label: 'About' },
                  { path: '/results', label: 'Results' },
              ].map(item => (
                !hiddenMenus.includes(item.path) && (
                  <Link 
                    key={item.path}
                    to={item.path} 
                    onClick={closeMenu}
                    className={`block px-4 py-3 rounded-xl text-lg font-bold transition-colors ${
                      isAdminDashboard ? 'text-gray-700 hover:bg-pink-50' : 'text-white hover:bg-white/10'
                    }`}
                  >
                    {getMenuLabel(item.path, item.label)}
                  </Link>
                )
              ))}
              
              {!hiddenMenus.includes('/register') && (
                <Link 
                  to="/register" 
                  onClick={closeMenu}
                  className="block px-4 py-4 rounded-xl text-lg font-bold bg-[#E4007C] text-white shadow-lg mt-4 text-center"
                >
                  Register Now
                </Link>
              )}
              <Link
                to="/admin"
                onClick={closeMenu}
                className={`block px-4 py-4 rounded-xl text-sm font-medium mt-2 text-center ${
                  isAdminDashboard ? 'text-gray-400' : 'text-white/50 hover:text-white'
                }`}
              >
                Admin Access
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow relative z-10">
        {children}
      </main>

      {/* Footer */}
      {!isAdminDashboard && (
        <footer className="bg-black/80 text-white mt-auto pt-16 pb-8 border-t border-white/10 relative z-20 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-12 mb-12 text-center md:text-left">
              <div>
                <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
                  {/* Logo Image in Footer - Always White */}
                  <img 
                    src={LOGO_URL}
                    alt="Hult Prize Logo"
                    className="h-10 w-auto opacity-90 object-contain"
                  />
                  <div className="h-5 w-px bg-white/30"></div>
                  <span className="font-medium text-lg tracking-tight text-white/90">University of Rajshahi</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto md:mx-0 font-medium">
                  {footer.text || "Leading a generation to change the world. The official Hult Prize On-Campus program at University of Rajshahi."}
                </p>
              </div>
              
              <div className="flex flex-col items-center">
                <h4 className="font-bold mb-6 text-white tracking-[0.2em] uppercase text-xs border-b-2 border-[#E4007C] pb-2">Connect With Us</h4>
                <div className="flex space-x-6">
                  {footer.facebook && (
                    <a href={footer.facebook} target="_blank" rel="noopener noreferrer" className="bg-white/5 p-3 rounded-full hover:bg-[#1877F2] hover:text-white transition-all transform hover:-translate-y-1">
                      <Facebook className="w-5 h-5" />
                    </a>
                  )}
                  {footer.instagram && (
                    <a href={footer.instagram} target="_blank" rel="noopener noreferrer" className="bg-white/5 p-3 rounded-full hover:bg-[#E4405F] hover:text-white transition-all transform hover:-translate-y-1">
                      <Instagram className="w-5 h-5" />
                    </a>
                  )}
                  {footer.email && (
                    <a href={`mailto:${footer.email}`} className="bg-white/5 p-3 rounded-full hover:bg-[#E4007C] hover:text-white transition-all transform hover:-translate-y-1">
                      <Mail className="w-5 h-5" />
                    </a>
                  )}
                </div>
                {footer.email && (
                  <a href={`mailto:${footer.email}`} className="mt-6 text-sm font-medium text-gray-500 hover:text-white transition-colors">
                    {footer.email}
                  </a>
                )}
              </div>

              <div className="flex flex-col items-center md:items-end justify-center">
                <Link to="/admin" className="text-xs font-bold text-gray-600 hover:text-white flex items-center gap-2 mb-6 transition-colors px-4 py-2 rounded-full border border-white/5 hover:border-white/20 hover:bg-white/5">
                   <User size={14} /> Admin Portal
                </Link>
                <div className="text-right">
                  <p className="text-xs text-gray-500 font-medium">© 2025 Hult Prize University of Rajshahi</p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
              <p className="text-gray-500">Changing the world through social enterprise.</p>
              <p className="flex items-center gap-1 mt-4 md:mt-0 font-medium text-gray-500">
                Developed by
                <a 
                  href="https://portfolionishan.netlify.app/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#E4007C] font-bold transition-colors ml-1 border-b border-transparent hover:border-[#E4007C]"
                >
                  Nishan Rahman
                </a>
              </p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default Layout;
