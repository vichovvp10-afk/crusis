import React, { useState, useEffect, useRef } from 'react';
import { CATHOLIC_STORIES } from '../data/catholicData';
import { CatholicStory, RouteStop } from '../types';
import { MapPin, ChevronRight, ChevronLeft, Volume2, Sparkles, BookOpen, Navigation, Info, ChevronDown, X, Search, Check } from 'lucide-react';
import L from 'leaflet';

export const StoryMap: React.FC = () => {
  const jesusStory = CATHOLIC_STORIES.find(s => s.id === 'jesus-life') || CATHOLIC_STORIES[0];
  const saintsAndPopesStories = CATHOLIC_STORIES.filter(s => s.id !== 'jesus-life');

  const [selectedStory, setSelectedStory] = useState<CatholicStory>(CATHOLIC_STORIES[0]);
  const [activeStopIndex, setActiveStopIndex] = useState<number>(0);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [isSaintsModalOpen, setIsSaintsModalOpen] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const markerGroupRef = useRef<L.LayerGroup | null>(null);

  const activeStop = selectedStory.stops[activeStopIndex] || selectedStory.stops[0];

  // Filter saints and popes based on search query
  const filteredSaints = saintsAndPopesStories.filter(story =>
    story.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (story.character && story.character.toLowerCase().includes(searchTerm.toLowerCase())) ||
    story.subtitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Initialize and update Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapRef.current) {
      // Create map instance
      const map = L.map(mapContainerRef.current, {
        center: [activeStop.lat, activeStop.lng],
        zoom: 6,
        scrollWheelZoom: true,
      });

      // Add elegant CartoDB / OpenStreetMap tile layer
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        maxZoom: 18,
      }).addTo(map);

      mapRef.current = map;
      markerGroupRef.current = L.layerGroup().addTo(map);
    }

    const map = mapRef.current;
    const markerGroup = markerGroupRef.current;

    if (map && markerGroup) {
      markerGroup.clearLayers();

      // Plot polyline connecting stops
      const latLngs = selectedStory.stops.map(s => [s.lat, s.lng] as [number, number]);
      L.polyline(latLngs, {
        color: '#D4AF37',
        weight: 4,
        opacity: 0.8,
        dashArray: '8, 8',
      }).addTo(markerGroup);

      // Add custom golden markers for each stop
      selectedStory.stops.forEach((stop, index) => {
        const isSelected = index === activeStopIndex;

        // Custom HTML Div Icon
        const customIcon = L.divIcon({
          className: 'custom-map-marker',
          html: `
            <div style="
              background-color: ${isSelected ? '#2C241E' : '#FFFFFF'};
              border: 2px solid #D4AF37;
              color: ${isSelected ? '#FFF8E7' : '#2C241E'};
              width: ${isSelected ? '36px' : '28px'};
              height: ${isSelected ? '36px' : '28px'};
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              font-weight: bold;
              font-size: ${isSelected ? '14px' : '12px'};
              box-shadow: 0 4px 10px rgba(0,0,0,0.3);
              transition: all 0.3s ease;
            ">
              ${index + 1}
            </div>
          `,
          iconSize: [36, 36],
          iconAnchor: [18, 18],
        });

        const marker = L.marker([stop.lat, stop.lng], { icon: customIcon }).addTo(markerGroup);
        
        marker.on('click', () => {
          setActiveStopIndex(index);
        });

        if (isSelected) {
          const popupContent = `
            <div style="font-family: sans-serif; text-align: center; padding: 4px;">
              <strong style="color: #2C241E; font-size: 14px;">${stop.name}</strong>
              <p style="margin: 4px 0; font-size: 11px; color: #666;">${stop.yearOrPeriod}</p>
            </div>
          `;
          marker.bindPopup(popupContent).openPopup();
        }
      });

      // Smooth pan to active stop
      map.flyTo([activeStop.lat, activeStop.lng], 7, {
        duration: 1.2,
      });
    }
  }, [selectedStory, activeStopIndex]);

  // Handle narration audio simulation
  const toggleSpeechNarration = () => {
    if ('speechSynthesis' in window) {
      if (isAudioPlaying) {
        window.speechSynthesis.cancel();
        setIsAudioPlaying(false);
      } else {
        window.speechSynthesis.cancel();
        const textToSpeak = `${activeStop.name}. ${activeStop.title}. Qué hizo aquí: ${activeStop.whatDidHeDo}`;
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.lang = 'es-ES';
        utterance.onend = () => setIsAudioPlaying(false);
        utterance.onerror = () => setIsAudioPlaying(false);
        setIsAudioPlaying(true);
        window.speechSynthesis.speak(utterance);
      }
    }
  };

  const handleSelectStory = (story: CatholicStory) => {
    setSelectedStory(story);
    setActiveStopIndex(0);
    setIsSaintsModalOpen(false);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setIsAudioPlaying(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title & Story Selector Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 bg-white border border-[#E5E0D8] px-3.5 py-1 rounded-full text-[10px] font-bold text-[#D4AF37] uppercase tracking-[0.2em] shadow-2xs">
          <Navigation className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Mapas e Itinerarios Interactivos</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C241E]">
          Rutas Sagradas de la Fe Católica
        </h2>
        <p className="text-xs sm:text-sm text-[#6B5E4C] max-w-2xl mx-auto font-sans leading-relaxed">
          Explora geográficamente los viajes de Nuestro Señor Jesús, los milagros de los Santos y las peregrinaciones pontificias con rutas e información histórica detallada.
        </p>

        {/* Compact Two Button Story Selector */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
          {/* Button 1: La Vida y Viajes de Jesús */}
          <button
            onClick={() => handleSelectStory(jesusStory)}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-2 shadow-xs ${
              selectedStory.id === 'jesus-life'
                ? 'bg-[#2C241E] text-white ring-1 ring-[#D4AF37]'
                : 'bg-white text-[#6B5E4C] border border-[#E5E0D8] hover:border-[#D4AF37] hover:text-[#2C241E]'
            }`}
          >
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>La Vida y Viajes de Jesús</span>
            {selectedStory.id === 'jesus-life' && <Check className="w-3.5 h-3.5 text-[#D4AF37]" />}
          </button>

          {/* Button 2: Historias de Santos y Papas Selector */}
          <button
            onClick={() => setIsSaintsModalOpen(true)}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-2 shadow-xs ${
              selectedStory.id !== 'jesus-life'
                ? 'bg-[#2C241E] text-white ring-1 ring-[#D4AF37]'
                : 'bg-white text-[#6B5E4C] border border-[#E5E0D8] hover:border-[#D4AF37] hover:text-[#2C241E]'
            }`}
          >
            <BookOpen className="w-4 h-4 text-[#D4AF37]" />
            <span>
              {selectedStory.id !== 'jesus-life'
                ? `Santo: ${selectedStory.character ? selectedStory.character.split('(')[0] : selectedStory.title}`
                : 'Historias de Santos y Papas'}
            </span>
            <ChevronDown className="w-4 h-4 text-[#D4AF37]" />
          </button>
        </div>
      </div>

      {/* Selected Story Context Sub-Header */}
      <div className="bg-[#FCFAF7] border border-[#E5E0D8] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src={selectedStory.coverImage}
            alt={selectedStory.title}
            className="w-12 h-12 rounded-xl object-cover border border-[#E5E0D8] shrink-0"
          />
          <div>
            <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-wider">
              {selectedStory.id === 'jesus-life' ? 'Vida de Jesucristo' : 'Santo / Papa de la Iglesia'}
            </span>
            <h3 className="font-serif text-base font-bold text-[#2C241E]">
              {selectedStory.title}
            </h3>
            <p className="text-xs text-[#6B5E4C] line-clamp-1 font-sans">
              {selectedStory.subtitle}
            </p>
          </div>
        </div>
        <span className="text-xs font-bold text-[#2C241E] bg-white border border-[#E5E0D8] px-3 py-1.5 rounded-full shrink-0">
          📍 {selectedStory.stops.length} Etapas en el Mapa
        </span>
      </div>

      {/* Main Grid: Interactive Map + Milestone Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left/Top: Interactive Map Area */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-4 border border-[#E5E0D8] shadow-sm space-y-3">
          
          {/* Header Bar above map */}
          <div className="flex items-center justify-between px-2 pt-1">
            <div className="flex items-center gap-2 text-xs font-bold text-[#2C241E]">
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
              <span>Etapa {activeStopIndex + 1} de {selectedStory.stops.length}: {activeStop.name}</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FCFAF7] text-[#D4AF37] px-2.5 py-1 rounded-full border border-[#E5E0D8]">
              {activeStop.yearOrPeriod}
            </span>
          </div>

          {/* Leaflet Canvas Container */}
          <div 
            ref={mapContainerRef} 
            className="w-full h-[380px] sm:h-[460px] rounded-2xl z-10 border border-[#E5E0D8] shadow-inner"
          />

          {/* Timeline Stepper Navigation Bar */}
          <div className="flex items-center justify-between gap-2 bg-[#FCFAF7] p-3 rounded-2xl border border-[#E5E0D8]">
            <button
              disabled={activeStopIndex === 0}
              onClick={() => setActiveStopIndex(prev => Math.max(0, prev - 1))}
              className="flex items-center gap-1 text-xs font-bold text-[#2C241E] disabled:opacity-30 disabled:cursor-not-allowed hover:text-[#D4AF37] px-3 py-1.5 rounded-full transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            {/* Stepper Dots */}
            <div className="flex items-center gap-1.5 overflow-x-auto max-w-[200px] sm:max-w-none px-2 no-scrollbar">
              {selectedStory.stops.map((stop, idx) => (
                <button
                  key={stop.id}
                  onClick={() => setActiveStopIndex(idx)}
                  className={`w-7 h-7 rounded-full text-xs font-bold transition-all ${
                    idx === activeStopIndex
                      ? 'bg-[#D4AF37] text-white scale-110 shadow-xs ring-2 ring-[#2C241E]'
                      : 'bg-white text-[#6B5E4C] border border-[#E5E0D8] hover:border-[#D4AF37]'
                  }`}
                  title={stop.name}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            <button
              disabled={activeStopIndex === selectedStory.stops.length - 1}
              onClick={() => setActiveStopIndex(prev => Math.min(selectedStory.stops.length - 1, prev + 1))}
              className="flex items-center gap-1 text-xs font-bold text-[#2C241E] disabled:opacity-30 disabled:cursor-not-allowed hover:text-[#D4AF37] px-3 py-1.5 rounded-full transition-colors"
            >
              <span>Siguiente</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right/Bottom: Active Stop Detail Card ("¿Qué hizo aquí?") */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-[#E5E0D8] shadow-sm space-y-5">
          
          {/* Stop Banner Image */}
          <div className="relative h-44 rounded-2xl overflow-hidden group shadow-xs border border-[#E5E0D8]">
            <img 
              src={activeStop.imageUrl} 
              alt={activeStop.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C241E]/90 via-[#2C241E]/30 to-transparent flex flex-col justify-end p-4">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold mb-0.5">
                {activeStop.locationName}
              </span>
              <h3 className="font-serif text-lg font-bold text-white">
                {activeStop.name}
              </h3>
            </div>
            {/* Audio narration button */}
            <button
              onClick={toggleSpeechNarration}
              className={`absolute top-3 right-3 p-2.5 rounded-full shadow-md transition-all ${
                isAudioPlaying 
                  ? 'bg-[#D4AF37] text-white animate-pulse' 
                  : 'bg-[#2C241E]/80 text-[#FFF8E7] hover:bg-[#2C241E]'
              }`}
              title="Escuchar locución del evento"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          {/* Event Title & Subtitle */}
          <div>
            <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-semibold mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="uppercase tracking-wider text-[10px] font-bold">{activeStop.yearOrPeriod}</span>
            </div>
            <h4 className="font-serif text-xl font-bold text-[#2C241E]">
              {activeStop.title}
            </h4>
          </div>

          {/* "Qué hizo aquí" Section */}
          <div className="bg-[#FCFAF7] p-4 rounded-2xl border-l-4 border-[#D4AF37] border-t border-r border-b border-[#E5E0D8] space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#2C241E] uppercase tracking-wider">
              <Info className="w-4 h-4 text-[#D4AF37]" />
              <span>¿Qué hizo aquí? (Acontecimientos)</span>
            </div>
            <p className="text-xs sm:text-sm text-[#2C241E] leading-relaxed font-sans font-medium">
              {activeStop.whatDidHeDo}
            </p>
          </div>

          {/* Historical Description */}
          <p className="text-xs sm:text-sm text-[#6B5E4C] leading-relaxed">
            {activeStop.description}
          </p>

          {/* Biblical Quote */}
          {activeStop.biblicalOrHistoricalQuote && (
            <div className="bg-[#FCFAF7] p-4 rounded-2xl border border-[#E5E0D8] text-center">
              <p className="font-cormorant italic text-sm sm:text-base text-[#2C241E] font-semibold">
                {activeStop.biblicalOrHistoricalQuote}
              </p>
            </div>
          )}

        </div>

      </div>

      {/* Saints & Popes Selection Modal */}
      {isSaintsModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-3xl w-full border border-[#D4AF37] space-y-5 shadow-2xl relative max-h-[85vh] flex flex-col">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-[#2C241E] text-[#D4AF37] rounded-xl">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#2C241E]">
                    Historias de Santos y Papas
                  </h3>
                  <p className="text-xs text-[#6B5E4C]">
                    Selecciona una historia para cargar sus rutas geográficas y lugares sagrados.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsSaintsModalOpen(false)}
                className="p-2 text-[#6B5E4C] hover:text-[#2C241E] hover:bg-[#FCFAF7] rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#6B5E4C] absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por nombre (ej: Carlo Acutis, Benito, Hurtado, Teresa...)"
                className="w-full bg-[#FCFAF7] border border-[#E5E0D8] rounded-full pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#2C241E] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
            </div>

            {/* List Grid */}
            <div className="overflow-y-auto pr-1 space-y-3 flex-1">
              {filteredSaints.length === 0 ? (
                <div className="text-center py-8 text-xs text-[#6B5E4C]">
                  No se encontraron santos o papas con ese nombre.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {filteredSaints.map((story) => (
                    <button
                      key={story.id}
                      onClick={() => handleSelectStory(story)}
                      className={`text-left p-3.5 rounded-2xl border transition-all flex items-center gap-3.5 group ${
                        selectedStory.id === story.id
                          ? 'bg-[#2C241E] text-white border-[#D4AF37] ring-1 ring-[#D4AF37]'
                          : 'bg-[#FCFAF7] text-[#2C241E] border-[#E5E0D8] hover:border-[#D4AF37] hover:bg-white'
                      }`}
                    >
                      <img
                        src={story.coverImage}
                        alt={story.title}
                        className="w-14 h-14 rounded-xl object-cover shrink-0 border border-[#E5E0D8]"
                      />
                      <div className="space-y-1 flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className={`text-[10px] font-bold uppercase tracking-wider ${
                            selectedStory.id === story.id ? 'text-[#D4AF37]' : 'text-[#D4AF37]'
                          }`}>
                            {story.character ? story.character.split('(')[0] : 'Santo'}
                          </span>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                            selectedStory.id === story.id ? 'bg-white/10 text-white' : 'bg-white border border-[#E5E0D8] text-[#6B5E4C]'
                          }`}>
                            {story.stops.length} Etapas
                          </span>
                        </div>
                        <h4 className="font-serif text-sm font-bold truncate">
                          {story.title}
                        </h4>
                        <p className={`text-[11px] line-clamp-1 ${
                          selectedStory.id === story.id ? 'text-[#E5E0D8]' : 'text-[#6B5E4C]'
                        }`}>
                          {story.subtitle}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="pt-2 border-t border-[#E5E0D8] flex justify-end">
              <button
                onClick={() => setIsSaintsModalOpen(false)}
                className="px-5 py-2 rounded-full text-xs font-bold bg-[#FCFAF7] text-[#2C241E] border border-[#E5E0D8] hover:bg-[#E5E0D8]"
              >
                Cerrar
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

