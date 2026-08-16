import React from 'react';
import { Headphones, Mic2, Trophy, ArrowLeft } from 'lucide-react';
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
      title: 'استمع إلى القراء',
      subtitle: 'اكتشف أصوات القرآن',
      description: 'استمع لتلاوات خاشعة بمختلف الروايات من قراء مجازين وموهوبين حول العالم.',
      badge: 'استماع مباشر'
    },
    {
      id: 'submit-card',
      icon: Mic2,
      tab: 'submit' as NavigationTab,
      title: 'انشر تلاوتك',
      subtitle: 'شارك صوتك مع العالم',
      description: 'أرسل تسجيل تلاوتك لمراجعتها واعتمادها من الإدارة لتصل للملايين.',
      badge: 'مراجعة واعتماد'
    },
    {
      id: 'featured-card',
      icon: Trophy,
      tab: 'featured' as NavigationTab,
      title: 'دليل القراء',
      subtitle: 'الأكثر استماعًا وتأثيرًا',
      description: 'تعرف على التلاوات الأكثر إعجابًا واختيارات الإدارة والقراء الجدد والمسابقات.',
      badge: 'لوحة الشرف'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-tajawal">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            id={card.id}
            onClick={() => onNavigate(card.tab)}
            className="cursor-pointer bg-white rounded-3xl p-5 border border-[#D8E8F2] hover:border-[#1687C7] shadow-2xs hover:shadow-md transition-all duration-200 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F6FBFF] border border-[#D8E8F2] flex items-center justify-center text-[#1687C7] group-hover:bg-[#1687C7] group-hover:text-white transition-colors shadow-xs">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#E7F7FD] text-[#145273] border border-[#55BFEA]/30">
                  {card.badge}
                </span>
              </div>

              <h3 className="font-bold text-lg text-[#193B4D] group-hover:text-[#1687C7] transition-colors font-amiri">
                {card.title}
              </h3>
              <p className="text-xs text-[#1687C7] font-bold mt-0.5">
                {card.subtitle}
              </p>

              <p className="text-xs text-[#6C8795] leading-relaxed mt-2.5">
                {card.description}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-[#D8E8F2]/70 flex items-center justify-between text-xs font-bold text-[#1687C7] group-hover:text-[#145273]">
              <span>دخول القسم</span>
              <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
            </div>
          </div>
        );
      })}
    </div>
  );
};
