import React, { useState, useEffect } from 'react';
import { Radio, BookOpen, Sparkles, Megaphone, Trophy, ChevronRight, ChevronLeft, Calendar, Clock, ExternalLink } from 'lucide-react';
import { Announcement, Competition } from '../types';
import { adminService } from '../services/AdminService';

interface HeroSectionProps {
  onExploreClick: () => void;
  onSubmitClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreClick,
  onSubmitClick
}) => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [annoIndex, setAnnoIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const [annoList, compList] = await Promise.all([
          adminService.getAnnouncements(),
          adminService.getCompetitions()
        ]);
        if (isMounted) {
          const publishedAnnos = annoList.filter((a) => a.isPublished);
          const publishedComps = compList.filter((c) => c.isPublished);

          setAnnouncements(
            publishedAnnos.length > 0
              ? publishedAnnos
              : [
                  {
                    id: 'anno-1',
                    title: 'إطلاق منصة تلاوتك للعالم الرسمية المعتمدة',
                    body: 'نرحب بجميع القراء والمستمعين من شتى أقطار العالم في بيئة قرآنية متميزة تمكنك من الاستماع والتسجيل بجودة صوتية عالية.',
                    imagePath: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=800&fit=crop&q=80',
                    isPublished: true,
                    createdAt: new Date().toISOString()
                  },
                  {
                    id: 'anno-2',
                    title: 'فتح باب استقبال التلاوات بروايتي ورش وقالون عن نافع',
                    body: 'تعلن اللجنة العلمية عن فتح باب التقديم لتسجيل التلاوات بمختلف الروايات المتواترة مع تدقيق وضبط مخارج الحروف وأحكام التجويد.',
                    imagePath: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&fit=crop&q=80',
                    isPublished: true,
                    createdAt: new Date(Date.now() - 86400000).toISOString()
                  }
                ]
          );

          setCompetitions(
            publishedComps.length > 0
              ? publishedComps
              : [
                  {
                    id: 'comp-1',
                    title: 'مسابقة أصوات السماء لتلاوة سورة مريم',
                    description: 'مسابقة عالمية مفتوحة لجميع القراء للتنافس على أفضل تلاوة خاشعة مرتلة لسورة مريم مع أوسمة شرفية معتمدة.',
                    imagePath: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&fit=crop&q=80',
                    startAt: new Date().toISOString(),
                    endAt: new Date(Date.now() + 15 * 86400000).toISOString(),
                    isPublished: true,
                    createdAt: new Date().toISOString()
                  },
                  {
                    id: 'comp-2',
                    title: 'تحدي إتقان التجويد وأحكام النون والميم',
                    description: 'فرصة لتسجيل التلاوات مع التركيز على دقة تطبيق أحكام الإخفاء والإدغام والقلب، بإشراف شيوخ مجازين.',
                    imagePath: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=800&fit=crop&q=80',
                    startAt: new Date().toISOString(),
                    endAt: new Date(Date.now() + 30 * 86400000).toISOString(),
                    isPublished: true,
                    createdAt: new Date().toISOString()
                  }
                ]
          );
        }
      } catch (e) {
        console.warn('Hero section fetch fallback:', e);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Auto slide announcements if multiple
  useEffect(() => {
    if (announcements.length <= 1) return;
    const interval = setInterval(() => {
      setAnnoIndex((prev) => (prev + 1) % announcements.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [announcements.length]);

  const hasInteractiveCarousels = announcements.length > 0 || competitions.length > 0;
  const currentAnnouncement = announcements[annoIndex] || announcements[0];

  return (
    <section className="space-y-4 font-tajawal">
      {/* 1. Main Sky-Blue Hero Banner (Exact Text Required by User) */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#145273] via-[#1687C7] to-[#55BFEA] text-white p-6 sm:p-8 md:p-10 shadow-xl border border-[#55BFEA]/30">
        {/* Background Decorative Aura & Light Sparks */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full border-8 border-white blur-2xl animate-pulse" />
          <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full border-8 border-[#F2C96B] blur-3xl" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Main Typography & Actions */}
          <div className="flex-1 text-center md:text-right space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/20 text-[#FFE082] text-xs backdrop-blur-md shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#F2C96B] animate-spin" />
              <span className="font-semibold">منصة عالمية معتمدة لتلاوات كتاب الله الكريم</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-amiri text-white leading-tight tracking-wide">
              تلاوتك للعالم
            </h1>

            <p className="text-[#FFE082] font-bold text-base sm:text-lg">
              "انشر تلاوتك... واكتشف أصوات القرآن من حول العالم"
            </p>

            <div className="pt-2 border-t border-white/15 space-y-2">
              <p className="text-xs sm:text-sm text-[#E7F7FD] leading-relaxed max-w-xl">
                منصة تجمع أصوات القراء وتتيح لك الاستماع إلى تلاواتهم واكتشاف أصوات جديدة من مختلف أنحاء العالم، مع إمكانية إرسال تلاوتك للمراجعة والاعتماد.
              </p>
            </div>

            {/* Quick Navigation Buttons */}
            <div className="pt-3 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <button
                onClick={onExploreClick}
                className="px-5 py-2.5 rounded-2xl bg-white hover:bg-[#E7F7FD] text-[#145273] font-bold text-sm transition-all shadow-md hover:shadow-lg flex items-center gap-2 transform active:scale-95"
              >
                <Radio className="w-4 h-4 text-[#1687C7]" />
                <span>استمع إلى القراء الآن</span>
              </button>
              <button
                onClick={onSubmitClick}
                className="px-5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-sm transition-all flex items-center gap-2 backdrop-blur-xs transform active:scale-95"
              >
                <BookOpen className="w-4 h-4 text-[#FFE082]" />
                <span>انشر تلاوتك للمراجعة</span>
              </button>
            </div>
          </div>

          {/* Quranic Decorative Emblem with Golden Aura */}
          <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-3xl bg-white/10 border border-white/20 p-4 flex flex-col items-center justify-center text-center relative shadow-xl backdrop-blur-md group shrink-0 hover:bg-white/15 transition-all">
            <div className="w-20 h-20 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center mb-2 shadow-inner group-hover:scale-105 transition-transform">
              <BookOpen className="w-10 h-10 text-[#FFE082]" />
            </div>

            <span className="font-amiri font-bold text-lg text-white">
              القرآن الكريم
            </span>
            <span className="text-[11px] text-[#E7F7FD] mt-1 font-tajawal">
              صوت نقي • وصول عالمي
            </span>
          </div>
        </div>
      </div>

      {/* 2. Side-by-Side Horizontal Carousels for Announcements & Competitions (Placed Right in this Top Area with Shimmering/Glowing borders) */}
      {hasInteractiveCarousels && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Card A: Announcements Carousel with glowing border animation */}
          {announcements.length > 0 && currentAnnouncement && (
            <div className="relative group overflow-hidden rounded-3xl p-0.5 bg-gradient-to-r from-[#1687C7] via-[#F2C96B] to-[#55BFEA] shadow-md hover:shadow-xl transition-all">
              <div className="relative bg-[#0E354A] rounded-[22px] overflow-hidden text-white p-5 flex flex-col justify-between h-full min-h-[220px]">
                {/* Subtle Image Background */}
                {currentAnnouncement.imagePath && (
                  <div className="absolute inset-0 z-0">
                    <img
                      src={currentAnnouncement.imagePath}
                      alt={currentAnnouncement.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-20 mix-blend-luminosity scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E354A] via-[#0E354A]/80 to-[#1687C7]/80" />
                  </div>
                )}

                {/* Content */}
                <div className="relative z-10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white/15 backdrop-blur-md text-[#FFE082] border border-white/20 shadow-xs">
                      <Megaphone className="w-3.5 h-3.5 text-[#F2C96B]" />
                      <span>إعلان وتنويه عام</span>
                    </span>

                    {/* Pagination dots */}
                    {announcements.length > 1 && (
                      <div className="flex items-center gap-1.5">
                        {announcements.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setAnnoIndex(idx)}
                            className={`h-1.5 rounded-full transition-all ${
                              annoIndex === idx
                                ? 'w-5 bg-[#F2C96B]'
                                : 'w-1.5 bg-white/40 hover:bg-white/70'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <h3 className="font-bold text-base sm:text-lg text-white font-amiri line-clamp-2 leading-snug">
                    {currentAnnouncement.title}
                  </h3>

                  <p className="text-xs text-[#E7F7FD] line-clamp-2 leading-relaxed">
                    {currentAnnouncement.body}
                  </p>
                </div>

                {/* Footer Controls */}
                <div className="relative z-10 pt-3 mt-3 border-t border-white/15 flex items-center justify-between text-xs text-[#E7F7FD]/80">
                  <span className="flex items-center gap-1 text-[11px]">
                    <Calendar className="w-3.5 h-3.5 text-[#55BFEA]" />
                    <span>{new Date(currentAnnouncement.createdAt).toLocaleDateString('ar-EG')}</span>
                  </span>

                  {announcements.length > 1 && (
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setAnnoIndex((prev) => (prev - 1 + announcements.length) % announcements.length)}
                        className="p-1.5 rounded-lg bg-white/15 hover:bg-white/30 text-white transition"
                        title="السابق"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setAnnoIndex((prev) => (prev + 1) % announcements.length)}
                        className="p-1.5 rounded-lg bg-white/15 hover:bg-white/30 text-white transition"
                        title="التالي"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Card B: Competitions Horizontal Independent Carousel with Golden Shimmer */}
          {competitions.length > 0 && (
            <div className="relative group overflow-hidden rounded-3xl p-0.5 bg-gradient-to-r from-[#F2C96B] via-[#1687C7] to-[#F2C96B] shadow-md hover:shadow-xl transition-all">
              <div className="relative bg-white rounded-[22px] overflow-hidden p-4 flex flex-col justify-between h-full min-h-[220px]">
                {/* Header */}
                <div className="flex items-center justify-between pb-2 border-b border-[#D8E8F2]">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#F2C96B]/20 text-[#145273] border border-[#F2C96B]/40 flex items-center justify-center">
                      <Trophy className="w-4 h-4 text-[#1687C7]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-[#145273] font-amiri">
                        المسابقات القرآنية المعتمدة
                      </h4>
                      <p className="text-[10px] text-[#6C8795]">
                        شارك بتلاوتك وتنافس في مسابقات الترتيل
                      </p>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E7F7FD] text-[#1687C7]">
                    {competitions.length} مسابقة
                  </span>
                </div>

                {/* Horizontal Scrollable Carousel Container */}
                <div className="flex items-stretch gap-3 overflow-x-auto py-2 scrollbar-none snap-x snap-mandatory">
                  {competitions.map((comp) => {
                    const isOngoing = new Date(comp.endAt).getTime() > Date.now();
                    return (
                      <div
                        key={comp.id}
                        className="w-[240px] sm:w-[260px] shrink-0 snap-start bg-[#F6FBFF] rounded-2xl p-3 border border-[#D8E8F2] flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[10px] font-bold text-[#1687C7] bg-[#E7F7FD] px-2 py-0.5 rounded-full">
                              {isOngoing ? 'مسابقة جارية' : 'انتهت'}
                            </span>
                            <span className="text-[10px] text-[#6C8795] flex items-center gap-1">
                              <Clock className="w-3 h-3 text-[#1687C7]" />
                              <span>{new Date(comp.endAt).toLocaleDateString('ar-EG')}</span>
                            </span>
                          </div>

                          <h5 className="font-bold text-xs text-[#193B4D] font-amiri line-clamp-2 leading-tight">
                            {comp.title}
                          </h5>
                          <p className="text-[11px] text-[#6C8795] mt-1 line-clamp-2 leading-relaxed">
                            {comp.description}
                          </p>
                        </div>

                        <button
                          onClick={onSubmitClick}
                          className="mt-3 w-full py-1.5 rounded-xl bg-[#1687C7] hover:bg-[#145273] text-white text-[11px] font-bold transition flex items-center justify-center gap-1 shadow-2xs"
                        >
                          <Sparkles className="w-3 h-3 text-[#FFE082]" />
                          <span>شارك بتلاوتك الآن</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
