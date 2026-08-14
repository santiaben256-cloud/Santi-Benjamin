import React from 'react';
import { ShieldCheck, MapPin, Phone, Mail, Clock, Heart, ArrowUp } from 'lucide-react';
import { businessInfo } from '../data/businessData';

interface FooterProps {
  onSelectTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1A1A1A] text-[#F7F3EE] border-t border-[#1A1A1A]/10 mt-20" id="main-footer">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand & Summary */}
          <div className="space-y-4">
            <span className="text-[9px] uppercase font-sans tracking-[0.3em] text-[#C5A059] block">
              Culinary Studio & Provisioner
            </span>
            <h4 className="font-serif text-2xl font-light text-[#F7F3EE] leading-snug">
              {businessInfo.name}
            </h4>
            <p className="text-xs text-[#F7F3EE]/70 leading-relaxed font-sans">
              Artisan food provisioner and accredited home to <strong>Godwin Cooking School</strong> in Kampala, Uganda. Supplying heritage spices, pure Ankole ghee, and professional chef training.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#C5A059] font-sans pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>3.8 ★ (17 Google Reviews)</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-4">
            <h5 className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#F7F3EE]/50">
              Directory
            </h5>
            <ul className="space-y-2.5 text-xs font-sans">
              <li>
                <button onClick={() => onSelectTab('overview')} className="text-[#F7F3EE]/80 hover:text-[#C5A059] transition-colors">
                  Overview & Heritage
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('products')} className="text-[#F7F3EE]/80 hover:text-[#C5A059] transition-colors">
                  Wholesale & Food Catalog
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('school')} className="text-[#F7F3EE]/80 hover:text-[#C5A059] transition-colors">
                  Godwin Cooking School Courses
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('photos')} className="text-[#F7F3EE]/80 hover:text-[#C5A059] transition-colors">
                  Visual Archive & 0:12 Reels
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('reviews')} className="text-[#F7F3EE]/80 hover:text-[#C5A059] transition-colors">
                  Patron Reviews (3.8 Rating)
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('location')} className="text-[#F7F3EE]/80 hover:text-[#C5A059] transition-colors">
                  Kampala Campus & Directions
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h5 className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#F7F3EE]/50">
              Direct Contact
            </h5>
            <ul className="space-y-3 text-xs font-sans text-[#F7F3EE]/80">
              <li className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <a href={`tel:${businessInfo.phoneRaw}`} className="hover:text-white font-mono text-[#C5A059]">
                  {businessInfo.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                <span>{businessInfo.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span>Open · Mon–Sat (Closes 4:00 PM)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <a href={`mailto:${businessInfo.email}`} className="hover:text-white font-mono text-[11px]">
                  {businessInfo.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Location & Directions */}
          <div className="space-y-4">
            <h5 className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#F7F3EE]/50">
              Campus Location
            </h5>
            <p className="text-xs text-[#F7F3EE]/70 font-sans leading-relaxed">
              Situated in Kampala, Uganda (~37 mins from central Nakasero/Kololo). Fast rider express delivery available across Kampala, Entebbe, and Wakiso.
            </p>
            <button
              onClick={() => onSelectTab('location')}
              className="w-full py-3.5 bg-transparent hover:bg-[#F7F3EE] hover:text-[#1A1A1A] text-[#F7F3EE] text-[10px] uppercase tracking-widest font-sans font-medium transition-colors border border-[#F7F3EE]/20"
            >
              View Route & GPS Coordinates
            </button>
          </div>

        </div>

        <div className="mt-14 pt-8 border-t border-[#F7F3EE]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-[#F7F3EE]/50">
          <p>© {new Date().getFullYear()} CHEF GODWIN FOODS AND KITCHEN UGANDA. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-[10px] uppercase tracking-wider text-[#C5A059]">Kampala, Uganda</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-[#F7F3EE]/70 hover:text-[#C5A059] transition-colors uppercase text-[10px] tracking-widest"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
