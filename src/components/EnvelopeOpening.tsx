import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Sparkles, ChevronUp, FastForward } from 'lucide-react';
import { INVITATION_CONFIG } from '../config';

interface EnvelopeOpeningProps {
  onComplete: () => void;
}

export const EnvelopeOpening: React.FC<EnvelopeOpeningProps> = ({ onComplete }) => {
  // Animation phases: 'idle' -> 'opening' -> 'extracting' -> 'completed'
  const [phase, setPhase] = useState<'idle' | 'opening' | 'extracting' | 'completed'>('idle');

  useEffect(() => {
    // Phase 1: start unboxing flap after brief mount
    const timer1 = setTimeout(() => {
      setPhase('opening');
    }, 400);

    // Phase 2: letter slides up out of envelope
    const timer2 = setTimeout(() => {
      setPhase('extracting');
    }, 1200);

    // Phase 3: complete transition to cover page
    const timer3 = setTimeout(() => {
      setPhase('completed');
      onComplete();
    }, 2400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setPhase('completed');
    onComplete();
  };

  return (
    <AnimatePresence>
      {phase !== 'completed' && (
        <motion.div
          id="envelope-unboxing-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.6, ease: 'easeInOut' } }}
          onClick={handleSkip}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center cursor-pointer select-none bg-gradient-to-b from-[#DFF4FF] via-[#E6F8F3] to-[#E3F7EF] px-4 overflow-hidden"
        >
          {/* Skip Button Tip */}
          <div className="absolute top-6 right-6 z-50 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-white/60 text-[#6B7280] text-xs shadow-sm hover:bg-white transition-all">
            <FastForward className="w-3.5 h-3.5 text-[#4A90E2]" />
            <span>轻触跳过</span>
          </div>

          {/* Top Micro Brand / Notice */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 text-center"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/80 border border-[#DFF4FF] shadow-sm mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#56C596]" />
              <span className="text-xs tracking-wider text-[#4A90E2] font-medium">
                AI 智能体创新实践交流大会
              </span>
            </div>
            <p className="text-xs text-[#9CA3AF]">您有一封来自贵阳的诚挚邀请</p>
          </motion.div>

          {/* 3D Envelope Container */}
          <div className="relative w-[300px] sm:w-[320px] h-[390px] perspective-1000 flex items-center justify-center">
            
            {/* The Inner Letter (Slides Out Upwards) */}
            <motion.div
              initial={{ y: 30, opacity: 0.9, scale: 0.92 }}
              animate={
                phase === 'extracting'
                  ? { y: -130, opacity: 1, scale: 1 }
                  : phase === 'opening'
                  ? { y: -10, opacity: 0.95, scale: 0.95 }
                  : { y: 30, opacity: 0.9, scale: 0.92 }
              }
              transition={{ duration: 0.9, ease: [0.25, 1, 0.5, 1] }}
              className="absolute z-10 w-[268px] sm:w-[288px] h-[340px] rounded-xl bg-white shadow-letter p-5 flex flex-col justify-between border border-[#F0F2F5]"
              style={{
                backgroundImage: 'radial-gradient(#F0F4F8 1px, transparent 1px)',
                backgroundSize: '16px 16px',
              }}
            >
              {/* Letter Header */}
              <div className="border-b border-[#F0F2F5] pb-3 text-center">
                <div className="w-8 h-8 mx-auto rounded-full bg-gradient-to-tr from-[#DFF4FF] to-[#E3F7EF] flex items-center justify-center mb-1.5 text-[#4A90E2]">
                  <Mail className="w-4 h-4 text-[#4A90E2]" />
                </div>
                <h3 className="text-xs tracking-widest text-[#9CA3AF] uppercase">OFFICIAL INVITATION</h3>
                <h2 className="text-sm font-semibold text-[#1F2933] mt-0.5">
                  {INVITATION_CONFIG.theme.title}
                </h2>
              </div>

              {/* Letter Body Preview */}
              <div className="my-auto space-y-2 py-2">
                <p className="text-[13px] leading-relaxed text-[#6B7280] text-justify indent-4">
                  尊敬的贵宾：诚挚邀请您莅临贵阳，共探 AI 智能体赋能酒店与文旅产业新格局。
                </p>
                <div className="bg-[#DFF4FF]/30 p-2.5 rounded-lg border border-[#DFF4FF]/50 flex items-center justify-between text-xs text-[#4A90E2]">
                  <span>地点：{INVITATION_CONFIG.theme.venueText}</span>
                  <span className="text-[11px] text-[#56C596] font-medium">贵阳 · 2026</span>
                </div>
              </div>

              {/* Letter Bottom Seal */}
              <div className="text-center pt-2 border-t border-[#F0F2F5]">
                <span className="text-[11px] text-[#9CA3AF]">
                  {INVITATION_CONFIG.theme.organizer} 敬邀
                </span>
              </div>
            </motion.div>

            {/* Envelope Back Body (Behind letter) */}
            <div className="absolute inset-0 z-0 rounded-2xl bg-gradient-to-b from-[#F9FBFC] to-[#EFF3F6] border border-white/80 shadow-envelope" />

            {/* Envelope Front Pocket (In front of letter lower half) */}
            <div className="absolute bottom-0 left-0 right-0 h-[210px] z-20 overflow-hidden rounded-b-2xl">
              {/* Pocket Fold Shapes with Fine Lines */}
              <div 
                className="w-full h-full bg-gradient-to-t from-[#FFFFFF] via-[#F8FAFC] to-[#F1F5F9] shadow-sm relative border-t border-white"
                style={{
                  clipPath: 'polygon(0% 0%, 50% 38%, 100% 0%, 100% 100%, 0% 100%)',
                }}
              >
                {/* Center Embossed Seal Line */}
                <div className="absolute inset-x-0 bottom-6 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#DFF4FF] via-white to-[#E3F7EF] border border-[#56C596]/30 shadow-sm flex items-center justify-center mb-1.5">
                    <span className="text-xs font-bold text-[#4A90E2] tracking-wider">邀</span>
                  </div>
                  <div className="text-[13px] font-medium tracking-[0.25em] text-[#1F2933]">
                    邀请函
                  </div>
                  <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#56C596]/60 to-transparent mt-1.5" />
                </div>
              </div>
            </div>

            {/* Envelope Top Flap (Flips down 180 deg in 3D) */}
            <motion.div
              initial={{ rotateX: 0 }}
              animate={phase !== 'idle' ? { rotateX: 180, zIndex: 5 } : { rotateX: 0, zIndex: 25 }}
              transition={{ duration: 0.8, ease: [0.45, 0.05, 0.55, 0.95] }}
              className="absolute top-0 left-0 right-0 h-[190px] origin-top preserve-3d"
              style={{ transformOrigin: 'top center' }}
            >
              {/* Top Flap Front Triangle */}
              <div
                className="w-full h-full bg-gradient-to-b from-[#FFFFFF] via-[#F4F7F9] to-[#E9EEF2] shadow-sm border-t border-white backface-hidden"
                style={{
                  clipPath: 'polygon(0% 0%, 100% 0%, 50% 85%)',
                }}
              >
                {/* Flap edge decorative cyan-mint fine line */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full bg-[#56C596]/40" />
              </div>

              {/* Top Flap Backside (visible when folded open) */}
              <div
                className="absolute inset-0 bg-[#E8EEF3] backface-hidden"
                style={{
                  transform: 'rotateX(180deg)',
                  clipPath: 'polygon(0% 0%, 100% 0%, 50% 85%)',
                }}
              />
            </motion.div>
          </div>

          {/* Bottom Tap Gesture Guide */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex flex-col items-center gap-1 text-[#6B7280]"
          >
            <div className="flex items-center gap-1.5 text-xs text-[#4A90E2] font-medium animate-pulse">
              <span>正在开启</span>
              <ChevronUp className="w-3.5 h-3.5 rotate-180" />
            </div>
            <span className="text-[11px] text-[#9CA3AF]">点击任意位置即刻开启</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
