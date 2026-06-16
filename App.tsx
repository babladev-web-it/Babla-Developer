/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, HelpCircle, Phone, Mail, Award, CheckCircle, 
  Flame, Star, ShoppingCart, UserCheck, ShieldAlert, ArrowRight, 
  Layout, BarChart, HardDrive, FileText, Menu, X, Globe, Download, 
  Play, MessageSquare, ExternalLink, Sparkles, Send, PhoneCall, Gift, BookOpenCheck
} from 'lucide-react';

import FluidBackground from './components/FluidBackground';
import GradientText from './components/GlitchText';
import CustomCursor from './components/CustomCursor';
import { PaymentModal } from './components/PaymentModal';
import { EbookReader } from './components/EbookReader';
import AIChat from './components/AIChat';
import { EBook, Chapter } from './types';

// Import newly generated high-fidelity assets relatively from the workspace folder
import devBookCover from './src/assets/images/ebook_dev_cover_1781578830962.jpg';
import marketingBookCover from './src/assets/images/ebook_marketing_cover_1781578844565.jpg';
import bablaProfile from './src/assets/images/babla_dutta_profile_1781578861478.jpg';

// Main Ebooks Data with detailed chapters (সূচিপত্র)
const EBOOKS_DATA: EBook[] = [
  {
    id: 'dev-ebook',
    title: 'ওয়েবসাইট ডেভেলপমেন্ট ও ফ্রিল্যান্সিং গাইড',
    subtitle: 'HTML, CSS, Tailwind CSS, Javascript, React ১৯ ও ওয়ার্ডপ্রেস শিখে সফল ফ্রিল্যান্স ক্যারিয়ারের কমপ্লিট রোডম্যাপ।',
    priceOriginal: 1500,
    priceDiscounted: 350,
    image: devBookCover,
    badge: 'সেরা বিক্রেতা 🔥',
    description: 'এই ই-বুকটি একদম নতুনদের কথা চিন্তা করে ধাপে ধাপে তৈরি করা হয়েছে। কোনো প্রকার কোডিং অভিজ্ঞতা ছাড়াই বাংলা ভাষায় ওয়েবসাইট ডিজাইন আর্কিটেকচার থেকে শুরু করে ক্লায়েন্ট ডমিনেশন গাইডলাইন শিখুন।',
    fileSize: '২৯.৪ মেগাবাইট (MB)',
    pages: 180,
    rating: 4.9,
    reviewsCount: 520,
    chapters: [
      {
        id: 'dev-ch-1',
        number: 1,
        title: 'ডিজিটাল বাংলাদেশের ফ্রিল্যান্সিং ভবিষ্যৎ ও প্রিপারেশন',
        description: 'ফ্রিল্যান্সিং ক্যারিয়ার শুরুর পূর্বে সঠিক মানসিকতা গঠন ও স্কিল সিলেক্ট করার নিখুঁত গাইডবুক।',
        topics: [
          '২০২৬ সালে গ্লোবাল মার্কেটে ওয়েব ডেভেলপমেন্ট কাজের চাহিদা ও রিয়েল ভ্যালু',
          'রিয়্যাক্ট বনাম ওয়ার্ডপ্রেস: ক্যারিয়ারের জন্য কোনটি আগে শিখবেন?',
          'কম্পিউটার স্পেক্স ও ফ্রিল্যান্সিং স্টুডিও সেটআপ করার প্রফেশনাল গাইড',
          'কাজের জন্য ডেইলি পারফেক্ট রুটিন ও ডিসিপ্লিন ডেভেলপ করার ম্যাজিক ফর্মুলা'
        ]
      },
      {
        id: 'dev-ch-2',
        number: 2,
        title: 'এইচটিএমএল-৫ ও সিএসএস-৩ মাস্টারক্লাস',
        description: 'ওয়েবসাইটের বেসিক স্ট্রাকচার নিয়ে শতভাগ কাজের দক্ষতা অর্জন।',
        topics: [
          'এইচটিএমএল সিমেন্টিক এলিমেন্ট এবং সার্চ ইঞ্জিন ফ্রেন্ডলি কোড স্ট্রাকচার',
          'ফ্লেক্সবক্স ও সিএসএস গ্রিড দিয়ে কমপ্লেক্স কলাম গ্রিড লেআউট ডিজাইন',
          'টেলউইন্ড সিএসএস ইনস্টলেশন ও প্র্যাকটিক্যাল স্পিড ডিজাইন মেথডোলজি',
          'মিডিয়া কুয়েরি ছাড়া ও সহজে রেসপনসিভ ল্যান্ডিং পেজ বিল্ড করার ট্রিকস'
        ]
      },
      {
        id: 'dev-ch-3',
        number: 3,
        title: 'জাভাস্ক্রিপ্ট ও মর্ডান রিয়্যাক্ট ১৯ ম্যাজিক',
        description: 'ইন্টারঅ্যাক্টিভ ও ডায়নামিক ফ্রন্ট-এন্ড তৈরীর আসল প্রফেশনাল মেথড আয়ত্ত করা।',
        topics: [
          'ভেরিয়েবল, লুপস, অ্যারে ও ইএস-সিক্স প্লাস আধুনিক ফিচারস',
          'রিয়্যাক্ট ১৯ ফাংশনাল কম্পোনেন্ট ও রিয়্যাক্টিভ হুক্স (useState, useEffect, useMemo)',
          'ফ্রি ডিরেক্টরি এপিআই ফেচিং এবং কাস্টম স্টেট হ্যান্ডলিং মেকানিজম',
          'পছন্দসই অ্যানিমেশনের জন্য Framer Motion ও Tailwind ইন্টিগ্রেশন'
        ]
      },
      {
        id: 'dev-ch-4',
        number: 4,
        title: 'ওয়ার্ডপ্রেস কাস্টমাইজেশন ও এলিমেন্টর প্রো',
        description: 'কোনো প্রকার প্রোগামিং ছাড়াই প্রফেশনাল ও হাই-কনভার্টিং বিজনেস ল্যান্ডিং পেজ ডিজাইন।',
        topics: [
          'ওয়ার্ডপ্রেস ড্যাশবোর্ড পরিচিতি, প্রিমিয়াম থিম ও প্লাগইন সেটআপ কনফিগারেশন',
          'এলিমেন্টর পেজ বিল্ডার দিয়ে ড্র্যাগ-অ্যান্ড-ড্রপ সাইট ও রিচ কাস্টম সেকশন ডিজাইন',
          'বিকাশ, নগদ, রকেটের মতো পেমেন্ট গেটওয়ে ইন্টিগ্রেশন আর্কিটেকচার',
          'সাইটের স্পিড ২ সেকেন্ডে নামানোর জন্য ল্যান্ডিং অপ্টিমাইজেশন ক্যাশিং প্লাগইনস'
        ]
      },
      {
        id: 'dev-ch-5',
        number: 5,
        title: 'ক্লায়েন্ট হান্ট: ফাইবার, আপওয়ার্ক এবং ডিরেক্ট জিমেল আউটরিচ',
        description: 'প্রতিদিন কাজের জন্য ক্লায়েন্টের সাথে যোগাযোগ ও পেমেন্ট রিসিভ করার গোপন ট্রিকস।',
        topics: [
          'ফাইবার অ্যাকাউন্ট সেটআপ, এসইও ফ্রেন্ডলি গিগ অপ্টিমাইজেশন ফর্মুলা',
          'আপওয়ার্ক কাভার লেটার রাইটিং এবং বিড করার আধুনিক কার্যকরী মেথডসমূহ',
          'লিঙ্কডইন বা ফেসবুক গ্রুপ থেকে ডিরেক্ট হাই-টিকিট বায়ার হান্টিং সিক্রেটস',
          'পেওনিয়ার অথবা সরাসরি বাংলাদেশী লোকাল ব্যাংক অ্যাকাউন্টে পেমেন্ট আনার নিয়ম'
        ]
      }
    ]
  },
  {
    id: 'marketing-ebook',
    title: 'ডিজিটাল মার্কেটিং সিক্রেটস',
    subtitle: 'ফেসবুক অ্যাডস, সেলস ফানেল, এসইও মাস্টারক্লাস এবং হোয়াটসঅ্যাপ অটোমেশনের কমপ্লিট ক্যাম্পেইন বই।',
    priceOriginal: 1800,
    priceDiscounted: 450,
    image: marketingBookCover,
    badge: 'মোস্ট পপুলার 🚀',
    description: 'সোশ্যাল মিডিয়া অ্যাড দিয়ে কম খরচে হাইলি টার্গেটেড কাস্টমার আকর্ষণ করা এবং সেলস জেনারেট করার ১০০% প্র্যাকটিক্যাল এজেন্সি সিক্রেটস ও ফানেল ডেভেলপমেন্ট স্ট্র্যাটেজি বুক।',
    fileSize: '১৮.৭ মেগাবাইট (MB)',
    pages: 140,
    rating: 4.8,
    reviewsCount: 340,
    chapters: [
      {
        id: 'mrkt-ch-1',
        number: 1,
        title: 'কাস্টমার সাইকোলজি ও হাই-কনভার্টিং সেলস ফানেল',
        description: 'অডিয়েন্সকে রিড করে কার্যকর সেলস ফানেল ডিজাইন করা।',
        topics: [
          'AIDA (Attention, Interest, Desire, Action) ফানেল প্র্যাকটিক্যাল অ্যাপ্লিকেশন',
          'অডিয়েন্স পেইন পয়েন্ট খুঁজে বের করে প্রফেশনাল কপিরাইটিং করার ফর্মুলা',
          'কাস্টম হুক ডিক্লেয়ারেশন এবং প্রলুব্ধকর আনবিটেবল অফার ডিজাইন করা',
          'কাস্টমার অবজেকশন রিজেকশন এবং ট্রাস্ট অর্জনের প্র্যাকটিক্যাল টিপস'
        ]
      },
      {
        id: 'mrkt-ch-2',
        number: 2,
        title: 'ফেসবুক অ্যাডস ও টেকনিক্যাল পিক্সেল কাস্টম কনভার্সন API',
        description: 'সঠিক মানুষের দোরগোড়ায় সর্বোচ্চ রেজাল্ট জেনারেটকারী বাজেট অ্যাড ক্যাম্পেইন।',
        topics: [
          'ফেসবুক বিজনেস ম্যানেজার, অ্যাডস অ্যাকাউন্ট পলিসি এবং সেফগার্ড রুলস',
          'ওয়েবসাইট ও ইভেন্টস সেটআপ এর জন্য পিক্সেল এবং ব্রাউজার ট্র্যাকিং এপিআই',
          'লুকআলাইক (Lookalike) ও কাস্টম অডিয়েন্স ক্রিয়েশন দিয়ে রিটার্গেটিং ক্যাম্পেইন',
          'বাজেট অপ্টিমাইজেশন (CBO বনাম ABO) এবং কপি টেস্টিং স্ট্র্যাটেজি'
        ]
      },
      {
        id: 'mrkt-ch-3',
        number: 3,
        title: 'সার্চ ইঞ্জিন অপ্টিমাইজেশন (SEO) ফর গুগল অরগ্যানিক ট্রাফিক',
        description: 'কোনো বিজ্ঞাপন খচর ছাড়াই গুগল সার্চ থেকে নিয়মিত ভিসিটর ও বায়ার পাওয়ার উপায়।',
        topics: [
          'সোনার হরিণ কীওয়ার্ড রিসার্চ মেথড এবং সার্চ ভলিউম অ্যানালাইসিস সিক্রেটস',
          'On-Page এসইও ফর্মুলা: মেটা ডেসক্রিপশন, ইউআরএল স্লাগ ও ইমেজ অপ্টিমাইজেশন',
          'সহজে গুগল সার্চ কনসোল ও এনালিটিক্স ৪ ইন্টিগ্রেশন করে ডাটা ট্র্যাকিং',
          'হাই-কোয়ালিটি ব্যাকলিংক এবং অরগ্যানিক লিংক বিল্ডিং করার সহজ মেথড'
        ]
      },
      {
        id: 'mrkt-ch-4',
        number: 4,
        title: 'হোয়াটসঅ্যাপ মার্কেটিং ও বাল্ক ইমেল অটোমেশন ফানেল',
        description: 'অটোমেটেড এবং কন্টিনিউয়াস মেসেজিং ফানেল দিয়ে ক্লায়েন্ট ও কাস্টমার রিলেশনশিপ মেইনটেইন।',
        topics: [
          'বাল্ক হোয়াটসঅ্যাপ সেন্ডিং সফটওয়্যার রুলস এবং অ্যাকাউন্ট সেভগার্ড পলিসি',
          'চ্যাটবট অটোমেশন ইন্টিগ্রেশন: মেসেজের সাথে সাথেই কাস্টমারকে উত্তর পাঠানো',
          'ফ্রি মেলচিম্প সার্ভিস ও কোল্ড কোল্ড ইমেইলের মাধ্যমে বাজিমাৎ করার উপায়',
          'লিড কালেকশন ফরম এবং ডেইলি নোটিফিকেশন সিস্টেম অটোমেশন'
        ]
      }
    ]
  }
];

