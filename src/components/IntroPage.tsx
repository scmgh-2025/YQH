import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { INVITATION_CONFIG } from '../config';

interface IntroPageProps {
  isActive: boolean;
  onNext?: () => void;
}

export const IntroPage: React.FC<IntroPageProps> = ({ isActive, onNext }) => {
  const { introText } = INVITATION_CONFIG;

  return (
    <div className="relative w-full h-full flex flex-col justify-between py-10 px-6 sm:px-8 max-w-lg mx-auto select-none">

      {/* 1. Page Title (Left aligned, Dark Grey Large) */}
      <motion.div
        initial={{ opacity: 0, x: -15 }}
        animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -15 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full bg-[#4A90E2]" />
          <span className="text-xs font-semibold uppercase tracking-widest text-[#56C596]">
            ABOUT CONFERENCE
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#1F2933] tracking-tight">
          大会介绍
        </h2>
      </motion.div>

      {/* 2. Content Card + 16:9 Hero Image */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={isActive ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.96 }}
        transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
        className="my-auto flex flex-col bg-white rounded-2xl overflow-hidden shadow-card-soft border border-[#F0F2F5]"
      >
        {/* 16:9 Hero Image Area */}
        <div className="relative w-full aspect-[16/9] bg-gradient-to-br from-[#DFF4FF] via-[#E6F8F3] to-[#E3F7EF] overflow-hidden">
          <img
            src="/images/conference-hero.jpg"
            alt="大会主题图"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {/* Gradient overlay bottom for smooth card transition */}
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent pointer-events-none" />
        </div>

        {/* Text Content Area */}
        <div className="p-5 sm:p-6">
          {/* Decorative Top subtle line */}
          <div className="w-12 h-1 rounded-full bg-gradient-to-r from-[#4A90E2] to-[#56C596] mb-4" />

          {/* Intro Body Text */}
          <p className="text-[14px] sm:text-[15px] leading-[1.85] text-[#6B7280] text-justify tracking-wide">
            {introText}
          </p>
        </div>
      </motion.div>

      {/* 3. Bottom Next Button */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="pb-4 flex justify-center"
      >
        <button
          id="intro-next-btn"
          onClick={onNext}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/80 backdrop-blur-md border border-[#DFF4FF] shadow-sm text-xs font-medium text-[#4A90E2] hover:bg-white hover:shadow transition-all active:scale-95"
        >
          <span>查看特邀专家与嘉宾</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#56C596]" />
        </button>
      </motion.div>

    </div>
  );
};
