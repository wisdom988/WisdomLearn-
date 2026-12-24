import React, {useState} from 'react';
import {Check, Copy, MessageCircle, Share2, X} from 'lucide-react';
import {getFacebookShareUrl, getWhatsAppShareUrl, type SharePayload} from '../utils/share';

interface ShareSheetProps {
  payload: SharePayload | null;
  onClose: () => void;
}

export const ShareSheet: React.FC<ShareSheetProps> = ({payload, onClose}) => {
  const [copied, setCopied] = useState(false);

  if (!payload) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${payload.text}\n${payload.url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Share WisdomLearn"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1.5 bg-slate-200 rounded-full mx-auto mb-4 sm:hidden" />

        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Share with friends</h3>
            <p className="text-sm text-slate-600 mt-1">
              Invite classmates on WhatsApp or Facebook to study together.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close share menu"
            className="min-h-[44px] min-w-[44px] -mt-2 -mr-2 flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-sm text-slate-700 leading-relaxed">
          <p className="font-semibold text-slate-900">{payload.title}</p>
          <p className="mt-1 text-slate-600">{payload.text}</p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3">
          <a
            href={getWhatsAppShareUrl(payload)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] flex items-center justify-center gap-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm transition-colors px-4"
          >
            <MessageCircle className="w-5 h-5" />
            Share on WhatsApp
          </a>

          <a
            href={getFacebookShareUrl(payload)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] flex items-center justify-center gap-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm transition-colors px-4"
          >
            <Share2 className="w-5 h-5" />
            Share on Facebook
          </a>

          <button
            onClick={handleCopy}
            className="min-h-[48px] flex items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm transition-colors px-4"
          >
            {copied ? <Check className="w-5 h-5 text-emerald-700" /> : <Copy className="w-5 h-5 text-slate-500" />}
            {copied ? 'Copied link & message!' : 'Copy link to share'}
          </button>
        </div>
      </div>
    </div>
  );
};
