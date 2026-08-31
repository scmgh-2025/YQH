import React from 'react';
import { motion } from 'motion/react';
import { User, ArrowRight, Sparkles } from 'lucide-react';
import { INVITATION_CONFIG } from '../config';

interface GuestsPageProps {
  isActive: boolean;
  onNext?: () => void;
}

export const GuestsPage: React.FC<GuestsPageProps> = ({ isActive, onNext }) => {
  const experts = INVITATION_CONFIG.guests.filter((g) => g.roleType === 'expert');
  const guests = INVITATION_CONFIG.guests.filter((g) => g.roleType === 'guest');

  return (
    <div className="relative w-full h-full flex flex-col justify-between py-6 px-5 sm:px-8 max-w-lg mx-auto select-none overflow-hidden">

      {/* 1. Page Title */}
      <motion.div
        initial={{ opacity: 0, x: -15 }}
        animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -15 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2.5 h-2.5 rounded-full bg-[#56C596]" />
          <span className="text-sm font-semibold uppercase tracking-widest text-[#4A90E2]">
            HONORABLE GUESTS
          </span>
        </div>
        <h2 className="text-2xl sm:text-[30px] font-bold text-[#1F2933] tracking-tight">
          特邀专家与嘉宾
        </h2>
      </motion.div>

      {/* 2. Cards List — Combined */}
      <div className="flex-1 min-h-0 py-3 flex flex-col gap-2.5 overflow-y-auto pr-1">
        {/* Experts Group */}
        {experts.map((guest, idx) => (
          <motion.div
            key={guest.id}
            initial={{ opacity: 0, y: 12 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.5, delay: 0.1 + idx * 0.08, ease: 'easeOut' }}
            className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-[#56C596]/30 shadow-card-soft"
          >
            {/* Rectangular Portrait (一寸照 5:7) */}
            <div className="shrink-0">
              <div
                className="w-[56px] sm:w-[64px] h-[77px] sm:h-[88px] rounded-lg flex items-center justify-center border border-white shadow-sm overflow-hidden"
                style={{ backgroundColor: guest.avatarBg || '#EBF7FF' }}
              >
                <User className="w-7 h-7 sm:w-8 sm:h-8 text-[#9CA3AF]" />
              </div>
            </div>
            {/* Info */}
            <div className="min-w-0 flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-1.5 mb-1">
                <h3 className="text-[15px] sm:text-base font-bold text-[#1F2933] tracking-tight truncate">
                  {guest.name}
                </h3>
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-semibold tracking-wide bg-gradient-to-r from-[#DFF4FF] to-[#E3F7EF] text-[#4A90E2] border border-[#56C596]/30 shrink-0">
                  <Sparkles className="w-2 h-2 text-[#56C596]" />
                  {guest.roleLabel}
                </span>
              </div>
              <p className="text-[12px] font-semibold text-[#4A90E2] truncate mb-0.5">
                {guest.title}
              </p>
              <p className="text-[12px] text-[#1F2933] truncate mb-0.5">
                {guest.organization}
              </p>
              <p className="text-[11px] leading-relaxed text-[#6B7280] line-clamp-2">
                {guest.bio}
              </p>
            </div>
          </motion.div>
        ))}

        {/* Guests Group */}
        {guests.map((guest, idx) => (
          <motion.div
            key={guest.id}
            initial={{ opacity: 0, y: 12 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.5, delay: 0.25 + idx * 0.08, ease: 'easeOut' }}
            className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-[#F0F2F5] shadow-card-soft"
          >
            {/* Rectangular Portrait (一寸照 5:7) */}
            <div className="shrink-0">
              <div
                className="w-[56px] sm:w-[64px] h-[77px] sm:h-[88px] rounded-lg flex items-center justify-center border border-white shadow-sm overflow-hidden"
                style={{ backgroundColor: guest.avatarBg || '#F0F2F5' }}
              >
                <User className="w-7 h-7 sm:w-8 sm:h-8 text-[#9CA3AF]" />
              </div>
            </div>
            {/* Info */}
            <div className="min-w-0 flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-1.5 mb-1">
                <h3 className="text-[15px] sm:text-base font-bold text-[#1F2933] tracking-tight truncate">
                  {guest.name}
                </h3>
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-semibold tracking-wide bg-[#F0F2F5] text-[#6B7280] shrink-0">
                  {guest.roleLabel}
                </span>
              </div>
              <p className="text-[12px] font-semibold text-[#4A90E2] truncate mb-0.5">
                {guest.title}
              </p>
              <p className="text-[12px] text-[#1F2933] truncate mb-0.5">
                {guest.organization}
              </p>
              <p className="text-[11px] leading-relaxed text-[#6B7280] line-clamp-2">
                {guest.bio}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 3. Bottom Next Button */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="pb-1 flex justify-center"
      >
        <button
          id="guests-next-btn"
          onClick={onNext}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/80 backdrop-blur-md border border-[#DFF4FF] shadow-sm text-xs font-medium text-[#4A90E2] hover:bg-white hover:shadow transition-all active:scale-95"
        >
          <span>查看会议议程</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#56C596]" />
        </button>
      </motion.div>

    </div>
  );
};
