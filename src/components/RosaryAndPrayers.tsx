import React, { useState } from 'react';
import { CATHOLIC_PRAYERS, ROSARY_MYSTERIES } from '../data/catholicData';
import { Language, MysteryType } from '../types';
import { 
  BookOpen, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles, 
  Languages, 
  Heart 
} from 'lucide-react';

interface RosaryAndPrayersProps {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const RosaryAndPrayers: React.FC<RosaryAndPrayersProps> = ({
  language,
  setLanguage
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'rosary' | 'prayers'>('rosary');
  
  // Rosary State
  const [selectedMysteryKey, setSelectedMysteryKey] = useState<MysteryType>('gozosos');
  const [currentDecadeIndex, setCurrentDecadeIndex] = useState<number>(0);
  const [currentBeadIndex, setCurrentBeadIndex] = useState<number>(0); // 0: Sign of cross, 1-3: Ave Marias, 4: Gloria, 5-14: 10 Avemarias
  const [isAudioSpeaking, setIsAudioSpeaking] = useState<boolean>(false);
  const [showLatinComparison, setShowLatinComparison] = useState<boolean>(false);

  // Prayer Book State
  const [selectedPrayerId, setSelectedPrayerId] = useState<string>('padrenuestro');

  const mysteryData = ROSARY_MYSTERIES[selectedMysteryKey];
  const activeDecade = mysteryData.decades[currentDecadeIndex] || mysteryData.decades[0];
  const activePrayer = CATHOLIC_PRAYERS.find(p => p.id === selectedPrayerId) || CATHOLIC_PRAYERS[0];

  // Speech Synth
  const speakCurrentText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (isAudioSpeaking) {
        setIsAudioSpeaking(false);
      } else {
        const utterance = new SpeechSynthesisUtterance(text);
        const langMap: Record<Language, string> = {
          es: 'es-ES',
          en: 'en-US',
          la: 'it-IT', // Latin standard ecclesiastical pronunciation
          it: 'it-IT',
          fr: 'fr-FR',
          pt: 'pt-PT'
        };
        utterance.lang = langMap[language] || 'es-ES';
        utterance.onend = () => setIsAudioSpeaking(false);
        utterance.onerror = () => setIsAudioSpeaking(false);
        setIsAudioSpeaking(true);
        window.speechSynthesis.speak(utterance);
      }
    }
  };

  const getBeadPrayerText = () => {
    const padrenuestro = CATHOLIC_PRAYERS.find(p => p.id === 'padrenuestro')?.text[language] || '';
    const avemaria = CATHOLIC_PRAYERS.find(p => p.id === 'avemaria')?.text[language] || '';
    const gloria = CATHOLIC_PRAYERS.find(p => p.id === 'gloria')?.text[language] || '';

    if (currentBeadIndex === 0) return padrenuestro;
    if (currentBeadIndex >= 1 && currentBeadIndex <= 10) return avemaria;
    return gloria;
  };

  const getBeadPrayerTextLatin = () => {
    const padrenuestro = CATHOLIC_PRAYERS.find(p => p.id === 'padrenuestro')?.text['la'] || '';
    const avemaria = CATHOLIC_PRAYERS.find(p => p.id === 'avemaria')?.text['la'] || '';
    const gloria = CATHOLIC_PRAYERS.find(p => p.id === 'gloria')?.text['la'] || '';

    if (currentBeadIndex === 0) return padrenuestro;
    if (currentBeadIndex >= 1 && currentBeadIndex <= 10) return avemaria;
    return gloria;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Header & Subtabs */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#E5E0D8] pb-4">
        <div>
          <h2 className="font-serif text-3xl font-bold text-[#2C241E]">
            Devocionario y Santo Rosario Interactivo
          </h2>
          <p className="text-xs text-[#6B5E4C]">
            Reza en tu idioma nativo o en latín eclesiástico con guía paso a paso y locución en audio.
          </p>
        </div>

        {/* Subtab Toggle */}
        <div className="flex items-center bg-white p-1 rounded-full border border-[#E5E0D8] shadow-xs">
          <button
            onClick={() => setActiveSubTab('rosary')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              activeSubTab === 'rosary'
                ? 'bg-[#2C241E] text-white shadow-xs ring-1 ring-[#D4AF37]'
                : 'text-[#6B5E4C] hover:text-[#2C241E]'
            }`}
          >
            📿 Guía del Santo Rosario
          </button>
          <button
            onClick={() => setActiveSubTab('prayers')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              activeSubTab === 'prayers'
                ? 'bg-[#2C241E] text-white shadow-xs ring-1 ring-[#D4AF37]'
                : 'text-[#6B5E4C] hover:text-[#2C241E]'
            }`}
          >
            📖 Devocionario Católico
          </button>
        </div>
      </div>

