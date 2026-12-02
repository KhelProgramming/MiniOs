import alecoLedger from './media/aleco-ledger.png';
import alecoLedgerDemo from './media/aleco-ledger-demo.webm';
import alecoLedgerPoster from './media/aleco-ledger-poster.webp';
import alecoMonitoring from './media/aleco-monitoring.png';
import mobilePortfolio from './media/mobile-portfolio.png';
import quickMartCheckout from './media/quickmart-checkout.png';
import quickMartReceipt from './media/quickmart-receipt.png';
import touchLeftClick from './media/touch-left-click.png';
import touchOpenPalm from './media/touch-open-palm.png';
import webPortfolioDay from './media/web-portfolio-day.png';
import webPortfolioNight from './media/web-portfolio-night.png';

export const PROJECT_CATEGORIES = [
  { id: 'software', label: 'Software' },
  { id: 'machine-learning', label: 'Machine Learning' },
  { id: 'computer-vision', label: 'Computer Vision' },
];

export const DEFAULT_CATEGORY_ID = 'computer-vision';

export const PROJECTS = [
  {
    id: 'quickmart-pos',
    title: 'QuickMartPOS',
    categoryIds: ['software'],
    description: 'A Java Swing and MySQL point of sale with webcam barcode scanning, cash checkout, and receipt printing.',
    images: [
      { src: quickMartCheckout, label: 'Cash checkout', alt: 'QuickMartPOS catalog and cash checkout form' },
      { src: quickMartReceipt, label: 'Sale receipt', alt: 'Receipt showing the sale total, cash received, and change due' },
    ],
  },
  {
    id: 'web-portfolio',
    title: '3D Web Portfolio',
    categoryIds: ['software'],
    description: 'A React Three Fiber portfolio modeled on my desk, with a desktop running inside the monitor.',
    images: [
      { src: webPortfolioDay, label: 'Day scene', alt: 'The 3D portfolio room in daylight' },
      { src: webPortfolioNight, label: 'Night scene', alt: 'The 3D portfolio room in night mode' },
    ],
  },
  {
    id: 'mobile-portfolio',
    title: '3D Mobile Portfolio',
    categoryIds: ['software'],
    description: 'An Expo and React Native portfolio built around an interactive 3D scene.',
    images: [
      { src: mobilePortfolio, label: '3D scene', alt: 'The mobile portfolio showing its rendered 3D scene' },
    ],
  },
  {
    id: 'touch',
    title: 'Touch',
    categoryIds: ['machine-learning', 'computer-vision'],
    description: 'A hand gesture mouse and keyboard that combines MediaPipe tracking with a trained gesture classifier.',
    galleryLabel: 'Gesture guide',
    images: [
      { src: touchOpenPalm, label: 'Open palm', alt: 'Open palm facing the camera' },
      { src: touchLeftClick, label: 'Left click', alt: 'Thumb and index finger touching to perform a left click' },
    ],
  },
  {
    id: 'aleco',
    title: 'ALECO Attendance',
    categoryIds: ['computer-vision'],
    description: 'An attendance system that uses cameras to recognize personnel and records entries and exits in a React dashboard.',
    demo: {
      src: alecoLedgerDemo,
      poster: alecoLedgerPoster,
      label: 'Filtering the ALECO attendance ledger with sample records',
      loop: true,
    },
    images: [
      { src: alecoMonitoring, label: 'Live monitoring', alt: 'ALECO dashboard layout for the outer and inner camera feeds' },
      { src: alecoLedger, label: 'Attendance ledger', alt: 'The ALECO ledger with sample entry and exit records' },
    ],
  },
];
