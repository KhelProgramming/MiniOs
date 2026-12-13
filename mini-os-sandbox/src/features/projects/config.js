import alecoLedger from './media/aleco-ledger.webp';
import alecoLedgerDemo from './media/aleco-ledger-demo.webm';
import alecoLedgerPoster from './media/aleco-ledger-poster.webp';
import alecoStatus from './media/aleco-personnel-status.webp';
import mobilePortfolio from './media/mobile-portfolio.png';
import quickMartCheckout from './media/quickmart-checkout.webp';
import quickMartReceipt from './media/quickmart-receipt.webp';
import quickMartSales from './media/quickmart-sales-history.webp';
import touchControls from './media/touch-mouse-controls.webp';
import touchKeyboard from './media/touch-keyboard-preview.webp';
import touchManual from './media/touch-gesture-guide.webp';
import webPortfolioDay from './media/web-portfolio-day.webp';
import webPortfolioNight from './media/web-portfolio-night.webp';
import webPortfolioDesk from './media/web-portfolio-desk.webp';

export const PROJECTS = [
  {
    id: 'quickmart-pos',
    title: 'QuickMartPOS',
    description: 'A Java Swing and MySQL point of sale with webcam barcode scanning, cash checkout, and receipt printing.',
    images: [
      { src: quickMartCheckout, label: 'Cash checkout', alt: 'QuickMartPOS catalog with five product photos and a sample cash checkout' },
      { src: quickMartReceipt, label: 'Sale receipt', alt: 'QuickMartPOS receipt dialog for the same sample transaction' },
      { src: quickMartSales, label: 'Sales history', alt: 'QuickMartPOS cashier sales history showing nine completed sample transactions' },
    ],
  },
  {
    id: 'web-portfolio',
    title: '3D Web Portfolio',
    description: 'A React Three Fiber portfolio modeled on my desk, with a desktop running inside the monitor.',
    images: [
      { src: webPortfolioDay, label: 'Daylight', alt: 'Between Deadlines in daylight, with golden clouds and the floating room' },
      { src: webPortfolioNight, label: 'After hours', alt: 'Between Deadlines at night, with a starry sky and a glowing platform' },
      { src: webPortfolioDesk, label: 'Desk view', alt: 'The 3D desk close-up with the laptop, sleeping cat, and MiniOS on the monitor' },
    ],
  },
  {
    id: 'mobile-portfolio',
    title: '3D Mobile Portfolio',
    description: 'An Expo and React Native portfolio built around an interactive 3D scene.',
    images: [
      { src: mobilePortfolio, label: '3D scene', alt: 'The mobile portfolio showing its rendered 3D scene' },
    ],
  },
  {
    id: 'touch',
    title: 'Touch',
    description: 'A hand gesture mouse and keyboard that combines MediaPipe tracking with a trained gesture classifier.',
    images: [
      { src: touchControls, label: 'Mouse settings', alt: 'Touch settings for mouse sensitivity, smoothness, and dead zone' },
      { src: touchKeyboard, label: 'Keyboard preview', alt: 'Touch-rendered virtual keyboard preview with a sample highlighted key' },
      { src: touchManual, label: 'Gesture guide', alt: 'Touch’s built-in manual showing the thumb-and-index pinch for a left click' },
    ],
  },
  {
    id: 'aleco',
    title: 'ALECO Attendance',
    description: 'An attendance system that uses cameras to recognize personnel and records entries and exits in a React dashboard.',
    demo: {
      src: alecoLedgerDemo,
      poster: alecoLedgerPoster,
      label: 'Filtering the ALECO attendance ledger with sample records',
      loop: true,
    },
    images: [
      { src: alecoStatus, label: 'Personnel status', alt: 'ALECO’s facility roster showing sample personnel inside and outside' },
      { src: alecoLedger, label: 'Attendance ledger', alt: 'ALECO’s attendance ledger with sample entry and exit records' },
    ],
  },
];