      {/* SUBTAB 1: SANTO ROSARIO INTERACTIVO */}
      {activeSubTab === 'rosary' && (
        <div className="space-y-6">
          
          {/* Mystery Category Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(Object.keys(ROSARY_MYSTERIES) as MysteryType[]).map((key) => {
              const item = ROSARY_MYSTERIES[key];
              const isSelected = selectedMysteryKey === key;
              return (
                <button
                  key={key}
                  onClick={() => {
                    setSelectedMysteryKey(key);
                    setCurrentDecadeIndex(0);
                    setCurrentBeadIndex(0);
                  }}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    isSelected
                      ? 'bg-[#5C1D24] text-[#FFF8E7] border-[#D4AF37] shadow-md ring-2 ring-[#D4AF37]/50'
                      : 'bg-white text-[#2C2621] border-[#D4AF37]/30 hover:bg-[#FAF7F2]'
                  }`}
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider block text-[#D4AF37]">
                    {item.days}
                  </span>
                  <h4 className="font-cinzel text-sm font-extrabold mt-0.5">
                    {item.name}
                  </h4>
                </button>
              );
            })}
          </div>

          {/* Interactive Rosary Deck */}
          <div className="bg-white rounded-3xl border border-[#D4AF37]/30 sacred-shadow p-6 sm:p-8 space-y-6">
            
            {/* Mystery & Decade Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#D4AF37]/20 pb-4">
              <div>
                <span className="text-xs font-bold text-[#8B6508] bg-[#F2ECE1] px-3 py-1 rounded-full border border-[#D4AF37]/30">
                  Misterio {currentDecadeIndex + 1} de 5: {activeDecade.fruitOfMystery}
                </span>
                <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-[#5C1D24] mt-2">
                  {activeDecade.title}
                </h3>
                <p className="text-xs text-[#8B6508] font-semibold mt-0.5">
                  Cita Bíblica: {activeDecade.scriptureReference}
                </p>
              </div>

              {/* Latin side-by-side toggle button */}
              <button
                onClick={() => setShowLatinComparison(!showLatinComparison)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                  showLatinComparison
                    ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                    : 'bg-[#FAF7F2] text-[#5C1D24] border-[#D4AF37]/40'
                }`}
              >
                <Languages className="w-3.5 h-3.5" />
                <span>{showLatinComparison ? 'Modo Español' : 'Ver en Latín (Latine)'}</span>
              </button>
            </div>

            {/* Meditation Quote */}
            <div className="bg-[#FAF7F2] p-4 rounded-2xl border-l-4 border-[#D4AF37]">
              <p className="text-xs sm:text-sm text-[#4A3E35] font-serif leading-relaxed italic">
                "{activeDecade.meditation}"
              </p>
            </div>

            {/* Visual Bead Stepper Counter */}
            <div className="space-y-3 bg-[#FAF7F2] p-5 rounded-2xl border border-[#D4AF37]/30">
              <div className="flex items-center justify-between text-xs font-bold text-[#5C1D24]">
                <span>CONTADOR DE PERLAS DEL ROSARIO</span>
                <span>
                  {currentBeadIndex === 0 && 'Cuenta Inicial: Padrenuestro'}
                  {currentBeadIndex >= 1 && currentBeadIndex <= 10 && `Avemaría ${currentBeadIndex} de 10`}
                  {currentBeadIndex === 11 && 'Gloria al Padre'}
                </span>
              </div>

              {/* Beads Visual Row */}
              <div className="flex items-center justify-center gap-2 flex-wrap py-2">
                {/* Padrenuestro bead */}
                <button
                  onClick={() => setCurrentBeadIndex(0)}
                  className={`w-10 h-10 rounded-full font-bold text-xs flex items-center justify-center transition-all ${
                    currentBeadIndex === 0
                      ? 'bg-[#5C1D24] text-white ring-4 ring-[#D4AF37] scale-110 shadow-md'
                      : 'bg-[#D4AF37] text-black hover:scale-105'
                  }`}
                  title="Padrenuestro"
                >
                  P
                </button>

                {/* 10 Avemaria Beads */}
                {Array.from({ length: 10 }).map((_, i) => {
                  const beadNum = i + 1;
                  const isCurrent = currentBeadIndex === beadNum;
                  const isPast = currentBeadIndex > beadNum;
                  return (
                    <button
                      key={beadNum}
                      onClick={() => setCurrentBeadIndex(beadNum)}
                      className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center transition-all ${
                        isCurrent
                          ? 'bg-[#5C1D24] text-[#FFF8E7] ring-4 ring-[#D4AF37] scale-110 shadow-md'
                          : isPast
                          ? 'bg-[#8B6508] text-white opacity-80'
                          : 'bg-[#E5DEC9] text-[#5C1D24] hover:bg-[#D4AF37]/40'
                      }`}
                      title={`Avemaría ${beadNum}`}
                    >
                      {beadNum}
                    </button>
                  );
                })}

                {/* Gloria bead */}
                <button
                  onClick={() => setCurrentBeadIndex(11)}
                  className={`w-9 h-9 rounded-full font-bold text-xs flex items-center justify-center transition-all ${
                    currentBeadIndex === 11
                      ? 'bg-[#5C1D24] text-white ring-4 ring-[#D4AF37] scale-110 shadow-md'
                      : 'bg-[#D4AF37] text-black hover:scale-105'
                  }`}
                  title="Gloria al Padre"
                >
                  G
                </button>
              </div>

              {/* Bead Controls (Anterior / Siguiente) */}
              <div className="flex items-center justify-between pt-2">
                <button
                  disabled={currentBeadIndex === 0 && currentDecadeIndex === 0}
                  onClick={() => {
                    if (currentBeadIndex > 0) {
                      setCurrentBeadIndex(prev => prev - 1);
                    } else if (currentDecadeIndex > 0) {
                      setCurrentDecadeIndex(prev => prev - 1);
                      setCurrentBeadIndex(11);
                    }
                  }}
                  className="flex items-center gap-1 text-xs font-bold text-[#5C1D24] disabled:opacity-30 hover:bg-[#F2ECE1] px-3 py-1.5 rounded-lg"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Perla Anterior</span>
                </button>

                <button
                  onClick={() => speakCurrentText(showLatinComparison ? getBeadPrayerTextLatin() : getBeadPrayerText())}
                  className="flex items-center gap-1.5 bg-[#5C1D24] text-[#FFF8E7] hover:bg-[#721C24] px-4 py-1.5 rounded-xl text-xs font-bold shadow-xs transition-all"
                >
                  {isAudioSpeaking ? <VolumeX className="w-4 h-4 text-[#D4AF37]" /> : <Volume2 className="w-4 h-4 text-[#D4AF37]" />}
                  <span>{isAudioSpeaking ? 'Detener Audio' : 'Recitar Oración (Audio)'}</span>
                </button>

                <button
                  onClick={() => {
                    if (currentBeadIndex < 11) {
                      setCurrentBeadIndex(prev => prev + 1);
                    } else if (currentDecadeIndex < 4) {
                      setCurrentDecadeIndex(prev => prev + 1);
                      setCurrentBeadIndex(0);
                    }
                  }}
                  className="flex items-center gap-1 text-xs font-bold text-[#5C1D24] hover:bg-[#F2ECE1] px-3 py-1.5 rounded-lg"
                >
                  <span>Siguiente Perla</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Active Bead Prayer Text Card */}
            <div className="bg-[#FFFDF9] p-6 rounded-2xl border-2 border-[#D4AF37] space-y-4">
              <h4 className="font-cinzel text-lg font-bold text-[#5C1D24]">
                {showLatinComparison ? 'Oración en Latín Eclesiástico' : `Oración (${language.toUpperCase()})`}
              </h4>
              <p className="text-base sm:text-lg text-[#2C2621] leading-relaxed font-serif text-justify font-medium">
                {showLatinComparison ? getBeadPrayerTextLatin() : getBeadPrayerText()}
              </p>
            </div>

          </div>

        </div>
      )}

      {/* SUBTAB 2: DEVOCIONARIO CATÓLICO MULTILINGÜE */}
      {activeSubTab === 'prayers' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Left Prayer Selector */}
          <div className="md:col-span-4 bg-white rounded-2xl p-4 border border-[#D4AF37]/30 sacred-shadow space-y-2">
            <h3 className="font-cinzel text-base font-bold text-[#5C1D24] border-b border-[#D4AF37]/20 pb-2">
              Oraciones Católicas
            </h3>
            <div className="space-y-1 max-h-[500px] overflow-y-auto">
              {CATHOLIC_PRAYERS.map((prayer) => {
                const isSelected = prayer.id === selectedPrayerId;
                return (
                  <button
                    key={prayer.id}
                    onClick={() => setSelectedPrayerId(prayer.id)}
                    className={`w-full text-left px-3.5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      isSelected
                        ? 'bg-[#5C1D24] text-[#FFF8E7] shadow-xs'
                        : 'bg-[#FAF7F2] text-[#2C2621] hover:bg-[#F2ECE1]'
                    }`}
                  >
                    {prayer.title[language] || prayer.title.es}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Selected Prayer View */}
          <div className="md:col-span-8 bg-white rounded-2xl p-6 sm:p-8 border border-[#D4AF37]/30 sacred-shadow space-y-6">
            <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF37] bg-[#5C1D24] px-2.5 py-0.5 rounded-md">
                  Oración Católica Tradicional
                </span>
                <h3 className="font-cinzel text-2xl font-bold text-[#5C1D24] mt-2">
                  {activePrayer.title[language] || activePrayer.title.es}
                </h3>
              </div>

              <button
                onClick={() => speakCurrentText(activePrayer.text[language] || activePrayer.text.es)}
                className="flex items-center gap-1.5 bg-[#D4AF37] text-black px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#E6C665]"
              >
                <Volume2 className="w-4 h-4" />
                <span>Escuchar</span>
              </button>
            </div>

            {/* Prayer Text */}
            <div className="bg-[#FFFDF9] p-6 rounded-2xl border border-[#D4AF37]/30">
              <p className="text-base sm:text-xl text-[#2C2621] leading-relaxed font-serif text-justify font-medium">
                {activePrayer.text[language] || activePrayer.text.es}
              </p>
            </div>

            {/* Latin Equivalent Box */}
            {activePrayer.text.la && language !== 'la' && (
              <div className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#D4AF37]/30 space-y-2">
                <span className="text-xs font-bold text-[#8B6508] uppercase tracking-wider block">
                  Versión en Latín (Latine)
                </span>
                <p className="text-sm sm:text-base text-[#4A3E35] font-serif italic">
                  {activePrayer.text.la}
                </p>
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
