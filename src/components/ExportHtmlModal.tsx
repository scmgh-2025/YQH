import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, Copy, Check, FileCode, ExternalLink, Code2 } from 'lucide-react';
import { generateSingleHtmlContent } from '../utils/singleHtmlExporter';

interface ExportHtmlModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportHtmlModal: React.FC<ExportHtmlModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const htmlContent = generateSingleHtmlContent();

  const handleDownload = () => {
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'invitation_standalone.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(htmlContent).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handlePreviewNewTab = () => {
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs select-none"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.92, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.92, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-lg bg-white rounded-2xl p-5 shadow-2xl border border-[#F0F2F5] flex flex-col max-h-[88vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-[#F0F2F5]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#DFF4FF] to-[#E3F7EF] flex items-center justify-center text-[#4A90E2]">
                <FileCode className="w-4 h-4 text-[#4A90E2]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#1F2933]">导出独立单 HTML 文件</h3>
                <p className="text-[11px] text-[#9CA3AF]">零外部依赖 · 内嵌 CSS/JS/SVG · 双击即运行</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-[#9CA3AF] hover:bg-[#F0F2F5] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Description */}
          <div className="my-3 text-xs text-[#6B7280] space-y-1.5 bg-[#F8FAFC] p-3 rounded-xl border border-[#E2E8F0]">
            <p className="font-semibold text-[#1F2933]">📦 单文件特性规范：</p>
            <ul className="list-disc pl-4 space-y-1 text-[11.5px]">
              <li>顶部已置入集中式配置对象 <code className="text-[#4A90E2] font-mono">CONFIG</code>，非技术人员直接改文本</li>
              <li>开场信封拆信动效 + 7大页面全屏上下滑动翻页</li>
              <li>表单校验、本地缓存兜底、一键导航、电话拨打完整可用</li>
            </ul>
          </div>

          {/* Code preview snippet */}
          <div className="flex-1 overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#1F2933] text-[#E2E8F0] font-mono text-[11px] p-3 relative flex flex-col">
            <div className="flex items-center justify-between text-[10px] text-[#9CA3AF] pb-1 mb-1 border-b border-gray-700">
              <span>invitation_standalone.html</span>
              <span>{Math.round(htmlContent.length / 1024)} KB</span>
            </div>
            <pre className="overflow-y-auto no-scrollbar flex-1 text-gray-300">
              {htmlContent.slice(0, 700)}
              {'\n... [完整页面 CSS/JS/DOM 内嵌代码] ...'}
            </pre>
          </div>

          {/* Action buttons */}
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={handleDownload}
              className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#4A90E2] to-[#56C596] text-white text-xs font-semibold shadow-sm hover:opacity-95 transition-all flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>下载 HTML 文件</span>
            </button>

            <button
              onClick={handleCopy}
              className="py-2.5 px-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#1F2933] hover:bg-[#F1F5F9] transition-all flex items-center gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#56C596]" /> : <Copy className="w-3.5 h-3.5 text-[#4A90E2]" />}
              <span>{copied ? '已复制全部代码' : '复制代码'}</span>
            </button>

            <button
              onClick={handlePreviewNewTab}
              className="py-2.5 px-3 rounded-xl bg-white border border-[#DFF4FF] text-xs font-medium text-[#4A90E2] hover:bg-[#DFF4FF]/30 transition-all flex items-center gap-1"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>新标签页预览</span>
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
