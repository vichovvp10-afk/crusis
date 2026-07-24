import React, { useState } from 'react';
import { CURRENT_LITURGICAL_DAY } from '../data/catholicData';
import { LiturgicalColor } from '../types';
import { 
  Calendar as CalendarIcon, 
  Bell, 
  BookOpen, 
  Sparkles, 
  Share2, 
  ExternalLink, 
  Check,
  Award
} from 'lucide-react';

export const LiturgicalCalendarView: React.FC = () => {
  const [liturgicalDay, setLiturgicalDay] = useState(CURRENT_LITURGICAL_DAY);
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(true);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'readings' | 'saint' | 'reflection'>('readings');

  const colorStyles: Record<LiturgicalColor, { bg: string; text: string; border: string; name: string }> = {
    verde: { bg: 'bg-emerald-800', text: 'text-emerald-50', border: 'border-emerald-600', name: 'Tiempo Ordinario (Verde)' },
    morado: { bg: 'bg-purple-900', text: 'text-purple-50', border: 'border-purple-600', name: 'Cuaresma / Adviento (Morado)' },
    blanco: { bg: 'bg-amber-100', text: 'text-amber-900', border: 'border-amber-400', name: 'Pascua / Navidad / Solemnidad (Blanco)' },
    rojo: { bg: 'bg-red-800', text: 'text-red-50', border: 'border-red-600', name: 'Pentecostés / Mártires (Rojo)' },
    rosado: { bg: 'bg-pink-700', text: 'text-pink-50', border: 'border-pink-400', name: 'Gaudete / Laetare (Rosado)' }
  };

  const currentColorStyle = colorStyles[liturgicalDay.color];

  // Google Calendar Link generator
  const getGoogleCalendarUrl = () => {
    const title = encodeURIComponent(`Fiesta Católica: ${liturgicalDay.saintOfDay}`);
    const details = encodeURIComponent(`${liturgicalDay.dayName}\nLectura: ${liturgicalDay.gospel.reference}\nCrucis App`);
    const date = '20260724T090000Z/20260724T100000Z';
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&dates=${date}`;
  };

  const copyDayShare = () => {
    navigator.clipboard.writeText(`Evangelio y Santo del Día - Crucis: ${liturgicalDay.saintOfDay}. Evangelio: ${liturgicalDay.gospel.reference}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Liturgical Day Banner Header */}
      <div className={`rounded-3xl p-6 sm:p-8 ${currentColorStyle.bg} ${currentColorStyle.text} shadow-xl border-2 ${currentColorStyle.border} relative overflow-hidden`}>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-semibold tracking-wide">
              <CalendarIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{liturgicalDay.dateString} — {currentColorStyle.name}</span>
            </div>
            <h2 className="font-cinzel text-2xl sm:text-4xl font-extrabold drop-shadow-sm">
              {liturgicalDay.dayName}
            </h2>
            <p className="text-sm opacity-90 font-sans flex items-center gap-2">
              <Award className="w-4 h-4 text-[#D4AF37]" />
              <span>Santo del Día: <strong>{liturgicalDay.saintOfDay}</strong></span>
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={getGoogleCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#D4AF37] text-[#2C2621] hover:bg-[#E6C665] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold shadow-md transition-colors"
            >
              <CalendarIcon className="w-4 h-4" />
              <span>Añadir a Google Calendar</span>
              <ExternalLink className="w-3 h-3 ml-1" />
            </a>

            <button
              onClick={copyDayShare}
              className="inline-flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors"
            >
              {copiedLink ? <Check className="w-4 h-4 text-green-300" /> : <Share2 className="w-4 h-4" />}
              <span>{copiedLink ? 'Copiado' : 'Compartir'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Catholic Notifications Settings card */}
      <div className="bg-white rounded-3xl p-6 border border-[#E5E0D8] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-[#FCFAF7] rounded-2xl text-[#2C241E] border border-[#E5E0D8]">
            <Bell className="w-5 h-5 text-[#D4AF37]" />
          </div>
          <div>
            <h4 className="font-serif text-base font-bold text-[#2C241E]">
              Notificaciones Católicas Diarias
            </h4>
            <p className="text-xs text-[#6B5E4C]">
              Recibe avisos solemnes para el Ángelus a las 12:00, el Santo del Día y el momento del Rosario.
            </p>
          </div>
        </div>

        <button
          onClick={() => setNotificationsEnabled(!notificationsEnabled)}
          className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all ${
            notificationsEnabled
              ? 'bg-[#2C241E] text-white ring-1 ring-[#D4AF37] shadow-xs'
              : 'bg-[#FCFAF7] text-[#6B5E4C] border border-[#E5E0D8]'
          }`}
        >
          {notificationsEnabled ? '🔔 Notificaciones Activas' : '🔕 Notificaciones Desactivadas'}
        </button>
      </div>

      {/* Tabs: Lecturas de la Misa | Biografía del Santo */}
      <div className="bg-white rounded-3xl border border-[#E5E0D8] shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex border-b border-[#E5E0D8] gap-6">
          <button
            onClick={() => setActiveTab('readings')}
            className={`pb-3 text-xs sm:text-sm font-serif font-bold border-b-2 transition-all ${
              activeTab === 'readings'
                ? 'border-[#D4AF37] text-[#2C241E]'
                : 'border-transparent text-[#6B5E4C] hover:text-[#2C241E]'
            }`}
          >
            Lecturas de la Misa
          </button>
          <button
            onClick={() => setActiveTab('saint')}
            className={`pb-3 text-xs sm:text-sm font-serif font-bold border-b-2 transition-all ${
              activeTab === 'saint'
                ? 'border-[#D4AF37] text-[#2C241E]'
                : 'border-transparent text-[#6B5E4C] hover:text-[#2C241E]'
            }`}
          >
            Vida del Santo del Día
          </button>
        </div>

        {/* Tab 1: Lecturas del Día */}
        {activeTab === 'readings' && (
          <div className="space-y-6">
            
            {/* Primera Lectura */}
            <div className="bg-[#FCFAF7] p-5 rounded-2xl border border-[#E5E0D8] space-y-2">
              <div className="flex items-center justify-between text-[10px] font-bold text-[#D4AF37] uppercase tracking-[0.2em]">
                <span>PRIMERA LECTURA</span>
                <span>{liturgicalDay.firstReading.reference}</span>
              </div>
              <p className="text-sm sm:text-base text-[#2C241E] leading-relaxed font-serif">
                {liturgicalDay.firstReading.text}
              </p>
            </div>

            {/* Salmo Responsorial */}
            <div className="bg-[#FCFAF7] p-5 rounded-2xl border border-[#E5E0D8] space-y-2">
              <div className="flex items-center justify-between text-[10px] font-bold text-[#D4AF37] uppercase tracking-[0.2em]">
                <span>SALMO RESPONSORIAL</span>
                <span>{liturgicalDay.psalm.reference}</span>
              </div>
              <p className="font-cormorant italic text-base font-bold text-[#2C241E]">
                R/. {liturgicalDay.psalm.response}
              </p>
              <p className="text-sm text-[#2C241E] leading-relaxed font-serif">
                {liturgicalDay.psalm.text}
              </p>
            </div>

            {/* Evangelio del Día */}
            <div className="bg-white p-6 rounded-2xl border-2 border-[#D4AF37] space-y-3 shadow-xs">
              <div className="flex items-center justify-between text-[10px] font-bold text-[#2C241E]">
                <span className="flex items-center gap-1.5 uppercase tracking-[0.2em]">
                  <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                  <span>SANTO EVANGELIO DEL DÍA</span>
                </span>
                <span className="bg-[#2C241E] text-white px-3 py-1 rounded-full font-sans text-xs">
                  {liturgicalDay.gospel.reference}
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#2C241E] leading-relaxed font-serif text-justify font-medium">
                {liturgicalDay.gospel.text}
              </p>
            </div>

          </div>
        )}

        {/* Tab 2: Vida del Santo del Día */}
        {activeTab === 'saint' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3.5 bg-[#FCFAF7] p-4 rounded-2xl border border-[#E5E0D8]">
              <Award className="w-8 h-8 text-[#D4AF37] shrink-0" />
              <div>
                <h3 className="font-serif text-xl font-bold text-[#2C241E]">
                  {liturgicalDay.saintOfDay}
                </h3>
                <p className="text-xs text-[#D4AF37] font-bold uppercase tracking-wider">
                  {liturgicalDay.saintTitle}
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#E5E0D8] text-sm sm:text-base text-[#2C241E] leading-relaxed font-sans space-y-3">
              <p className="text-[#6B5E4C]">{liturgicalDay.saintBiography}</p>
              <div className="p-4 bg-[#FCFAF7] rounded-xl text-xs font-semibold text-[#2C241E] border-l-4 border-[#D4AF37] border-t border-r border-b border-[#E5E0D8]">
                🙏 Oración: "Señor Dios todopoderoso, que concediste a tus Santos la gracia de la fidelidad heroica, concede por su intercesión la perseverancia en la fe a todos tus fieles. Amén."
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
