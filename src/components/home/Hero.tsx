'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { CHRISTMAS_COUPON, CHRISTMAS_PROMOTION } from '@/data/promotions';
import { christmasBannerImage } from '@/data/christmas-banner-images';

interface HeroSlide {
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  buttonText: string;
  href: string;
  description?: string;
}

const defaultSlides: HeroSlide[] = [
  {
    src: '/home/hero/hero-img1.webp',
    alt: 'Premium Vertical Blinds',
    eyebrow: 'Classic style, modern precision',
    title: 'Premium\nVertical Blinds',
    buttonText: 'Shop Vertical Blinds',
    href: '/collections/light-filtering-vertical-blinds',
  },
  {
    src: '/home/hero/hero-img2.webp',
    alt: 'Blackout Roller Shades',
    eyebrow: 'Total darkness, total comfort',
    title: 'Blackout\nRoller Shades',
    buttonText: 'Shop Roller Shades',
    href: '/collections/blackout-roller-shades',
  },
  {
    src: '/home/hero/hero-img3.webp',
    alt: 'Day and Night Blinds',
    eyebrow: 'Elegance meets light control',
    title: 'Day and Night\nBlinds',
    buttonText: 'Shop Day and Night Blinds',
    href: '/collections/day-and-night-blinds',
  },
];

const INTERVAL_MS = 6000;

const christmasSlide: HeroSlide = {
  src: '/home/hero/hero-christmas.webp',
  alt: 'Roman blinds in a bay window beside a lit Christmas tree',
  eyebrow: CHRISTMAS_PROMOTION.name,
  title: CHRISTMAS_PROMOTION.headline,
  description: 'On made-to-measure blinds.',
  buttonText: 'Shop Christmas Sale',
  href: '/collections',
};

const newYearSlide: HeroSlide = {
  src: '/home/hero/hero-new-year.webp',
  alt: 'Oatmeal Roman blind over a window looking out on a frosty garden',
  eyebrow: 'New Year',
  title: 'A fresh look for the New Year',
  description: 'Made-to-measure blinds for every room.',
  buttonText: 'Shop All Blinds',
  href: '/collections',
};

const seasonalMobileCrops: Record<string, string | undefined> = {
  '/home/hero/hero-christmas.webp': 'object-right sm:object-center',
  '/home/hero/hero-new-year.webp': 'object-[94%_center] sm:object-center',
  '/home/hero/hero-img1.webp': 'object-[90%_center] sm:object-center',
  '/home/hero/hero-img3.webp': 'object-[78%_center] sm:object-center',
};

