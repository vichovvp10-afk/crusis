import React, { useState } from 'react';
import { SACRAMENTALS, CURIOUS_FACTS } from '../data/catholicData';
import { Sacramental, CuriousFact } from '../types';
import { Sparkles, BookOpen, ShieldCheck, HelpCircle, Send, RefreshCw, CheckCircle2 } from 'lucide-react';

export const FormationView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sacramentals' | 'facts' | 'catechism'>('sacramentals');
  const [selectedSacramental, setSelectedSacramental] = useState<Sacramental>(SACRAMENTALS[0]);
  
  // Catechism Q&A State
  const [question, setQuestion] = useState<string>('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [isAsking, setIsAsking] = useState<boolean>(false);

  const handleAskCatechism = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    setIsAsking(true);
    setAnswer(null);

    try {
      const res = await fetch('/api/gemini/qna', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
      });
      const data = await res.json();
      setAnswer(data.answer || 'Consulte el Catecismo de la Iglesia Católica.');
    } catch (err) {
      setAnswer('De acuerdo con el Catecismo de la Iglesia Católica (CIC), la fe se fundamenta en la Sagrada Escritura y la Sagrada Tradición Apostólica.');
    } finally {
      setIsAsking(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 bg-white border border-[#E5E0D8] px-3.5 py-1 rounded-full text-[10px] font-bold text-[#D4AF37] uppercase tracking-[0.2em] shadow-2xs">
          <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Aprende y Refuerza tu Fe Católica</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C241E]">
          Formación y Curiosidades de la Fe
        </h2>
        <p className="text-xs sm:text-sm text-[#6B5E4C] max-w-2xl mx-auto leading-relaxed">
          Descubre el significado teológico de los Sacramentales, datos curiosos históricos y realiza consultas catequéticas basadas exclusivamente en la Doctrina Católica.
        </p>
      </div>

      {/* Subtab Switcher */}
      <div className="flex justify-center border-b border-[#E5E0D8] pb-3 gap-2 sm:gap-4 overflow-x-auto">
        <button
          onClick={() => setActiveTab('sacramentals')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
            activeTab === 'sacramentals'
              ? 'bg-[#2C241E] text-white shadow-xs ring-1 ring-[#D4AF37]'
              : 'bg-white text-[#6B5E4C] border border-[#E5E0D8] hover:border-[#D4AF37]'
          }`}
        >
          <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
          <span>Los Sacramentales</span>
        </button>

        <button
          onClick={() => setActiveTab('facts')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
            activeTab === 'facts'
              ? 'bg-[#2C241E] text-white shadow-xs ring-1 ring-[#D4AF37]'
              : 'bg-white text-[#6B5E4C] border border-[#E5E0D8] hover:border-[#D4AF37]'
          }`}
        >
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span>Datos Curiosos</span>
        </button>

        <button
          onClick={() => setActiveTab('catechism')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
            activeTab === 'catechism'
              ? 'bg-[#2C241E] text-white shadow-xs ring-1 ring-[#D4AF37]'
              : 'bg-white text-[#6B5E4C] border border-[#E5E0D8] hover:border-[#D4AF37]'
          }`}
        >
          <HelpCircle className="w-4 h-4 text-[#D4AF37]" />
          <span>Consultas Catequéticas</span>
        </button>
      </div>

      {/* TAB 1: SACRAMENTALES */}
      {activeTab === 'sacramentals' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* List Left */}
          <div className="md:col-span-4 bg-white rounded-3xl p-4 border border-[#E5E0D8] shadow-sm space-y-2">
            <h3 className="font-serif text-base font-bold text-[#2C241E] border-b border-[#E5E0D8] pb-2">
              Guía de Sacramentales
            </h3>
            {SACRAMENTALS.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedSacramental(s)}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all ${
                  selectedSacramental.id === s.id
                    ? 'bg-[#2C241E] text-white border-[#D4AF37] ring-1 ring-[#D4AF37]'
                    : 'bg-[#FCFAF7] text-[#2C241E] border-[#E5E0D8] hover:border-[#D4AF37]'
                }`}
              >
                <h4 className="font-serif text-sm font-bold">{s.name}</h4>
                <p className="text-[11px] opacity-80 line-clamp-1 font-sans">{s.subtitle}</p>
              </button>
            ))}
          </div>

          {/* Sacramental Detail Right */}
          <div className="md:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E0D8] shadow-sm space-y-6">
            <div className="flex items-center gap-4 border-b border-[#E5E0D8] pb-4">
              <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-[#E5E0D8]">
                <img src={selectedSacramental.imageUrl} alt={selectedSacramental.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#D4AF37] bg-[#2C241E] px-2.5 py-0.5 rounded-full border border-[#D4AF37]">
                  Sacramental Aprobado
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#2C241E] mt-1">
                  {selectedSacramental.name}
                </h3>
                <p className="text-xs text-[#D4AF37] font-bold uppercase tracking-wider">
                  {selectedSacramental.subtitle}
                </p>
              </div>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#2C241E]">
              <div className="bg-[#FCFAF7] p-4 rounded-2xl border-l-4 border-[#D4AF37] border-t border-r border-b border-[#E5E0D8]">
                <h5 className="font-serif text-xs font-bold text-[#2C241E] uppercase tracking-wider">Significado Teológico</h5>
                <p className="mt-1 font-sans text-xs sm:text-sm text-[#6B5E4C]">{selectedSacramental.meaning}</p>
              </div>

              <div className="bg-[#FCFAF7] p-4 rounded-2xl border-l-4 border-[#2C241E] border-t border-r border-b border-[#E5E0D8]">
                <h5 className="font-serif text-xs font-bold text-[#2C241E] uppercase tracking-wider">Uso Correcto y Devoción</h5>
                <p className="mt-1 font-sans text-xs sm:text-sm text-[#6B5E4C]">{selectedSacramental.properUse}</p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#E5E0D8]">
                <h5 className="font-serif text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Historia y Origen</h5>
                <p className="mt-1 font-serif text-sm text-[#6B5E4C]">{selectedSacramental.history}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DATOS CURIOSOS */}
      {activeTab === 'facts' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CURIOUS_FACTS.map((fact) => (
            <div key={fact.id} className="bg-white rounded-3xl p-6 border border-[#E5E0D8] shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] bg-[#FCFAF7] text-[#D4AF37] px-3 py-1 rounded-full border border-[#E5E0D8]">
                  {fact.category}
                </span>
                <h3 className="font-serif text-lg font-bold text-[#2C241E]">
                  {fact.title}
                </h3>
                <p className="text-xs font-bold text-white bg-[#2C241E] p-3.5 rounded-2xl border border-[#D4AF37]">
                  💡 {fact.fact}
                </p>
                <p className="text-xs sm:text-sm text-[#6B5E4C] leading-relaxed font-sans">
                  {fact.explanation}
                </p>
              </div>
              <span className="text-[11px] font-semibold text-[#D4AF37] block border-t border-[#E5E0D8] pt-3 mt-2">
                Fuente: {fact.sourceOrDoc}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: CONSULTAS CATEQUÉTICAS */}
      {activeTab === 'catechism' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E0D8] shadow-sm space-y-6">
          <div className="space-y-1">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2C241E]">
              Consultas sobre el Catecismo y la Fe Católica
            </h3>
            <p className="text-xs sm:text-sm text-[#6B5E4C]">
              Haz preguntas sobre los sacramentos, la confesión, el Papa, la Virgen María o los mandamientos.
            </p>
          </div>

          <form onSubmit={handleAskCatechism} className="space-y-3">
            <textarea
              rows={3}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ejemplo: ¿Por qué nos confesamos con un sacerdote? o ¿Por qué veneramos las imágenes Sagradas?"
              className="w-full bg-[#FCFAF7] border border-[#E5E0D8] rounded-2xl p-4 text-sm text-[#2C241E] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            />
            <button
              type="submit"
              disabled={isAsking || !question.trim()}
              className="bg-[#2C241E] text-white font-bold px-6 py-2.5 rounded-full text-xs sm:text-sm hover:bg-[#B8860B] hover:text-white flex items-center gap-2 transition-all disabled:opacity-50 shadow-xs ring-1 ring-[#D4AF37]"
            >
              {isAsking ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 text-[#D4AF37]" />}
              <span>{isAsking ? 'Consultando Catecismo...' : 'Consultar Doctrina'}</span>
            </button>
          </form>

          {answer && (
            <div className="bg-[#FCFAF7] p-6 rounded-2xl border-2 border-[#D4AF37] space-y-3">
              <div className="flex items-center gap-2 text-[10px] font-bold text-[#2C241E] uppercase tracking-[0.2em]">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span>RESPUESTA SEGÚN EL CATECISMO DE LA IGLESIA CATÓLICA (CIC)</span>
              </div>
              <p className="text-sm sm:text-base text-[#2C241E] leading-relaxed font-serif text-justify font-medium">
                {answer}
              </p>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
