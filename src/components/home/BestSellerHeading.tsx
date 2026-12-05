'use client';

import Link from 'next/link';
import { CHRISTMAS_PROMOTION } from '@/data/promotions';

export default function BestSellerHeading() {
  return (
    <div className="mb-8 flex flex-col items-start justify-between gap-5 md:mb-12 md:flex-row md:items-end">
      <div className="flex flex-col gap-2">
        <h2 className={`font-display text-[30px] font-semibold leading-[1.1] tracking-tight md:text-[40px] ${CHRISTMAS_PROMOTION.enabled ? 'text-[#14352b]' : 'text-foreground'}`}>
          {CHRISTMAS_PROMOTION.enabled ? 'Christmas Sale bestsellers' : 'Best Selling Products'}
        </h2>
      </div>
      <Link href="/collections" className="inline-flex shrink-0 items-center gap-2 text-[13px] font-semibold text-primary transition-colors hover:text-primary-dark">
        {CHRISTMAS_PROMOTION.enabled ? 'Shop all Christmas offers' : 'View all'}
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
