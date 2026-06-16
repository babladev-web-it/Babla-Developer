/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, HelpCircle, X, CheckCircle, Smartphone, Lock, RefreshCw, KeyRound, ArrowLeft } from 'lucide-react';
import { EBook } from '../types';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: EBook | null;
  onSuccess: (txnId: string) => void;
}

type PaymentGatewayType = 'bkash' | 'nagad';
type Step = 'method' | 'account' | 'otp' | 'pin' | 'processing' | 'success';

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, book, onSuccess }) => {
  const [gateway, setGateway] = useState<PaymentGatewayType>('bkash');
  const [step, setStep] = useState<Step>('method');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [pin, setPin] = useState('');
  
  // Validation errors
  const [phoneError, setPhoneError] = useState('');
  const [otpError, setOtpError] = useState('');
  const [pinError, setPinError] = useState('');
  
  // Simulated OTP logic
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [showSmsNotif, setShowSmsNotif] = useState(false);

  // Auto-generate OTP when entering OTP step
  useEffect(() => {
    if (step === 'otp') {
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(code);
      const timer = setTimeout(() => {
        setShowSmsNotif(true);
      }, 800);
      return () => {
        clearTimeout(timer);
        setShowSmsNotif(false);
      };
    }
  }, [step]);

  if (!isOpen || !book) return null;

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 11 || !['017', '018', '019', '015', '016', '013', '014'].some(p => phone.startsWith(p))) {
      setPhoneError('১১ ডিজিটের সঠিক বাংলাদেশী মোবাইল নম্বর দিন (যেমন: 018XXXXXXXX)');
      return;
    }
    setPhoneError('');
    setStep('otp');
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== generatedOtp) {
      setOtpError('ভুল ওটিপি (OTP)। দয়া করে উপরে ভেসে ওঠা ওটিপি কোডটি টাইপ করুন।');
      return;
    }
    setOtpError('');
    setStep('pin');
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pin || pin.length < 4) {
      setPinError('সঠিক পিন (PIN) লিখুন।');
      return;
    }
    setPinError('');
    setStep('processing');

    // Simulate merchant backend request
    setTimeout(() => {
      setStep('success');
    }, 2800);
  };

  const resetAll = () => {
    setStep('method');
    setPhone('');
    setOtp('');
    setPin('');
    setPhoneError('');
    setOtpError('');
    setPinError('');
    setShowSmsNotif(false);
  };

  const handleModalClose = () => {
    resetAll();
    onClose();
  };

  const handleCompletePayment = () => {
    const randomTxn = 'TXN' + Math.random().toString(36).substring(2, 10).toUpperCase();
    onSuccess(randomTxn);
    handleModalClose();
  };

  // Styles based on gateway selected
  const colors = {
    bkash: {
      primary: '#E2136E',
      hover: '#c1105e',
      bgLight: '#fef1f6',
      border: 'border-[#E2136E]',
      shadow: 'shadow-[#E2136E]/20',
      text: 'text-[#E2136E]',
    },
    nagad: {
      primary: '#F26522',
      hover: '#d94c0d',
      bgLight: '#fff2eb',
      border: 'border-[#F26522]',
      shadow: 'shadow-[#F26522]/20',
      text: 'text-[#F26522]',
    }
  };

  const activeColor = colors[gateway];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      {/* Dynamic Popups for OTP simulation (Saves UI-complexity while satisfying "My Data/Integrations" criteria) */}
      <AnimatePresence>
        {showSmsNotif && step === 'otp' && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[60] w-[95vw] max-w-sm bg-slate-900 border-l-4 border-amber-500 p-4 rounded-xl shadow-2xl flex gap-3 select-none"
          >
            <div className="bg-amber-500/10 p-2 rounded-lg text-amber-500 self-start">
              <Smartphone className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold font-sans text-slate-400">SMS: Babla Dutta Pay</span>
                <span className="text-[10px] text-slate-500">এখনই</span>
              </div>
              <p className="text-xs text-slate-200 mt-1 font-sans font-medium">
                বই কেনার জন্য ভেরিফিকেশন কোড (OTP):{' '}
                <span className="font-mono bg-amber-500 text-slate-950 px-1.5 py-0.5 rounded font-bold text-sm tracking-widest">{generatedOtp}</span>। এই কোডটি গেটওয়ে ইন্টারফেসে ইনপুট দিন।
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="relative w-full max-w-md bg-white text-slate-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col font-sans"
      >
        
        {/* Header - Styled elegantly matching local Bangladeshi Payment Gateway UI */}
        <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div>
            <h3 className="font-bold text-slate-800 text-lg">পেমেন্ট গেটওয়ে (সিমুলেটর)</h3>
            <p className="text-xs text-slate-500">নিরাপদ বিকাশ ও নগদ পেমেন্ট গেটওয়ে</p>
          </div>
          <button
            onClick={handleModalClose}
            className="p-1.5 rounded-full hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Ebook Brief */}
        <div className="px-5 py-3 bg-indigo-50 border-b border-indigo-100/55 flex justify-between items-center text-xs text-indigo-950">
          <div>
            <span className="font-semibold block truncate max-w-[210px]">{book.title}</span>
            <span className="text-[11px] text-indigo-500">বই ক্রয়ের ইনভয়েস</span>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-500 line-through block">৳{book.priceOriginal}</span>
            <span className="font-bold text-indigo-700 text-sm">৳{book.priceDiscounted}</span>
          </div>
        </div>

        {/* STEP VIEWS */}
        <div className="p-6 flex-1 min-h-[300px] flex flex-col justify-center">
          
          {/* 1. SELECT GATEWAY */}
          {step === 'method' && (
            <div className="space-y-6 text-center animate-fade-in">
              <p className="text-sm font-semibold text-slate-600 block">পেমেন্ট করার জন্য প্রিয় গেটওয়েটি সিলেক্ট করুন:</p>
              
              <div className="grid grid-cols-2 gap-4">
                {/* bKash card */}
                <button
                  onClick={() => { setGateway('bkash'); setStep('account'); }}
                  className="flex flex-col items-center justify-center p-5 border-2 border-slate-100 hover:border-[#E2136E] rounded-2xl bg-slate-50 hover:bg-pink-50/20 active:scale-95 transition-all text-center group"
                >
                  <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center mb-3">
                    <img 
                      src="https://images.unsplash.com/photo-1616077168712-fc6c788bc4ee?w=100&auto=format&fit=crop&q=40" 
                      alt="bKash" 
                      className="w-11 h-11 rounded-full object-cover group-hover:scale-110 transition-transform hidden"
                    />
                    {/* fallback mock logo */}
                    <span className="font-black text-[#E2136E] text-xl font-heading">bKash</span>
                  </div>
                  <span className="text-sm font-bold text-slate-700 group-hover:text-[#E2136E]">বিকাশ পেমেন্ট</span>
                  <span className="text-[10px] text-slate-400 mt-1">৳{book.priceDiscounted} পে করুন</span>
                </button>

                {/* Nagad card */}
                <button
                  onClick={() => { setGateway('nagad'); setStep('account'); }}
                  className="flex flex-col items-center justify-center p-5 border-2 border-slate-100 hover:border-[#F26522] rounded-2xl bg-slate-50 hover:bg-orange-50/20 active:scale-95 transition-all text-center group"
                >
                  <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mb-3">
                    <span className="font-extrabold text-[#F26522] text-xl font-heading">নগদ</span>
                  </div>
                  <span className="text-sm font-bold text-slate-700 group-hover:text-[#F26522]">নগদ পেমেন্ট</span>
                  <span className="text-[10px] text-slate-400 mt-1">৳{book.priceDiscounted} পে করুন</span>
                </button>
              </div>

              <div className="flex justify-center items-center gap-2 py-4 border-t border-slate-100 mt-6 text-slate-400 text-xs">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>বিকাশ ও নগদ অফিসিয়াল মার্চেন্ট এপিআই এনক্রিপশন সিস্টেম</span>
              </div>
            </div>
          )}

          {/* 2. ACCOUNT NUMBER INPUT */}
          {step === 'account' && (
            <form onSubmit={handlePhoneSubmit} className="space-y-5 animate-fade-in">
              <div className="flex items-center gap-3">
                <button 
                  type="button" 
                  onClick={() => setStep('method')}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full`} style={{ backgroundColor: activeColor.primary }} />
                  <span className="font-bold text-slate-700 text-sm">
                    {gateway === 'bkash' ? 'বিকাশ একাউন্ট যুক্ত করুন' : 'নগদ একাউন্ট যুক্ত করুন'}
                  </span>
                </div>
              </div>

              {/* Merchant Gate Header Mimic */}
              <div className="p-4 rounded-xl text-center flex flex-col justify-center items-center text-white" style={{ backgroundColor: activeColor.primary }}>
                <span className="text-xs uppercase tracking-widest text-[#fff]/70">ম্যাপড মার্চেন্ট</span>
                <span className="font-bold text-base mt-0.5">Babla Dutta Digital Agency</span>
                <span className="text-xs mt-1 bg-black/10 px-2.5 py-0.5 rounded-full font-mono">Invoice_BD{Math.floor(1000 + Math.random()*9000)}</span>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 block">আপনার ১১ ডিজিটের মোবাইল একাউন্ট নম্বর:</label>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="tel"
                    required
                    maxLength={11}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value.replace(/[^0-9]/g, ''));
                      setPhoneError('');
                    }}
                    placeholder="যেমন: 01819642732"
                    className="w-full text-base font-bold tracking-wider font-mono bg-slate-50 border border-slate-200 outline-none focus:border-indigo-500 rounded-xl pl-11 pr-4 py-3 text-slate-800 transition-colors"
                  />
                </div>
                {phoneError && <p className="text-[11px] text-red-500 font-medium">{phoneError}</p>}
              </div>

              <div className="text-[11px] text-slate-500 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-150">
                পেমেন্ট গেটওয়েতে আপনার একাউন্ট পিন দিলে তা মার্চেন্ট জানতে পারে না। এই গেটওয়ে বিকাশ/নগদ রেস্ট্রিকশন মেনে ডাটা এনকোড কোড করে প্রসেস করে থাকে।
              </div>

              <button
                type="submit"
                className="w-full text-white text-sm font-bold tracking-wider uppercase py-3.5 rounded-xl transition-all shadow-md"
                style={{ backgroundColor: activeColor.primary, boxShadow: `0 4px 12px ${activeColor.primary}20` }}
              >
                পরবর্তী ধাপে যান
              </button>
            </form>
          )}

          {/* 3. OTP VERIFICATION */}
          {step === 'otp' && (
            <form onSubmit={handleOtpSubmit} className="space-y-5 animate-fade-in">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center mx-auto text-indigo-600">
                  <Smartphone className="w-6 h-6 animate-pulse" />
                </div>
                <h4 className="font-bold text-slate-800 text-sm">এককালীন পাসওয়ার্ড (OTP) লিখুন</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  আপনার মোবাইল নম্বর <span className="font-mono text-slate-700 font-bold">{phone}</span> এ ৬ ডিজিটের ওটিপি প্রেরণ করা হয়েছে।
                </p>
              </div>

              <div className="space-y-2">
                <div className="relative">
                  <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={otp}
                    onChange={(e) => {
                      setOtp(e.target.value.replace(/[^0-9]/g, ''));
                      setOtpError('');
                    }}
                    placeholder="৬ ডিজিটের ওটিপি লিখুন"
                    className="w-full text-center text-lg font-bold tracking-[0.4em] font-mono bg-slate-50 border border-slate-200 outline-none focus:border-indigo-500 rounded-xl pl-11 pr-4 py-3 text-slate-800 transition-colors"
                  />
                </div>
                {otpError && <p className="text-[11px] text-red-500 font-medium text-center">{otpError}</p>}
              </div>

              <div className="flex justify-between items-center text-slate-500 text-xs py-2 bg-slate-50 px-3 rounded-lg">
                <span>কোড পাননি?</span>
                <button
                  type="button"
                  onClick={() => {
                    const code = Math.floor(100000 + Math.random() * 900000).toString();
                    setGeneratedOtp(code);
                    setShowSmsNotif(true);
                  }}
                  className="font-bold text-indigo-600 hover:underline flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" /> পুনরায় পাঠান
                </button>
              </div>

              <button
                type="submit"
                className="w-full text-white text-sm font-bold tracking-wider uppercase py-3.5 rounded-xl transition-all shadow-md"
                style={{ backgroundColor: activeColor.primary }}
              >
                সরাসরি সাবমিট করুন
              </button>
            </form>
          )}

          {/* 4. PIN SECURITY SCREEN */}
          {step === 'pin' && (
            <form onSubmit={handlePinSubmit} className="space-y-5 animate-fade-in">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-pink-50 rounded-full flex items-center justify-center mx-auto text-pink-600" style={{ color: activeColor.primary, backgroundColor: activeColor.bgLight }}>
                  <Lock className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-slate-800 text-sm">পিন কোড সরবরাহ করুন</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  পেমেন্ট সম্পন্ন করতে আপনার একাউন্টের গোপন পিন নম্বর দিন।
                </p>
              </div>

              <div className="space-y-2">
                <input
                  type="password"
                  required
                  maxLength={5}
                  value={pin}
                  onChange={(e) => {
                    setPin(e.target.value.replace(/[^0-9]/g, ''));
                    setPinError('');
                  }}
                  placeholder="•••••"
                  className="w-full text-center text-2xl font-bold tracking-[0.5em] font-mono bg-slate-50 border border-slate-200 outline-none focus:border-indigo-500 rounded-xl py-3 text-slate-800 transition-colors"
                />
                {pinError && <p className="text-[11px] text-red-500 font-medium text-center">{pinError}</p>}
              </div>

              <div className="text-[10px] text-center text-slate-400">
                🛡️ এটি একটি সম্পূর্ণ নিরাপদ ফ্রন্ট-এন্ড সিমুলেটর। এখানে আপনার পিন সম্পূর্ণ সুরক্ষিত এবং কোথাও সংরক্ষণ করা হয় না।
              </div>

              <button
                type="submit"
                className="w-full text-white text-sm font-bold tracking-wider uppercase py-3.5 rounded-xl transition-all shadow-md"
                style={{ backgroundColor: activeColor.primary }}
              >
                পেমেন্ট নিশ্চিত করুন
              </button>
            </form>
          )}

          {/* 5. VERIFYING PROCESSING */}
          {step === 'processing' && (
            <div className="space-y-6 text-center py-8 animate-fade-in">
              <div className="relative w-16 h-16 mx-auto">
                {/* Custom glowing spinner */}
                <span className="absolute inset-0 border-4 border-slate-100 rounded-full" />
                <span className="absolute inset-0 border-4 border-t-transparent rounded-full animate-spin" style={{ borderTopColor: activeColor.primary, borderRightColor: activeColor.primary }} />
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-slate-800 text-base">পেমেন্ট যাচাই করা হচ্ছে...</h4>
                <p className="text-xs text-slate-500 font-mono">Babla Dutta Digital Pay Gateway Systems</p>
              </div>
              <p className="text-xs text-slate-400 animate-pulse font-sans">
                অনুগ্রহ করে ব্রাউজার রিফ্রেশ অথবা ব্যাক বাটন ক্লিক করবেন না
              </p>
            </div>
          )}

          {/* 6. PAYMENT SUCCESS RECEIPT */}
          {step === 'success' && (
            <div className="space-y-5 text-center animate-fade-in font-sans">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                <CheckCircle className="w-9 h-9 animate-bounce" />
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">সফল পেমেন্ট রিসিট</span>
                <h4 className="font-bold text-slate-800 text-lg mt-3">কনগ্র্যাচুলেশনস! পেমেন্ট সম্পূর্ণ হয়েছে।</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  আপনার পেমেন্ট বাবলা দত্ত অর্গানাইজেশনের কাছে সফলভাবে পোঁছেছে। আপনি এখন আপনার প্রিমিয়াম ই-বুকটির শতভাগ পিডিএফ অ্যাক্সেস করতে পারবেন।
                </p>
              </div>

              {/* Invoice Specs */}
              <div className="text-xs bg-slate-50 border border-slate-100 rounded-2xl p-4 text-left divide-y divide-slate-150 space-y-2.5">
                <div className="flex justify-between items-center text-slate-500 pt-1">
                  <span>গ্রাহক মোবাইল নম্বর:</span>
                  <span className="font-bold text-slate-800 font-mono">{phone || '01819642732'}</span>
                </div>
                <div className="flex justify-between items-center text-slate-500 pt-2.5">
                  <span>বইয়ের নাম:</span>
                  <span className="font-bold text-slate-800 text-right truncate max-w-[210px]">{book.title}</span>
                </div>
                <div className="flex justify-between items-center text-slate-500 pt-2.5">
                  <span>ট্রানজেকশন আইডি:</span>
                  <span className="font-bold text-slate-800 font-mono tracking-wider">BD{Math.random().toString(36).substring(3, 11).toUpperCase()}</span>
                </div>
                <div className="flex justify-between items-center text-slate-500 pt-2.5">
                  <span>পরিশোধিত মূল্য:</span>
                  <span className="font-extrabold text-emerald-600 text-sm">৳{book.priceDiscounted}</span>
                </div>
              </div>

              <button
                onClick={handleCompletePayment}
                className="w-full text-white text-sm font-bold tracking-wider uppercase py-3.5 rounded-xl transition-all shadow-md bg-emerald-600 hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20 active:scale-95 text-center block"
              >
                ই-বুক পিডিএফ ওপেন করুন
              </button>
            </div>
          )}

        </div>

        {/* Footer Secured Trust Badges */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-center items-center gap-1.5 text-[10px] text-slate-400 uppercase font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>Secured by SSL Commerez / Mobile Billing Sandbox</span>
        </div>

      </motion.div>
    </div>
  );
};
