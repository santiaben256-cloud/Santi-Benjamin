import React, { useState, useEffect } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Heart, MessageCircle, Share2, Instagram } from 'lucide-react';
import { businessInfo } from '../data/businessData';

interface VideoPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  isOpen,
  onClose
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [likes, setLikes] = useState(482);
  const [hasLiked, setHasLiked] = useState(false);

  const duration = 12; // 0:12 reel from prompt

  useEffect(() => {
    let interval: any = null;
    if (isOpen && isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            return 0; // Loop reel
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isOpen, isPlaying]);

  if (!isOpen) return null;

  const toggleLike = () => {
    if (!hasLiked) {
      setLikes((prev) => prev + 1);
      setHasLiked(true);
    } else {
      setLikes((prev) => prev - 1);
      setHasLiked(false);
    }
  };

  const progressPercent = (currentTime / duration) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="video-player-reel-modal">
      <div className="absolute inset-0 bg-[#1A1A1A]/80 backdrop-blur-md" onClick={onClose} />

      <div className="relative bg-[#1A1A1A] max-w-sm w-full overflow-hidden shadow-2xl border border-white/10 text-white flex flex-col">
        
        {/* Progress Bar (Instagram Reel style) */}
        <div className="w-full bg-white/20 h-1 overflow-hidden">
          <div
            className="h-full bg-[#C5A059] transition-all duration-300 ease-linear"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Video Canvas Area */}
        <div className="relative h-[460px] bg-black overflow-hidden flex items-center justify-center group">
          <img
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80"
            alt="Chef Godwin Live Reel"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/50" />

          {/* Top Bar */}
          <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
            <div className="flex items-center gap-2 bg-black/60 px-3 py-1.5 border border-white/10 text-xs font-sans">
              <Instagram className="w-3.5 h-3.5 text-[#C5A059]" />
              <span className="text-[10px] uppercase tracking-widest text-[#F7F3EE]">Live Reel</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-2 bg-black/60 border border-white/10 text-white hover:bg-black"
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={onClose}
                className="p-2 bg-black/60 border border-white/10 text-white hover:bg-black"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Center Play/Pause button on tap */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40"
          >
            <div className="w-14 h-14 bg-[#F7F3EE] text-[#1A1A1A] flex items-center justify-center shadow-xl">
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
            </div>
          </button>

          {/* Right Floating Actions */}
          <div className="absolute right-4 bottom-20 flex flex-col items-center gap-4 z-10 font-sans">
            <button
              onClick={toggleLike}
              className="flex flex-col items-center gap-1 text-white"
            >
              <div className={`p-3 backdrop-blur-md transition-transform active:scale-125 border border-white/20 ${
                hasLiked ? 'bg-[#C5A059] text-[#1A1A1A]' : 'bg-black/60 text-white'
              }`}>
                <Heart className={`w-4 h-4 ${hasLiked ? 'fill-current' : ''}`} />
              </div>
              <span className="text-[10px] font-mono tracking-wider">{likes}</span>
            </button>

            <a
              href={`https://wa.me/${businessInfo.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-center gap-1 text-white"
            >
              <div className="p-3 bg-[#2E4A31] border border-white/20">
                <MessageCircle className="w-4 h-4 text-white" />
              </div>
              <span className="text-[9px] uppercase tracking-wider">Inquire</span>
            </a>
          </div>

          {/* Bottom Video Metadata */}
          <div className="absolute bottom-4 left-4 right-20 z-10 text-left space-y-1.5 font-sans">
            <div className="flex items-center gap-2">
              <span className="font-serif text-sm text-[#F7F3EE]">Chef Godwin Cooking School</span>
              <span className="text-[9px] uppercase font-mono bg-white/10 text-[#C5A059] px-2 py-0.5 border border-[#C5A059]/30">
                0:12 Clip
              </span>
            </div>
            <p className="text-xs text-white/80 line-clamp-2 leading-relaxed font-light">
              Mastering traditional Ugandan Luwombo, rich peanut stew & knife precision in Kampala.
            </p>
            <p className="text-[10px] text-white/50 font-mono tracking-wider">
              0:{currentTime.toString().padStart(2, '0')} / 0:12 · Kampala, Uganda
            </p>
          </div>
        </div>

        {/* Footer info */}
        <div className="p-4 bg-[#1A1A1A] flex items-center justify-between text-xs border-t border-white/10 font-sans">
          <span className="text-white/50 text-[10px] uppercase tracking-widest">CHEF GODWIN FOODS</span>
          <a
            href={`tel:${businessInfo.phoneRaw}`}
            className="text-[#C5A059] font-mono font-semibold hover:underline"
          >
            0754 845995
          </a>
        </div>

      </div>
    </div>
  );
};
