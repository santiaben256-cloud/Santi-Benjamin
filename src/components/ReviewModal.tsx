import React, { useState } from 'react';
import { X, Star, CheckCircle, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Review } from '../types';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitReview: (newReview: Review) => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  isOpen,
  onClose,
  onSubmitReview
}) => {
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [serviceType, setServiceType] = useState<Review['serviceType']>('Food Products Supply');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    confetti({
      particleCount: 50,
      spread: 50,
      origin: { y: 0.6 }
    });

    const newRev: Review = {
      id: `rev-user-${Date.now()}`,
      author: authorName,
      rating,
      date: new Date().toISOString().split('T')[0],
      relativeTime: 'Just now',
      content: comment,
      serviceType,
      helpfulCount: 0,
      verifiedCustomer: true
    };

    onSubmitReview(newRev);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="write-review-modal">
      <div className="absolute inset-0 bg-[#1A1A1A]/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-[#F7F3EE] max-w-lg w-full p-8 sm:p-10 shadow-2xl space-y-6 border border-[#1A1A1A]/15 text-[#1A1A1A]">
        <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-4">
          <div>
            <span className="text-[9px] uppercase font-sans tracking-[0.25em] opacity-40 block">Guestbook Entry</span>
            <h3 className="text-2xl font-light font-serif text-[#1A1A1A]">
              Write a Review
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#1A1A1A]/50 hover:text-[#1A1A1A] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="text-center py-8 space-y-3">
            <div className="w-12 h-12 bg-[#2E4A31] text-[#F7F3EE] flex items-center justify-center mx-auto">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h4 className="text-2xl font-light font-serif text-[#1A1A1A]">Review Published</h4>
            <p className="text-xs font-sans text-[#1A1A1A]/70 max-w-xs mx-auto leading-relaxed">
              Thank you for sharing your genuine experience with Chef Godwin and Godwin Cooking School in Kampala.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-4 px-6 py-3 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-sans font-medium"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
            {/* Star Rating selector */}
            <div className="text-center space-y-2 bg-[#EBE7E0] p-5 border border-[#1A1A1A]/10">
              <p className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/60">Select Your Rating:</p>
              <div className="flex items-center justify-center gap-2 pt-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    type="button"
                    key={s}
                    id={`star-rating-select-${s}`}
                    onClick={() => setRating(s)}
                    onMouseEnter={() => setHoverRating(s)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 transition-transform hover:scale-110 focus:outline-none"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        s <= (hoverRating || rating)
                          ? 'fill-[#C5A059] text-[#C5A059]'
                          : 'text-stone-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-[#2E4A31] font-semibold block">
                {rating === 5 && '5 Stars — Exceptional Culinary Experience'}
                {rating === 4 && '4 Stars — Very Good Quality'}
                {rating === 3 && '3 Stars — Satisfactory'}
                {rating === 2 && '2 Stars — Needs Improvement'}
                {rating === 1 && '1 Star — Unsatisfactory'}
              </span>
            </div>

            <div>
              <label className="text-[10px] uppercase font-sans tracking-widest opacity-60 block mb-1.5">Your Full Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Juliet Nabukeera"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full p-3 bg-[#EBE7E0] border border-[#1A1A1A]/15 text-[#1A1A1A] focus:border-[#1A1A1A] focus:outline-none text-xs"
              />
            </div>

            <div>
              <label className="text-[10px] uppercase font-sans tracking-widest opacity-60 block mb-1.5">Service or Product Category</label>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value as any)}
                className="w-full p-3 bg-[#EBE7E0] border border-[#1A1A1A]/15 text-[#1A1A1A] focus:border-[#1A1A1A] focus:outline-none text-xs"
              >
                <option value="Food Products Supply">Food Products Supply (Spices, Ghee, G-Nut Paste)</option>
                <option value="Cooking School">Godwin Cooking School (Culinary Masterclasses)</option>
                <option value="Catering">Catering / Muchomo & Event Food</option>
                <option value="Kitchen Equipment">Kitchen Cutlery & Supplies</option>
                <option value="Dining Experience">Dining Experience</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] uppercase font-sans tracking-widest opacity-60 block mb-1.5">Your Review & Assessment</label>
              <textarea
                required
                rows={3}
                placeholder="Describe product freshness, taste, cooking school practical training, or staff responsiveness..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full p-3 bg-[#EBE7E0] border border-[#1A1A1A]/15 text-[#1A1A1A] focus:border-[#1A1A1A] focus:outline-none text-xs"
              />
            </div>

            <button
              type="submit"
              id="submit-review-form-btn"
              className="w-full py-4 bg-[#1A1A1A] hover:bg-[#2E4A31] text-white font-sans text-[10px] uppercase tracking-widest transition-colors font-medium"
            >
              Post Review
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
