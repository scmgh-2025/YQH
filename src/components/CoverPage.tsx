import React from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin } from 'lucide-react';
import { INVITATION_CONFIG } from '../config';

interface CoverPageProps {
  isActive: boolean;
}

export const CoverPage: React.FC<CoverPageProps> = ({ isActive }) => {
  const { theme } = INVITATION_CONFIG;

  return (
    <div className="relative w-full h-full flex flex-col justify-between py-10 px-6 sm:px-8 max-w-lg mx-auto select-none">

      {/* 1. Top Spacer */}
      <div className="pt-2" />

      {/* 2. Middle Main Conference Theme */}
      <div className="my-auto py-6 flex flex-col items-center text-center">
        {/* Main Title (Large, Bold, Dark Grey) */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.7, delay: 0.2 }}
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
          transition={{ duration: 0.6, delay: 0.3 }}
          className="h-[3px] rounded-full bg-gradient-to-r from-[#4A90E2] to-[#56C596] my-4"
        />

        {/* Venue (Two lines) + Date */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="space-y-1.5 max-w-xs"
        >
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center justify-center gap-1.5 text-sm sm:text-[15px] font-medium text-[#4A90E2]">
              <MapPin className="w-4 h-4 text-[#56C596] shrink-0" />
              <span>{theme.venueText}</span>
            </div>
            <div className="text-xs sm:text-[13px] text-[#4A90E2]/80">
              {theme.venueDetail}
            </div>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-xs text-[#6B7280]">
            <Calendar className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
            <span>{theme.dateText}</span>
          </div>
        </motion.div>
      </div>

      {/* 3. Bottom Organizers */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="text-center pt-2 pb-6 space-y-1.5 border-t border-white/60"
      >
        <div className="text-sm sm:text-[15px] text-[#6B7280]">
          主办：<span className="text-[#1F2933] font-semibold">{theme.organizer}</span>
        </div>
        <div className="text-sm sm:text-[15px] text-[#6B7280]">
          承办：<span className="text-[#1F2933] font-semibold">{theme.coOrganizer}</span>
        </div>
      </motion.div>

    </div>
  );
};
