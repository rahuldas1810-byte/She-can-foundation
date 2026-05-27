'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { CheckCircle2, AlertTriangle, X } from 'lucide-react';

export interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
  duration?: number;
}

export default function Toast({ message, type, onClose, duration = 5000 }: ToastProps) {
  const [isLeaving, setIsLeaving] = useState(false);

  const handleClose = useCallback(() => {
    setIsLeaving(true);
    setTimeout(() => {
      onClose();
    }, 200);
  }, [onClose]);

  useEffect(() => {
    const autoCloseTimer = setTimeout(() => {
      handleClose();
    }, duration);

    return () => clearTimeout(autoCloseTimer);
  }, [duration, handleClose]);

  const isSuccess = type === 'success';

  return (
    <div
      className={`fixed top-6 right-6 z-50 max-w-md w-full sm:w-auto px-4 sm:px-0 transition-all duration-300 ${
        isLeaving ? 'animate-fade-out pointer-events-none' : 'animate-slide-in'
      }`}
    >
      <div
        className={`flex items-center gap-3.5 p-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-xl border transition-all duration-300
          ${
            isSuccess
              ? 'bg-slate-900/90 border-emerald-500/30 text-emerald-50 text-emerald-400/10'
              : 'bg-slate-900/90 border-rose-500/30 text-rose-50 text-rose-400/10'
          }`}
        style={{
          boxShadow: isSuccess
            ? '0 20px 40px -15px rgba(16, 185, 129, 0.15)'
            : '0 20px 40px -15px rgba(244, 63, 94, 0.15)',
        }}
      >
        <div
          className={`p-1.5 rounded-lg shrink-0 ${
            isSuccess ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
          }`}
        >
          {isSuccess ? (
            <CheckCircle2 className="w-5 h-5 shrink-0" />
          ) : (
            <AlertTriangle className="w-5 h-5 shrink-0" />
          )}
        </div>

        <div className="flex-1 text-sm font-medium leading-5 pr-2">
          {message}
        </div>

        <button
          onClick={handleClose}
          className={`p-1 rounded-lg hover:bg-slate-800/80 transition-all shrink-0 cursor-pointer
            ${isSuccess ? 'text-emerald-400/70 hover:text-emerald-400' : 'text-rose-400/70 hover:text-rose-400'}`}
          aria-label="Close notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
