import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronUp, 
  ChevronDown, 
  Mail, 
  Share2, 
  FileCode, 
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { BackgroundEffect } from './components/BackgroundEffect';
import { EnvelopeOpening } from './components/EnvelopeOpening';
import { CoverPage } from './components/CoverPage';
import { InvitationPage } from './components/InvitationPage';
import { IntroPage } from './components/IntroPage';
import { GuestsPage } from './components/GuestsPage';
import { AgendaPage } from './components/AgendaPage';
import { RsvpPage } from './components/RsvpPage';
import { GuidePage } from './components/GuidePage';
import { MusicPlayer } from './components/MusicPlayer';
import { SharePosterModal } from './components/SharePosterModal';
import { ExportHtmlModal } from './components/ExportHtmlModal';
import { INVITATION_CONFIG } from './config';

const TOTAL_PAGES = 7;

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [showEnvelope, setShowEnvelope] = useState(true);
  const [showGestureHint, setShowGestureHint] = useState(true);
  const [showSharePoster, setShowSharePoster] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const touchStartYRef = useRef<number>(0);
  const touchStartTimeRef = useRef<number>(0);

  // Auto-hide gesture hint after 3.5 seconds or on interaction
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowGestureHint(false);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  const goToPage = (pageIndex: number) => {
    if (pageIndex < 0 || pageIndex >= TOTAL_PAGES || isTransitioning) return;
    setIsTransitioning(true);
    setCurrentPage(pageIndex);
    setShowGestureHint(false);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 500);
  };

  const handleNextPage = () => {
    if (currentPage < TOTAL_PAGES - 1) {
      goToPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      goToPage(currentPage - 1);
    }
  };

  // Touch Handlers for Vertical Swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0].clientY;
    touchStartTimeRef.current = Date.now();
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (showEnvelope) return;
    const touchEndY = e.changedTouches[0].clientY;
    const diffY = touchStartYRef.current - touchEndY;
    const duration = Date.now() - touchStartTimeRef.current;

    // Fast flick or standard drag distance threshold (>45px)
    if (Math.abs(diffY) > 45 && duration < 600) {
      if (diffY > 0) {
        handleNextPage(); // Swipe Up -> Next
      } else {
        handlePrevPage(); // Swipe Down -> Prev
      }
    }
  };

  // Mouse Wheel Handler
  const handleWheel = (e: React.WheelEvent) => {
    if (showEnvelope || isTransitioning) return;
    if (Math.abs(e.deltaY) > 35) {
      if (e.deltaY > 0) {
        handleNextPage();
      } else {
        handlePrevPage();
      }
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showEnvelope) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        handleNextPage();
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        handlePrevPage();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, showEnvelope]);

  const pageNames = [
    '大会封面',
    '诚挚邀请',
    '大会介绍',
    '特邀嘉宾',
    '会议议程',
    '参会回执',
    '参会指南',
  ];

  return (
    <main
      id="invitation-app-root"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-screen h-screen overflow-hidden select-none bg-[#DFF4FF] text-[#1F2933]"
      style={{
        paddingTop: 'env(safe-area-inset-top, 0px)',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
      }}
    >
      {/* 1. Global Subtle Ambient Background */}
      <BackgroundEffect />

      {/* 2. Opening Envelope Animation Module */}
      {showEnvelope && (
        <EnvelopeOpening onComplete={() => setShowEnvelope(false)} />
      )}

      {/* 3. Top Floating Navigation & Action Bar */}
      <header className="fixed top-3 inset-x-0 z-40 max-w-lg mx-auto px-4 flex items-center justify-between pointer-events-none">
        {/* Left: Current Page Label Pill */}
        <div className="pointer-events-auto flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 backdrop-blur-md border border-white/80 shadow-xs text-xs font-semibold text-[#1F2933]">
          <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#4A90E2] to-[#56C596]" />
          <span className="text-[#4A90E2]">{pageNames[currentPage]}</span>
          <span className="text-[10px] text-[#9CA3AF]">
            {currentPage + 1}/{TOTAL_PAGES}
          </span>
        </div>

        {/* Right Action Icons Group */}
        <div className="pointer-events-auto flex items-center gap-1.5">
          {/* Music Toggle */}
          <MusicPlayer />

          {/* Re-open Envelope */}
          <button
            id="replay-envelope-btn"
            onClick={() => setShowEnvelope(true)}
            aria-label="重新开函"
            title="重新开函"
            className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-md border border-[#DFF4FF] shadow-sm flex items-center justify-center text-[#4A90E2] active:scale-90 transition-transform"
          >
            <Mail className="w-4 h-4" />
          </button>

          {/* Share Poster Button */}
          <button
            id="share-poster-header-btn"
            onClick={() => setShowSharePoster(true)}
            aria-label="生成邀请海报"
            title="生成邀请海报"
            className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-md border border-[#DFF4FF] shadow-sm flex items-center justify-center text-[#56C596] active:scale-90 transition-transform"
          >
            <Share2 className="w-4 h-4" />
          </button>

          {/* Export Standalone HTML Button */}
          <button
            id="export-html-header-btn"
            onClick={() => setShowExportModal(true)}
            aria-label="导出单文件 HTML"
            title="导出单文件 HTML"
            className="px-2.5 h-8 rounded-full bg-gradient-to-r from-[#4A90E2] to-[#56C596] text-white shadow-sm flex items-center gap-1 text-[11px] font-semibold active:scale-95 transition-transform"
          >
            <FileCode className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">导出</span>
          </button>
        </div>
      </header>

      {/* 4. Full-Screen Vertical Pages Container */}
      <section className="relative w-full h-full z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
            className="w-full h-full"
          >
            {currentPage === 0 && <CoverPage isActive={currentPage === 0} />}
            {currentPage === 1 && (
              <InvitationPage
                isActive={currentPage === 1}
                onNext={() => goToPage(2)}
              />
            )}
            {currentPage === 2 && (
              <IntroPage
                isActive={currentPage === 2}
                onNext={() => goToPage(3)}
              />
            )}
            {currentPage === 3 && (
              <GuestsPage
                isActive={currentPage === 3}
                onNext={() => goToPage(4)}
              />
            )}
            {currentPage === 4 && (
              <AgendaPage
                isActive={currentPage === 4}
                onNext={() => goToPage(5)}
              />
            )}
            {currentPage === 5 && (
              <RsvpPage
                isActive={currentPage === 5}
                onNext={() => goToPage(6)}
              />
            )}
            {currentPage === 6 && (
              <GuidePage
                isActive={currentPage === 6}
                onGoToTop={() => goToPage(0)}
                onOpenSharePoster={() => setShowSharePoster(true)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 5. Bottom Navigation Page Indicator Dots */}
      <nav id="bottom-indicators" className="fixed bottom-3 inset-x-0 z-40 flex items-center justify-center gap-2 pointer-events-auto">
        {Array.from({ length: TOTAL_PAGES }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToPage(idx)}
            aria-label={`跳转到第 ${idx + 1} 页`}
            className={`transition-all duration-300 rounded-full ${
              currentPage === idx
                ? 'w-6 h-2 bg-gradient-to-r from-[#4A90E2] to-[#56C596] shadow-xs'
                : 'w-2 h-2 bg-[#1F2933]/20 hover:bg-[#1F2933]/40'
            }`}
          />
        ))}
      </nav>

      {/* 6. Initial Downward Gesture Hint (Auto-fades after 3s) */}
      <AnimatePresence>
        {showGestureHint && !showEnvelope && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed bottom-9 inset-x-0 z-30 flex flex-col items-center pointer-events-none"
          >
            <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/70 backdrop-blur-xs text-[11px] text-[#6B7280] shadow-xs animate-bounce-down">
              <span>向下滑动翻页</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#4A90E2]" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 7. Modals */}
      <SharePosterModal
        isOpen={showSharePoster}
        onClose={() => setShowSharePoster(false)}
      />

      <ExportHtmlModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
      />
    </main>
  );
}
