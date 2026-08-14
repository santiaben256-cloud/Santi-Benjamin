import React, { useState } from 'react';
import { Star, ThumbsUp, CheckCircle, MessageSquare, Plus, Filter, ShieldCheck } from 'lucide-react';
import { reviewsList, businessInfo } from '../data/businessData';
import { Review } from '../types';

interface ReviewsTabProps {
  reviews: Review[];
  onOpenWriteReview: () => void;
}

export const ReviewsTab: React.FC<ReviewsTabProps> = ({
  reviews,
  onOpenWriteReview
}) => {
  const [selectedRatingFilter, setSelectedRatingFilter] = useState<number | 'all'>('all');
  const [helpfulMap, setHelpfulMap] = useState<Record<string, number>>({});

  const handleHelpful = (id: string, initialCount: number) => {
    setHelpfulMap((prev) => {
      const current = prev[id] !== undefined ? prev[id] : initialCount;
      return { ...prev, [id]: current + 1 };
    });
  };

  // Calculate rating counts for the 17 reviews
  const ratingCounts = {
    5: reviews.filter((r) => r.rating === 5).length,
    4: reviews.filter((r) => r.rating === 4).length,
    3: reviews.filter((r) => r.rating === 3).length,
    2: reviews.filter((r) => r.rating === 2).length,
    1: reviews.filter((r) => r.rating === 1).length
  };

  const totalReviews = reviews.length;

  const filteredReviews = reviews.filter((rev) => {
    if (selectedRatingFilter === 'all') return true;
    return rev.rating === selectedRatingFilter;
  });

  return (
    <div className="space-y-10 py-8 text-[#1A1A1A]" id="reviews-tab-content">
      {/* Rating Summary Header Card */}
      <div className="border border-[#1A1A1A]/10 bg-[#F7F3EE] p-8 sm:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Big Score Block matching 3.8(17) */}
          <div className="lg:col-span-4 text-center lg:text-left space-y-3 border-b lg:border-b-0 lg:border-r border-[#1A1A1A]/10 pb-8 lg:pb-0 lg:pr-8">
            <span className="text-[9px] uppercase font-sans tracking-[0.25em] opacity-40 block">Google Rating</span>
            <div className="flex items-baseline justify-center lg:justify-start gap-2">
              <span className="text-5xl sm:text-6xl font-light font-serif text-[#1A1A1A]">
                {businessInfo.rating}
              </span>
              <span className="text-xs font-mono uppercase tracking-widest text-[#1A1A1A]/40 font-bold">/ 5.0</span>
            </div>

            <div className="flex justify-center lg:justify-start text-[#C5A059] py-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-4 h-4 ${
                    star <= Math.floor(businessInfo.rating)
                      ? 'fill-[#C5A059] text-[#C5A059]'
                      : star === Math.ceil(businessInfo.rating) && businessInfo.rating % 1 !== 0
                      ? 'fill-[#C5A059]/40 text-[#C5A059]'
                      : 'text-stone-300'
                  }`}
                />
              ))}
            </div>

            <p className="text-xs font-sans text-[#1A1A1A]/60">
              Verified patron & culinary trainee assessments ({totalReviews} total reviews)
            </p>

            <button
              id="open-write-review-btn"
              onClick={onOpenWriteReview}
              className="mt-4 w-full sm:w-auto px-6 py-3.5 bg-[#1A1A1A] hover:bg-[#2E4A31] text-white font-sans text-[10px] uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Write a Review</span>
            </button>
          </div>

          {/* Breakdown Bars */}
          <div className="lg:col-span-8 space-y-2.5">
            {[5, 4, 3, 2, 1].map((ratingVal) => {
              const count = ratingCounts[ratingVal as keyof typeof ratingCounts] || 0;
              const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;

              return (
                <button
                  key={ratingVal}
                  id={`filter-rating-bar-${ratingVal}`}
                  onClick={() =>
                    setSelectedRatingFilter(selectedRatingFilter === ratingVal ? 'all' : ratingVal)
                  }
                  className={`w-full flex items-center gap-4 p-2 text-xs font-sans transition-colors ${
                    selectedRatingFilter === ratingVal
                      ? 'bg-[#EBE7E0] font-semibold text-[#1A1A1A]'
                      : 'hover:bg-[#EBE7E0]/50 text-[#1A1A1A]/70'
                  }`}
                >
                  <span className="w-14 text-left font-medium flex items-center gap-1 shrink-0">
                    {ratingVal} <Star className="w-3 h-3 fill-[#C5A059] text-[#C5A059]" />
                  </span>

                  <div className="flex-1 h-1.5 bg-[#1A1A1A]/10 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        ratingVal >= 4 ? 'bg-[#2E4A31]' : ratingVal === 3 ? 'bg-[#C5A059]' : 'bg-[#1A1A1A]/40'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <span className="w-8 text-right font-mono text-[11px] text-[#1A1A1A]/60 shrink-0">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

        </div>
      </div>

      {/* Filter Row */}
      <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-sans tracking-widest text-[#1A1A1A]/50">Filter:</span>
          <button
            onClick={() => setSelectedRatingFilter('all')}
            className={`px-3 py-1 text-[10px] uppercase tracking-widest font-sans transition-colors ${
              selectedRatingFilter === 'all'
                ? 'bg-[#1A1A1A] text-white font-medium'
                : 'bg-transparent text-[#1A1A1A]/70 border border-[#1A1A1A]/15 hover:border-[#1A1A1A]'
            }`}
          >
            All ({totalReviews})
          </button>
          {[5, 4, 3].map((s) => (
            <button
              key={s}
              onClick={() => setSelectedRatingFilter(s)}
              className={`px-3 py-1 text-[10px] uppercase tracking-widest font-sans transition-colors ${
                selectedRatingFilter === s
                  ? 'bg-[#1A1A1A] text-white font-medium'
                  : 'bg-transparent text-[#1A1A1A]/70 border border-[#1A1A1A]/15 hover:border-[#1A1A1A]'
              }`}
            >
              {s} Stars
            </button>
          ))}
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {filteredReviews.map((rev) => {
          const currentHelpful = helpfulMap[rev.id] !== undefined ? helpfulMap[rev.id] : rev.helpfulCount;

          return (
            <div
              key={rev.id}
              id={`review-item-${rev.id}`}
              className="border border-[#1A1A1A]/10 bg-[#F7F3EE] p-6 sm:p-8 space-y-4 hover:border-[#1A1A1A]/30 transition-all"
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3.5">
                  {rev.avatar ? (
                    <img
                      src={rev.avatar}
                      alt={rev.author}
                      className="w-10 h-10 rounded-full object-cover border border-[#1A1A1A]/10"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#1A1A1A] text-[#F7F3EE] font-serif flex items-center justify-center text-sm">
                      {rev.author.charAt(0)}
                    </div>
                  )}

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-serif text-base text-[#1A1A1A]">{rev.author}</h4>
                      {rev.verifiedCustomer && (
                        <span className="inline-flex items-center text-[9px] uppercase tracking-wider text-[#2E4A31] bg-[#2E4A31]/10 px-2 py-0.5 font-sans font-semibold">
                          <CheckCircle className="w-2.5 h-2.5 mr-1 text-[#2E4A31]" />
                          Verified Patron
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] font-sans text-[#1A1A1A]/50">{rev.relativeTime} · {rev.date}</p>
                  </div>
                </div>

                {/* Rating stars */}
                <div className="flex text-[#C5A059]">
                  {[1, 2, 3, 4, 5].map((st) => (
                    <Star
                      key={st}
                      className={`w-3.5 h-3.5 ${st <= rev.rating ? 'fill-[#C5A059] text-[#C5A059]' : 'text-stone-300'}`}
                    />
                  ))}
                </div>
              </div>

              {/* Service Tag */}
              <div>
                <span className="text-[9px] uppercase font-sans tracking-widest bg-[#EBE7E0] text-[#1A1A1A]/80 px-2.5 py-1 border border-[#1A1A1A]/5">
                  {rev.serviceType}
                </span>
              </div>

              {/* Content */}
              <p className="font-serif text-sm sm:text-base text-[#1A1A1A]/85 leading-relaxed italic">
                "{rev.content}"
              </p>

              {/* Photos if any */}
              {rev.photos && rev.photos.length > 0 && (
                <div className="flex gap-2.5 pt-2">
                  {rev.photos.map((ph, idx) => (
                    <img
                      key={idx}
                      src={ph}
                      alt="Review attachment"
                      className="w-16 h-16 object-cover border border-[#1A1A1A]/10"
                    />
                  ))}
                </div>
              )}

              {/* Owner response if any */}
              {rev.ownerResponse && (
                <div className="bg-[#EBE7E0] p-4 border-l-2 border-[#2E4A31] text-xs font-sans text-[#1A1A1A]/80 space-y-1 mt-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#1A1A1A] flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#2E4A31]" />
                      Response from Chef Godwin (Proprietor)
                    </span>
                    <span className="text-[10px] text-[#1A1A1A]/50 font-mono">{rev.ownerResponse.date}</span>
                  </div>
                  <p className="text-xs text-[#1A1A1A]/70 italic leading-relaxed">"{rev.ownerResponse.text}"</p>
                </div>
              )}

              {/* Helpful count */}
              <div className="pt-2 flex items-center justify-between text-xs text-[#1A1A1A]/60 font-sans border-t border-[#1A1A1A]/5">
                <button
                  id={`helpful-btn-${rev.id}`}
                  onClick={() => handleHelpful(rev.id, rev.helpfulCount)}
                  className="flex items-center gap-1.5 hover:text-[#2E4A31] transition-colors"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Helpful ({currentHelpful})</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
