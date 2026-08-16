import React from 'react';
import { Radio, BookOpen, Sparkles, Megaphone } from 'lucide-react';
import { AnnouncementsCarousel } from './AnnouncementsCarousel';

interface HeroSectionProps {
  onExploreClick: () => void;
  onSubmitClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreClick,
  onSubmitClick
}) => {
  return (
    <section className="space-y-4 font-tajawal">
      {/* Main Sky-Blue Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#145273] via-[#1687C7] to-[#55BFEA] text-white p-6 sm:p-8 md:p-10 shadow-lg border border-[#55BFEA]/30">
        {/* Background Aura */}
        <div className="absolute inset-0 pointer-events-none opacity-15">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full border-8 border-white blur-2xl" />
          <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full border-8 border-[#F2C96B] blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Text & Slogan */}
          <div className="flex-1 text-center md:text-right space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/20 text-[#FFE082] text-xs backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[#F2C96B]" />
              <span>منصة عالمية معتمدة لتلاوات كتاب الله الكريم</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-amiri text-white leading-tight">
              تلاوتك للعالم
            </h2>

            <p className="text-[#FFE082] font-semibold text-base sm:text-lg">
              "انشر تلاوتك... واكتشف أصوات القرآن من حول العالم"
            </p>

            <div className="pt-2 border-t border-white/15 space-y-2">
              <p className="text-xs sm:text-sm text-[#E7F7FD] leading-relaxed max-w-xl">
                منصة تجمع أصوات القراء وتتيح لك الاستماع إلى تلاواتهم واكتشاف أصوات جديدة من مختلف أنحاء العالم، مع إمكانية إرسال تلاوتك للمراجعة والاعتماد.
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <button
                onClick={onExploreClick}
                className="px-5 py-2.5 rounded-2xl bg-white hover:bg-[#E7F7FD] text-[#145273] font-bold text-sm transition-all shadow-md flex items-center gap-2"
              >
                <Radio className="w-4 h-4 text-[#1687C7]" />
                <span>استمع إلى القراء الآن</span>
              </button>
              <button
                onClick={onSubmitClick}
                className="px-5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-sm transition-all flex items-center gap-2 backdrop-blur-xs"
              >
                <BookOpen className="w-4 h-4 text-[#FFE082]" />
                <span>انشر تلاوتك للمراجعة</span>
              </button>
            </div>
          </div>

          {/* Quranic Decorative Emblem */}
          <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-3xl bg-white/10 border border-white/20 p-4 flex flex-col items-center justify-center text-center relative shadow-xl backdrop-blur-md group shrink-0">
            <div className="w-20 h-20 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center mb-2 shadow-inner group-hover:scale-105 transition-transform">
              <BookOpen className="w-10 h-10 text-[#FFE082]" />
            </div>

            <span className="font-amiri font-bold text-lg text-white">
              القرآن الكريم
            </span>
            <span className="text-[11px] text-[#E7F7FD] mt-1">
              صوت نقي • وصول عالمي
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal Carousel for Ads / Announcements in Hero Section */}
      <div className="pt-2">
        <AnnouncementsCarousel />
      </div>
    </section>
  );
};
