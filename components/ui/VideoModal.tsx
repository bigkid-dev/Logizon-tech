"use client";
import React from "react";
import { X, Play } from "lucide-react";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  videoUrl?: string;
}

export default function VideoModal({ isOpen, onClose, title = "Logizon Product Tour", videoUrl }: VideoModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h3 className="text-lg font-bold text-[#1E1B4B]">{title}</h3>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="relative aspect-video bg-slate-900 flex items-center justify-center">
          {videoUrl ? (
            <iframe
              src={videoUrl}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="text-center p-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#6C5CE7]/20 border border-[#6C5CE7] flex items-center justify-center text-[#6C5CE7]">
                <Play className="w-8 h-8 fill-current ml-1" />
              </div>
              <h4 className="text-white text-xl font-bold mb-2">Platform Interactive Demo</h4>
              <p className="text-slate-300 text-sm max-w-md mx-auto">
                Watch how Logizon empowers modern teams with all-in-one engagement and analytics tools.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