// Seasonal banners lead the Shopify editor or default slides.
const Hero = ({ customSlides, interval = INTERVAL_MS }: { customSlides?: HeroSlide[]; interval?: number }) => {
  const regularSlides = customSlides?.length ? customSlides : defaultSlides;
  const slides = CHRISTMAS_PROMOTION.enabled ? [christmasSlide, newYearSlide, ...regularSlides] : regularSlides;
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [copied, setCopied] = useState(false);
  const currentIndex = current % slides.length;
  const slide = slides[currentIndex];
  const isMainOffer = slide === christmasSlide;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent((prev) => { setAnimKey((k) => k + 1); return (prev + 1) % slides.length; });
    }, interval);
  };

  useEffect(() => {
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [interval, slides.length]);

  const handleNav = (index: number) => {
    setCurrent(index);
    setAnimKey((k) => k + 1);
    startTimer();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CHRISTMAS_COUPON.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="relative h-140 sm:h-155 md:h-175 w-full overflow-hidden bg-[#191919]">
      {/* Images with subtle zoom */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === currentIndex ? 'opacity-100 z-0' : 'opacity-0 -z-10'}`}
        >
          <Image
            src={christmasBannerImage(slide.src)}
            alt={slide.alt}
            fill
            sizes="100vw"
            className={`object-cover transition-transform duration-8000 ease-out motion-reduce:transition-none ${CHRISTMAS_PROMOTION.enabled ? seasonalMobileCrops[slide.src] ?? '' : ''} ${i === currentIndex ? 'scale-105' : 'scale-100'}`}
            priority={i === 0}
          />
          {slide === christmasSlide && <span aria-hidden="true" className="christmas-hero-glow" />}
        </div>
      ))}

      {/* Minimal overlay for legible text */}
      <div className={`absolute inset-0 z-10 ${isMainOffer ? 'bg-linear-to-t from-[#10251e] via-[#10251e]/75 to-[#10251e]/10 sm:bg-linear-to-r sm:from-[#10251e]/95 sm:via-[#10251e]/50 sm:to-transparent' : 'bg-linear-to-r from-black/70 via-black/45 to-black/20'}`} />

      {/* Content */}
      <div className={`absolute inset-0 z-20 flex ${isMainOffer ? 'items-end pb-14 sm:items-center sm:pb-0' : 'items-center'}`}>
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-16 md:px-20">
          <div key={animKey} className="animate-slide-up-fade motion-reduce:animate-none flex flex-col gap-4 max-w-85 sm:max-w-125 md:max-w-160">
            <p className={`font-jost font-semibold uppercase self-start ${isMainOffer ? 'border-b border-[#f2d5a1]/55 pb-1.5 text-[13px] tracking-[0.19em] text-[#f2d5a1] sm:text-[15px]' : 'rounded-full bg-white/90 px-3 py-1.5 text-[10px] tracking-[0.16em] text-primary/95 sm:text-[11px]'}`}>
              {slide.eyebrow}
            </p>

            <h1
              className={`text-white ${isMainOffer ? 'font-jost font-bold leading-none tracking-[-0.055em]' : 'font-display font-semibold text-[38px] sm:text-[52px] md:text-[64px] leading-[1.05] tracking-[-0.02em]'}`}
              style={{ whiteSpace: 'pre-line' }}
            >
              {isMainOffer ? <>
                <span className="mb-1 block text-[22px] font-medium tracking-normal sm:text-[28px]">Up to </span>
                <span className="block text-[68px] text-[#fff1d9] sm:text-[96px] md:text-[116px]">{slide.title.replace(/^Up to /, '')}</span>
              </> : slide.title}
            </h1>

            {slide.description && <p className="max-w-80 text-[15px] leading-relaxed text-white/85 sm:max-w-110 sm:text-[18px]">{slide.description}</p>}

            {isMainOffer && (
              <div className="space-y-2 border-l-2 border-[#d8af70] pl-4">
                <p className="text-[16px] font-medium text-white sm:text-[18px]">Take an extra {CHRISTMAS_COUPON.percentOff}% off</p>
                <div className="flex flex-wrap items-center gap-2 text-[12px] text-white/75 sm:text-[13px]">
                  <span>with code</span>
                  <button type="button" onClick={handleCopy} aria-label={`Copy discount code ${CHRISTMAS_COUPON.code}`} className="inline-flex items-center gap-2 rounded border border-white/25 bg-white/10 px-2.5 py-1 font-semibold tracking-wider text-white transition-colors hover:bg-white/20">
                    {copied ? 'Copied' : CHRISTMAS_COUPON.code}
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" /></svg>
                  </button>
                  <span role="status" className="sr-only">{copied ? 'Code copied' : ''}</span>
                </div>
              </div>
            )}

            <Link
              href={slide.href}
              className={`self-start mt-1 inline-flex items-center gap-2 font-jost font-semibold text-[13px] sm:text-[14px] tracking-wide px-5 sm:px-6 h-12 rounded-md transition-colors duration-200 group ${isMainOffer ? 'bg-[#f2d5a1] text-[#14352b] hover:bg-[#ffe7ba]' : 'bg-primary text-white hover:bg-primary-dark'}`}
            >
              {slide.buttonText}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform group-hover:translate-x-1">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            {isMainOffer && <Link href="#bestsellers" className="self-start text-[12px] font-medium text-white/85 underline decoration-white/35 underline-offset-4 transition-colors hover:text-white sm:text-[13px]">Shop Christmas bestsellers</Link>}
          </div>
        </div>
      </div>

      {/* Prev / Next */}
      <button
        onClick={() => handleNav(currentIndex === 0 ? slides.length - 1 : currentIndex - 1)}
        className="hidden sm:flex absolute left-4 top-1/2 z-30 -translate-y-1/2 w-10 h-10 rounded-full bg-white/12 backdrop-blur border border-white/20 items-center justify-center hover:bg-white/22 transition-colors duration-200"
        aria-label="Previous"
      >
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
          <path d="M12.5 15L7.5 10L12.5 5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <button
        onClick={() => handleNav((currentIndex + 1) % slides.length)}
        className="hidden sm:flex absolute right-4 top-1/2 z-30 -translate-y-1/2 w-10 h-10 rounded-full bg-white/12 backdrop-blur border border-white/20 items-center justify-center hover:bg-white/22 transition-colors duration-200"
        aria-label="Next"
      >
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
          <path d="M7.5 5L12.5 10L7.5 15" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Slide indicators */}
      <div className="absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => handleNav(i)}
            aria-label={`Slide ${i + 1}`}
            className="relative h-0.75 rounded-full transition-all duration-500 overflow-hidden"
            style={{ width: i === currentIndex ? 26 : 10, background: 'rgba(255,255,255,0.35)' }}
          >
            {i === currentIndex && (
              <span
                className="absolute inset-0 bg-primary rounded-full"
                style={{
                  animation: `slide-progress ${interval}ms linear forwards`,
                }}
              />
            )}
            {i !== currentIndex && (
              <span className="absolute inset-0 bg-white/50 rounded-full" />
            )}
          </button>
        ))}
      </div>

      <style jsx>{`
        @keyframes slide-progress {
          from { transform: scaleX(0); transform-origin: left; }
          to   { transform: scaleX(1); transform-origin: left; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
