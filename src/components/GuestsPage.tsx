import React from 'react';
import { motion } from 'motion/react';
import { User, Award, ArrowRight, Sparkles } from 'lucide-react';
import { INVITATION_CONFIG } from '../config';

interface GuestsPageProps {
  isActive: boolean;
  onNext?: () => void;
}

export const GuestsPage: React.FC<GuestsPageProps> = ({ isActive, onNext }) => {
  const { guests } = INVITATION_CONFIG;

  return (
    <div className="relative w-full h-full flex flex-col justify-between py-10 px-5 sm:px-8 max-w-lg mx-auto select-none">
      
      {/* 1. Page Title (Left aligned, Dark Grey Large) */}
      <motion.div
        initial={{ opacity: 0, x: -15 }}
        animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -15 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="pt-2"
      >
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full bg-[#56C596]" />
          <span className="text-xs font-semibold uppercase tracking-widest text-[#4A90E2]">
            HONORABLE GUESTS
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#1F2933] tracking-tight">
          特邀嘉宾
        </h2>
      </motion.div>

      {/* 2. 2-Column Vertical Grid (4 Cards) */}
      <div className="my-auto py-2 grid grid-cols-2 gap-3 sm:gap-4">
        {guests.map((guest, idx) => {
          const isExpert = guest.roleType === 'expert';

          return (
            <motion.div
              key={guest.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={isActive ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.6, delay: 0.2 + idx * 0.08, ease: 'easeOut' }}
              className={`rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center shadow-card-soft transition-all ${
                isExpert
                  ? 'bg-white border-2 border-[#56C596]/30 relative'
                  : 'bg-white border border-[#F0F2F5]'
              }`}
            >
              {/* Role Badge */}
              <div className="mb-3">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide ${
                    isExpert
                      ? 'bg-gradient-to-r from-[#DFF4FF] to-[#E3F7EF] text-[#4A90E2] border border-[#56C596]/30'
                      : 'bg-[#F0F2F5] text-[#6B7280]'
                  }`}
                >
                  {isExpert && <Sparkles className="w-2.5 h-2.5 text-[#56C596]" />}
                  {guest.roleLabel}
                </span>
              </div>

              {/* Circular Avatar Placeholder */}
              <div className="relative mb-3 group">
                <div
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex flex-col items-center justify-center border-2 border-white shadow-sm overflow-hidden"
                  style={{ backgroundColor: guest.avatarBg || '#EBF7FF' }}
                >
                  <User className="w-7 h-7 sm:w-8 sm:h-8 text-[#9CA3AF]" />
                </div>
                {/* Labeled '替换嘉宾照片' */}
                <div className="absolute -bottom-1 inset-x-0 mx-auto w-max px-1.5 py-0.2 rounded-full bg-white/90 border border-[#F0F2F5] text-[9px] text-[#9CA3AF] shadow-xs scale-90">
                  替换照片
                </div>
              </div>

              {/* Guest Name (Dark Grey Bold) */}
              <h3 className="text-sm sm:text-[15px] font-bold text-[#1F2933] mt-1 mb-0.5 tracking-tight">
                {guest.name}
              </h3>

              {/* Organization & Title */}
              <p className="text-[11px] font-medium text-[#4A90E2] mb-1.5 line-clamp-1">
                {guest.organization}
              </p>

              {/* Guest Bio (Medium Grey Small, reserved 2 lines space) */}
              <p className="text-[11px] leading-snug text-[#6B7280] line-clamp-2 h-[2.5em] text-center">
                {guest.bio}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* 3. Bottom Next Button */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
        transition={{ duration: 0.6, delay: 0.55 }}
        className="pb-4 flex justify-center"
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
