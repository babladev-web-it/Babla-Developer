/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Chapter {
  id: string;
  number: number;
  title: string;
  description: string;
  topics: string[];
}

export interface EBook {
  id: string;
  title: string;
  subtitle: string;
  priceOriginal: number;
  priceDiscounted: number;
  image: string;
  badge: string;
  description: string;
  chapters: Chapter[];
  rating: number;
  reviewsCount: number;
  fileSize: string;
  pages: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}