const SERVICES_DATA = [
  {
    id: 'srv-1',
    title: 'প্রফেশনাল ওয়েবসাইট ডেভেলপমেন্ট',
    description: 'আধুনিক রিয়্যাক্ট ১৯, টেলউইন্ড সিএসএস অথবা কাস্টম ফিচার সমৃদ্ধ ওয়ার্ডপ্রেস ও এলিমেন্টর প্রো দিয়ে অত্যন্ত দৃষ্টিনন্দন এবং সুপারফাস্ট লোডিং লাইভ ল্যান্ডিং পেজ ও বিজনেস পোর্টাল ডিজাইন ও ডেভেলপমেন্ট সার্ভিস।',
    features: ['ফুল মোবাইল ও ডেস্কটপ রেসপনসিভ ডিজাইন', 'হোস্টিং, ডোমেন ও ই-মেইল সেটআপ', 'বিকাশ ও নগদ পেমেন্ট গেটওয়ে ইন্টিগ্রেশন', 'এসইও ফ্রেন্ডলি ক্লিন কোডিং আর্কিটেকচার']
  },
  {
    id: 'srv-2',
    title: 'সোশ্যাল মিডিয়া মার্কেটিং ও ফানেল ক্যাম্পেইন',
    description: 'আপনার ব্যবসা প্রসারের জন্য সফল ফেসবুক এবং গুগল বিজ্ঞাপন, রিটার্গেটিং অডিয়েন্স স্ট্রাকচার, কাস্টম পিক্সেল কনভার্সন এপিআই ট্র্যাকিং এবং উচ্চ সেলস এনে দেওয়ার উপযোগী প্রফেশনাল ফানেল ও কপিরাইটিং সার্ভিস।',
    features: ['টার্গেটেড বায়ার অডিয়েন্স রিসার্চ', 'অ্যাডস কপিরাইটিং এবং ব্যানার আর্ট', 'কনভার্সন এপিআই (iOS 14+ সেফগার্ড)', '১০ গুণ সেলস ফানেল ডেভেলপমেন্ট']
  }
];

