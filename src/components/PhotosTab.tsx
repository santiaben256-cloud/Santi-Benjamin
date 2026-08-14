import React, { useState } from 'react';
import { Play, Heart, Eye, Instagram, Sparkles, Filter, ExternalLink } from 'lucide-react';
import { galleryPhotos, businessInfo } from '../data/businessData';
import { GalleryPhoto } from '../types';

interface PhotosTabProps {
  onOpenLightbox: (photo: GalleryPhoto) => void;
  onPlayVideo: () => void;
}

export const PhotosTab: React.FC<PhotosTabProps> = ({
  onOpenLightbox,
  onPlayVideo
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [likesMap, setLikesMap] = useState<Record<string, number>>({});

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'dishes', label: 'Dishes & Luwombo' },
    { id: 'school', label: 'Godwin Cooking School' },
    { id: 'products', label: 'Food Supplies' },
    { id: 'instagram', label: 'Instagram Showcase' },
    { id: 'kitchen', label: 'Kitchen Studio' }
  ];

  const handleToggleLike = (id: string, initialLikes: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikesMap((prev) => {
      const current = prev[id] !== undefined ? prev[id] : initialLikes;
      return { ...prev, [id]: current + 1 };
    });
  };

  const filteredPhotos = galleryPhotos.filter(
    (p) => selectedCategory === 'all' || p.category === selectedCategory
  );

  return (
    <div className="space-y-10 py-8 text-[#1A1A1A]" id="photos-tab-content">
      {/* Editorial Header */}
      <div className="border border-[#1A1A1A]/10 bg-[#F7F3EE] p-8 sm:p-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="bg-[#2E4A31] text-[#F7F3EE] px-2.5 py-0.5 text-[9px] uppercase tracking-widest font-sans font-semibold">
              Visual Archive
            </span>
            <span className="text-[10px] uppercase font-sans tracking-widest opacity-50">
              Kitchen & Reels
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-light font-serif tracking-tight text-[#1A1A1A]">
            Culinary Gallery & 0:12 Masterclass Reels
          </h2>
          <p className="text-[#1A1A1A]/70 text-sm font-sans max-w-2xl leading-relaxed">
            A visual documentation of live kitchen sessions at Godwin Cooking School, small-batch spice packaging, artisan smoked fish luwombo, and culinary student cohorts.
          </p>
        </div>

        <a
          id="photos-instagram-profile-btn"
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="px-6 py-3.5 border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] text-[10px] uppercase tracking-widest font-sans font-medium transition-colors shrink-0 flex items-center gap-2"
        >
          <Instagram className="w-3.5 h-3.5" />
          <span>{businessInfo.instagramHandle}</span>
          <ExternalLink className="w-3 h-3 ml-1" />
        </a>
      </div>

      {/* Featured 0:12 Reel Showcase Box */}
      <div className="bg-[#EBE7E0] border border-[#1A1A1A]/10 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-xl">
          <div className="flex items-center gap-2">
            <span className="bg-[#1A1A1A] text-[#F7F3EE] text-[9px] font-sans uppercase tracking-widest px-2.5 py-0.5">
              Instagram Reel
            </span>
            <span className="text-xs font-mono text-[#2E4A31] font-semibold">0:12 Live Masterclass</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-light font-serif text-[#1A1A1A]">
            Chef Godwin Technique & Spice Infusion
          </h3>
          <p className="text-xs sm:text-sm text-[#1A1A1A]/70 font-sans leading-relaxed">
            Watch Chef Godwin prepare banana-leaf smoked luwombo marinade, demonstrate professional knife grips, and blend heritage spice powders.
          </p>
        </div>

        <button
          id="watch-012-video-btn"
          onClick={onPlayVideo}
          className="flex items-center gap-3 px-7 py-4 bg-[#1A1A1A] hover:bg-[#2E4A31] text-white text-[10px] uppercase tracking-widest font-sans transition-colors active:scale-95 shrink-0"
        >
          <Play className="w-3.5 h-3.5 fill-white" />
          <span>Play 0:12 Reel</span>
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-[#1A1A1A]/10">
        {categories.map((cat) => (
          <button
            key={cat.id}
            id={`photo-category-${cat.id}`}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3.5 py-1.5 text-[10px] uppercase tracking-widest font-sans whitespace-nowrap transition-all ${
              selectedCategory === cat.id
                ? 'bg-[#1A1A1A] text-white font-semibold'
                : 'bg-transparent text-[#1A1A1A]/70 hover:text-[#1A1A1A] border border-[#1A1A1A]/15 hover:border-[#1A1A1A]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredPhotos.map((photo) => {
          const currentLikes = likesMap[photo.id] !== undefined ? likesMap[photo.id] : photo.likes;

          return (
            <div
              key={photo.id}
              id={`photo-card-${photo.id}`}
              onClick={() => {
                if (photo.isVideo) {
                  onPlayVideo();
                } else {
                  onOpenLightbox(photo);
                }
              }}
              className="group relative bg-[#F7F3EE] border border-[#1A1A1A]/10 overflow-hidden flex flex-col hover:border-[#1A1A1A]/40 transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden bg-stone-200">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/90 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                {photo.isVideo ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white text-[#1A1A1A] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-4 h-4 fill-[#1A1A1A] ml-0.5" />
                    </div>
                    <span className="absolute bottom-3 left-3 bg-[#1A1A1A] text-[#F7F3EE] text-[9px] font-mono font-bold px-2 py-0.5">
                      REEL {photo.duration}
                    </span>
                  </div>
                ) : (
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-7 h-7 bg-[#1A1A1A]/80 text-white flex items-center justify-center">
                      <Eye className="w-3.5 h-3.5" />
                    </div>
                  </div>
                )}

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[9px] uppercase tracking-widest text-[#C5A059] font-sans font-semibold block mb-0.5">
                    {photo.category}
                  </span>
                  <h4 className="font-serif text-sm font-light text-white line-clamp-1">
                    {photo.title}
                  </h4>
                </div>
              </div>

              {/* Footer interaction bar */}
              <div className="p-4 bg-[#F7F3EE] border-t border-[#1A1A1A]/10 flex items-center justify-between text-xs text-[#1A1A1A]/70">
                <span className="text-[10px] line-clamp-1 pr-2 font-sans opacity-70">
                  {photo.description || 'Godwin Kitchen Kampala'}
                </span>

                <button
                  id={`like-photo-${photo.id}`}
                  onClick={(e) => handleToggleLike(photo.id, photo.likes, e)}
                  className="flex items-center gap-1 text-[#1A1A1A]/70 hover:text-[#2E4A31] transition-colors p-1"
                  title="Like photo"
                >
                  <Heart className="w-3.5 h-3.5" />
                  <span className="font-mono text-xs">{currentLikes}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
