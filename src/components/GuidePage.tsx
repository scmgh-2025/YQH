import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Navigation, Copy, Check, ExternalLink, Calendar, Building, Sparkles } from 'lucide-react';
import { INVITATION_CONFIG } from '../config';

interface GuidePageProps {
  isActive: boolean;
  onGoToTop?: () => void;
  onOpenSharePoster?: () => void;
}

export const GuidePage: React.FC<GuidePageProps> = ({ isActive, onGoToTop, onOpenSharePoster }) => {
  const { theme } = INVITATION_CONFIG;
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(theme.address).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleOpenMap = () => {
    // Open standard Tencent/Amap/Baidu/Apple navigation marker URL
    window.open(theme.mapUrl, '_blank');
  };

  const handleCall = () => {
    window.location.href = `tel:${theme.contactPhoneTel}`;
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between py-10 px-5 sm:px-8 max-w-lg mx-auto select-none">
      
      {/* 1. Page Title (Left aligned, Dark Grey Large) */}
      <motion.div
        initial={{ opacity: 0, x: -15 }}
        animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -15 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="pt-2 shrink-0"
      >
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full bg-[#56C596]" />
          <span className="text-xs font-semibold uppercase tracking-widest text-[#4A90E2]">
            ATTENDANCE GUIDE
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#1F2933] tracking-tight">
          参会指南
        </h2>
      </motion.div>

      {/* 2. Two White Rounded Cards */}
      <div className="my-auto py-2 space-y-3.5">
        
        {/* Card 1: Address Card (地址卡片) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="bg-white rounded-2xl p-5 shadow-card-soft border border-[#F0F2F5]"
        >
          <div className="flex items-center gap-2.5 mb-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#DFF4FF] to-[#E3F7EF] flex items-center justify-center text-[#4A90E2] shrink-0">
              <MapPin className="w-4 h-4 text-[#4A90E2]" />
            </div>
            <h3 className="text-sm font-bold text-[#1F2933]">
              参会地址
            </h3>
          </div>

          <p className="text-xs sm:text-[13px] leading-relaxed text-[#6B7280] mb-4">
            {theme.address}
          </p>

          <div className="flex items-center gap-2 pt-2 border-t border-[#F0F2F5]">
            <button
              onClick={handleOpenMap}
              className="flex-1 py-2 px-3 rounded-xl bg-[#DFF4FF]/60 hover:bg-[#DFF4FF] text-[#4A90E2] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-95"
            >
              <Navigation className="w-3.5 h-3.5 text-[#56C596]" />
              <span>一键导航</span>
            </button>
            <button
              onClick={handleCopyAddress}
              className="py-2 px-3.5 rounded-xl bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#6B7280] text-xs font-medium flex items-center justify-center gap-1 transition-all active:scale-95"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#56C596]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? '已复制' : '复制地址'}</span>
            </button>
          </div>
        </motion.div>

        {/* Card 2: Contact Card (联系卡片) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.35, ease: 'easeOut' }}
          className="bg-white rounded-2xl p-5 shadow-card-soft border border-[#F0F2F5]"
        >
          <div className="flex items-center gap-2.5 mb-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#DFF4FF] to-[#E3F7EF] flex items-center justify-center text-[#56C596] shrink-0">
              <Phone className="w-4 h-4 text-[#56C596]" />
            </div>
            <h3 className="text-sm font-bold text-[#1F2933]">
              联系咨询
            </h3>
          </div>

          <div className="flex items-baseline justify-between mb-4">
            <span className="text-sm font-bold text-[#1F2933] tracking-wide">
              {theme.contactPhone}
            </span>
            <span className="text-xs text-[#6B7280]">
              （联系人：{theme.contactName}）
            </span>
          </div>

          <div className="pt-2 border-t border-[#F0F2F5]">
            <button
              onClick={handleCall}
              className="w-full py-2.5 px-3 rounded-xl bg-[#E3F7EF]/70 hover:bg-[#E3F7EF] text-[#2E7D5D] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-95"
            >
              <Phone className="w-3.5 h-3.5 text-[#56C596]" />
              <span>拨打电话</span>
            </button>
          </div>
        </motion.div>

        {/* Meeting reminder note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="p-3 rounded-xl bg-white/60 border border-white text-center text-[11px] text-[#9CA3AF]"
        >
          <span>温馨提示：会议凭电子参会码或实名签到入场，请提前 15 分钟抵达</span>
        </motion.div>
      </div>

      {/* 3. Bottom Actions: Return to Top / Share Poster */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
        transition={{ duration: 0.6, delay: 0.55 }}
        className="pb-4 pt-1 flex items-center justify-center gap-3 shrink-0"
      >
        <button
          id="guide-return-top-btn"
          onClick={onGoToTop}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/80 border border-[#DFF4FF] shadow-sm text-xs font-medium text-[#6B7280] hover:bg-white transition-all active:scale-95"
        >
          <span>返回封面</span>
        </button>

        <button
          id="guide-share-poster-btn"
          onClick={onOpenSharePoster}
          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-gradient-to-r from-[#4A90E2] to-[#56C596] text-white shadow-sm text-xs font-semibold hover:opacity-90 transition-all active:scale-95"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>生成邀请海报</span>
        </button>
      </motion.div>

    </div>
  );
};