const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Interactive E-book selected states
  const [activeEbookId, setActiveEbookId] = useState<string>('dev-ebook');
  const [checkoutBook, setCheckoutBook] = useState<EBook | null>(null);
  const [readingBook, setReadingBook] = useState<EBook | null>(null);

  // Success Purchase States
  const [purchasedBookIds, setPurchasedBookIds] = useState<string[]>([]);
  const [successTxn, setSuccessTxn] = useState<string>('');
  const [showInvoiceNotification, setShowInvoiceNotification] = useState(false);

  const activeEbook = EBOOKS_DATA.find(e => e.id === activeEbookId) || EBOOKS_DATA[0];

  const handlePurchaseClick = (book: EBook) => {
    setCheckoutBook(book);
  };

  const handlePaymentSuccess = (txnId: string) => {
    if (checkoutBook) {
      setPurchasedBookIds(prev => [...prev, checkoutBook.id]);
      setSuccessTxn(txnId);
      setShowInvoiceNotification(true);
      
      // Auto open reader after 1.5 seconds for incredible user joy
      const purchased = checkoutBook;
      setTimeout(() => {
        setReadingBook(purchased);
      }, 1500);
    }
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen text-slate-100 selection:bg-emerald-500 selection:text-slate-950 font-sans bg-[#131427] overflow-x-hidden">
      <CustomCursor />
      <FluidBackground />
      
      {/* Dynamic Purchase Toast Status */}
      <AnimatePresence>
        {showInvoiceNotification && (
          <motion.div
            initial={{ opacity: 0, x: 100, y: 100 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 100, y: 100 }}
            className="fixed bottom-24 right-6 z-50 w-[90vw] max-w-sm bg-slate-900 border border-emerald-500/30 p-5 rounded-2xl shadow-2xl flex flex-col gap-3"
          >
            <div className="flex justify-between items-center bg-emerald-500/10 p-2 py-1.5 rounded-lg text-emerald-400">
              <span className="text-xs font-bold font-sans">পেমেন্ট সফলভাবে সম্পন্ন! 🎉</span>
              <button 
                onClick={() => setShowInvoiceNotification(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-300">
              আপনার পরিশোধিত রিসিট আইডি <span className="font-mono text-emerald-300 font-bold bg-emerald-900/30 px-1.5 py-0.5 rounded">{successTxn}</span>। ই-বুক রিডারটি সরাসরি ওপেন করা হয়েছে। যেকোনো প্রয়োজনে পিডিএফ ডাউনলোড বাটনে ক্লিক করুন।
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  const bookBought = EBOOKS_DATA.find(b => purchasedBookIds.includes(b.id));
                  if (bookBought) setReadingBook(bookBought);
                  setShowInvoiceNotification(false);
                }}
                className="flex-1 bg-emerald-600 text-slate-950 hover:bg-emerald-500 text-[11px] font-bold py-2 rounded-lg transition text-center flex items-center justify-center gap-1.5"
              >
                <BookOpenCheck className="w-3.5 h-3.5" /> রিডার ওপেন করুন
              </button>
              <button
                onClick={() => setShowInvoiceNotification(false)}
                className="px-3 bg-slate-800 text-slate-300 hover:text-white text-[11px] py-1.5 rounded-lg transition"
              >
                বন্ধ করুন
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Header */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#131427]/85 backdrop-blur-xl border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center">
        
        {/* Brand Logo with dynamic glowing indicator */}
        <div 
          onClick={() => scrollToSection('hero')}
          className="flex items-center gap-2.5 cursor-pointer select-none"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 flex items-center justify-center shadow-lg shadow-emerald-500/10">
            <span className="font-heading font-black text-slate-950 text-base">BD</span>
          </div>
          <div>
            <span className="font-heading text-lg font-bold tracking-tight text-white block leading-none">Babla Dutta</span>
            <span className="text-[9px] text-[#a8fbd3] font-mono tracking-widest uppercase block mt-1">DEVELOPER & MARKETER</span>
          </div>
        </div>

        {/* Desktop Navigation Linkages */}
        <div className="hidden md:flex items-center gap-8 font-sans text-xs uppercase tracking-widest font-bold">
          {[
            { id: 'hero', name: 'পরিচিতি' },
            { id: 'ebooks', name: 'ই-বুকসমূহ' },
            { id: 'chapters', name: 'সূচিপত্র' },
            { id: 'services', name: 'আমার সেবাসমূহ' },
            { id: 'contact', name: 'যোগাযোগ' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-slate-300 hover:text-emerald-400 transition-colors bg-transparent border-none cursor-pointer"
              data-hover="true"
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* CTA Contacts Top bar */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://wa.me/8801819642732"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#a8fbd3]/20 bg-emerald-500/5 hover:bg-emerald-500 hover:text-slate-950 px-5 py-2.5 rounded-xl text-xs font-bold tracking-wider transition-all duration-300 flex items-center gap-2 text-emerald-400"
            data-hover="true"
          >
            <Phone className="w-3.5 h-3.5" /> 88-01819642732
          </a>
        </div>

        {/* Mobile menu action bar */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl bg-white/5 border border-white/5 text-white active:scale-95 transition"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

      </nav>

      {/* Mobile Menu Slide Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-[#131427]/98 backdrop-blur-2xl px-6 pt-24 pb-10 flex flex-col justify-between md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              {[
                { id: 'hero', name: 'পরিচিতি (About Me)' },
                { id: 'ebooks', name: 'আমার ই-বুকসমূহ (E-Books)' },
                { id: 'chapters', name: 'অধ্যায়সমূহ ও সূচিপত্র (Chapters)' },
                { id: 'services', name: 'সেবাসমূহ (Services)' },
                { id: 'contact', name: 'যোগাযোগ (Contact)' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-2xl font-bold text-slate-100 hover:text-emerald-400 transition bg-transparent border-none py-2"
                >
                  {item.name}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-4 mt-8">
              <a
                href="https://wa.me/8801819642732"
                className="w-full text-center py-4 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold rounded-xl text-sm transition-all"
              >
                হোয়াটসঅ্যাপ: +8801819642732
              </a>
              <a
                href="mailto:babla5042@gmail.com"
                className="w-full text-center py-3 border border-white/10 hover:bg-white/5 text-slate-300 font-bold rounded-xl text-xs transition"
              >
                ইমেইল: babla5042@gmail.com
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO / WELCOME SECTION */}
      <header id="hero" className="relative pt-36 md:pt-48 pb-20 md:pb-28 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Intro Text Column */}
        <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-550/10 border border-emerald-500/20 text-emerald-400 text-xs md:text-sm font-semibold select-none">
            <Sparkles className="w-4 h-4 animate-spin-slow" />
            <span>Website Developer & Digital Marketer</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight font-sans tracking-tight">
              অনলাইন ক্যারিয়ার ডমিনেট করুন <br />
              <GradientText text="বাবলা দত্ত" className="text-4xl md:text-7xl font-sans" /> এর সাথে!
            </h1>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed font-sans font-medium max-w-xl">
              বর্তমান ডিজিটাল যুগে ভালো একটি ক্যারিয়ার গড়ার জন্য দক্ষ টেকনিক্যাল স্কিলের কোনো বিকল্প নেই। আপনার স্বপ্ন পূরণে আমি তৈরি করেছি দুটি উচ্চমানের প্র্যাকটিক্যাল বাংলা ই-বুক। এতে পাবেন রিয়েল-লাইফ প্রজেক্ট ও বায়ার আউটরিচ স্ট্র্যাটেজি যা বাজারে অন্য কোথাও পাবেন না।
            </p>
          </div>

          <div className="flex flex-row flex-wrap gap-4 pt-2">
            <button
              onClick={() => scrollToSection('ebooks')}
              className="bg-emerald-600 text-slate-950 hover:bg-emerald-500 text-xs md:text-sm font-bold tracking-wider uppercase px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-emerald-500/20 active:scale-95 duration-200"
              data-hover="true"
            >
              ই-বুকগুলো দেখুন 📚
            </button>
            <a
              href="https://wa.me/8801819642732"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-800 hover:bg-slate-700 text-white text-xs md:text-sm font-bold tracking-wider px-6 py-4 rounded-xl transition-all duration-200 border border-white/5 flex items-center justify-center gap-2"
              data-hover="true"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" /> হোয়াটসঅ্যাপে পরামর্শ
            </a>
          </div>

          {/* Social Proof metrics grids */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-6 border-t border-white/5">
            {[
              { val: '২০০+', text: 'সফল প্রজেক্ট কমপ্লিট' },
              { val: '৳৩৫০+', text: 'নামমাত্র মূল্যে সেরা বই' },
              { val: '৯৯%', text: 'কাস্টমার সন্তুষ্টি স্কোর' }
            ].map((st, i) => (
              <div key={i} className="space-y-1">
                <span className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 font-sans block">{st.val}</span>
                <span className="text-xs text-slate-400 font-sans block">{st.text}</span>
              </div>
            ))}
          </div>

        </div>

        {/* Right Portrait & Banner Card Column */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          
          {/* Animated blurred background glow */}
          <div className="absolute w-72 h-72 bg-emerald-500/10 rounded-full blur-[50px] -z-10 animate-pulse" />

          {/* Personal Mockup Card */}
          <div className="relative w-full max-w-[340px] rounded-3xl p-4 bg-slate-900 border border-white/10 shadow-2xl flex flex-col group overflow-hidden">
            
            {/* Top decorative element */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-indigo-500" />

            {/* Profile Picture */}
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden mb-5 border border-white/5">
              <img 
                src={bablaProfile} 
                alt="Babla Dutta Professional Avatar" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90" />
              
              {/* Profile Card Floating dynamic badge */}
              <div className="absolute bottom-3 left-3 bg-slate-950/90 border border-emerald-500/30 rounded-xl p-2.5 px-3 backdrop-blur-md flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
                <span className="text-[10px] uppercase font-bold text-slate-200 tracking-widest font-sans">কাজের জন্য এভেইলঅ্যাবল</span>
              </div>
            </div>

            {/* Body */}
            <div className="space-y-3 px-1 pb-2">
              <div>
                <h3 className="text-xl font-bold text-white font-sans">বাবলা দত্ত</h3>
                <p className="text-xs text-slate-400 font-sans font-medium mt-1">ওয়েবসাইট ডেভেলপার ও সোশ্যাল মার্কেটার</p>
              </div>

              <div className="space-y-2 pt-2 divide-y divide-white/5">
                <div className="flex justify-between items-center text-xs text-slate-400 pt-1">
                  <span>ফোন/হোয়াটসঅ্যাপ:</span>
                  <a href="tel:+8801819642732" className="font-bold text-white font-mono hover:text-[#a8fbd3] transition">+8801819642732</a>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-400 pt-2">
                  <span>ইমেইলের ঠিকানা:</span>
                  <a href="mailto:babla5042@gmail.com" className="font-bold text-white font-mono hover:text-[#a8fbd3] transition">babla5042@gmail.com</a>
                </div>
              </div>
            </div>

          </div>

        </div>

      </header>

      {/* FEATURED E-BOOKS STORE SECTION */}
      <section id="ebooks" className="relative z-10 py-20 bg-slate-900/50 border-y border-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-emerald-400 text-xs tracking-[0.25em] uppercase font-bold block">E-Book Store</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">আমার সর্বাধিক বিক্রিত প্রিমিয়াম ই-বুকসমূহ</h2>
            <p className="text-slate-400 text-xs md:text-sm">
              নিচের বই দুটি সম্পূর্ণ রিয়েল লাইফ কাজ এবং বায়ার পাওয়ার অভিজ্ঞতার উপরে ভিত্তি করে বাংলায় সাজানো হয়েছে। আপনার পছন্দের ক্ষেত্রটি বেছে নিন:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {EBOOKS_DATA.map((book) => {
              const isPurchased = purchasedBookIds.includes(book.id);
              
              return (
                <div 
                  key={book.id}
                  className="relative p-6 md:p-8 rounded-3xl bg-slate-950/80 border border-white/5 hover:border-emerald-500/20 shadow-xl flex flex-col md:flex-row gap-6 md:gap-8 transition-all hover:translate-y-[-4px] group"
                >
                  
                  {/* Absolute Badge corner */}
                  <span className="absolute top-4 right-4 z-10 text-[10px] font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-300 px-3 py-1 rounded-full border border-emerald-300 pointer-events-none uppercase tracking-wider">
                     {book.badge}
                  </span>

                  {/* Left Side: eBook cover 3D shadow wrapping */}
                  <div className="w-full md:w-2/5 shrink-0 relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 bg-slate-900 shadow-2xl group flex justify-center items-center">
                    <img 
                      src={book.image} 
                      alt={book.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-40" />
                  </div>

                  {/* Right Side: content, price, actions */}
                  <div className="flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-1.5 pt-4 md:pt-0">
                        <div className="flex text-amber-400 text-xs">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-amber-400 shrink-0" />
                          ))}
                        </div>
                        <span className="text-[11px] text-slate-400 font-bold font-sans">({book.reviewsCount} প্লাস রিভিউ)</span>
                      </div>

                      <h3 className="text-xl md:text-2xl font-bold text-white leading-snug">{book.title}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">{book.description}</p>
                      
                      {/* Specs */}
                      <div className="flex gap-4 text-[11px] font-mono text-slate-500 py-1 border-y border-white/5">
                        <span className="flex items-center gap-1 shrink-0"><FileText className="w-3.5 h-3.5" /> {book.pages} পাতা</span>
                        <span className="flex items-center gap-1 shrink-0"><HardDrive className="w-3.5 h-3.5" /> {book.fileSize}</span>
                      </div>
                    </div>

                    {/* Price & Primary CTA actions */}
                    <div>
                      <div className="flex items-baseline gap-2 mb-4 leading-none">
                        <span className="text-xs text-slate-400 line-through">৳{book.priceOriginal}</span>
                        <span className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">৳{book.priceDiscounted}</span>
                        <span className="text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full font-bold ml-1.5 font-sans">সীমিত সময়ের অফার</span>
                      </div>

                      <div className="grid grid-cols-2 gap-3.5">
                        <button
                          onClick={() => {
                            setActiveEbookId(book.id);
                            scrollToSection('chapters');
                          }}
                          className="w-full py-3 border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 active:scale-95 text-xs font-bold rounded-xl transition-all font-sans"
                        >
                          অধ্যায়সমূহ দেখুন 📑
                        </button>

                        {isPurchased ? (
                          <button
                            onClick={() => setReadingBook(book)}
                            className="w-full py-3 bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-slate-950 font-bold text-xs rounded-xl transition-all border border-emerald-500/30 flex items-center justify-center gap-1"
                          >
                            <BookOpen className="w-3.5 h-3.5" /> ওপেন বই 📖
                          </button>
                        ) : (
                          <button
                            onClick={() => handlePurchaseClick(book)}
                            className="w-full py-3 bg-emerald-600 text-slate-950 hover:bg-emerald-500 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md hover:shadow-emerald-500/10"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" /> এখনই কিনুন
                          </button>
                        )}
                      </div>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* INTERACTIVE SYLLABUS / CHAPTERS VIEW SECTION */}
      <section id="chapters" className="relative z-10 py-20 max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 pb-6 border-b border-white/5">
          <div className="space-y-2 text-left">
            <span className="text-emerald-400 text-xs tracking-widest font-bold uppercase block">BOOK SYLLABUS</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight uppercase">বইয়ের অধ্যায়সমূহ (সূচিপত্র)</h2>
            <p className="text-slate-400 text-xs md:text-sm">
              নিচের বাটনগুলোতে ক্লিক করে আপনার পছন্দের প্রিমিয়াম ই-বুকটির সম্পূর্ণ সূচিপত্র ও আলোচ্য বিষয় বিশদে ব্রাউজ করুন:
            </p>
          </div>

          {/* Tab selector */}
          <div className="flex gap-2 shrink-0 bg-slate-900 border border-white/5 p-1 px-1.5 rounded-2xl w-full md:w-auto">
            {EBOOKS_DATA.map((book) => (
              <button
                key={book.id}
                onClick={() => setActiveEbookId(book.id)}
                className={`flex-1 md:flex-none text-center px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap
                  ${activeEbookId === book.id 
                    ? 'bg-emerald-600 text-slate-950 font-extrabold shadow-lg shadow-emerald-500/10' 
                    : 'text-slate-400 hover:text-white'}`}
              >
                {book.id === 'dev-ebook' ? 'ওয়েব ডেভেলপমেন্ট' : 'ডিজিটাল মার্কেটিং'}
              </button>
            ))}
          </div>
        </div>

        {/* Chapters Cards Stack */}
        <div className="space-y-4">
          <h3 className="text-lg md:text-xl font-bold text-slate-200 mb-4 bg-slate-900 p-3 px-4 border border-white/5 rounded-2xl flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            <span>{activeEbook.title} - এর অধ্যায়সমূহ ({activeEbook.chapters.length}টি মেগা অধ্যায়)</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeEbook.chapters.map((ch, index) => (
              <motion.div 
                key={ch.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-5 md:p-6 rounded-2xl bg-slate-950/70 border border-white/5 hover:border-emerald-500/10 hover:bg-slate-900/40 transition-all flex gap-4"
              >
                
                {/* Chapter Number Badge left */}
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-slate-900 text-emerald-400 font-mono font-bold text-base md:text-lg flex items-center justify-center border border-white/5 shadow-md shrink-0">
                  {ch.number}
                </div>

                {/* Chapter details right */}
                <div className="space-y-3 flex-1">
                  <div>
                    <span className="text-[10px] text-emerald-400 font-mono font-bold uppercase tracking-widest block">অধ্যায় {ch.number}</span>
                    <h4 className="text-base md:text-lg font-bold text-white mt-0.5 leading-snug">{ch.title}</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{ch.description}</p>
                  </div>

                  <div className="pt-2 border-t border-white/5 space-y-2">
                    <span className="text-[10px] uppercase font-bold text-[#a8fbd3] tracking-widest block">মূল আলোচনার টপিকসমূহ:</span>
                    <ul className="space-y-1 text-slate-300 text-xs text-left">
                      {ch.topics.split(',').map((t, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 leading-normal">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-slate-300 font-sans">{t.trim()}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>

          {/* Quick checkout CTA under Chapters explorer */}
          <div className="p-6 rounded-2xl bg-indigo-950/20 border border-indigo-500/10 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6 mt-8">
            <div className="space-y-1 select-none">
              <h4 className="text-base md:text-lg font-bold text-white">সম্পূর্ণ গাইডবুকটি এখনই পড়ার জন্য প্রস্তুত করুন</h4>
              <p className="text-xs text-slate-400 max-w-xl leading-relaxed">
                পেমেন্ট সম্পন্ন করার পর আপনি প্রতিটি অধ্যায় অফলাইন পিডিএফ (PDF) আকারে আজীবন ব্যবহারের জন্য নিজের গুগল ড্রাইভে এবং ফিজিক্যাল ডিভাইসে সংরক্ষণ করতে পারবেন।
              </p>
            </div>
            {purchasedBookIds.includes(activeEbook.id) ? (
              <button
                onClick={() => setReadingBook(activeEbook)}
                className="w-full md:w-auto bg-emerald-550/20 text-emerald-400 hover:bg-emerald-500 hover:text-slate-950 font-bold px-8 py-3.5 rounded-xl transition text-xs flex items-center justify-center gap-1.5 border border-emerald-500/20"
              >
                <BookOpen className="w-4 h-4" /> ওপেন ই-বুক রিডার 📖
              </button>
            ) : (
              <button
                onClick={() => handlePurchaseClick(activeEbook)}
                className="w-full md:w-auto bg-emerald-600 text-slate-950 hover:bg-emerald-500 font-extrabold px-8 py-3.5 rounded-xl shadow-lg transition-all text-xs flex items-center justify-center gap-1.5 uppercase tracking-wider"
              >
                <ShoppingCart className="w-4 h-4" /> এখনই ৳{activeEbook.priceDiscounted} মূল্যে কিনুন
              </button>
            )}
          </div>
        </div>

      </section>

      {/* MY PREMIUM SERVICES SECTION */}
      <section id="services" className="relative z-10 py-20 bg-slate-900/40 border-y border-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-emerald-400 text-xs tracking-widest font-bold uppercase block">Professional Services</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">আমার প্রফেশনাল ডিজিটাল সেবাসমূহ</h2>
            <p className="text-slate-400 text-xs md:text-sm">
              ই-বুক বিক্রয়ের পাশাপাশি আমি এবং আমার ডিজিটাল এজেন্সি ক্লায়েন্টদের জন্য সরাসরি কাস্টম ওয়েবসাইট ডেভেলপমেন্ট এবং বুস্টিং/মার্কেটিং ক্যাম্পেইন পরিচালনা করে থাকি:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES_DATA.map((srv) => (
              <div 
                key={srv.id}
                className="p-6 md:p-8 rounded-3xl bg-slate-950/80 border border-white/5 hover:border-emerald-500/20 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex gap-4 items-center">
                    <div className="w-12 h-12 rounded-xl bg-emerald-950 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                      {srv.id === 'srv-1' ? <Layout className="w-6 h-6" /> : <BarChart className="w-6 h-6" />}
                    </div>
                    <h3 className="text-xl font-bold text-white font-sans">{srv.title}</h3>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed font-sans">{srv.description}</p>
                  
                  <div className="space-y-2 pt-2">
                    <span className="text-[11px] font-bold text-slate-300 uppercase tracking-widest block">ফিচারস ও সেবা সমুহ:</span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {srv.features.map((f, i) => (
                        <li key={i} className="flex gap-1.5 items-center text-slate-300 text-left">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 mt-6 flex justify-between items-center bg-slate-950/20 px-4 py-3 rounded-2xl">
                  <span className="text-xs text-slate-400 font-mono">জরুরি আলোচনা বা বুকিং</span>
                  <a
                    href="https://wa.me/8801819642732"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-emerald-400 hover:text-white transition flex items-center gap-1 bg-emerald-500/5 hover:bg-emerald-500/20 px-3 py-1.5 rounded-xl border border-emerald-500/20"
                  >
                    হোয়াটসঅ্যাপ করুন <ArrowRight className="w-3 h-3" />
                  </a>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* EXCLUSIVE STUDENT BONUS & COMMUNITY VALUE ADDITION */}
      <section className="relative z-10 py-20 max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-gradient-to-br from-indigo-950/50 via-slate-950 to-indigo-950/40 p-8 md:p-12 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden">
          
          <div className="absolute top-[-20%] right-[-20%] w-[50vw] h-[50vw] bg-emerald-500/5 rounded-full blur-[60px]" />

          {/* Left information */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="text-emerald-400 text-xs tracking-widest font-bold uppercase flex items-center gap-1.5">
              <Gift className="w-4 h-4 text-emerald-400" /> Student exclusive bonuses
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-white tracking-tight">বই ক্রয়ের সাথে ফ্রি মেগা বোনাস সমূহ! 🎁</h2>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-sans font-medium">
              পেমেন্ট করে বই কেনার পর প্রতিটি গ্রাহক বা স্টুডেন্ট লাইফ-টাইম আপডেট সহ নিচের অসাধারণ অফার এবং রিসোর্স ফাইলগুলো সম্পূর্ণ ফ্রিতে পেয়ে যাবেন:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                { title: 'লাইফ-টাইম হোয়াটসঅ্যাপ সাপোর্ট', desc: 'প্রজেক্ট তৈরি করতে গিয়ে কোথাও আটকে গেলে সরাসরি হোয়াটসঅ্যাপ গ্রুপ সাপোর্ট।' },
                { title: 'প্রিমিয়াম ড্রাইভ ডাউনলোড লিঙ্ক', desc: 'আমার কালেকশনে থাকা ২০+ রেডিমেড ওয়েবসাইট প্রফেশনাল থিম, প্লাগইনস ও টেমপ্লেট লাইব্রেরি।' },
                { title: 'ক্লায়েন্ট ডিরেক্ট প্রপোজাল শীট', desc: 'বিদেশি বায়ার আকৃষ্ট করার জন্য হাইলি এপ্রুভড কাভার লেটার ও কোল্ড ইমেইলের সিক্রেট স্ক্রিপ্ট।' },
                { title: 'রিসোর্স ফাইলের ফ্রি আপডেট', desc: 'ডিজিটাল জগত এবং নতুন আপডেটে কোনো পরিবর্তন এলে ই-বুকটির আপডেটেড ভার্সন পাবেন সম্পূর্ণ ফ্রিতে।' }
              ].map((bn, idx) => (
                <div key={idx} className="space-y-1 bg-slate-900/60 p-4 border border-white/5 rounded-xl hover:border-emerald-500/10 transition duration-300">
                  <h4 className="text-xs md:text-sm font-bold text-white font-sans flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{bn.title}</span>
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{bn.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual banner */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <div className="p-6 md:p-8 rounded-2xl bg-slate-900 border border-white/5 w-full text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-950 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-2 text-2xl font-bold font-sans">
                %
              </div>
              <h3 className="text-lg md:text-xl font-bold text-white">স্পেশাল কম্বো ডিসকাউন্ট ডিল!</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                আপনি যদি একই সাথে দুটি ই-বুক **(ওয়েবসাইট ডেভেলপমেন্ট + ডিজিটাল মার্কেটিং)** ক্রয়ের সিদ্ধান্ত নেন, তাহলে পাচ্ছেন স্পেশাল ডিসকাউন্ট অফার!
              </p>
              
              <div className="p-4 bg-slate-950/80 rounded-xl border border-white/5 select-none text-left">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>বই দুটির সাধারণ মূল্য:</span>
                  <span className="line-through">৳৩,৩০০</span>
                </div>
                <div className="flex justify-between items-center text-sm text-slate-200 mt-1 font-bold">
                  <span>স্পেশাল ডিল অফার:</span>
                  <span className="text-emerald-400 text-lg">মাত্র ৳৭০০</span>
                </div>
              </div>

              <a
                href="https://wa.me/8801819642732?text=Hi%20Babla%20Dutta,%20I%20want%20to%20buy%20your%20both%20E-books%20as%20a%20combo%20special%20deal."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-gradient-to-tr from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-slate-950 font-extrabold text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg hover:shadow-emerald-500/20 flex items-center justify-center gap-1.5 outline-none"
              >
                হোয়াটসঅ্যাপে কম্বো ডিল বুক করুন ⚡
              </a>
            </div>
          </div>

        </div>

      </section>

      {/* TRUSTED GUARANTEE & CONTACT BANNER SECTION */}
      <section id="contact" className="relative z-10 py-16 bg-slate-950/90 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto animate-bounce mb-3">
            <UserCheck className="w-6 h-6" />
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold text-white font-sans tracking-tight">
            যেকোনো জিজ্ঞাসা? সরাসরি যোগাযোগ করুন!
          </h2>
          
          <p className="text-xs md:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            আমার কাজের প্রজেক্ট ডেভেলপমেন্ট বা ডিজিটাল মার্কেটিং সার্ভিস বুকিং করতে, অথবা ই-বুক পেমেন্ট করতে গিয়ে কোনো সমস্যার মুখোমুখি হলে সরাসরি আমার ব্যক্তিগত ডেস্কে যোগাযোগ করুন। আমি দ্রুত সমাধান করতে প্রস্তুত।
          </p>

          {/* Core Info Badges Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 max-w-2xl mx-auto">
            {/* Phone WhatsApp badge */}
            <a 
              href="https://wa.me/8801819642732"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-emerald-500/20 transition-all text-center flex flex-col items-center justify-center gap-1.5"
            >
              <Phone className="w-5 h-5 text-emerald-400" />
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold block">হোয়াটসঅ্যাপ চ্যাট</span>
              <span className="text-xs font-bold text-white block font-mono">01819642732</span>
            </a>

            {/* Email Contact badge */}
            <a 
              href="mailto:babla5042@gmail.com"
              className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-emerald-500/20 transition-all text-center flex flex-col items-center justify-center gap-1.5"
            >
              <Mail className="w-5 h-5 text-emerald-400" />
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold block">সরাসরি ইমেইল</span>
              <span className="text-xs font-bold text-white block font-mono truncate max-w-full">babla5042@gmail.com</span>
            </a>

            {/* Support hours badge */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center flex flex-col items-center justify-center gap-1.5 select-none">
              <Award className="w-5 h-5 text-emerald-400" />
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold block">সাপোর্ট গ্রুপ সময়</span>
              <span className="text-xs font-bold text-white block font-sans">সকাল ১০টা - রাত ১২টা</span>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER PRESENTATION */}
      <footer className="relative z-10 border-t border-white/5 py-12 bg-slate-950 text-slate-400 text-xs text-center font-sans tracking-tight">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          
          <div>
            <div className="flex justify-center md:justify-start items-center gap-2 mb-2 select-none">
              <span className="font-bold text-white text-sm font-sans tracking-tight">Babla Dutta Digital Agency</span>
              <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20 font-bold uppercase">DEVELOPER</span>
            </div>
            <p className="text-[11px] text-slate-550 leading-relaxed font-sans">
              সহজ বাংলায় প্রফেশনাল ডেভেলপমেন্ট ও মার্কেটিং ট্রেইনিং রিসোর্সেস। <br />
              © 2026 Babla Dutta. All Rights Reserved. Powered by React 19, Framer Motion, and Gemini 2.5.
            </p>
          </div>

          <div className="flex gap-4 flex-wrap justify-center">
            <a 
              href="https://wa.me/8801819642732" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-400 hover:text-white transition uppercase text-[10px] tracking-wider font-bold"
              data-hover="true"
            >
              WhatsApp Support
            </a>
            <span className="text-white/10 select-none">|</span>
            <a 
              href="mailto:babla5042@gmail.com" 
              className="text-slate-400 hover:text-white transition uppercase text-[10px] tracking-wider font-bold"
              data-hover="true"
            >
              Developer Desk
            </a>
          </div>

        </div>
      </footer>

      {/* INTERACTIVE PAYMENTS & READER MODALS COUPLING */}
      <PaymentModal 
        isOpen={checkoutBook !== null}
        onClose={() => setCheckoutBook(null)}
        book={checkoutBook}
        onSuccess={handlePaymentSuccess}
      />

      <EbookReader 
        isOpen={readingBook !== null}
        onClose={() => setReadingBook(null)}
        book={readingBook}
      />

      {/* Integrated Chatbot Assistant */}
      <AIChat />

    </div>
  );
};

export default App;
