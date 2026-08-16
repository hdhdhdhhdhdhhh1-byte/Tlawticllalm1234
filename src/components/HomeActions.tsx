import React from 'react';
import { Headphones, Mic2, Trophy, Info, Sparkles, ArrowLeft } from 'lucide-react';
import { NavigationTab } from '../types';

interface HomeActionsProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const HomeActions: React.FC<HomeActionsProps> = ({ onNavigate }) => {
  const cards = [
    {
      id: 'listen-card',
      icon: Headphones,
      tab: 'listen' as NavigationTab,
      title: 'استمع للقراء',
      subtitle: 'اكتشف أصوات القرآن العذبة',
      badge: 'استماع مباشر',
      glowColor: 'group-hover:border-[#1687C7]',
      iconBg: 'bg-[#E7F7FD] text-[#1687C7] group-hover:bg-[#1687C7] group-hover:text-white'
    },
    {
      id: 'submit-card',
      icon: Mic2,
      tab: 'submit' as NavigationTab,
      title: 'انشر تلاوتك',
      subtitle: 'شارك صوتك للمراجعة والاعتماد',
      badge: 'مراجعة واعتماد',
      glowColor: 'group-hover:border-[#F2C96B]',
      iconBg: 'bg-[#FFF8E6] text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-white'
    },
    {
      id: 'featured-card',
      icon: Trophy,
      tab: 'featured' as NavigationTab,
      title: 'أبرز القراء',
      subtitle: 'لوحة الشرف والأكثر تميزًا',
      badge: 'أوسمة وتكريمات',
      glowColor: 'group-hover:border-[#1687C7]',
      iconBg: 'bg-[#EBF7FF] text-[#145273] group-hover:bg-[#145273] group-hover:text-white'
    },
    {
      id: 'about-card',
      icon: Info,
      tab: 'about' as NavigationTab,
      title: 'عن التطبيق',
      subtitle: 'الرؤية والتواصل المباشر',
      badge: 'تواصل معنا',
      glowColor: 'group-hover:border-[#55BFEA]',
      iconBg: 'bg-[#F0FDF4] text-[#16A34A] group-hover:bg-[#16A34A] group-hover:text-white'
    }
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 font-tajawal">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            id={card.id}
            onClick={() => onNavigate(card.tab)}
            className={`cursor-pointer bg-white rounded-3xl p-4 sm:p-5 border border-[#D8E8F2] ${card.glowColor} shadow-xs hover:shadow-md transition-all duration-200 group flex flex-col justify-between aspect-square transform active:scale-95 text-center relative overflow-hidden`}
          >
            {/* Background Hover Shimmer */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#F6FBFF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            {/* Top Badge */}
            <div className="flex justify-center relative z-10">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F6FBFF] border border-[#D8E8F2] text-[#6C8795] group-hover:text-[#145273] transition-colors">
                {card.badge}
              </span>
            </div>

            {/* Centered Animated/Ornamented Icon */}
            <div className="my-auto flex flex-col items-center justify-center relative z-10">
              <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl ${card.iconBg} border border-black/5 flex items-center justify-center transition-all duration-300 shadow-xs group-hover:scale-110 group-hover:rotate-2`}>
                <Icon className="w-7 h-7 sm:w-8 sm:h-8 transition-transform" />
              </div>

              {/* Title under icon */}
              <h3 className="font-bold text-sm sm:text-base text-[#193B4D] group-hover:text-[#1687C7] transition-colors font-amiri mt-2.5">
                {card.title}
              </h3>
              <p className="text-[10px] sm:text-xs text-[#6C8795] mt-0.5 line-clamp-1">
                {card.subtitle}
              </p>
            </div>

            {/* Bottom action arrow */}
            <div className="pt-2 border-t border-[#D8E8F2]/60 flex items-center justify-center gap-1 text-[11px] font-bold text-[#1687C7] group-hover:text-[#145273] relative z-10">
              <span>دخول</span>
              <ArrowLeft className="w-3 h-3 transform group-hover:-translate-x-1 transition-transform" />
            </div>
          </div>
        );
      })}
    </div>
  );
};
