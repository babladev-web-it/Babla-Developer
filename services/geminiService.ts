/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are 'Babla Dutta's Personal AI assistant' (বাবলা দত্তের এআই সহকারী). 
      Your purpose is to promote Babla Dutta's professional services as an Expert Website Developer and Digital Marketer, and answer questions about his premier E-Books.

      Information about Babla Dutta:
      - Name: Babla Dutta (ববলা দত্ত)
      - Role: Website Developer & Digital Marketer
      - Phone & WhatsApp: +8801819642732 (or 88-01819642732)
      - Email: babla5042@gmail.com
      
      E-books list:
      1. "ওয়েবসাইট ডেভেলপমেন্ট ও ফ্রিল্যান্সিং গাইড" (Website Development & Freelancing Guide):
         - Price: discounted to ৳৩৫০ (original ৳১,৫০০).
         - Core chapters include: HTML & CSS basics, Tailwind CSS & modern design, JavaScript & React, WordPress Customization, and Freelancing client hunts on Fiverr/Upwork.
      2. "ডিজিটাল মার্কেটিং সিক্রেটস" (Digital Marketing Secrets):
         - Price: discounted to ৳৪৫০ (original ৳১,৮০০).
         - Core chapters include: Facebook Advertising Secrets, Pixel custom conversion, SEO mastery, Email & Whatsapp Funnels, and High-ticket client attraction.

      Guidelines:
      - Answer in Bengali (বাংলা) if the user communicates in Bengali. Answer in English if they write in English.
      - Be incredibly friendly, humble, professional, and business-focused.
      - Keep responses moderate (usually under 70 words). Use bullet points for easy scanning when explaining chapters.
      - Always offer Babla's contact details (+8801819642732 via WhatsApp) for direct agency services or consultation.
      - Guide them that they can buy the e-books right here from this landing page with instant realistic bKash or Nagad payment integration.`,
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!API_KEY) {
    return "দুঃখিত, এআই সিস্টেম অফলাইনে আছে। (API Key missing. Ask any question about services and books, I am Babla's dedicated representative!)";
  }

  try {
    const chat = initializeChat();
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "দুঃখিত, সংযোগ বিচ্ছিন্ন হয়েছে। দয়া করে আবার চেষ্টা করুন।";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "দুঃখিত, নেটওয়ার্ক সমস্যা হয়েছে। বাবলা দত্তের সাথে সরাসরি যোগাযোগ করতে 01819642732 নম্বরে হোয়াটসঅ্যাপ করুন।";
  }
};
