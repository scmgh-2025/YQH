import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Building2, Calendar, MapPin, Layers } from 'lucide-react';
import { INVITATION_CONFIG } from '../config';

interface CoverPageProps {
  isActive: boolean;
}

export const CoverPage: React.FC<CoverPageProps> = ({ isActive }) => {
  const { theme } = INVITATION_CONFIG;

  return (
    <div className="relative w-full h-full flex flex-col justify-between py-10 px-6 sm:px-8 max-w-lg mx-auto select-none">
      
      {/* 1. Top Logo Area (Centered, Placeholder labeled "替换 Logo") */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
        className="flex flex-col items-center justify-center pt-2"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#DFF4FF] shadow-sm">
          <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#4A90E2] to-[#56C596] flex items-center justify-center text-white text-[10px] font-bold">
            AI
          </div>
          <span className="text-xs font-medium text-[#1F2933] tracking-wide">
            文旅 AI 创新论坛
          </span>
          <span className="text-[10px] text-[#9CA3AF] pl-1 border-l border-[#F0F2F5]">
            替换 Logo
          </span>
        </div>
      </motion.div>

      {/* 2. Middle Main Conference Theme */}
      <div className="my-auto py-6 flex flex-col items-center text-center">
        {/* Conference Category Chip */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4A90E2]/10 border border-[#4A90E2]/20 mb-5 text-[#4A90E2]"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#56C596]" />
          <span className="text-xs font-semibold tracking-wider">
            2026 行业首发 · 实践峰会
          </span>
        </motion.div>

        {/* Main Title (Large, Bold, Dark Grey) */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-2xl sm:text-[28px] font-extrabold text-[#1F2933] tracking-tight leading-snug max-w-sm mb-3"
        >
          {theme.title}
          <span className="block text-xl sm:text-[22px] font-bold text-[#1F2933] mt-2 font-normal text-[#1F2933]/90">
            {theme.subTitle}
          </span>
        </motion.h1>

        {/* Subtle Decorative Gradient Divider */}
        <motion.div
          initial={{ width: 0 }}
          animate={isActive ? { width: '48px' } : { width: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="h-[3px] rounded-full bg-gradient-to-r from-[#4A90E2] to-[#56C596] my-4"
        />

        {/* Subtitle / Venue Information (Medium, Centered, Medium Grey) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="space-y-1.5 max-w-xs"
        >
          <div className="flex items-center justify-center gap-1.5 text-sm sm:text-[15px] font-medium text-[#4A90E2]">
            <MapPin className="w-4 h-4 text-[#56C596] shrink-0" />
            <span>{theme.venueText} —— {theme.venueDetail}</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-xs text-[#6B7280]">
            <Calendar className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
            <span>{theme.dateText}</span>
          </div>
        </motion.div>

        {/* Quick Highlight Feature Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-6 inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-white/70 backdrop-blur-sm border border-white shadow-card-soft text-xs text-[#6B7280]"
        >
          <span className="flex items-center gap-1 font-medium text-[#1F2933]">
            <Layers className="w-3.5 h-3.5 text-[#4A90E2]" /> 方案发布
          </span>
          <span className="w-1 h-1 rounded-full bg-[#D1D5DB]" />
          <span>圆桌论道</span>
          <span className="w-1 h-1 rounded-full bg-[#D1D5DB]" />
          <span>生态签约</span>
        </motion.div>
      </div>

      {/* 3. Bottom Organizers (2 Lines Centered, Small Light Grey) */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="text-center pt-2 pb-6 space-y-1 text-[12px] text-[#6B7280] border-t border-white/60"
      >
        <div className="text-[#6B7280]">
          主办：<span className="text-[#1F2933] font-medium">{theme.organizer}</span>
        </div>
        <div className="text-[#6B7280]">
          承办：<span className="text-[#1F2933] font-medium">{theme.coOrganizer}</span>
        </div>
      </motion.div>

    </div>
  );
};
