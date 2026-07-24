import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { StoryMap } from './components/StoryMap';
import { LiturgicalCalendarView } from './components/LiturgicalCalendarView';
import { RosaryAndPrayers } from './components/RosaryAndPrayers';
import { CatholicNewsView } from './components/CatholicNewsView';
import { FormationView } from './components/FormationView';
import { PrayerNetworkView } from './components/PrayerNetworkView';
import { ApkModal } from './components/ApkModal';
import { CatholicCrossLogo } from './components/CatholicCrossLogo';
import { Language } from './types';
import { Heart, ShieldCheck, Download, Globe } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('stories');
  const [language, setLanguage] = useState<Language>('es');
  const [isApkModalOpen, setIsApkModalOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2C2621] font-sans selection:bg-[#D4AF37]/30 selection:text-[#5C1D24]">
      
      {/* Neoclassical Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        language={language}
        setLanguage={setLanguage}
        onOpenApkModal={() => setIsApkModalOpen(true)}
      />

      {/* Main Tab View Content */}
      <main className="flex-1">
        {activeTab === 'stories' && <StoryMap />}
        {activeTab === 'calendar' && <LiturgicalCalendarView />}
        {activeTab === 'rosary' && (
          <RosaryAndPrayers language={language} setLanguage={setLanguage} />
        )}
        {activeTab === 'formation' && <FormationView />}
        {activeTab === 'news' && <CatholicNewsView />}
        {activeTab === 'friends' && <PrayerNetworkView />}
      </main>

      {/* Neoclassical Catholic Footer */}
      <footer className="bg-[#1C1917] text-[#FAF7F2] border-t-2 border-[#D4AF37]/40 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-3">
                <CatholicCrossLogo size={42} />
                <div>
                  <h3 className="font-cinzel text-2xl font-extrabold text-[#FFF8E7] tracking-wider">
                    CRUCIS
                  </h3>
                  <p className="text-[10px] font-sans text-[#D4AF37] tracking-widest uppercase">
                    Plataforma Católica Multilingüe
                  </p>
                </div>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-sans max-w-sm">
                Fiel exponente de la Doctrina de la Santa Iglesia Católica, Apostólica y Romana. Creada para profundizar, enseñar y fortalecer la fe a través de la oración, el estudio y la comunión.
              </p>
            </div>

            {/* Links Column */}
            <div className="md:col-span-4 space-y-2 text-xs text-gray-300">
              <h4 className="font-cinzel font-bold text-[#D4AF37] text-sm uppercase">Secciones de Crucis</h4>
              <ul className="space-y-1.5 font-medium">
                <li><button onClick={() => setActiveTab('stories')} className="hover:text-[#D4AF37]">Rutas de Jesús y los Santos</button></li>
                <li><button onClick={() => setActiveTab('calendar')} className="hover:text-[#D4AF37]">Calendario Litúrgico y Lecturas del Día</button></li>
                <li><button onClick={() => setActiveTab('rosary')} className="hover:text-[#D4AF37]">Santo Rosario Interactivo (6 Idiomas y Latín)</button></li>
                <li><button onClick={() => setActiveTab('formation')} className="hover:text-[#D4AF37]">Sacramentales y Consultas Catequéticas</button></li>
                <li><button onClick={() => setActiveTab('friends')} className="hover:text-[#D4AF37]">Red de Oración y Velas en Vivo</button></li>
              </ul>
            </div>

            {/* APK & App Column */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="font-cinzel font-bold text-[#D4AF37] text-sm uppercase">Instalación</h4>
              <button
                onClick={() => setIsApkModalOpen(true)}
                className="w-full bg-[#D4AF37] text-black font-bold py-2.5 px-4 rounded-xl text-xs hover:bg-[#E6C665] flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Instalar APK / Web App</span>
              </button>
              <div className="text-[11px] text-gray-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Doctrina 100% Católica</span>
              </div>
            </div>

          </div>

          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
            <p>© 2026 Crucis Catholic Platform. Ad Maiorem Dei Gloriam (AMDG).</p>
            <p className="font-serif italic text-gray-400">"Laudetur Iesus Christus. In saecula saeculorum. Amen."</p>
          </div>

        </div>
      </footer>

      {/* APK / PWA Modal */}
      <ApkModal
        isOpen={isApkModalOpen}
        onClose={() => setIsApkModalOpen(false)}
      />

    </div>
  );
}
