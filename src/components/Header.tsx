import React from 'react';
import { Star, MapPin, Clock, Phone, CheckCircle2, ShieldCheck, Share2, Bookmark, Navigation, ShoppingBag } from 'lucide-react';
import { businessInfo } from '../data/businessData';

interface HeaderProps {
  onOpenCart: () => void;
  cartCount: number;
  onOpenShare: () => void;
  onSelectTab: (tab: string) => void;
  isSaved: boolean;
  onToggleSave: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenCart,
  cartCount,
  onOpenShare,
  onSelectTab,
  isSaved,
  onToggleSave
}) => {
  return (
    <header className="bg-[#F7F3EE] text-[#1A1A1A] border-b border-[#1A1A1A]/10 relative" id="main-header">
      {/* Top Editorial Brand Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          
          {/* Main Title & Google Listing Metadata */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-[#2E4A31] text-[#F7F3EE] px-2.5 py-0.5 text-[9px] uppercase tracking-widest font-sans font-semibold inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {businessInfo.status}
              </span>
              <span className="text-xs font-sans italic opacity-60 font-medium">
                Closes {businessInfo.closingTime}
              </span>
              <span className="text-[10px] uppercase font-sans tracking-[0.2em] opacity-40">
                • {businessInfo.travelTimeEstimate} from Central Kampala
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[9px] uppercase tracking-wider text-[#2E4A31] bg-[#2E4A31]/10 px-2 py-0.5 font-semibold font-sans">
                <ShieldCheck className="w-3 h-3" />
                Verified Google Business
              </span>
            </div>

            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] font-sans opacity-50 font-medium mb-1">
                Kampala, Uganda · Est. 2024
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl tracking-tight font-light font-serif text-[#1A1A1A] flex flex-wrap items-center gap-3">
                <span>{businessInfo.name}</span>
                <CheckCircle2 className="w-5 h-5 text-[#2E4A31] inline" />
              </h1>
              <p className="text-[#1A1A1A]/70 text-sm sm:text-base mt-1 font-serif italic">
                Food Products Supplier & Godwin Cooking School
              </p>
            </div>

            {/* Rating Row with Editorial Score */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <div 
                onClick={() => onSelectTab('reviews')} 
                className="flex items-baseline gap-2 cursor-pointer group"
                id="rating-badge-button"
              >
                <span className="text-3xl font-light font-serif tracking-tighter text-[#1A1A1A]">{businessInfo.rating}</span>
                <div className="flex flex-col">
                  <div className="flex text-[#C5A059] text-xs tracking-widest">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          star <= Math.floor(businessInfo.rating)
                            ? 'fill-[#C5A059] text-[#C5A059]'
                            : star === Math.ceil(businessInfo.rating) && businessInfo.rating % 1 !== 0
                            ? 'fill-[#C5A059]/50 text-[#C5A059]'
                            : 'text-stone-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[9px] uppercase font-sans tracking-[0.2em] font-bold opacity-50 group-hover:opacity-100 group-hover:text-[#2E4A31] transition-opacity">
                    {businessInfo.reviewCount} Verified Reviews
                  </span>
                </div>
              </div>

              <div className="h-6 w-px bg-[#1A1A1A]/10 hidden sm:block" />

              <div className="flex items-center gap-1.5 text-xs text-[#1A1A1A]/70 font-sans">
                <MapPin className="w-3.5 h-3.5 text-[#2E4A31] shrink-0" />
                <span>Godwin Cooking School, Kampala</span>
              </div>

              <div className="h-6 w-px bg-[#1A1A1A]/10 hidden sm:block" />

              <div className="flex items-center gap-1.5 text-xs text-[#1A1A1A]/70 font-sans">
                <Phone className="w-3.5 h-3.5 text-[#2E4A31] shrink-0" />
                <a href={`tel:${businessInfo.phoneRaw}`} className="hover:text-[#2E4A31] font-mono font-medium">
                  {businessInfo.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Actions Bar with Editorial Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2 lg:pt-0">
            {/* Directions button */}
            <button
              id="directions-action-btn"
              onClick={() => onSelectTab('location')}
              className="flex items-center gap-2 px-6 py-3.5 bg-[#1A1A1A] text-white hover:bg-[#2E4A31] font-sans text-[10px] uppercase tracking-widest transition-colors active:scale-95"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Directions</span>
              <span className="text-[9px] opacity-70 font-normal font-mono">37m</span>
            </button>

            {/* Save Spot button */}
            <button
              id="save-action-btn"
              onClick={onToggleSave}
              className={`flex items-center gap-2 px-5 py-3.5 border font-sans text-[10px] uppercase tracking-widest transition-colors ${
                isSaved
                  ? 'bg-[#2E4A31] text-[#F7F3EE] border-[#2E4A31]'
                  : 'border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white'
              }`}
              title={isSaved ? 'Saved to your favorites' : 'Save listing'}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save Spot'}</span>
            </button>

            {/* Share button */}
            <button
              id="share-action-btn"
              onClick={onOpenShare}
              className="flex items-center gap-1.5 px-4 py-3.5 border border-[#1A1A1A]/20 hover:border-[#1A1A1A] text-[#1A1A1A] font-sans text-[10px] uppercase tracking-widest transition-colors"
              title="Share listing"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Share</span>
            </button>

            {/* Cart / Order Quote button */}
            <button
              id="cart-drawer-toggle-btn"
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-5 py-3.5 bg-[#2E4A31] hover:bg-[#1A1A1A] text-[#F7F3EE] font-sans text-[10px] uppercase tracking-widest transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Order Quote</span>
              {cartCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-[#C5A059] text-[#1A1A1A] text-[9px] font-bold flex items-center justify-center font-mono">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
