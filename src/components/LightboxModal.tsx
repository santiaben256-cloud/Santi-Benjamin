import React from 'react';
import { X, Heart, Phone } from 'lucide-react';
import { GalleryPhoto } from '../types';
import { businessInfo } from '../data/businessData';

interface LightboxModalProps {
  photo: GalleryPhoto | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  photo,
  onClose
}) => {
  if (!photo) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="photo-lightbox-modal">
      <div className="absolute inset-0 bg-[#1A1A1A]/80 backdrop-blur-md" onClick={onClose} />

      <div className="relative bg-[#F7F3EE] max-w-2xl w-full overflow-hidden shadow-2xl border border-[#1A1A1A]/15 text-[#1A1A1A]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-[#1A1A1A] text-white hover:bg-[#2E4A31] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative h-[380px] sm:h-[440px] bg-black">
          <img
            src={photo.image}
            alt={photo.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-8 space-y-4 bg-[#F7F3EE]">
          <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3 font-sans">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#2E4A31] font-semibold">
              {photo.category} · Godwin Cooking School Kampala
            </span>
            <div className="flex items-center gap-1.5 text-xs text-[#1A1A1A]/70">
              <Heart className="w-3.5 h-3.5 text-[#C5A059] fill-[#C5A059]" />
              <span className="font-mono font-medium">{photo.likes}</span>
            </div>
          </div>

          <h3 className="text-2xl font-light font-serif text-[#1A1A1A]">
            {photo.title}
          </h3>

          <p className="text-xs font-sans text-[#1A1A1A]/70 leading-relaxed">
            {photo.description || 'Authentic culinary documentation from Chef Godwin Foods and Kitchen Uganda.'}
          </p>

          <div className="pt-4 border-t border-[#1A1A1A]/10 flex items-center justify-between text-xs font-sans">
            <span className="text-[#1A1A1A]/50 text-[10px] uppercase tracking-widest">Order Ingredients or Inquire:</span>
            <a
              href={`tel:${businessInfo.phoneRaw}`}
              className="text-[#2E4A31] font-mono font-semibold hover:underline flex items-center gap-1.5"
            >
              <Phone className="w-3 h-3" />
              <span>Call 0754 845995</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
