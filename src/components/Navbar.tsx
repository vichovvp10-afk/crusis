import React from 'react';
import { CatholicCrossLogo } from './CatholicCrossLogo';
import { Language } from '../types';
import { 
  Map, 
  Calendar as CalendarIcon, 
  BookOpen, 
  Sparkles, 
  Newspaper, 
  Users, 
  Download, 
  Globe 
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  onOpenApkModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  language,
  setLanguage,
  onOpenApkModal
}) => {
  const tabs = [
    { id: 'stories', label: 'Rutas e Historias', icon: Map },
    { id: 'calendar', label: 'Calendario Litúrgico', icon: CalendarIcon },
    { id: 'rosary', label: 'Santo Rosario y Rezos', icon: BookOpen },
    { id: 'formation', label: 'Formación y Curiosidades', icon: Sparkles },
    { id: 'news', label: 'Noticias Católicas', icon: Newspaper },
    { id: 'friends', label: 'Red de Oración', icon: Users },
  ];

  const languageLabels: Record<Language, string> = {
    es: 'ES (Español)',
    en: 'EN (English)',
    la: 'LA (Latine)',
    it: 'IT (Italiano)',
    fr: 'FR (Français)',
    pt: 'PT (Português)'
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#D4AF37] shadow-xs">
      {/* Top Banner Accent Bar */}
      <div className="bg-[#2C241E] text-[#FFF8E7] text-xs py-1.5 px-4 text-center font-medium flex items-center justify-between border-b border-[#D4AF37]/30">
        <span className="truncate mx-auto text-[11px] font-sans tracking-wide">
          ✝️ <i className="font-serif">"Yo soy el Camino, la Verdad y la Vida"</i> — San Juan 14, 6
        </span>
        <button 
          onClick={onOpenApkModal}
          className="hidden sm:flex items-center gap-1.5 bg-[#D4AF37] text-[#2C241E] px-3 py-0.5 rounded-full font-bold text-[10px] tracking-wider uppercase hover:bg-[#B8860B] hover:text-white transition-all shadow-2xs"
        >
          <Download className="w-3 h-3" />
          <span>App / APK</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Brand */}
          <div 
            onClick={() => setActiveTab('stories')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <CatholicCrossLogo size={36} className="transform group-hover:scale-105 transition-transform" />
            <div>
              <h1 className="font-serif text-2xl font-bold tracking-tight text-[#2C241E] flex items-center gap-1">
                CRUCIS
              </h1>
              <p className="text-[9px] font-sans text-[#D4AF37] tracking-[0.2em] uppercase font-bold">
                Plataforma Católica
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1.5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                    isActive
                      ? 'bg-[#2C241E] text-white shadow-sm ring-1 ring-[#D4AF37]'
                      : 'text-[#6B5E4C] hover:text-[#D4AF37] hover:bg-[#FCFAF7]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#D4AF37]' : 'text-[#6B5E4C]'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Language Selector & APK button */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <div className="relative flex items-center bg-[#FCFAF7] border border-[#E5E0D8] hover:border-[#D4AF37] rounded-full px-3 py-1 text-xs text-[#2C241E] transition-colors">
              <Globe className="w-3.5 h-3.5 text-[#D4AF37] mr-1.5 shrink-0" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-transparent font-medium cursor-pointer focus:outline-none text-xs text-[#2C241E]"
              >
                {Object.entries(languageLabels).map(([code, label]) => (
                  <option key={code} value={code} className="bg-white text-[#2C241E]">
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {/* Mobile APK button */}
            <button
              onClick={onOpenApkModal}
              className="sm:hidden flex items-center gap-1 bg-[#D4AF37] text-[#2C241E] p-2 rounded-full font-bold text-xs shadow-xs"
              title="Instalar App / APK"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile Tab Scrollbar */}
        <div className="lg:hidden flex overflow-x-auto py-2 gap-1.5 no-scrollbar border-t border-[#E5E0D8]">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#2C241E] text-white shadow-xs ring-1 ring-[#D4AF37]'
                    : 'bg-[#FCFAF7] text-[#6B5E4C] border border-[#E5E0D8]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#D4AF37]' : 'text-[#6B5E4C]'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
};
