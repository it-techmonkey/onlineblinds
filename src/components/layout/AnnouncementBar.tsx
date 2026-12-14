'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CHRISTMAS_COUPON, CHRISTMAS_PROMOTION } from '@/data/promotions';
import DeliveryNotice from './DeliveryNotice';

const AnnouncementBar = () => {
  const [copied, setCopied] = useState(false);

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
    <>
    <DeliveryNotice />
    <div className={`relative z-[60] border-b border-white/10 text-white ${CHRISTMAS_PROMOTION.enabled ? 'christmas-announcement' : 'bg-[#191919]'}`}>
      <div className="relative mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-x-2 gap-y-1.5 px-3 py-2 text-center md:flex md:flex-wrap md:justify-center md:gap-x-3 md:px-8 md:py-2.5">

        {/* Tag icon + headline */}
        <span className="col-start-1 row-start-1 inline-flex items-center gap-1 whitespace-nowrap text-[10.5px] font-bold uppercase tracking-wide text-white md:gap-1.5 md:text-[12px] md:tracking-widest">
          <svg aria-hidden="true" className="hidden h-3.5 w-3.5 shrink-0 text-[#f2d5a1] sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
              d="M7 7h.01M7 3H5a2 2 0 00-2 2v2a2 2 0 00.586 1.414l9 9a2 2 0 002.828 0l4-4a2 2 0 000-2.828l-9-9A2 2 0 007 3z" />
          </svg>
          {CHRISTMAS_PROMOTION.enabled && <>
            <span className="text-[#f2d5a1]">{CHRISTMAS_PROMOTION.name}</span>
            <span aria-hidden="true" className="mx-0.5 text-white/50">·</span>
          </>}
          <span>{CHRISTMAS_PROMOTION.headline}</span>
        </span>

        <span className="hidden text-white/30 md:inline">|</span>

        <span className="col-start-1 row-start-2 inline-flex items-center gap-1.5 whitespace-nowrap text-[12.5px] font-medium text-white/90">
          <span className="text-[10.5px] md:text-[12.5px]">Extra {CHRISTMAS_COUPON.percentOff}% off<span className="hidden lg:inline"> with code</span></span>
          <button
            type="button"
            onClick={handleCopy}
            aria-label={`Copy discount code ${CHRISTMAS_COUPON.code}`}
            title="Copy code"
            className="group inline-flex items-center gap-1 rounded border border-white/20 bg-white/8 px-1.5 py-0.5 text-[10.5px] font-black tracking-wide text-white transition-all hover:bg-white/25 active:scale-95 md:px-2 md:text-[13px] md:tracking-widest"
          >
            {CHRISTMAS_COUPON.code}
            <span aria-hidden="true" className="text-white/60 transition-colors group-hover:text-white">
              {copied ? (
                <svg className="h-3 w-3 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect x="9" y="9" width="13" height="13" rx="2" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                </svg>
              )}
            </span>
          </button>
          {copied && (
            <span role="status" className="sr-only">Copied!</span>
          )}
        </span>

        <Link
          href="/collections"
          className="col-start-2 row-span-2 row-start-1 ml-0.5 shrink-0 whitespace-nowrap rounded bg-white px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.05em] text-[#191919] transition-colors hover:bg-white/90 md:ml-1 md:px-3 md:text-[10px]"
        >
          Shop Now
        </Link>
      </div>
    </div>
    </>
  );
};

export default AnnouncementBar;
