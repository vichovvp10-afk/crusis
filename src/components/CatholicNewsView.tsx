import React, { useState, useEffect } from 'react';
import { CATHOLIC_NEWS } from '../data/catholicData';
import { CatholicNewsItem } from '../types';
import { Newspaper, ExternalLink, Sparkles, Send, RefreshCw, BookOpen, Rss, Globe } from 'lucide-react';

export const CatholicNewsView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [newsItems, setNewsItems] = useState<CatholicNewsItem[]>(CATHOLIC_NEWS);
  const [isLiveFeed, setIsLiveFeed] = useState<boolean>(false);
  const [isLoadingNews, setIsLoadingNews] = useState<boolean>(true);

  const [reflectionTopic, setReflectionTopic] = useState<string>('');
  const [aiReflection, setAiReflection] = useState<string | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState<boolean>(false);

  // Fetch Live RSS News from Server API
  const fetchLiveNews = async () => {
    setIsLoadingNews(true);
    try {
      const res = await fetch('/api/catholic-news');
      const data = await res.json();
      if (data.news && data.news.length > 0) {
        setNewsItems(data.news);
        setIsLiveFeed(data.live);
      }
    } catch (err) {
      console.error("Error fetching live catholic news:", err);
    } finally {
      setIsLoadingNews(false);
    }
  };

  useEffect(() => {
    fetchLiveNews();
  }, []);

  const filteredNews = selectedCategory === 'todos'
    ? newsItems
    : newsItems.filter(item => item.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  const handleGenerateReflection = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsLoadingAi(true);
    setAiReflection(null);

    try {
      const res = await fetch('/api/gemini/reflect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: reflectionTopic || 'Misericordia divina y esperanza cristiana' })
      });
      const data = await res.json();
      setAiReflection(data.reflection || 'Que la gracia de Dios te acompañe hoy.');
    } catch (err) {
      setAiReflection('No se pudo contactar con el servicio de reflexión. Medita hoy en el Evangelio.');
    } finally {
      setIsLoadingAi(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 bg-white border border-[#E5E0D8] px-3.5 py-1 rounded-full text-[10px] font-bold text-[#D4AF37] uppercase tracking-[0.2em] shadow-2xs">
          <Newspaper className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Medios Católicos Oficiales en Tiempo Real</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C241E]">
          Noticias de la Sede Apostólica e Iglesia Universal
        </h2>
        <p className="text-xs sm:text-sm text-[#6B5E4C] max-w-2xl mx-auto leading-relaxed">
          Feeds RSS oficiales e informaciones en vivo verificadas directamente desde Vatican News, ACI Prensa, EWTN Noticias y Rome Reports.
        </p>

        <div className="flex items-center justify-center gap-3 pt-1">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold ${
            isLiveFeed ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-[#FCFAF7] text-[#2C241E] border border-[#E5E0D8]'
          }`}>
            <Rss className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{isLiveFeed ? 'Sincronizado vía RSS en Vivo' : 'Medios Verificados Oficiales'}</span>
          </span>

          <button
            onClick={fetchLiveNews}
            disabled={isLoadingNews}
            className="text-xs text-[#2C241E] hover:text-[#D4AF37] font-bold inline-flex items-center gap-1 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoadingNews ? 'animate-spin' : ''}`} />
            <span>Actualizar Noticias</span>
          </button>
        </div>
      </div>

      {/* AI Spiritual Reflection Bar */}
      <div className="bg-[#2C241E] text-[#FFF8E7] rounded-3xl p-6 sm:p-8 shadow-sm space-y-4 border border-[#D4AF37]">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 bg-[#D4AF37] rounded-2xl text-[#2C241E]">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-xl font-bold text-white">
              Reflexión Espiritual Guiada por la Doctrina Católica (IA Crucis)
            </h3>
            <p className="text-xs text-[#E5E0D8]">
              Escribe un tema o pasaje y recibe una reflexión fiel al Catecismo y al Magisterio.
            </p>
          </div>
        </div>

        <form onSubmit={handleGenerateReflection} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={reflectionTopic}
            onChange={(e) => setReflectionTopic(e.target.value)}
            placeholder="Ej: El perdón en la familia, El sentido del sufrimiento, La Eucaristía..."
            className="flex-1 bg-white/10 border border-[#D4AF37]/50 rounded-full px-5 py-2.5 text-sm text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
          />
          <button
            type="submit"
            disabled={isLoadingAi}
            className="bg-[#D4AF37] text-[#2C241E] font-bold px-6 py-2.5 rounded-full text-xs sm:text-sm hover:bg-[#B8860B] hover:text-white flex items-center justify-center gap-2 transition-all disabled:opacity-50 shadow-xs shrink-0"
          >
            {isLoadingAi ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            <span>{isLoadingAi ? 'Generando...' : 'Generar Reflexión'}</span>
          </button>
        </form>

        {aiReflection && (
          <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-[#D4AF37]/40 space-y-2 mt-4">
            <div className="flex items-center gap-2 text-[10px] font-bold text-[#D4AF37] uppercase tracking-[0.2em]">
              <BookOpen className="w-4 h-4" />
              <span>REFLEXIÓN PASTORAL CATÓLICA</span>
            </div>
            <p className="text-sm sm:text-base text-[#FFF8E7] leading-relaxed font-serif text-justify whitespace-pre-line">
              {aiReflection}
            </p>
          </div>
        )}
      </div>

      {/* Filter Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {['todos', 'Vaticano', 'Mundo Católico', 'Devociones'].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              selectedCategory === cat
                ? 'bg-[#2C241E] text-white shadow-xs ring-1 ring-[#D4AF37]'
                : 'bg-white text-[#6B5E4C] border border-[#E5E0D8] hover:border-[#D4AF37]'
            }`}
          >
            {cat === 'todos' ? 'Todas las Noticias' : cat}
          </button>
        ))}
      </div>

      {/* News Grid */}
      {isLoadingNews ? (
        <div className="text-center py-16 space-y-3">
          <RefreshCw className="w-8 h-8 text-[#D4AF37] animate-spin mx-auto" />
          <p className="font-serif text-sm font-bold text-[#2C241E]">Obteniendo últimas noticias de Vatican News y ACI Prensa...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredNews.map((news) => (
            <div
              key={news.id}
              className="bg-white rounded-3xl border border-[#E5E0D8] overflow-hidden shadow-sm flex flex-col justify-between group hover:border-[#D4AF37] transition-all"
            >
              <div className="space-y-4">
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={news.imageUrl}
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#2C241E] text-[#FFF8E7] text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full border border-[#D4AF37]">
                    {news.source}
                  </span>
                </div>

                <div className="p-5 space-y-2">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-[#D4AF37]">
                    {news.date} • {news.category}
                  </span>
                  <h3 className="font-serif text-base font-bold text-[#2C241E] line-clamp-2">
                    {news.title}
                  </h3>
                  <p className="text-xs text-[#6B5E4C] leading-relaxed line-clamp-3">
                    {news.summary}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <a
                  href={news.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2C241E] hover:text-[#D4AF37] transition-colors"
                >
                  <span>Leer Noticia Completa en {news.source}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

