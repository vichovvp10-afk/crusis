import React from 'react';
import { Download, Smartphone, CheckCircle, ShieldCheck } from 'lucide-react';
import { CatholicCrossLogo } from './CatholicCrossLogo';

interface ApkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ApkModal: React.FC<ApkModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-[#D4AF37] space-y-6 shadow-2xl relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#6B5E4C] hover:text-[#2C241E] font-bold text-lg"
        >
          ✕
        </button>

        {/* Logo & Title */}
        <div className="text-center space-y-2">
          <CatholicCrossLogo size={50} className="mx-auto text-[#D4AF37]" />
          <h3 className="font-serif text-2xl font-bold text-[#2C241E]">
            Instalar App Crucis (APK & Web)
          </h3>
          <p className="text-xs text-[#6B5E4C] leading-relaxed">
            Lleva el devocionario, los mapas interactivos de Jesús y el Santo Rosario en tu dispositivo móvil.
          </p>
        </div>

        {/* Feature badges */}
        <div className="bg-[#FCFAF7] p-4 rounded-2xl border border-[#E5E0D8] space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#2C241E]">
            <CheckCircle className="w-4 h-4 text-[#D4AF37]" />
            <span>Acceso rápido a las Rutas e Historias Sagradas</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#2C241E]">
            <CheckCircle className="w-4 h-4 text-[#D4AF37]" />
            <span>Santo Rosario interactivo en tu idioma nativo o Latín</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#2C241E]">
            <CheckCircle className="w-4 h-4 text-[#D4AF37]" />
            <span>Notificaciones diarias para el Ángelus y Santo del Día</span>
          </div>
        </div>

        {/* APK Download Simulated Action */}
        <div className="space-y-3 pt-2">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              alert('Iniciando descarga simulada del paquete Crucis-v2.6-release.apk para Android');
            }}
            className="w-full bg-[#2C241E] text-white hover:bg-[#B8860B] py-3.5 rounded-full text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-xs transition-all ring-1 ring-[#D4AF37]"
          >
            <Download className="w-4 h-4 text-[#D4AF37]" />
            <span>Descargar Crucis.apk (Android 10+)</span>
          </a>

          <div className="text-center text-[11px] text-[#D4AF37] font-semibold uppercase tracking-wider flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
            <span>Paquete firmado y libre de publicidad • 100% Católico</span>
          </div>
        </div>

      </div>
    </div>
  );
};
