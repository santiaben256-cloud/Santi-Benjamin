import React, { useState } from 'react';
import { X, Copy, Check, MessageCircle, Share2, Send } from 'lucide-react';
import { businessInfo } from '../data/businessData';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const shareUrl = window.location.href;
  const shareText = `Check out CHEF GODWIN FOODS AND KITCHEN UGANDA! Food products supplier & Godwin Cooking School in Kampala. Call: 0754 845995.`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShareWhatsApp = () => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="share-listing-modal">
      <div className="absolute inset-0 bg-[#1A1A1A]/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-[#F7F3EE] max-w-md w-full p-8 shadow-2xl space-y-6 border border-[#1A1A1A]/15 text-[#1A1A1A]">
        <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-4">
          <div>
            <span className="text-[9px] uppercase font-sans tracking-[0.25em] opacity-40 block">Dispatch Link</span>
            <h3 className="text-xl font-light font-serif text-[#1A1A1A]">
              Share Business Profile
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#1A1A1A]/50 hover:text-[#1A1A1A] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 bg-[#EBE7E0] border border-[#1A1A1A]/10 text-xs font-sans text-[#1A1A1A] space-y-1">
          <p className="font-serif text-sm text-[#1A1A1A]">{businessInfo.name}</p>
          <p className="text-[#1A1A1A]/60">3.8 ★ (17 Google Reviews) · Food products supplier & Godwin Cooking School</p>
          <p className="font-mono text-[#2E4A31] font-semibold pt-1">Tel: 0754 845995</p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleShareWhatsApp}
            className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#2E4A31] hover:bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-sans font-medium transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Share via WhatsApp</span>
          </button>

          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="flex-1 text-xs p-3 bg-[#EBE7E0] border border-[#1A1A1A]/15 text-[#1A1A1A]/70 select-all font-mono"
            />
            <button
              onClick={handleCopyLink}
              className={`px-5 py-3 text-[10px] uppercase tracking-widest font-sans font-medium transition-colors flex items-center gap-1.5 ${
                copied
                  ? 'bg-[#2E4A31] text-white'
                  : 'bg-[#1A1A1A] hover:bg-[#2E4A31] text-white'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        <p className="text-[10px] text-center uppercase tracking-widest text-[#1A1A1A]/40 font-sans">
          CHEF GODWIN FOODS AND KITCHEN UGANDA · Kampala
        </p>
      </div>
    </div>
  );
};
