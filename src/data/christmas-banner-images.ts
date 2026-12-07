import { CHRISTMAS_PROMOTION } from '@/data/promotions';

const christmasBannerImages: Record<string, string | undefined> = {
  '/collections/hero-all.png': '/collections/christmas-fresh/hero-all.webp',
  '/collections/hero-room.png': '/collections/christmas-fresh/hero-all.webp',
  '/collections/hero-bo-roller.png': '/collections/christmas-fresh/hero-bo-roller.webp',
  '/collections/hero-bo-vertical.png': '/collections/christmas-fresh/hero-bo-vertical.webp',
  '/collections/hero-bo-zebra.png': '/collections/christmas-fresh/hero-bo-zebra.webp',
  '/collections/hero-daynight.png': '/collections/christmas-fresh/hero-daynight.webp',
  '/collections/hero-eclipsecore.png': '/collections/christmas-fresh/hero-eclipsecore.webp',
  '/collections/hero-feature.png': '/collections/christmas-fresh/hero-feature.webp',
  '/collections/hero-lf-roller.png': '/collections/christmas-fresh/hero-lf-roller.webp',
  '/collections/hero-lf-vertical.png': '/collections/christmas-fresh/hero-lf-vertical.webp',
  '/collections/hero-mot-roller.png': '/collections/christmas-fresh/hero-mot-roller.webp',
  '/collections/hero-mot-zebra.png': '/collections/christmas-fresh/hero-mot-zebra.webp',
  '/collections/hero-roller.png': '/collections/christmas-fresh/hero-roller.webp',
  '/collections/hero-roman.png': '/collections/christmas-fresh/hero-roman.webp',
  '/collections/hero-venetian.png': '/collections/christmas-fresh/hero-venetian.webp',
  '/collections/hero-vertical.png': '/collections/christmas-fresh/hero-vertical.webp',
  '/collections/hero-wp-roller.png': '/collections/christmas-fresh/hero-wp-roller.webp',
  '/collections/hero-wp-vertical.png': '/collections/christmas-fresh/hero-wp-vertical.webp',
  '/home/hero/hero-christmas.webp': '/home/hero/christmas-fresh/hero-christmas.webp',
  '/home/hero/hero-img1.webp': '/home/hero/christmas-fresh/hero-img1.webp',
  '/home/hero/hero-img2.webp': '/home/hero/christmas-fresh/hero-img2.webp',
  '/home/hero/hero-img3.webp': '/home/hero/christmas-fresh/hero-img3.webp',
};

export function christmasBannerImage(original: string): string {
  return (CHRISTMAS_PROMOTION.enabled && christmasBannerImages[original]) || original;
}
