/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ChevronLeft, ChevronRight, Download, Maximize, ZoomIn, ZoomOut, RotateCcw, X, Check, FileDown } from 'lucide-react';
import { EBook } from '../types';

interface EbookReaderProps {
  isOpen: boolean;
  onClose: () => void;
  book: EBook | null;
}

export const EbookReader: React.FC<EbookReaderProps> = ({ isOpen, onClose, book }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen || !book) return null;

  const handleDownload = () => {
    setDownloadSuccess(true);
    // Simulate file download trigger
    const link = document.createElement('a');
    link.href = '#';
    // Just a placeholder, but triggers a friendly visual state change
    setTimeout(() => {
      setDownloadSuccess(false);
    }, 3000);
  };

  const pagesContent = [
    // Page 0: Cover
    {
      title: 'প্রিমিয়াম ই-বুক কভার',
      subtitle: book.subtitle,
      layout: 'cover',
      htmlContent: (
        <div className="flex flex-col items-center justify-center text-center h-full p-8 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border-4 border-double border-indigo-500/30 rounded-lg relative overflow-hidden select-none">
          <div className="absolute top-4 left-4 text-[10px] font-mono tracking-widest text-[#a8fbd3] uppercase bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-500/20">PREMIUM EDITION</div>
          <div className="w-20 h-20 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-400/20 mb-6">
            <BookOpen className="w-10 h-10 text-[#a8fbd3]" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-white leading-snug tracking-tight font-sans">
            {book.title}
          </h1>
          <p className="text-xs md:text-sm text-indigo-300 mt-3 font-medium max-w-xs">{book.subtitle}</p>
          
          <div className="w-16 h-0.5 bg-[#a8fbd3] my-6" />
          
          <div className="text-xs text-slate-400 font-sans space-y-1">
            <p className="font-bold text-slate-300">লেখক ও মেন্টর: বাবলা দত্ত</p>
            <p className="text-[10px] text-slate-500">Website Developer & Digital Marketer</p>
            <p className="text-[10px] font-mono">© 2026 Babla Dutta Digital Space</p>
          </div>
          
          <div className="absolute bottom-4 left-0 right-0 text-[10px] text-[#a8fbd3]/40 tracking-wider font-mono">SCROLL OR CLICK NEXT TO READ</div>
        </div>
      )
    },
    // Page 1: index/সূচিপত্র
    {
      title: 'সূচিপত্র ও পরিচিতি (Table of Contents)',
      layout: 'toc',
      htmlContent: (
        <div className="p-6 md:p-8 space-y-4 text-slate-800 font-sans h-full overflow-y-auto">
          <div className="border-b border-slate-100 pb-3">
            <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-600 font-mono">০১। ই-বুক নির্দেশিকা</span>
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 font-sans">বইয়ের সম্পূর্ণ সূচিপত্র</h2>
          </div>
          
          <p className="text-xs text-slate-500 leading-relaxed">
            এই বইতে প্র্যাকটিক্যাল উদাহরণ এবং রিয়েল ক্লায়েন্ট কেস স্টাডির মাধ্যমে প্রতিটি বিষয় অত্যন্ত সহজ বাংলায় বিশ্লেষণ করা হয়েছে। নিচে বর্ণিত অধ্যায়গুলো মনোযোগ দিয়ে চর্চা করুন।
          </p>

          <div className="space-y-2.5 pt-2">
            {book.chapters.map((ch, idx) => (
              <div 
                key={ch.id} 
                onClick={() => setCurrentPage(idx + 2)}
                className="flex justify-between items-center p-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:bg-indigo-50/40 hover:border-indigo-200/50 cursor-pointer active:scale-98 transition-all"
              >
                <div className="flex gap-3 items-center">
                  <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700/80 text-xs font-bold font-mono flex items-center justify-center shrink-0">
                    {ch.number}
                  </span>
                  <div>
                    <h4 className="text-xs md:text-sm font-bold text-slate-800">{ch.title}</h4>
                    <p className="text-[10px] text-slate-400 truncate max-w-[170px] md:max-w-xs">{ch.description}</p>
                  </div>
                </div>
                <span className="text-[10px] text-indigo-600 font-mono font-bold whitespace-nowrap bg-indigo-50 px-2 py-0.5 rounded">পড়ুন →</span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    // Dynamically insert each chapter's detail (Pages 2-5)
    ...book.chapters.map((ch) => ({
      title: ch.title,
      layout: 'chapter',
      htmlContent: (
        <div className="p-6 md:p-8 space-y-4 text-slate-800 font-sans h-full overflow-y-auto">
          <div className="border-b border-slate-100 pb-3 flex justify-between items-end">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-600 font-mono">অধ্যায় {ch.number}</span>
              <h2 className="text-lg md:text-xl font-extrabold text-[#111] leading-snug">{ch.title}</h2>
            </div>
          </div>
          
          <div className="bg-indigo-50/50 border border-indigo-100/50 rounded-2xl p-4 text-xs leading-relaxed text-indigo-950 font-medium">
            💡 <strong className="text-indigo-900">মূল উদ্দেশ্য:</strong> {ch.description}
          </div>

          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest">এই অধ্যায়ের মূল আলোচ্য বিষয়সমূহ:</h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {ch.topics.map((t, i) => (
                <li key={i} className="flex gap-2.5 items-start text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700 leading-normal font-medium">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 text-xs text-slate-500 leading-relaxed border-t border-slate-50 space-y-2">
            <p className="font-bold text-indigo-600">🎓 বাবলা দত্তের স্পেশাল মেন্টরশিপ টিপস:</p>
            <p className="italic">
              "ফ্রিল্যান্সিং বা ডিজিটাল মার্কেটিংয়ে সফল হতে হলে থিওরির চেয়ে বেশি নজর দিতে হবে প্র্যাকটিক্যাল প্রজেক্টে। অন্তত ৩টি ওয়েবসাইট নিজে ডিজাইন করুন অথবা ২টি লাইভ ক্যাম্পেইন রান করে ডাটা অ্যানালিটিক্স প্র্যাকটিস করুন। প্রজেক্ট সমস্যা সরাসরি সমাধানের জন্য আমার +8801819642732 নম্বরে হোয়াটসঅ্যাপ সাপোর্ট পাবেন।"
            </p>
          </div>
        </div>
      )
    }))
  ];

  const totalPages = pagesContent.length;

  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between p-2 md:p-6 bg-slate-950/95 backdrop-blur-xl">
      
      {/* Top Banner Control bar */}
      <div className="flex justify-between items-center bg-slate-900 border border-white/5 p-3 rounded-2xl max-w-5xl mx-auto w-full text-white">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-emerald-400" />
          <div>
            <h4 className="text-xs md:text-sm font-bold truncate max-w-[200px] md:max-w-xs">{book.title}</h4>
            <p className="text-[10px] text-slate-400">পিডিএফ রিডার সিমুলেটর • বাবলা দত্ত</p>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setZoom(z => Math.max(z - 0.1, 0.8))} 
            className="p-1 px-2.5 rounded-lg bg-slate-800 text-xs hover:bg-slate-700 outline-none transition"
            title="Zoom Out"
          >
            A-
          </button>
          <span className="text-xs text-slate-400 font-mono shrink-0 select-none">{Math.round(zoom * 100)}%</span>
          <button 
            onClick={() => setZoom(z => Math.min(z + 0.1, 1.4))} 
            className="p-1 px-2.5 rounded-lg bg-slate-800 text-xs hover:bg-slate-700 outline-none transition"
            title="Zoom In"
          >
            A+
          </button>
          
          <div className="w-px h-5 bg-white/10 mx-1 hidden md:block" />

          {/* Download Simulation */}
          <button 
            onClick={handleDownload}
            disabled={downloadSuccess}
            className={`p-1.5 px-3 rounded-lg flex items-center gap-1.5 text-xs text-slate-950 font-bold max-w-[130px] transition-all duration-300 truncate outline-none 
              ${downloadSuccess ? 'bg-emerald-400' : 'bg-[#a8fbd3] hover:bg-[#8bfbd1]'}`}
          >
            {downloadSuccess ? (
              <>
                <Check className="w-3.5 h-3.5 uppercase" /> Downlaoded
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" /> PDF ডাউনলোড
              </>
            )}
          </button>

          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg bg-red-950/80 text-rose-400 border border-red-500/10 hover:bg-red-900 transition ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Reader Stage */}
      <div className="flex-1 flex justify-center items-center py-6 overflow-hidden">
        
        {/* Prev navigation banner hover/button */}
        <button
          onClick={prevPage}
          disabled={currentPage === 0}
          className="p-4 rounded-full bg-slate-900/60 hover:bg-emerald-600 hover:text-white border border-white/5 text-slate-400 transition-all mr-2 disabled:opacity-20 disabled:pointer-events-none active:scale-90"
        >
          <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
        </button>

        {/* Paper Surface with transform zoom */}
        <motion.div 
          style={{ scale: zoom }}
          className="relative w-full max-w-[550px] aspect-[3/4] bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col justify-between"
        >
          {/* Header indicator inside page if not cover page */}
          {currentPage > 0 && (
            <div className="px-6 py-2 pb-0 mt-2 flex justify-between items-center text-[10px] text-slate-400 bg-white select-none border-b border-slate-50">
              <span className="truncate max-w-[180px]">{pagesContent[currentPage].title}</span>
              <span className="font-mono font-bold text-slate-600">Babla Dutta Book</span>
            </div>
          )}

          {/* Render Active Page Content */}
          <div className="flex-1 overflow-hidden">
            {pagesContent[currentPage].htmlContent}
          </div>

          {/* Page Footer indicator */}
          <div className="px-6 py-3 border-t border-slate-100 bg-slate-50 flex justify-between items-center select-none text-[10px] text-slate-500 font-mono">
            <span>Babla Dutta Premium Studio</span>
            <span className="font-bold">পৃষ্ঠা: {currentPage + 1} / {totalPages}</span>
          </div>
        </motion.div>

        {/* Next navigation banner hover/button */}
        <button
          onClick={nextPage}
          disabled={currentPage === totalPages - 1}
          className="p-4 rounded-full bg-slate-900/60 hover:bg-emerald-600 hover:text-white border border-white/5 text-slate-400 transition-all ml-2 disabled:opacity-20 disabled:pointer-events-none active:scale-90"
        >
          <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
        </button>

      </div>

      {/* Book Bottom Nav index guide */}
      <div className="max-w-2xl mx-auto w-full bg-slate-900 border border-white/5 p-4 rounded-2xl text-center text-white flex flex-col gap-2">
        <div className="flex justify-between items-center text-xs text-slate-400 font-mono mb-1">
          <span>ই-বুক নেভিগেশন ম্যাপ</span>
          <span>{currentPage + 1} / {totalPages} পাতা</span>
        </div>
        
        {/* Mini pagination circles to quickly navigate */}
        <div className="flex justify-center items-center gap-1 flex-wrap">
          {pagesContent.map((page, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentPage(idx)}
              className={`h-6 px-2.5 rounded text-[10px] font-bold font-mono transition-colors tracking-tighter outline-none
                ${currentPage === idx 
                  ? 'bg-emerald-500 text-slate-950 font-extrabold' 
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
              title={page.title}
            >
              {idx === 0 ? 'কভার' : idx === 1 ? 'পরিচিতি' : `অধ্যায় ${idx - 1}`}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};
