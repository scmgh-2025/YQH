import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Bot, Hotel, Network, ArrowRight, ShieldCheck } from 'lucide-react';
import { INVITATION_CONFIG } from '../config';

interface IntroPageProps {
  isActive: boolean;
  onNext?: () => void;
}

export const IntroPage: React.FC<IntroPageProps> = ({ isActive, onNext }) => {
  const { introText, introTags } = INVITATION_CONFIG;

  const highlights = [
    {
      icon: Hotel,
      title: '酒旅落地实践',
      desc: '聚焦高星酒店客房、前厅、中台 AI 智能体应用',
    },
    {
      icon: Bot,
      title: '核心方案首发',
      desc: '重磅发布酒店与景区 B/C 端大模型智能体平台',
    },
    {
      icon: Network,
      title: '文旅生态共融',
      desc: '领军企业、行业协会与技术伙伴战略签约',
    },
  ];

  return (
    <div className="relative w-full h-full flex flex-col justify-between py-12 px-6 sm:px-8 max-w-lg mx-auto select-none">
      
      {/* 1. Page Title (Left aligned, Dark Grey Large) */}
      <motion.div
        initial={{ opacity: 0, x: -15 }}
        animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -15 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="pt-2"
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

      {/* 2. Content in White Rounded Card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={isActive ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.96 }}
        transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
        className="my-auto bg-white rounded-2xl p-6 sm:p-7 shadow-card-soft border border-[#F0F2F5] relative overflow-hidden"
      >
        {/* Decorative Top subtle line */}
        <div className="w-12 h-1 rounded-full bg-gradient-to-r from-[#4A90E2] to-[#56C596] mb-4" />

        {/* Intro Body Text (Line-height 1.8, Medium Grey, Justified) */}
        <p className="text-[14px] sm:text-[15px] leading-[1.85] text-[#6B7280] text-justify tracking-wide">
          {introText}
        </p>

        {/* Key Feature Highlight Pillars */}
        <div className="mt-5 space-y-2.5 pt-4 border-t border-[#F0F2F5]">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F8FAFC] border border-[#F0F2F5]"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#DFF4FF] to-[#E3F7EF] flex items-center justify-center shrink-0 text-[#4A90E2]">
                  <Icon className="w-4 h-4 text-[#4A90E2]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-[#1F2933]">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-[#9CA3AF] truncate">
                    {item.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tag Badges */}
        <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
          {introTags.map((tag, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#DFF4FF]/50 text-[11px] font-medium text-[#4A90E2] border border-[#DFF4FF]"
            >
              <Sparkles className="w-2.5 h-2.5 text-[#56C596]" />
              {tag}
            </span>
          ))}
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
          <span>查看特邀嘉宾</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#56C596]" />
        </button>
      </motion.div>

    </div>
  );
};
