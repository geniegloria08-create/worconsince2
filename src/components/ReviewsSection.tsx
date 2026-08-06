import React, { useState } from 'react';
import { UserReview, CountryCode } from '../types';
import { REGIONAL_CONFIGS } from '../data/normsAndTemplates';
import { Star, MessageSquare, Plus, CheckCircle, ShieldCheck } from 'lucide-react';
import { getTranslation } from '../lib/translations';
import { ReviewModal } from './ReviewModal';

interface ReviewsSectionProps {
  selectedCountry: CountryCode;
  reviews: UserReview[];
  onAddReview: (review: Omit<UserReview, 'id' | 'date'>) => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  selectedCountry,
  reviews,
  onAddReview,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const t = getTranslation(selectedCountry);

  const averageRating = (
    reviews.reduce((acc, r) => acc + r.rating, 0) / (reviews.length || 1)
  ).toFixed(1);

  return (
    <section className="py-12 bg-slate-900 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Star className="w-4 h-4 fill-emerald-400" />
              <span>{t.reviewsSubtitle}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {t.reviewsTitle}
            </h2>
          </div>

          {/* Metrics & Action button */}
          <div className="flex items-center space-x-4 bg-slate-800/90 p-3.5 rounded-2xl border border-slate-700">
            <div className="flex items-center space-x-2 border-r border-slate-700 pr-4">
              <span className="text-2xl font-black text-amber-400">{averageRating}</span>
              <div className="flex flex-col">
                <div className="flex text-amber-400 text-xs">
                  {'★'.repeat(5)}
                </div>
                <span className="text-[10px] text-slate-400">{reviews.length} avaliações</span>
              </div>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center space-x-1.5 transition-all shadow-md hover:shadow-blue-900/50"
            >
              <Plus className="w-4 h-4" />
              <span>{t.leaveReview}</span>
            </button>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reviews.map((rev) => {
            const countryCfg = REGIONAL_CONFIGS[rev.countryCode] || REGIONAL_CONFIGS.BR;
            return (
              <div
                key={rev.id}
                className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-all shadow-lg"
              >
                <div>
                  {/* Rating & Country flag */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex text-amber-400 text-xs space-x-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm">{countryCfg.flag}</span>
                  </div>

                  {/* Comment */}
                  <p className="text-xs text-slate-300 italic leading-relaxed mb-4">
                    "{rev.comment}"
                  </p>
                </div>

                {/* Author Details */}
                <div className="pt-3 border-t border-slate-900 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-white flex items-center space-x-1">
                      <span>{rev.authorName}</span>
                      {rev.verifiedStudent && (
                        <ShieldCheck className="w-3.5 h-3.5 text-blue-400" title="Estudante Verificado" />
                      )}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {rev.role} — {rev.institution}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Review Modal */}
      {isModalOpen && (
        <ReviewModal
          selectedCountry={selectedCountry}
          onClose={() => setIsModalOpen(false)}
          onSubmitReview={onAddReview}
        />
      )}
    </section>
  );
};
